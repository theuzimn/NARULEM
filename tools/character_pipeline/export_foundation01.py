"""Export an edited ART01 .blend without rebuilding or overwriting the artist's source.

blender --background art/characters/foundation01/narulem_foundation01.blend --python tools/character_pipeline/export_foundation01.py -- --render
With no --render: verify source, regenerate actual projected joints and write validation.
--views also renders four independent model review angles (not runtime sprites).
"""
import argparse
import hashlib
import json
import sys
from pathlib import Path

import bpy
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Vector

ROOT=Path(__file__).resolve().parents[2]
OUT=ROOT/'art/characters/foundation01'
QA=ROOT/'test-results/art-foundation01'
QA.mkdir(parents=True,exist_ok=True)
p=argparse.ArgumentParser()
p.add_argument('--render',action='store_true')
p.add_argument('--views',action='store_true')
args=p.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else [])
scene=bpy.context.scene
rig=bpy.data.objects.get('NARULEM | Traveler ART01')
assert rig and rig.type=='ARMATURE','Open the ART01 source blend first.'
assert scene.camera and scene.camera.data.type=='ORTHO'
assert (scene.render.resolution_x,scene.render.resolution_y)==(256,320)
assert scene.render.film_transparent
assert scene.render.engine=='CYCLES'
meta=json.loads((OUT/'projection.json').read_text(encoding='utf-8'))
meshes=[o for o in scene.objects if o.type=='MESH']
errors=[]
for ob in meshes:
    assert any(m.type=='ARMATURE' and m.object==rig for m in ob.modifiers),ob.name
    for v in ob.data.vertices:
        groups=[g for g in v.groups if ob.vertex_groups[g.group].name in rig.pose.bones]
        if not groups or abs(sum(g.weight for g in groups)-1)>1e-5:
            errors.append('Invalid weights: '+ob.name)
            break


def joints():
    b=rig.pose.bones
    points={'pelvis':b['spine'].head,'chest':b['spine'].tail,
            'head':b['head'].head.lerp(b['head'].tail,.2/.34)}
    for s in ('L','R'):
        points.update({f'shoulder{s}':b[f'upper_arm.{s}'].head,f'elbow{s}':b[f'upper_arm.{s}'].tail,
                       f'hand{s}':b[f'forearm.{s}'].tail,f'hip{s}':b[f'thigh.{s}'].head,
                       f'knee{s}':b[f'thigh.{s}'].tail,f'foot{s}':b[f'shin.{s}'].tail})
    return {k:rig.matrix_world @ v for k,v in points.items()}


def projected():
    result={}
    for k,v in joints().items():
        uv=world_to_camera_view(scene,scene.camera,v)
        result[k]=[round(uv.x*64,3),round((1-uv.y)*80,3)]
    return result


def snapshot():
    deps=bpy.context.evaluated_depsgraph_get()
    result=[]
    for ob in meshes:
        evaluated=ob.evaluated_get(deps)
        mesh=evaluated.to_mesh()
        result.extend([tuple(evaluated.matrix_world @ v.co) for v in mesh.vertices])
        evaluated.to_mesh_clear()
    return result


actions={}
maximum_projection_error=0
for name in ('idle','walk','run'):
    action=bpy.data.actions.get('ART01_'+name)
    assert action and action.use_fake_user, name
    rig.animation_data.action=action
    scene.frame_set(1)
    first=snapshot()
    scene.frame_set(17)
    final=snapshot()
    seam=max((Vector(a)-Vector(b)).length for a,b in zip(first,final))
    assert seam<1e-5,(name,'seam',seam)
    actual=[]
    min_scale,max_scale=10,0
    for frame in range(16):
        scene.frame_set(frame+1)
        actual.append(projected())
        for bone in rig.pose.bones:
            min_scale=min(min_scale,*bone.scale)
            max_scale=max(max_scale,*bone.scale)
        for k,point in actual[-1].items():
            expected=meta['animations'][name]['joints'][frame][k]
            maximum_projection_error=max(maximum_projection_error,(Vector(point)-Vector(expected)).length)
        if args.render:
            folder=OUT/'frames'/name
            folder.mkdir(parents=True,exist_ok=True)
            scene.render.filepath=str(folder/f'{frame:02}.png')
            bpy.ops.render.render(write_still=True)
    meta['animations'][name]['joints']=actual
    actions[name]={'frames':16,'closureFrame':17,'fps':action['fps'],'evaluatedMeshSeamMaxWorld':seam,
                   'boneScaleRange':[min_scale,max_scale]}
assert not errors,errors
# Always derive the review overlay from the reopened, evaluated artist file.
meta['projectionSource']='Evaluated pose bones from reopened .blend, not the old TypeScript rig'
meta['blendSha256']=hashlib.sha256(Path(bpy.data.filepath).read_bytes()).hexdigest()
(OUT/'projection.json').write_text(json.dumps(meta,indent=2),encoding='utf-8')
evidence={'status':'passed','blender':bpy.app.version_string,'openedBlend':Path(bpy.data.filepath).name,
          'blendSha256':meta['blendSha256'],'bones':len(rig.data.bones),'meshObjects':len(meshes),
          'vertices':sum(len(o.data.vertices) for o in meshes),'actions':actions,
          'projectionErrorBeforeRefreshPx':maximum_projection_error,'weightErrors':errors,
          'camera':'orthographic','sourceResolution':[256,320],
          'renderedFromReopenedBlend':args.render,'viewsRendered':args.views}
(QA/'blender-validation.json').write_text(json.dumps(evidence,indent=2),encoding='utf-8')
if args.views:
    rig.animation_data.action=bpy.data.actions['ART01_idle']
    scene.frame_set(1)
    scene.render.resolution_x,scene.render.resolution_y=512,640
    cam=scene.camera
    target=Vector((0,0,1.07))
    for name,location in [('three-quarter',(6,-8,2.4)),('profile',(0,-8,1.07)),('front',(8,0,1.07)),('back',(-8,0,1.07))]:
        cam.location=location
        cam.rotation_euler=(target-cam.location).to_track_quat('-Z','Y').to_euler()
        scene.render.filepath=str(QA/f'model-{name}.png')
        bpy.ops.render.render(write_still=True)
print('ART01_VALIDATION',json.dumps(evidence),flush=True)
