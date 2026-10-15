"""Pixel review of the greatsword only, with native-time Proxy04 comparison."""
import hashlib
import json
import math
from pathlib import Path

from PIL import Image, ImageDraw
from pack_foundation01 import binary_alpha, apply_palette
from pack_weapon_proxy03 import metrics, excursion

ROOT = Path(__file__).resolve().parents[2]
TEMP = ROOT / 'test-results/weapon-proxy05'
BEFORE = ROOT / 'client/public/art-review/weapon-proxy04'
OUT = ROOT / 'client/public/art-review/weapon-proxy05'
BG = '#18202b'
BASELINE_SHA = '81f04b30fdc785b618d817383a5404e9daa4a215b80566e7d47a425e774cd84a'


def speeds(points, fps, unit):
    """Finite displacement over each frame interval, located at its midpoint."""
    result = {'unit': unit, 'method': 'frame-interval displacement / dt',
              'seconds': [(i + .5) / fps for i in range(len(points) - 1)]}
    for key, name in [('gripR', 'grip'), ('weapon_tip', 'tip')]:
        result[name] = [round(math.dist(a[key], b[key]) * fps, 6)
                        for a, b in zip(points, points[1:])]
    return result


def main():
    r = json.loads((TEMP / 'greatsword.json').read_text(encoding='utf-8'))
    gate = r['clearanceAudit']
    assert gate['collisionCount'] == 0 and not gate['errors'] and gate['savedSourceReopened']
    source_gate = json.loads((TEMP / 'source-preservation-audit.json').read_text(encoding='utf-8'))
    assert source_gate['pass'] is True and not source_gate['errors'], 'Source preservation audit failed'
    assert source_gate['candidateSourceSha256'] == r['sourceSha256'], 'Source preservation audit belongs to another candidate'
    assert source_gate['baselineSourceSha256'] == BASELINE_SHA, 'Source preservation baseline is not Proxy04'
    authoring_excursion = {'samplesPerClip': 401, 'unit': 'm',
                          'method': 'Maximum grip excursion relative to chest at 401 corresponding authoring phases',
                          'before': {}, 'after': {}}
    for kind in ('attack_01', 'attack_02', 'attack_03'):
        for side in ('before', 'after'):
            measured = source_gate['handTravel'][side][kind]
            assert len(measured['worldRoute']) == 401, (kind, side, 'Expected 401 corresponding authoring samples')
            authoring_excursion[side][kind] = measured['excursionM']
        assert authoring_excursion['after'][kind] >= authoring_excursion['before'][kind] - .002, (kind, '3D authoring hand travel regressed')
    assert hashlib.sha256((ROOT / r['source']).read_bytes()).hexdigest() == r['sourceSha256'], 'Source changed after render'
    for name, sha in r['authoringSha256'].items():
        assert hashlib.sha256(Path(__file__).with_name(name).read_bytes()).hexdigest() == sha, ('Recipe changed after render', name)
    old = json.loads((BEFORE / 'manifest.json').read_text(encoding='utf-8'))
    old_audit = json.loads((BEFORE / 'validation.json').read_text(encoding='utf-8'))
    assert old_audit['sourceSha256'] == BASELINE_SHA, 'Comparison must use delivered Proxy04'
    assert {'attack_01', 'attack_02', 'attack_03'} <= r['clips'].keys()
    colors = sorted({p[:3] for c in old['clips']
                     for p in Image.open(BEFORE / c['after']['atlas']).convert('RGBA').getdata() if p[3]})
    assert len(colors) <= 32
    palette = Image.new('P', (1, 1))
    rgb = [v for c in colors for v in c]
    palette.putpalette(rgb + [0] * (768 - len(rgb)))
    data = {'title': 'NARULEM · Espadão Proxy 05', 'status': 'POLISH', 'approval': 'pending',
            'beforeSourceSha256': BASELINE_SHA, 'clips': [], 'clearance': gate}
    audit = {'frames': 0, 'paletteColors': len(colors), 'maxGripErrorM': 0,
             'sourceSha256': r['sourceSha256'], 'source': r['source'], 'clearance': gate,
             'authoringSha256': r['authoringSha256'], 'beforeSourceSha256': BASELINE_SHA,
             'sourcePreservationGate': {'pass': True, 'candidateSourceSha256': source_gate['candidateSourceSha256'],
                                        'baselineSourceSha256': source_gate['baselineSourceSha256']},
             'excursionAuthoring401Samples': authoring_excursion,
             'pixelAtlasSha256': {}, 'comparison': {}, 'speedMeasurement':
             'Review curves use projected px/s, identical fixed camera. 3D speeds are m/s. Neither measures mass or force.'}
    OUT.mkdir(parents=True, exist_ok=True)
    for kind, c in r['clips'].items():
        assert c['rendered'], kind
        n = c['frames']
        assert n >= 2 and c['fps'] > 0 and len(c['poses']) == n, kind
        pixels = []
        sheet = Image.new('RGBA', (1152, 128 * math.ceil(n / 8)))
        for i in range(n):
            raw = Image.open(TEMP / 'raw' / kind / f'{i:02d}.png').convert('RGBA')
            pix = apply_palette(binary_alpha(raw.resize((144, 128), Image.Resampling.NEAREST)), palette)
            box = pix.getbbox()
            assert box and min(box[:2]) > 0 and box[2] < 144 and box[3] < 128, (kind, i, 'clipping', box)
            assert set(pix.getchannel('A').getdata()) <= {0, 255}
            assert {p[:3] for p in pix.getdata() if p[3]} <= set(colors)
            pixels.append(pix)
            sheet.paste(pix, (i % 8 * 144, i // 8 * 128))
        sheet.save(OUT / (kind + '.png'))
        previous = next(e['after'] for e in old['clips'] if e['name'] == kind)
        assert hashlib.sha256((BEFORE / previous['atlas']).read_bytes()).hexdigest() == old_audit['pixelAtlasSha256'][kind]
        before = {**previous, 'atlas': '../weapon-proxy04/' + previous['atlas'],
                  'board': '../weapon-proxy04/' + kind + '-poses.png'}
        after = {'name': kind, 'atlas': kind + '.png', 'board': kind + '-poses.png',
                 'cols': 8, 'offsetRow': 0, 'frames': n, 'fps': c['fps'], 'loop': c['loop'],
                 'joints': [p['joints'] for p in c['poses']],
                 'elbowDegrees': [p['elbowDegrees'] for p in c['poses']]}
        before['speed'] = speeds(before['joints'], before['fps'], 'px/s')
        after['speed'] = speeds(after['joints'], after['fps'], 'px/s')
        relative = [[p['world']['gripR'][j] - p['world']['chest'][j] for j in range(3)] for p in c['poses']]
        previous_metrics = old_audit['comparison'][kind]
        comparison = {'before': metrics(before['joints']), 'after': metrics(after['joints']),
                      'handTravelMeasurement': 'Descriptive integer export frames; different frame counts and retiming can miss maxima. Acceptance uses excursionAuthoring401Samples.',
                      'beforeHandVsChestTravelM': previous_metrics['handVsChestTravelM'],
                      'handVsChestTravelM': excursion(relative),
                      'handVsChestPathLengthM': sum(math.dist(a, b) for a, b in zip(relative, relative[1:])),
                      'gripWorldRangesM': {axis: max(p['world']['gripR'][j] for p in c['poses']) - min(p['world']['gripR'][j] for p in c['poses']) for j, axis in enumerate('XYZ')},
                      'durationBeforeS': before['frames'] / before['fps'], 'durationAfterS': n / c['fps'],
                      'maxElbowDegrees': {side: max(p['elbowDegrees'][side] for p in c['poses']) for side in ('R', 'L')},
                      'speed3DAfter': speeds([p['world'] for p in c['poses']], c['fps'], 'm/s')}
        if all('bodyAnglesDegrees' in p for p in c['poses']):
            angles = [p['bodyAnglesDegrees'] for p in c['poses']]
            after['bodyAnglesDegrees'] = angles
            comparison['bodyAngleRangesDegrees'] = {
                key: {'min': min(a[key] for a in angles), 'max': max(a[key] for a in angles)}
                for key in angles[0]
            }
            separation = [a['chestYaw'] - a['pelvisYaw'] for a in angles]
            comparison['chestMinusPelvisYawDegrees'] = {
                'min': min(separation), 'max': max(separation),
                'maxAbs': max(abs(v) for v in separation),
            }
        data['clips'].append({'name': kind, 'before': before, 'after': after, 'metrics': comparison})
        audit['comparison'][kind] = comparison
        audit['frames'] += n
        audit['maxGripErrorM'] = max(audit['maxGripErrorM'], max(p['gripErrorM'] for p in c['poses']))
        audit['pixelAtlasSha256'][kind] = hashlib.sha256((OUT / (kind + '.png')).read_bytes()).hexdigest()
        gif, durations = [], []
        for i, pix in enumerate(pixels):
            panel = Image.new('RGB', (576, 568), BG)
            d = ImageDraw.Draw(panel)
            d.text((16, 10), 'NARULEM | PROXY 05 | ' + kind, fill='white')
            d.text((16, 29), f"1x | {c['fps']} FPS | POLISH / aprovacao pendente", fill='#a8d9c7')
            large = pix.resize((576, 512), Image.Resampling.NEAREST)
            panel.paste(large, (0, 56), large)
            gif.append(panel)
            durations.append((round((i + 1) * 100 / c['fps']) - round(i * 100 / c['fps'])) * 10)
        # GIF repetition is a review convenience; the browser preserves one-shot endings.
        gif[0].save(OUT / (kind + '.gif'), save_all=True, append_images=gif[1:], duration=durations, loop=0, optimize=True)
        board = Image.new('RGB', (1152, 28 + 256 * math.ceil(n / 8)), BG)
        d = ImageDraw.Draw(board)
        d.text((10, 6), kind + ' | todos os quadros em ordem | POLISH', fill='white')
        for i, pix in enumerate(pixels):
            x, y = i % 8 * 144, 28 + i // 8 * 256
            board.paste(pix, (x, y), pix)
            d.text((x + 4, y + 2), str(i + 1), fill='white')
            evidence = Image.new('RGB', (144, 128), BG)
            evidence.paste(pix, (0, 0), pix)
            ed, joints = ImageDraw.Draw(evidence), after['joints'][i]
            for side, color in [('R', '#f4c96a'), ('L', '#8cdaed')]:
                ed.line([tuple(joints[k + side]) for k in ('shoulder', 'elbow', 'hand', 'grip')], fill=color, width=1)
            ed.line([tuple(joints[k]) for k in ('pelvis', 'chest', 'head')], fill='#d7aadf', width=1)
            board.paste(evidence, (x, y + 128))
        board.save(OUT / (kind + '-poses.png'))
    (OUT / 'manifest.json').write_text(json.dumps(data, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
    (OUT / 'validation.json').write_text(json.dumps(audit, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    template = Path(__file__).with_name('weapon-proxy05-review.html').read_text(encoding='utf-8')
    (OUT / 'index.html').write_text(template.replace('__DATA__', json.dumps(data, ensure_ascii=False).replace('<', '\\u003c')), encoding='utf-8')
    print(json.dumps({'frames': audit['frames'], 'clips': [c['name'] for c in data['clips']],
                      'sourceSha256': r['sourceSha256']}, indent=2))


if __name__ == '__main__':
    main()
