"""Export the edited motion-v2 source without rebuilding or saving over it.

blender --background art/characters/motion-v2/narulem_motion_v2.blend --python tools/character_pipeline/export_motion_v2.py -- --render
The manifest supplies the clip list/timing; pose evaluation always uses the opened .blend.
"""
import argparse
import hashlib
import json
import sys
from pathlib import Path
import bpy
from bpy_extras.object_utils import world_to_camera_view

ROOT=Path(__file__).resolve().parents[2]
OUT=ROOT/'art/characters/motion-v2'
p=argparse.ArgumentParser(description=__doc__)
p.add_argument('--render',action='store_true')
p.add_argument('--only',default='all')
p.add_argument('--source',default='art/characters/motion-v2/narulem_motion_v2.blend')
args=p.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else [])
source=Path(bpy.data.filepath)
expected=ROOT/args.source
assert source.is_file() and source.resolve()==expected.resolve(), 'Open the requested versioned artist source first.'
OUT=expected.parent
original=hashlib.sha256(source.read_bytes()).hexdigest()
scene=bpy.context.scene
rig=bpy.data.objects['NARULEM | Traveler ART01']
assert scene.camera.data.type=='ORTHO' and scene.render.film_transparent
assert (scene.render.resolution_x,scene.render.resolution_y)==(256,320)
meta=json.loads((OUT/'manifest-source.json').read_text(encoding='utf-8'))
for name,clip in meta['animations'].items():
    action=bpy.data.actions[name]
    assert action['library_id']==name
    assert action['frames']==clip['frames'] and action['fps']==clip['fps']
    assert action['loop']==clip['loop'] and action['status']==clip['status']
    rig.animation_data.action=action
    clip['joints']=[]
    for index in range(clip['frames']):
        scene.frame_set(index+1)
        b=rig.pose.bones
        points={'pelvis':b['spine_lower'].head,'lumbar':b['spine_lower'].tail,'chest':b['spine_upper'].tail,
                'neck':b['head'].head,'head':b['head'].head.lerp(b['head'].tail,.2/.34)}
        for side in ('L','R'):
            points.update({f'shoulder{side}':b[f'upper_arm.{side}'].head,f'elbow{side}':b[f'upper_arm.{side}'].tail,
                           f'hand{side}':b[f'forearm.{side}'].tail,f'hip{side}':b[f'thigh.{side}'].head,
                           f'knee{side}':b[f'thigh.{side}'].tail,f'foot{side}':b[f'shin.{side}'].tail,
                           f'scarf{side}':b[f'scarf_b.{side}'].tail})
        projected={}
        for name_point,point in points.items():
            uv=world_to_camera_view(scene,scene.camera,rig.matrix_world @ point)
            projected[name_point]=[round(uv.x*64,3),round((1-uv.y)*80,3)]
        clip['joints'].append(projected)
        if args.render and args.only in ('all',name):
            folder=OUT/'frames'/name
            folder.mkdir(parents=True,exist_ok=True)
            scene.render.filepath=str(folder/f'{index:02d}.png')
            bpy.ops.render.render(write_still=True)
meta['provenance'].update(sourceSha256=original,exporter='tools/character_pipeline/export_motion_v2.py',blender=bpy.app.version_string)
assert hashlib.sha256(source.read_bytes()).hexdigest()==original,'Artist source changed.'
(OUT/'manifest-source.json').write_text(json.dumps(meta,indent=2),encoding='utf-8')
print('MOTION_V2_EXPORTED',len(meta['animations']),'actions; source preserved',flush=True)
