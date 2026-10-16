"""Package genuine Blender renders as an isolated, reproducible NPC art review.

Input: test-results/npc-modular01/build.json and renders/{npc}/{clip}/000.png.
No gameplay assets are changed. Run only after the Blender export has finished.
"""
from __future__ import annotations

import hashlib
import json
import math
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont
from pack_foundation01 import binary_alpha, make_palette, apply_palette, frame_stats

ROOT = Path(__file__).resolve().parents[2]
TEMP = ROOT / 'test-results/npc-modular01'
OUT = ROOT / 'client/public/art-review/npc-modular01'
SIZE = (96, 128)
RAW_SIZE = (192, 256)
VIEWS = ('front', 'threequarter', 'side', 'back')
REQUIRED = ('blacksmith', 'merchant', 'guard', 'farmer', 'traveler', 'civilian')
CLIP_LABELS = {'idle': 'Presença / idle', 'gesture': 'Gesto de conversa', 'walk': 'Caminhada'}
BG = '#172b32'
INK = '#e9e5d9'
MUTED = '#a6b9b9'
FONT_PATH = ROOT / 'client/public/assets/fonts/AlegreyaSans-Regular.ttf'
FONT = ImageFont.truetype(str(FONT_PATH), size=18)
SMALL = ImageFont.truetype(str(FONT_PATH), size=14)


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def write_json(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')


def module_ids(npc):
    result = []
    for value in npc['modules'].values():
        result.extend(value if isinstance(value, list) else [value])
    return [item for item in result if item and item != 'none']


def copy_png(source, target):
    with Image.open(source) as image:
        image = image.convert('RGBA')
        assert image.getchannel('A').getbbox(), (source, 'Empty render.')
        if source.parent.name == 'stills':
            assert image.size == (384, 512), (source, image.size)
        image.save(target, optimize=True)
    return target.relative_to(OUT).as_posix()


def composite(frame, scale=1):
    canvas = Image.new('RGBA', (SIZE[0] * scale, SIZE[1] * scale), BG)
    canvas.alpha_composite(frame.resize(canvas.size, Image.Resampling.NEAREST))
    return canvas.convert('RGB')


def save_gif(frames, fps, path):
    # GIF supports centiseconds: alternating durations preserve total native time.
    duration = [10 * (round((i + 1) * 100 / fps) - round(i * 100 / fps)) for i in range(len(frames))]
    frames[0].save(path, save_all=True, append_images=frames[1:], duration=duration,
                   loop=0, disposal=2, optimize=False)


def board(frames, label, path):
    cols, cell_w, cell_h = 8, 108, 150
    canvas = Image.new('RGB', (cols * cell_w + 24, math.ceil(len(frames) / cols) * cell_h + 56), BG)
    draw = ImageDraw.Draw(canvas)
    draw.text((16, 14), label, font=FONT, fill=INK)
    for i, frame in enumerate(frames):
        x, y = 12 + i % cols * cell_w, 46 + i // cols * cell_h
        canvas.paste(composite(frame), (x + 6, y))
        draw.text((x + 8, y + 130), f'{i + 1:02d}', font=SMALL, fill=MUTED)
    canvas.save(path, optimize=True)


def main():
    build = json.loads((TEMP / 'build.json').read_text(encoding='utf-8-sig'))
    npcs = build['npcs']
    assert [n['id'] for n in npcs] == list(REQUIRED), 'Expected the six agreed NPC combinations, in order.'
    clips = build['clips']
    if isinstance(clips, dict):
        clips = [{'id': key, **value} for key, value in clips.items()]
    clips = [c for c in clips if c['id'] in CLIP_LABELS]
    assert {c['id'] for c in clips} == set(CLIP_LABELS)
    assert all(c['frames'] == 24 and c['fps'] == (24 if c['id'] == 'walk' else 12) for c in clips)
    source = build.get('source')
    if source:
        assert (ROOT / source).is_file(), 'Missing editable source.'
        if build.get('sourceSha256'):
            assert sha(ROOT / source) == build['sourceSha256'], 'Source changed after render.'

    frames = {}
    raw_hashes = {}
    for npc in npcs:
        for clip in clips:
            key = (npc['id'], clip['id'])
            frames[key] = []
            for i in range(clip['frames']):
                path = TEMP / 'renders' / npc['id'] / clip['id'] / f'{i:03d}.png'
                with Image.open(path) as raw:
                    assert raw.size == RAW_SIZE, (path, raw.size)
                    frame = binary_alpha(raw.convert('RGBA').resize(SIZE, Image.Resampling.NEAREST))
                stats = frame_stats(frame)
                assert stats['opaquePixels'] > 200 and not stats['touchesFrameBorder'], (key, i, stats)
                frames[key].append(frame)
                raw_hashes[path.relative_to(TEMP).as_posix()] = sha(path)
    palette, colors = make_palette([f for group in frames.values() for f in group], 64)
    OUT.mkdir(parents=True, exist_ok=True)
    for folder in ('stills', 'modules', 'atlases', 'boards'):
        (OUT / folder).mkdir(exist_ok=True)
    manifest = {'title': 'NARULEM · NPCs modulares 01', 'status': 'POLISH', 'approval': 'pending',
                'frameWidth': SIZE[0], 'frameHeight': SIZE[1], 'columns': 8,
                'palette': colors, 'clips': clips, 'npcs': [], 'bases': [], 'modules': [],
                'source': source, 'sourceSha256': build.get('sourceSha256'),
                'shared': {'rig': build.get('rig', 'Rig humano compartilhado'),
                           'bones': build.get('bones'), 'sockets': build.get('sockets', [])},
                'library': build.get('library', [c['id'] for c in clips]),
                'limits': build.get('limits', [
                    'Protótipo modular: pesos, matrizes, escala, fechamento dos ciclos e apoio foram medidos; não é uma prova contínua de auto-colisão de toda a roupa.',
                    'Máscaras internas de oclusão ocultam o corpo coberto pela roupa. Membros expostos continuam sendo geometria real ponderada.',
                    'Cabelo e roupas usam ossos auxiliares compartilhados; sem simulação física de tecido ou rig facial.',
                    'Rig próprio deste piloto, sem retarget ou substituição do personagem jogável.'
                ])}
    audit = {'frames': 0, 'paletteColors': len(colors), 'rawSize': list(RAW_SIZE),
             'pixelSize': list(SIZE), 'source': source, 'sourceSha256': build.get('sourceSha256'),
             'alpha': 'binary', 'resampling': 'nearest', 'dithering': False,
             'sourceBuildSha256': sha(TEMP / 'build.json'), 'rawFrameSha256': raw_hashes,
             'atlases': {}, 'frameStats': {}, 'transparentBorders': True}
    for npc in npcs:
        item = {**npc, 'clips': {}, 'stills': {}}
        for clip in clips:
            key = (npc['id'], clip['id'])
            pixels = [apply_palette(frame, palette) for frame in frames[key]]
            frames[key] = pixels
            filename = f"{npc['id']}-{clip['id']}"
            atlas = Image.new('RGBA', (SIZE[0] * 8, SIZE[1] * math.ceil(len(pixels) / 8)))
            stats = []
            for i, pixel in enumerate(pixels):
                atlas.paste(pixel, (i % 8 * SIZE[0], i // 8 * SIZE[1]))
                stats.append(frame_stats(pixel))
            atlas_path = OUT / 'atlases' / f'{filename}.png'
            atlas.save(atlas_path, optimize=True)
            board_path = OUT / 'boards' / f'{filename}.png'
            board(pixels, npc['name'] + ' · ' + CLIP_LABELS[clip['id']], board_path)
            gif_path = OUT / f'{filename}.gif'
            save_gif([composite(frame, 2) for frame in pixels], clip['fps'], gif_path)
            item['clips'][clip['id']] = {**clip, 'atlas': atlas_path.relative_to(OUT).as_posix(),
                                        'board': board_path.relative_to(OUT).as_posix(),
                                        'gif': gif_path.name, 'loop': True}
            audit['frames'] += len(pixels)
            audit['atlases'][filename] = {'sha256': sha(atlas_path), 'path': item['clips'][clip['id']]['atlas'],
                                         'frames': len(pixels), 'fps': clip['fps']}
            audit['frameStats'][filename] = stats
        for view in VIEWS:
            name = f"{npc['id']}-{view}.png"
            item['stills'][view] = copy_png(TEMP / 'renders/stills' / name, OUT / 'stills' / name)
        manifest['npcs'].append(item)
    for base in build.get('bases', [{'id': 'base_male', 'name': 'Base masculina'},
                                   {'id': 'base_female', 'name': 'Base feminina'}]):
        if isinstance(base, str):
            base = {'id': base, 'name': base}
        item = {**base, 'stills': {}}
        for view in VIEWS:
            name = f"{base['id']}-{view}.png"
            item['stills'][view] = copy_png(TEMP / 'renders/stills' / name, OUT / 'stills' / name)
        manifest['bases'].append(item)
    module_definitions = build['modules']
    if isinstance(module_definitions, dict):
        module_definitions = [{'id': key, **value} for key, value in module_definitions.items()]
    known_modules = {m['id'] for m in module_definitions}
    for npc in npcs:
        assert set(module_ids(npc)) <= known_modules, (npc['id'], 'Unknown module.')
    for module in module_definitions:
        name = module['id'] + '.png'
        item = {**module, 'usedBy': [n['id'] for n in npcs if module['id'] in module_ids(n)]}
        item['image'] = copy_png(TEMP / 'renders/modules' / name, OUT / 'modules' / name)
        manifest['modules'].append(item)

    for clip in clips:
        comparison_frames = []
        for frame_index in range(clip['frames']):
            canvas = Image.new('RGB', (6 * 192 + 32, 330), BG)
            draw = ImageDraw.Draw(canvas)
            draw.text((22, 16), 'NARULEM / NPC MODULAR 01 · ' + CLIP_LABELS[clip['id']], font=FONT, fill=INK)
            for index, npc in enumerate(npcs):
                x = 16 + index * 192
                canvas.paste(composite(frames[(npc['id'], clip['id'])][frame_index], 2), (x, 46))
                draw.text((x + 12, 306), npc['name'], font=FONT, fill=INK)
            comparison_frames.append(canvas)
        save_gif(comparison_frames, clip['fps'], OUT / f"comparison-{clip['id']}.gif")
        if clip['id'] == 'idle':
            comparison_frames[0].save(OUT / 'comparison.png', optimize=True)
    audit['assetSha256'] = {p.relative_to(OUT).as_posix(): sha(p) for p in OUT.rglob('*')
                          if p.suffix.lower() in ('.png', '.gif')}
    write_json(OUT / 'manifest.json', manifest)
    write_json(OUT / 'export-validation.json', audit)
    html = Path(__file__).with_name('npc-modular01-review.html').read_text(encoding='utf-8')
    assert '__NPC_MANIFEST__' in html
    (OUT / 'index.html').write_text(html.replace('__NPC_MANIFEST__', json.dumps(manifest, ensure_ascii=False).replace('</', '<\\/')), encoding='utf-8')
    print(json.dumps({'frames': audit['frames'], 'npcs': len(npcs), 'modules': len(manifest['modules']),
                      'palette': len(colors), 'output': str(OUT)}, ensure_ascii=False))


if __name__ == '__main__':
    main()
