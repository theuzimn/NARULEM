"""Pixelize and review the separate ART 01 Blender candidate, never the legacy hero.

Run from any directory with Python + Pillow:
    python tools/character_pipeline/pack_foundation01.py
Optional --source, --out, --exports and --qa paths are relative to the project root.
Input: projection.json and frames/{idle,walk,run}/{00..15}.png, RGBA 256 x 320.
The source projection (including every joint and provenance field) is preserved.
"""
from __future__ import annotations

import argparse
import copy
import hashlib
import json
import os
from pathlib import Path
import shutil
import sys

from PIL import Image, ImageChops, ImageDraw, ImageFont


ROOT = Path(__file__).resolve().parents[2]
NAMES = ("idle", "walk", "run")
SIZE = (64, 80)
SOURCE_SIZE = (256, 320)
FRAME_COUNT = 16
PALETTE_SIZE = 32
LEGACY_PIVOT = (32, 76)
BG = "#18272d"
PANEL = "#253840"
INK = "#ece2c9"
MUTED = "#a6b6b7"
ACCENT = "#e1b75d"
FONT = ImageFont.load_default(size=14)
SMALL = ImageFont.load_default(size=12)
TITLE = ImageFont.load_default(size=20)


def sha(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def write_json(path: Path, value: object) -> None:
    path.write_text(json.dumps(value, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def relative(path: Path) -> str:
    try:
        return path.relative_to(ROOT).as_posix()
    except ValueError:
        return path.as_posix()


def resolve(value: str) -> Path:
    return (ROOT / value).resolve()


def opaque_colors(image: Image.Image) -> set[tuple[int, int, int]]:
    return {pixel[:3] for pixel in image.getdata() if pixel[3]}


def binary_alpha(image: Image.Image) -> Image.Image:
    result = image.convert("RGBA")
    result.putalpha(result.getchannel("A").point(lambda a: 255 if a >= 128 else 0))
    return result


def make_palette(frames: list[Image.Image], count: int) -> tuple[Image.Image, list[list[int]]]:
    """One deterministic palette from all opaque pixels; no per-frame quantization."""
    pixels = [pixel[:3] for frame in frames for pixel in frame.getdata() if pixel[3]]
    if not pixels:
        raise ValueError("All source frames are transparent.")
    sample = Image.new("RGB", (len(pixels), 1))
    sample.putdata(pixels)
    adaptive = sample.quantize(colors=count, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
    colors = sorted(set(adaptive.convert("RGB").getdata()), key=lambda rgb: (sum(rgb), rgb))
    palette = Image.new("P", (1, 1))
    packed = [component for color in colors for component in color]
    palette.putpalette(packed + list(colors[-1]) * (256 - len(colors)))
    return palette, [list(color) for color in colors]


def apply_palette(frame: Image.Image, palette: Image.Image) -> Image.Image:
    result = frame.convert("RGB").quantize(palette=palette, dither=Image.Dither.NONE).convert("RGBA")
    result.putalpha(frame.getchannel("A"))
    # Canonical invisible RGB keeps the export deterministic and avoids hidden colors.
    result.paste((0, 0, 0, 0), mask=ImageChops.invert(frame.getchannel("A")))
    return result


def frame_stats(image: Image.Image) -> dict:
    alpha = image.getchannel("A")
    bbox = alpha.getbbox()
    width, height = image.size
    histogram = alpha.histogram()
    result = {
        "dimensions": list(image.size),
        "opaquePixels": histogram[255],
        "transparentPixels": histogram[0],
        "intermediateAlphaPixels": sum(histogram[1:255]),
        "bounds": list(bbox) if bbox else None,
        "pixelSha256": hashlib.sha256(image.tobytes()).hexdigest(),
        "opaqueColorCount": len(opaque_colors(image)),
    }
    if bbox:
        margins = [bbox[0], bbox[1], width - bbox[2], height - bbox[3]]
        result["transparentMarginsLTRB"] = margins
        result["touchesFrameBorder"] = min(margins) == 0
    else:
        result["transparentMarginsLTRB"] = None
        result["touchesFrameBorder"] = False
    return result


def changed_pixels(a: Image.Image, b: Image.Image) -> int:
    return sum(pixel_a != pixel_b for pixel_a, pixel_b in zip(a.getdata(), b.getdata()))


def load_source(source: Path) -> tuple[dict, dict[str, list[Image.Image]], dict]:
    projection_path = source / "projection.json"
    if not projection_path.is_file():
        raise ValueError(f"Missing Blender projection: {relative(projection_path)}")
    projection = json.loads(projection_path.read_text(encoding="utf-8-sig"))
    if (projection.get("frameWidth"), projection.get("frameHeight")) != SIZE:
        raise ValueError("projection.json must declare frameWidth 64 and frameHeight 80.")
    if projection.get("columns") != FRAME_COUNT:
        raise ValueError("projection.json must declare 16 columns.")
    if projection.get("pivot") != [32, 76]:
        raise ValueError("projection.json must declare floor pivot [32, 76].")
    animations = projection.get("animations", {})
    if set(animations) != set(NAMES):
        raise ValueError("ART 01 must contain exactly idle, walk and run.")
    frames: dict[str, list[Image.Image]] = {}
    evidence = {"projection": relative(projection_path), "projectionSha256": sha(projection_path), "frames": {}}
    for row, name in enumerate(NAMES):
        meta = animations[name]
        if meta.get("row") != row or meta.get("frames") != FRAME_COUNT:
            raise ValueError(f"{name}: expected row {row}, 16 frames.")
        if meta.get("startFrame") != row * FRAME_COUNT:
            raise ValueError(f"{name}: startFrame must equal row * columns.")
        if not isinstance(meta.get("fps"), (int, float)) or meta["fps"] <= 0 or meta.get("loop") is not True:
            raise ValueError(f"{name}: positive fps and loop:true required.")
        if not isinstance(meta.get("joints"), list) or len(meta["joints"]) != FRAME_COUNT:
            raise ValueError(f"{name}: all 16 projected joint records are required.")
        frames[name] = []
        evidence["frames"][name] = []
        for frame in range(FRAME_COUNT):
            path = source / "frames" / name / f"{frame:02d}.png"
            if not path.is_file():
                raise ValueError(f"Missing render {relative(path)}")
            with Image.open(path) as raw:
                if raw.size != SOURCE_SIZE or raw.mode != "RGBA":
                    raise ValueError(f"{relative(path)} must be RGBA 256 x 320, got {raw.mode} {raw.size}.")
                original = raw.copy()
            original_stats = frame_stats(binary_alpha(original))
            if not original_stats["opaquePixels"] or not original_stats["transparentPixels"]:
                raise ValueError(f"{relative(path)} needs a visible character and a transparent background.")
            if original_stats["touchesFrameBorder"]:
                raise ValueError(f"{relative(path)} has an opaque edge: fix camera framing before packing.")
            reduced = binary_alpha(original.resize(SIZE, Image.Resampling.NEAREST))
            frames[name].append(reduced)
            evidence["frames"][name].append({"file": relative(path), "fileSha256": sha(path), **original_stats})
    return projection, frames, evidence


def draw_sprite(canvas: Image.Image, sprite: Image.Image, center: int, floor: int, scale: int, pivot: tuple[int, int]) -> None:
    enlarged = sprite.resize((sprite.width * scale, sprite.height * scale), Image.Resampling.NEAREST)
    canvas.paste(enlarged, (center - pivot[0] * scale, floor - pivot[1] * scale), enlarged)


def text(draw: ImageDraw.ImageDraw, xy: tuple[int, int], value: str, fill: str = INK, font: ImageFont.ImageFont = FONT) -> None:
    draw.text(xy, value, fill=fill, font=font)


def compare_panel(name: str, phase_index: int, candidate: list[Image.Image], legacy: list[Image.Image], meta: dict, old_meta: dict, scale: int = 3) -> Image.Image:
    width = 64 * scale * 2 + 80
    height = 80 * scale + 122
    canvas = Image.new("RGB", (width, height), BG)
    draw = ImageDraw.Draw(canvas)
    floor = 76 * scale + 72
    center_a, center_b = 64 * scale // 2 + 22, 64 * scale + 58 + 64 * scale // 2
    draw.rectangle((8, 62, width - 9, height - 28), fill=PANEL)
    draw.line((12, floor, width - 12, floor), fill="#5a7378")
    draw.line((width // 2, 62, width // 2, height - 28), fill="#405b63")
    old_index = phase_index * len(legacy) // FRAME_COUNT
    draw_sprite(canvas, legacy[old_index], center_a, floor, scale, LEGACY_PIVOT)
    draw_sprite(canvas, candidate[phase_index], center_b, floor, scale, (32, 76))
    text(draw, (12, 8), name.upper(), ACCENT, TITLE)
    text(draw, (12, 35), f"Beta 0.4 | {old_meta['frames']} f / {old_meta['fps']} fps", MUTED, SMALL)
    text(draw, (width // 2 + 10, 35), f"ART 01 | 16 f / {meta['fps']} fps", MUTED, SMALL)
    text(draw, (12, height - 23), f"Phase {phase_index}/16 | old {old_index:02d} / new {phase_index:02d} | floor y=76", MUTED, SMALL)
    return canvas


def save_gif(path: Path, frames: list[Image.Image], fps: float) -> dict:
    """GIF time is 10 ms; cumulative rounding avoids a constant-speed drift."""
    montage = Image.new("RGB", (frames[0].width, sum(frame.height for frame in frames)))
    for index, frame in enumerate(frames):
        montage.paste(frame, (0, index * frame.height))
    palette = montage.quantize(colors=255, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE)
    indexed = [frame.quantize(palette=palette, dither=Image.Dither.NONE) for frame in frames]
    ticks = [round(index * 100 / fps) for index in range(len(frames) + 1)]
    durations = [(ticks[index + 1] - ticks[index]) * 10 for index in range(len(frames))]
    indexed[0].save(path, save_all=True, append_images=indexed[1:], duration=durations, loop=0, optimize=False, disposal=2)
    with Image.open(path) as check:
        actual_count = check.n_frames
        actual_durations = []
        for index in range(actual_count):
            check.seek(index)
            actual_durations.append(check.info.get("duration", 0))
    if actual_count != len(frames) or actual_durations != durations:
        raise ValueError(f"GIF timing verification failed: {relative(path)}")
    return {"file": relative(path), "frames": actual_count, "frameDurationsMs": durations, "cycleDurationMs": sum(durations)}


def create_reviews(qa: Path, frames: dict[str, list[Image.Image]], projection: dict) -> dict:
    old_manifest_path = ROOT / "client/public/assets/manifest.json"
    old_sheet_path = ROOT / "client/public/assets/characters/player.png"
    old_meta = json.loads(old_manifest_path.read_text(encoding="utf-8-sig"))["player"]
    with Image.open(old_sheet_path) as image:
        old_sheet = image.convert("RGBA")
    legacy = {}
    for name in NAMES:
        data = old_meta["animations"][name]
        legacy[name] = [old_sheet.crop((index * 64, data["row"] * 80, (index + 1) * 64, (data["row"] + 1) * 80)) for index in range(data["frames"])]
    evidence = {
        "legacyAtlas": relative(old_sheet_path), "legacyAtlasSha256": sha(old_sheet_path),
        "alignment": "Both sources use the same floor pivot (32,76), the same pixel scale, and no per-frame recentering.",
        "phaseComparison": "Old frames are sampled by normalized phase. Comparison GIF uses ART 01 cycle duration; old timing is deliberately retimed and native duration is printed.",
        "gifs": {}, "plates": [],
    }
    overview = Image.new("RGB", (1392, 430), BG)
    overview_draw = ImageDraw.Draw(overview)
    text(overview_draw, (16, 12), "NARULEM - Character Foundation 01 | same pixel scale and floor", ACCENT, TITLE)
    for row, name in enumerate(NAMES):
        meta = projection["animations"][name]
        previous = old_meta["animations"][name]
        preview = compare_panel(name, 0, frames[name], legacy[name], meta, previous)
        overview.paste(preview, (row * preview.width, 50))
        # Contact sheet: all authored poses, with constant pivot and unmodified padding.
        plate = Image.new("RGB", (608, 870), BG)
        d = ImageDraw.Draw(plate)
        text(d, (12, 10), f"ART 01 - {name.upper()} | 16 frames | {meta['fps']} fps | 2x nearest", ACCENT, TITLE)
        for index, frame in enumerate(frames[name]):
            left, top = (index % 4) * 152, 44 + (index // 4) * 204
            d.rectangle((left + 6, top + 5, left + 146, top + 193), fill=PANEL)
            floor = top + 173
            d.line((left + 8, floor, left + 144, floor), fill="#5a7378")
            draw_sprite(plate, frame, left + 76, floor, 2, (32, 76))
            text(d, (left + 13, top + 9), f"{index:02d} | {index / meta['fps']:.3f}s", MUTED, SMALL)
        plate_path = qa / f"frames-{name}.png"
        plate.save(plate_path)
        evidence["plates"].append(relative(plate_path))
        panels = [compare_panel(name, index, frames[name], legacy[name], meta, previous, 2) for index in range(FRAME_COUNT)]
        comparison = Image.new("RGB", (panels[0].width * 4, panels[0].height * 4 + 70), BG)
        d = ImageDraw.Draw(comparison)
        text(d, (12, 8), f"{name.upper()} - all 16 phases | Beta 0.4 left / Blender candidate right", ACCENT, TITLE)
        text(d, (12, 38), f"Native cycles: old {previous['frames'] / previous['fps']:.3f}s; ART 01 {16 / meta['fps']:.3f}s. Same 2x scale; no per-frame alignment.", MUTED)
        for index, panel in enumerate(panels):
            comparison.paste(panel, ((index % 4) * panel.width, 70 + (index // 4) * panel.height))
        comparison_path = qa / f"comparison-{name}.png"
        comparison.save(comparison_path)
        evidence["plates"].append(relative(comparison_path))
        animated = []
        for index in range(FRAME_COUNT):
            panel = compare_panel(name, index, frames[name], legacy[name], meta, previous)
            frame = Image.new("RGB", (panel.width, panel.height + 52), BG)
            frame.paste(panel, (0, 0))
            d = ImageDraw.Draw(frame)
            text(d, (12, panel.height + 4), f"Phase sync | cycle {16 / meta['fps']:.3f}s | old retimed", ACCENT)
            text(d, (12, panel.height + 27), f"Native old: {previous['frames'] / previous['fps']:.3f}s | native ART: {16 / meta['fps']:.3f}s", MUTED, SMALL)
            animated.append(frame)
        evidence["gifs"][name] = save_gif(qa / f"comparison-{name}.gif", animated, meta["fps"])
        evidence["gifs"][name]["nativeLegacyCycleMs"] = round(1000 * previous["frames"] / previous["fps"], 3)
        evidence["gifs"][name]["nativeCandidateCycleMs"] = round(16000 / meta["fps"], 3)
    overview_path = qa / "comparison-overview.png"
    overview.save(overview_path)
    evidence["plates"].append(relative(overview_path))
    return evidence


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", default="art/characters/foundation01")
    parser.add_argument("--out", default="client/public/assets/characters/foundation01")
    parser.add_argument("--exports", default="art/exports/foundation01")
    parser.add_argument("--qa", default="test-results/art-foundation01")
    args = parser.parse_args()
    source, output, exports, qa = map(resolve, (args.source, args.out, args.exports, args.qa))
    protected = (ROOT / "client/public/assets/characters").resolve()
    if output == protected or exports == protected:
        raise ValueError("Use a separate candidate subfolder; never overwrite the legacy player.png.")
    projection, reduced, source_evidence = load_source(source)
    palette, colors = make_palette([frame for name in NAMES for frame in reduced[name]], PALETTE_SIZE)
    frames = {name: [apply_palette(frame, palette) for frame in reduced[name]] for name in NAMES}
    sheet = Image.new("RGBA", (SIZE[0] * FRAME_COUNT, SIZE[1] * len(NAMES)), (0, 0, 0, 0))
    evidence = {
        "schemaVersion": 1, "status": "pending", "source": source_evidence,
        "method": {"resize": "nearest-neighbor 256x320 to 64x80", "alphaThreshold": 128, "alphaOutput": [0, 255],
                   "palette": "One global median-cut palette from all opaque pixels of all 48 resized frames; fixed for every frame.",
                   "dithering": False, "outline": "No morphological outline expansion; original Blender silhouette retained.",
                   "perFrameRecentering": False},
        "palette": colors, "animations": {}, "errors": [], "warnings": [],
    }
    for row, name in enumerate(NAMES):
        stats = []
        for index, frame in enumerate(frames[name]):
            data = frame_stats(frame)
            data["frame"] = index
            data["changedPixelsFromPrevious"] = changed_pixels(frames[name][(index - 1) % FRAME_COUNT], frame)
            stats.append(data)
            sheet.paste(frame, (index * SIZE[0], row * SIZE[1]))
            if not data["opaquePixels"] or not data["transparentPixels"] or data["touchesFrameBorder"] or data["intermediateAlphaPixels"]:
                evidence["errors"].append(f"{name}/{index:02d}: transparency or framing validation failed.")
            elif min(data["transparentMarginsLTRB"]) < 2:
                evidence["warnings"].append(f"{name}/{index:02d}: only one transparent pixel to a border.")
        unique = len({frame["pixelSha256"] for frame in stats})
        if unique < 2:
            evidence["errors"].append(f"{name}: no visible pixel animation.")
        evidence["animations"][name] = {
            "frames": stats, "uniqueFrames": unique,
            "seamChangedPixelsLastToFirst": stats[0]["changedPixelsFromPrevious"],
            "meanAdjacentChangedPixels": round(sum(frame["changedPixelsFromPrevious"] for frame in stats) / FRAME_COUNT, 2),
            "jointsPreserved": False,
        }
    evidence["atlas"] = frame_stats(sheet)
    if evidence["atlas"]["opaqueColorCount"] > PALETTE_SIZE:
        evidence["errors"].append("Atlas exceeds the global 32-color budget.")
    qa.mkdir(parents=True, exist_ok=True)
    if evidence["errors"]:
        evidence["status"] = "failed"
        write_json(qa / "export-validation.json", evidence)
        raise ValueError("Export validation failed; candidate assets were not published. See export-validation.json.")
    output.mkdir(parents=True, exist_ok=True)
    exports.mkdir(parents=True, exist_ok=True)
    sheet.save(output / "player.png")
    with Image.open(output / "player.png") as saved:
        if saved.mode != "RGBA" or saved.size != sheet.size or saved.tobytes() != sheet.tobytes():
            raise ValueError("Saved atlas does not match the validated RGBA pixels.")
    manifest = copy.deepcopy(projection)
    manifest.update({
        "image": "player.png", "filter": "nearest", "palette": colors,
        "export": {"generator": "tools/character_pipeline/pack_foundation01.py", "source": relative(source),
                   "projectionSha256": source_evidence["projectionSha256"], "atlasSha256": sha(output / "player.png"),
                   "alphaThreshold": 128, "globalPaletteColors": len(colors), "dithering": False,
                   "runtimeStatus": "Separate Animation Lab candidate; Beta 0.4 hero remains unchanged."},
    })
    write_json(output / "manifest.json", manifest)
    for filename in ("player.png", "manifest.json"):
        if output != exports:
            shutil.copyfile(output / filename, exports / filename)
    evidence["review"] = create_reviews(qa, frames, projection)
    template = (ROOT / 'tools/character_pipeline/foundation-review.html').read_text(encoding='utf-8')
    old_meta = json.loads((ROOT / 'client/public/assets/manifest.json').read_text(encoding='utf-8-sig'))['player']
    template = template.replace('__FOUNDATION__', json.dumps(manifest)).replace('__LEGACY__', json.dumps(old_meta))
    template = template.replace('__FOUNDATION_IMAGE__', Path(os.path.relpath(output / 'player.png', qa)).as_posix())
    template = template.replace('__LEGACY_IMAGE__', Path(os.path.relpath(ROOT / 'client/public/assets/characters/player.png', qa)).as_posix())
    (qa / 'index.html').write_text(template, encoding='utf-8')
    reread = json.loads((output / "manifest.json").read_text(encoding="utf-8"))
    for name in NAMES:
        evidence["animations"][name]["jointsPreserved"] = reread["animations"][name]["joints"] == projection["animations"][name]["joints"]
        if not evidence["animations"][name]["jointsPreserved"]:
            raise ValueError(f"Joint metadata changed for {name}.")
    evidence["files"] = [{"file": relative(folder / name), "bytes": (folder / name).stat().st_size, "sha256": sha(folder / name)}
                         for folder in (output, exports) for name in ("player.png", "manifest.json")]
    evidence["status"] = "passed"
    evidence["scope"] = "Technical export validation only. Aesthetic approval and physical hardware playtests are not implied. No gameplay, server or save changes."
    write_json(qa / "export-validation.json", evidence)
    print(json.dumps({"status": "passed", "atlas": relative(output / "player.png"), "dimensions": list(sheet.size),
                      "colors": evidence["atlas"]["opaqueColorCount"], "uniqueFrames": {name: evidence["animations"][name]["uniqueFrames"] for name in NAMES},
                      "validation": relative(qa / "export-validation.json")}, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except (ValueError, OSError, KeyError) as exc:
        print(f"ART 01 packing failed: {exc}", file=sys.stderr)
        sys.exit(1)
