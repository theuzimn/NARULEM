"""Pack reviewed Blender render output into runtime-shaped sheets, without overwriting runtime.
python tools/character_pipeline/pack_sheets.py --source work/blender --out work/blender/packed
Requires Pillow. Inspect both layers and hand anchors before copying anything into assets.
"""
from pathlib import Path
import argparse
import json
from PIL import Image
p = argparse.ArgumentParser()
p.add_argument('--source', default='work/blender')
p.add_argument('--out', default='work/blender/packed')
args = p.parse_args()
root = Path(__file__).resolve().parents[2]
manifest = json.loads((root/'client/public/assets/manifest.json').read_text(encoding='utf-8'))
animations = manifest['player']['animations']
source, output = root/args.source, root/args.out
output.mkdir(parents=True, exist_ok=True)
for layer in ('albedo', 'normal'):
    sheet = Image.new('RGBA', (512, len(animations)*80))
    for name, data in animations.items():
        for frame in range(8):
            path = source/'frames'/layer/name/f"{min(frame,data['frames']-1):02d}.png"
            with Image.open(path) as original:
                image = original.convert('RGBA').resize((64,80), Image.Resampling.NEAREST)
                if layer == 'albedo':
                    image = image.quantize(colors=32, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE).convert('RGBA')
                sheet.paste(image, (frame*64,data['row']*80))
    sheet.save(output/f'player-{layer}.png')
(output/'manifest.json').write_text(json.dumps(manifest, indent=2), encoding='utf-8')
print(f'Wrote candidate sheets to {output}; runtime files were not changed.')
