"""Pack original Blender motion-v2 renders, preserving Foundation 01 and Beta 0.4.

python tools/character_pipeline/pack_motion_v2.py
Paths in --source/--out/--exports/--qa resolve against the project root.
All animations declared in manifest-source.json must have complete RGBA renders.
One palette is derived jointly and used for every exported animation/frame.
"""
from __future__ import annotations

import argparse
import copy
import json
import math
import os
from pathlib import Path
import re
import shutil
import sys

from PIL import Image, ImageDraw

from pack_foundation01 import (
    ROOT, SIZE, SOURCE_SIZE, BG, PANEL, INK, MUTED, ACCENT, FONT, SMALL, TITLE,
    sha, write_json, relative, resolve, binary_alpha, make_palette, apply_palette,
    frame_stats, changed_pixels, draw_sprite, text,
)


def check_joints(records: object, count: int, animation_id: str) -> None:
    if not isinstance(records, list) or len(records) != count:
        raise ValueError(f"{animation_id}: one projected joint record per frame is required.")
    for index, joints in enumerate(records):
        if not isinstance(joints, dict) or not joints:
            raise ValueError(f"{animation_id}/{index}: empty joint record.")
        for name, point in joints.items():
            if not isinstance(point, list) or len(point) != 2 or not all(isinstance(v, (float, int)) and math.isfinite(v) for v in point):
                raise ValueError(f"{animation_id}/{index}: invalid projected joint {name}.")


def load_source(source: Path) -> tuple[dict, dict, dict]:
    path = source / "manifest-source.json"
    manifest = json.loads(path.read_text(encoding="utf-8-sig"))
    if (manifest.get("frameWidth"), manifest.get("frameHeight")) != SIZE or manifest.get("pivot") != [32, 76]:
        raise ValueError("Source must declare frameWidth64/frameHeight80 and pivot[32,76].")
    animations = manifest.get("animations")
    if not isinstance(animations, dict) or not animations:
        raise ValueError("Source contains no produced animations.")
    frames, evidence = {}, {"manifest": relative(path), "manifestSha256": sha(path), "frames": {}}
    for animation_id, meta in animations.items():
        if not re.fullmatch(r"[A-Za-z][A-Za-z0-9_-]*", animation_id) or meta.get("id") != animation_id:
            raise ValueError(f"Invalid or inconsistent animation id {animation_id!r}.")
        count, fps = meta.get("frames"), meta.get("fps")
        if type(count) is not int or not 2 <= count <= 64:
            raise ValueError(f"{animation_id}: expected 2-64 authored frames.")
        if not isinstance(fps, (int, float)) or not math.isfinite(fps) or not 1 <= fps <= 60:
            raise ValueError(f"{animation_id}: expected fps in [1,60].")
        if type(meta.get("loop")) is not bool or meta.get("status") not in ("BLOCKOUT", "POLISH"):
            raise ValueError(f"{animation_id}: loop boolean and BLOCKOUT/POLISH status required; never auto-approve.")
        if meta.get("baseline") not in ("idle", "walk", "run", None):
            raise ValueError(f"{animation_id}: baseline must be idle/walk/run or null.")
        check_joints(meta.get("joints"), count, animation_id)
        frames[animation_id], evidence["frames"][animation_id] = [], []
        for index in range(count):
            frame_path = source / "frames" / animation_id / f"{index:02d}.png"
            with Image.open(frame_path) as raw:
                if raw.mode != "RGBA" or raw.size != SOURCE_SIZE:
                    raise ValueError(f"{relative(frame_path)} must be RGBA256x320.")
                original = raw.copy()
            stats = frame_stats(binary_alpha(original))
            if not stats["opaquePixels"] or not stats["transparentPixels"] or stats["touchesFrameBorder"]:
                raise ValueError(f"{relative(frame_path)} is empty, lacks alpha or touches the render edge.")
            frames[animation_id].append(binary_alpha(original.resize(SIZE, Image.Resampling.NEAREST)))
            evidence["frames"][animation_id].append({"file": relative(frame_path), "sha256": sha(frame_path), **stats})
    return manifest, frames, evidence


def load_references() -> dict:
    paths = {
        "beta": (ROOT / "client/public/assets/manifest.json", ROOT / "client/public/assets/characters/player.png"),
        "foundation": (ROOT / "client/public/assets/characters/foundation01/manifest.json", ROOT / "client/public/assets/characters/foundation01/player.png"),
    }
    references = {}
    for name, (meta_path, image_path) in paths.items():
        meta = json.loads(meta_path.read_text(encoding="utf-8-sig"))
        if name == "beta":
            meta = meta["player"]
        with Image.open(image_path) as raw:
            sheet = raw.convert("RGBA")
        frames = {}
        for state in ("idle", "walk", "run"):
            data = meta["animations"][state]
            frames[state] = [sheet.crop((i * 64, data["row"] * 80, (i + 1) * 64, (data["row"] + 1) * 80)) for i in range(data["frames"])]
        references[name] = {"meta": meta, "image": image_path, "sha256": sha(image_path), "frames": frames}
    return references


def single_panel(frame: Image.Image, index: int, meta: dict, speed: float = 1) -> Image.Image:
    panel = Image.new("RGB", (400, 400), BG)
    draw = ImageDraw.Draw(panel)
    text(draw, (14, 12), meta["id"], ACCENT, FONT)
    text(draw, (14, 38), f"{meta['status']} | {meta['fps']} fps | {speed:g}x playback", MUTED, FONT)
    draw.rectangle((10, 65, 389, 363), fill=PANEL)
    draw.line((16, 337, 384, 337), fill="#5a7378")
    draw_sprite(panel, frame, 200, 337, 3, (32, 76))
    text(draw, (14, 374), f"Frame {index + 1}/{meta['frames']} | " + ("loop" if meta["loop"] else "one-shot; holds final pose"), MUTED, SMALL)
    return panel


def comparison_panel(frames: list[Image.Image], index: int, meta: dict, references: dict) -> Image.Image:
    """Every reference uses normalized phase; motion-v2 owns playback time."""
    baseline = meta["baseline"]
    panel = Image.new("RGB", (900, 416), BG)
    draw = ImageDraw.Draw(panel)
    text(draw, (14, 8), meta["id"] + " | aligned phase and floor | " + meta["status"], ACCENT, TITLE)
    labels = ("BETA 0.4", "FOUNDATION 01", meta.get('versionLabel', 'MOTION V2'))
    sources = [(references[key]["frames"][baseline], references[key]["meta"]["animations"][baseline]) for key in ("beta", "foundation")]
    sources.append((frames, meta))
    floor = 341
    draw.line((12, floor, 888, floor), fill="#5a7378")
    for column, ((source, data), label) in enumerate(zip(sources, labels)):
        center = 150 + column * 300
        old_index = min(len(source) - 1, index * len(source) // meta["frames"])
        text(draw, (column * 300 + 17, 40), label, INK, FONT)
        text(draw, (column * 300 + 17, 62), f"Native: {data['frames'] / data['fps']:.3f}s | {data['frames']}f/{data['fps']}fps", MUTED, SMALL)
        draw_sprite(panel, source[old_index], center, floor, 3, (32, 76))
        text(draw, (column * 300 + 17, 365), f"Frame {old_index + 1}/{len(source)}", MUTED, SMALL)
    text(draw, (14, 394), f"Phase sync at new timing ({meta['frames']/meta['fps']:.3f}s). References retimed; same 3x pixel scale. No recentering.", ACCENT, SMALL)
    return panel


def save_gif(path: Path, frames: list[Image.Image], fps: float, loop: bool, speed: float) -> dict:
    montage = Image.new("RGB", (frames[0].width, frames[0].height * len(frames)))
    for index, frame in enumerate(frames):
        montage.paste(frame, (0, index * frame.height))
    palette = montage.quantize(colors=255, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
    indexed = [frame.quantize(palette=palette, dither=Image.Dither.NONE) for frame in frames]
    ticks = [round(index * 100 / (fps * speed)) for index in range(len(frames) + 1)]
    durations = [(ticks[i + 1] - ticks[i]) * 10 for i in range(len(frames))]
    options = {"save_all": True, "append_images": indexed[1:], "duration": durations, "optimize": False, "disposal": 1}
    if loop:
        options["loop"] = 0
    indexed[0].save(path, **options)
    with Image.open(path) as gif:
        count = gif.n_frames
        encoded_loop = gif.info.get("loop")
        actual_durations = []
        for index in range(count):
            gif.seek(index)
            actual_durations.append(gif.info.get("duration", 0))
    if count != len(frames) or actual_durations != durations or encoded_loop != (0 if loop else None):
        raise ValueError(f"GIF frame count, timing or repeat policy changed in {relative(path)}.")
    return {"file": relative(path), "frames": count, "speed": speed, "loop": loop, "repeatExtension": encoded_loop,
            "endBehavior": "repeat" if loop else "play once; final pose remains displayed",
            "frameDurationsMs": durations, "encodedDurationMs": sum(durations),
            "idealDurationMs": round(1000 * len(frames) / (fps * speed), 6)}


def reviews(qa: Path, frames: list[Image.Image], meta: dict, references: dict) -> dict:
    animation_id, count = meta["id"], meta["frames"]
    folder = qa / animation_id
    folder.mkdir(parents=True, exist_ok=True)
    evidence = {"files": [], "gifs": []}
    # Raw frame strip is also the offline player's exact RGBA source.
    strip = Image.new("RGBA", (count * 64, 80))
    for index, frame in enumerate(frames):
        strip.paste(frame, (index * 64, 0))
    strip.save(folder / "strip.png")
    evidence["files"].append(relative(folder / "strip.png"))
    columns, cell_width, cell_height = 4, 170, 202
    plate = Image.new("RGB", (columns * cell_width, 64 + math.ceil(count / columns) * cell_height), BG)
    draw = ImageDraw.Draw(plate)
    text(draw, (12, 10), animation_id + " | " + meta["status"], ACCENT, TITLE)
    text(draw, (12, 37), f"All {count} frames | {meta['fps']}fps | 2x nearest | floor pivot(32,76)", MUTED)
    for index, frame in enumerate(frames):
        left, top = index % columns * cell_width, 64 + index // columns * cell_height
        draw.rectangle((left + 6, top + 4, left + cell_width - 6, top + cell_height - 4), fill=PANEL)
        floor = top + 180
        draw.line((left + 8, floor, left + cell_width - 8, floor), fill="#5a7378")
        draw_sprite(plate, frame, left + cell_width // 2, floor, 2, (32, 76))
        text(draw, (left + 13, top + 7), f"{index:02d} | {index / meta['fps']:.3f}s", MUTED, SMALL)
    plate.save(folder / "plate.png")
    evidence["files"].append(relative(folder / "plate.png"))
    for speed, suffix in ((1, "1x"), (.5, "0.5x")):
        rendered = [single_panel(frame, index, meta, speed) for index, frame in enumerate(frames)]
        evidence["gifs"].append(save_gif(folder / f"preview-{suffix}.gif", rendered, meta["fps"], meta["loop"], speed))
    if meta.get("baseline"):
        compared = [comparison_panel(frames, index, meta, references) for index in range(count)]
        evidence["gifs"].append(save_gif(folder / "comparison-1x.gif", compared, meta["fps"], meta["loop"], 1))
        # Six or fewer readable phases; complete pose sheet is provided separately.
        chosen = sorted(set(round(i * (count - 1) / 5) for i in range(6)))
        comp_plate = Image.new("RGB", (900, len(chosen) * 416), BG)
        for row, index in enumerate(chosen):
            comp_plate.paste(compared[index], (0, row * 416))
        comp_plate.save(folder / "comparison.png")
        evidence["files"].append(relative(folder / "comparison.png"))
        evidence["comparison"] = {"baseline": meta["baseline"], "phaseAligned": True,
                                  "playbackTiming": "motion-v2; references retimed", "pixelScale": 3, "pivot": [32, 76]}
    return evidence


def link_from(directory: Path, path: Path) -> str:
    return Path(os.path.relpath(path, directory)).as_posix()


def gallery(qa: Path, manifest: dict, references: dict) -> None:
    payload = {"animations": list(manifest["animations"].values()), "references": {}}
    (qa / 'references').mkdir(exist_ok=True)
    for key, data in references.items():
        local = qa / 'references' / (key + '.png')
        shutil.copyfile(data['image'], local)
        payload["references"][key] = {"image": link_from(qa, local), "animations": data["meta"]["animations"]}
    template = Path(__file__).with_name("motion-v2-review.html").read_text(encoding="utf-8")
    html = template.replace("__MOTION_V2_DATA__", json.dumps(payload, ensure_ascii=False).replace("<", "\\u003c"))
    (qa / "index.html").write_text(html, encoding="utf-8")


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", default="art/characters/motion-v2")
    parser.add_argument("--out", default="client/public/assets/characters/motion-v2")
    parser.add_argument("--exports", default="art/exports/motion-v2")
    parser.add_argument("--qa", default="test-results/art-motion-v2")
    args = parser.parse_args()
    source, output, exports, qa = map(resolve, (args.source, args.out, args.exports, args.qa))
    protected = [(ROOT / path).resolve() for path in ("client/public/assets/characters", "client/public/assets/characters/foundation01", "art/exports/foundation01", "test-results/art-foundation01")]
    if any(path == guard or guard in path.parents for path in (output, exports, qa) for guard in protected[1:]) or output == protected[0] or exports == protected[0]:
        raise ValueError("Motion-v2 exports must not overwrite Beta 0.4 or Foundation 01.")
    source_manifest, raw, source_evidence = load_source(source)
    references = load_references()
    palette, colors = make_palette([frame for name in sorted(raw) for frame in raw[name]], 32)
    frames = {name: [apply_palette(frame, palette) for frame in raw[name]] for name in raw}
    validation = {"status": "pending", "source": source_evidence, "palette": colors, "paletteScope": "All animations in the source manifest, all opaque resized pixels; fixed palette per export batch.",
                  "resize": "nearest 256x320 to 64x80", "alphaThreshold": 128, "dithering": False, "perFrameRecentering": False,
                  "animations": {}, "errors": [], "warnings": [], "references": {key: {"file": relative(data["image"]), "sha256": data["sha256"]} for key, data in references.items()}}
    for name, sequence in frames.items():
        meta = source_manifest["animations"][name]
        stats = []
        for index, frame in enumerate(sequence):
            item = frame_stats(frame)
            item.update({"frame": index, "changedPixelsFromPrevious": changed_pixels(sequence[index - 1], frame) if index or meta["loop"] else None})
            stats.append(item)
            if not item["opaquePixels"] or not item["transparentPixels"] or item["intermediateAlphaPixels"] or item["touchesFrameBorder"]:
                validation["errors"].append(f"{name}/{index:02d}: invalid transparency/framing.")
            elif min(item["transparentMarginsLTRB"]) < 2:
                validation["warnings"].append(f"{name}/{index:02d}: one-pixel margin.")
        unique = len({item["pixelSha256"] for item in stats})
        if unique < 2:
            validation["errors"].append(f"{name}: no visible motion after pixelization.")
        validation["animations"][name] = {"frames": stats, "uniqueFrames": unique, "jointsPreserved": False,
                                           "lastToFirstChangedPixels": changed_pixels(sequence[-1], sequence[0]), "loop": meta["loop"]}
    qa.mkdir(parents=True, exist_ok=True)
    if validation["errors"]:
        validation["status"] = "failed"
        write_json(qa / "export-validation.json", validation)
        raise ValueError("Pixel validation failed; no candidate exports replaced. See export-validation.json.")
    output.mkdir(parents=True, exist_ok=True)
    exports.mkdir(parents=True, exist_ok=True)
    manifest = {"version": source_manifest.get('version', 'art-motion-v2'), "frameWidth": 64, "frameHeight": 80, "pivot": [32, 76], "palette": colors,
                "provenance": copy.deepcopy(source_manifest.get("provenance")), "animations": {}}
    for name, sequence in frames.items():
        meta = copy.deepcopy(source_manifest["animations"][name])
        meta.update({"frameWidth": 64, "frameHeight": 80, "columns": meta["frames"], "pivot": [32, 76], "image": name + ".png", "filter": "nearest"})
        sheet = Image.new("RGBA", (64 * len(sequence), 80))
        for index, frame in enumerate(sequence):
            sheet.paste(frame, (64 * index, 0))
        image_path, json_path = output / (name + ".png"), output / (name + ".json")
        sheet.save(image_path)
        with Image.open(image_path) as check:
            if check.mode != "RGBA" or check.size != sheet.size or check.tobytes() != sheet.tobytes():
                raise ValueError(f"Saved atlas differs for {name}.")
        meta["atlasSha256"] = sha(image_path)
        meta["sourceManifestSha256"] = source_evidence["manifestSha256"]
        write_json(json_path, meta)
        reread = json.loads(json_path.read_text(encoding="utf-8"))
        validation["animations"][name]["jointsPreserved"] = reread["joints"] == source_manifest["animations"][name]["joints"]
        if not validation["animations"][name]["jointsPreserved"]:
            raise ValueError(f"Joint metadata changed for {name}.")
        for path in (image_path, json_path):
            if output != exports:
                shutil.copyfile(path, exports / path.name)
        manifest["animations"][name] = meta
        validation["animations"][name]["review"] = reviews(qa, sequence, meta, references)
        validation["animations"][name]["exports"] = [{"file": relative(folder / (name + ext)), "sha256": sha(folder / (name + ext)), "bytes": (folder / (name + ext)).stat().st_size} for folder in (output, exports) for ext in (".png", ".json")]
    write_json(output / "manifest.json", manifest)
    if output != exports:
        shutil.copyfile(output / "manifest.json", exports / "manifest.json")
    gallery(qa, manifest, references)
    for key, data in references.items():
        if sha(data["image"]) != data["sha256"]:
            raise ValueError(f"Protected reference changed during export: {key}.")
    validation["status"] = "passed"
    validation["scope"] = "Technical export validation. Aesthetic approval remains pending; statuses preserved from source. No gameplay or server integration."
    validation["gallery"] = {"file": relative(qa / "index.html"), "sha256": sha(qa / "index.html")}
    write_json(qa / "export-validation.json", validation)
    print(json.dumps({"status": "passed", "animations": len(frames), "frames": sum(map(len, frames.values())), "paletteColors": len(colors), "gallery": relative(qa / "index.html")}, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except (OSError, ValueError, KeyError) as error:
        print(f"Motion-v2 packing failed: {error}", file=sys.stderr)
        sys.exit(1)
