"""Pack saved-source Blender renders into the isolated Hero Foundation 02 review.

No modelling, pose changes, gameplay promotion or per-frame recentering occurs here.
Input contract: test-results/hero-foundation02/build.json and renders/{views,poses,details,idle}.
"""
from __future__ import annotations

import hashlib
import json
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont
from pack_foundation01 import binary_alpha, make_palette, apply_palette, frame_stats

ROOT = Path(__file__).resolve().parents[2]
TEMP = ROOT / 'test-results/hero-foundation02'
OUT = ROOT / 'client/public/art-review/hero-foundation02'
BASES = ('male', 'female')
VIEWS = ('front', 'threequarter', 'side', 'back')
POSES = ('arms_up', 'cross_front', 'lateral', 'counter_twist', 'forward_bend', 'low_stance', 'wide_step', 'greatsword_load', 'diagonal_guard', 'follow_through')
DETAILS = ('head', 'shoulder', 'torso', 'hand', 'pelvis', 'leg')
SIZES = {'current': (64, 80), 'coarse': (56, 70)}
BG = '#18272c'
INK = '#eee7db'
MUTED = '#afbab9'
FONT_PATH = ROOT / 'client/public/assets/fonts/AlegreyaSans-Regular.ttf'
FONT = ImageFont.truetype(str(FONT_PATH), 23)
SMALL = ImageFont.truetype(str(FONT_PATH), 17)
POSE_LABELS = dict(zip(POSES, ('Braços elevados', 'Braços à frente', 'Extensão lateral', 'Torção oposta', 'Inclinação', 'Base baixa', 'Passo largo', 'Carga do espadão', 'Guarda diagonal', 'Follow-through')))


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def write_json(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8', newline='\n')


def raw_image(relative, dimensions, full_body=True):
    path = TEMP / 'renders' / relative
    with Image.open(path) as opened:
        image = opened.convert('RGBA')
    assert image.size == dimensions, (relative, image.size, dimensions)
    bounds = image.getchannel('A').getbbox()
    assert bounds, (relative, 'Empty render')
    if full_body:
        assert min(bounds[0], bounds[1], image.width-bounds[2], image.height-bounds[3]) > 0, (relative, 'Clipped render')
    return image


def save_asset(image, relative):
    path = OUT / relative
    path.parent.mkdir(parents=True, exist_ok=True)
    image.save(path, optimize=True)
    return relative


def background(image, size):
    result = Image.new('RGBA', size, BG)
    result.alpha_composite(image.resize(size, Image.Resampling.NEAREST))
    return result.convert('RGB')


def main():
    build_path = TEMP / 'build.json'
    build = json.loads(build_path.read_text(encoding='utf-8-sig'))
    source = build['source']
    source_hash = sha(ROOT / source)
    assert source_hash == build['sourceSha256'], 'Editable source changed after rendering.'
    assert build['validation']['status'] == 'PASS', 'Source deformation validation must pass before packaging.'
    assert build['validation']['sourceSha256'] == source_hash, 'Deformation report belongs to a different source.'
    OUT.mkdir(parents=True, exist_ok=True)
    raw, pixels, raw_hashes = {}, {}, {}
    for subject in (*BASES, 'foundation01'):
        for view in VIEWS:
            name = f'views/{subject}-{view}.png'
            raw[name] = raw_image(name, (512, 640))
    for base in BASES:
        for pose in POSES:
            for view in VIEWS:
                name = f'poses/{base}-{pose}-{view}.png'
                raw[name] = raw_image(name, (320, 400))
        for detail in DETAILS:
            name = f'details/{base}-{detail}.png'
            raw[name] = raw_image(name, (384, 384), full_body=False)
        for clip in ('idle','weight_study'):
            for frame in range(24):
                name = f'{clip}/{base}/{frame:03d}.png'
                raw[name] = raw_image(name, (256, 320))
    for name, image in raw.items():
        raw_hashes[name] = sha(TEMP / 'renders' / name)
        if name.startswith('details/'):
            continue
        for kind, size in SIZES.items():
            pixels[name, kind] = binary_alpha(image.resize(size, Image.Resampling.NEAREST))
    palette, colors = make_palette([image for (name, _), image in pixels.items() if 'foundation01' not in name], 32)
    old_palette, old_colors = make_palette([image for (name, _), image in pixels.items() if 'foundation01' in name], 32)
    for key in pixels:
        pixels[key] = apply_palette(pixels[key], old_palette if 'foundation01' in key[0] else palette)
    manifest = {
        'title': 'NARULEM · Hero Foundation 02', 'status': 'POLISH', 'approval': 'pending',
        'source': source, 'sourceSha256': source_hash, 'bases': list(BASES),
        'palette': colors, 'historicalPalette': old_colors,
        'sizes': {kind: list(size) for kind, size in SIZES.items()},
        'views': {}, 'poses': {}, 'details': {}, 'idle': {}, 'weight_study': {}, 'poseLabels': POSE_LABELS,
        'sourceBuildSha256': sha(build_path),
        'limits': build.get('limits', [
            'Candidata de autoria visual: não substitui o personagem do runtime.',
            'Idle, estudo original de compressão/recovery e dez poses estáticas avaliam a fundação; não são ataques finais.',
            'Deformação é revisada também no render 3D, antes da redução. Pixelização não valida colisões.',
            'Foundation 01 é a fonte histórica vestida. Foundation 02 usa material neutro, sem roupa ou cabelo final.'
        ])
    }
    stats = {}
    for name, image in raw.items():
        if name.startswith(('idle/','weight_study/')):
            continue
        group, stem = name.split('/')
        stem = stem.removesuffix('.png')
        entry = {'raw': save_asset(image, f'raw/{name}')}
        if group != 'details':
            for kind in SIZES:
                pixel = pixels[name, kind]
                filename = save_asset(pixel, f'{kind}/{name}')
                entry[kind] = filename
                stats[filename] = frame_stats(pixel)
                assert stats[filename]['opaquePixels'] > 40 and not stats[filename]['touchesFrameBorder'], filename
        manifest[group][stem] = entry
    for base in BASES:
        for clip in ('idle','weight_study'):
            manifest[clip][base] = {'frames': 24, 'fps': 12, 'columns': 8, 'loop': True, 'atlases': {}}
            for kind, size in {'raw': (256, 320), **SIZES}.items():
                atlas = Image.new('RGBA', (size[0]*8, size[1]*3))
                for frame in range(24):
                    name = f'{clip}/{base}/{frame:03d}.png'
                    image = raw[name] if kind == 'raw' else pixels[name, kind]
                    atlas.paste(image, (frame % 8 * size[0], frame // 8 * size[1]))
                    if kind != 'raw':
                        stats[f'{clip}/{base}/{kind}/{frame:03d}'] = frame_stats(image)
                        assert not stats[f'{clip}/{base}/{kind}/{frame:03d}']['touchesFrameBorder']
                manifest[clip][base]['atlases'][kind] = {
                    'path': save_asset(atlas, f'atlases/{clip}-{base}-{kind}.png'), 'size': list(size)
                }
        # Ten poses in 3/4, with source render and the two controlled reductions.
        board = Image.new('RGB', (1020, 5*258+68), BG)
        draw = ImageDraw.Draw(board)
        draw.text((20, 17), ('Base masculina' if base == 'male' else 'Base feminina')+' · dez testes de deformação', font=FONT, fill=INK)
        for i, pose in enumerate(POSES):
            x, y = i % 2 * 510 + 12, i // 2 * 258 + 62
            draw.text((x+5, y), f'{i+1:02d} / {POSE_LABELS[pose]}', font=SMALL, fill=INK)
            name = f'poses/{base}-{pose}-threequarter.png'
            for j, kind in enumerate(('raw', 'current', 'coarse')):
                image = raw[name] if kind == 'raw' else pixels[name, kind]
                board.paste(background(image, (152, 190)), (x+j*164, y+26))
                draw.text((x+j*164+5, y+219), {'raw':'3D', 'current':'64 × 80', 'coarse':'56 × 70'}[kind], font=SMALL, fill=MUTED)
        save_asset(board, f'{base}-deformation-board.png')

    # Matched apparent dimensions, without stretching proportions, per rendered camera.
    lineup = Image.new('RGB', (960, 562), BG)
    draw = ImageDraw.Draw(lineup)
    draw.text((18, 16), 'NARULEM / Hero Foundation 02 · aprovação estética pendente', font=FONT, fill=INK)
    for i, subject in enumerate(('foundation01', 'male', 'female')):
        name = f'views/{subject}-threequarter.png'
        lineup.paste(background(raw[name], (256, 320)), (i*320+32, 57))
        draw.text((i*320+32, 390), {'foundation01':'Foundation 01 · histórica vestida', 'male':'Foundation 02 · masculina', 'female':'Foundation 02 · feminina'}[subject], font=SMALL, fill=INK)
        for kind, offset in (('current', 83), ('coarse', 183)):
            lineup.paste(background(pixels[name, kind], SIZES[kind]), (i*320+offset, 430))
            draw.text((i*320+offset, 522), '64 × 80' if kind == 'current' else '56 × 70', font=SMALL, fill=MUTED)
    save_asset(lineup, 'comparison.png')
    frames = []
    for frame in range(24):
        image = Image.new('RGB', (660, 442), BG)
        draw = ImageDraw.Draw(image)
        draw.text((18, 15), 'Hero Foundation 02 · bases neutras / pixel 64 × 80', font=FONT, fill=INK)
        for i, base in enumerate(BASES):
            image.paste(background(pixels[f'idle/{base}/{frame:03d}.png', 'current'], (256, 320)), (36+i*330, 66))
            draw.text((36+i*330, 398), 'Masculina · idle 12 fps' if base == 'male' else 'Feminina · idle 12 fps', font=SMALL, fill=MUTED)
        frames.append(image)
    durations = [10*(round((i+1)*100/12)-round(i*100/12)) for i in range(24)]
    frames[0].save(OUT/'comparison-idle.gif', save_all=True, append_images=frames[1:], duration=durations, loop=0, disposal=2, optimize=False)
    with Image.open(OUT/'comparison-idle.gif') as gif:
        assert gif.n_frames == 24
        total = 0
        for i in range(gif.n_frames):
            gif.seek(i)
            total += gif.info['duration']
        assert total == 2000, total
    board = Image.new('RGB',(1200,660),BG)
    draw=ImageDraw.Draw(board)
    draw.text((20,12),'Estudo original / compressão, extensão e recuperação / 3D',font=FONT,fill=INK)
    for row,base in enumerate(BASES):
        for col,frame in enumerate(range(0,24,3)):
            img=raw[f'weight_study/{base}/{frame:03d}.png']
            board.paste(background(img,(144,240)),(col*150,55+row*300))
            draw.text((col*150+8,300+row*300),f'{base} / {frame+1:02d}',font=SMALL,fill=MUTED)
    save_asset(board,'weight-study-board.png')
    write_json(OUT/'manifest.json', manifest)
    template = (ROOT/'tools/character_pipeline/hero-foundation02-review.html').read_text(encoding='utf-8')
    (OUT/'index.html').write_text(template.replace('__HERO_MANIFEST__', json.dumps(manifest, ensure_ascii=False)), encoding='utf-8', newline='\n')
    deliverables={'comparison.png','comparison-idle.gif','weight-study-board.png','male-deformation-board.png','female-deformation-board.png','index.html'}
    for group in ('views','poses','details'):
        for entry in manifest[group].values():deliverables.update(entry.values())
    for clip in ('idle','weight_study'):
        for entry in manifest[clip].values():deliverables.update(a['path'] for a in entry['atlases'].values())
    audit = {'source': source, 'sourceSha256': source_hash, 'sourceBuildSha256': sha(build_path),
             'renderCount': len(raw), 'idleFrames': 48, 'weightStudyFrames': 48, 'poses': 80, 'views': 12, 'details': 12,
             'pixelSizes': manifest['sizes'], 'paletteColors': len(colors), 'historicalPaletteColors': len(old_colors),
             'alpha': 'binary', 'resampling': 'nearest', 'dithering': False, 'recentered': False,
             'coarserReduction': .125, 'sharedPaletteAcross02': True, 'gifDurationMs': total,
             'sourceDeformationValidation': {'status': build['validation']['status'], 'sourceSha256': build['validation']['sourceSha256']},
             'rawFrameSha256': raw_hashes, 'frameStats': stats,
             'assetSha256': {name: sha(OUT/name) for name in sorted(deliverables)}}
    write_json(OUT/'export-validation.json', audit)
    print(json.dumps({'renders': len(raw), 'idleFrames': 48, 'weightStudyFrames': 48, 'poses': 80, 'paletteColors': len(colors), 'output': OUT.relative_to(ROOT).as_posix()}))


if __name__ == '__main__':
    main()
