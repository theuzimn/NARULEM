"""Original athletic run refinement from the reference study; preserves v3.

blender --background --python tools/character_pipeline/motion_v4.py -- --render
Authoring recipe only: runtime gameplay never evaluates this code.
"""
import argparse
import hashlib
import json
import math
import sys
from pathlib import Path
import bpy
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Matrix

ROOT=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(Path(__file__).resolve().parent))
import motion_rig as rigging

SOURCE=ROOT/'art/characters/motion-v3/narulem_motion_v3.blend'
OUT=ROOT/'art/characters/motion-v4'
OUT.mkdir(parents=True,exist_ok=True)
p=argparse.ArgumentParser()
p.add_argument('--render',action='store_true')
args=p.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else [])
source_sha=hashlib.sha256(SOURCE.read_bytes()).hexdigest()
bpy.ops.wm.open_mainfile(filepath=str(SOURCE))
scene=bpy.context.scene
rig=bpy.data.objects['NARULEM | Traveler ART01']
rig.animation_data.action=None
for bone in rig.pose.bones:bone.matrix_basis=Matrix.Identity(4)
rigging.bind(rig)
keys=rigging.keys
PI=math.pi


def foot(t):
    # Original contact / drive / heel recovery / knee lead. Keep a stable pivot.
    # Ground travel lasts longer than v3; the airborne recovery remains compact.
    return keys([(0,[.28,.12,0]),(.12,[-.08,.12,0]),(.28,[-.40,.14,-.12]),
                 (.36,[-.47,.29,-.60]),(.48,[-.28,.65,-.92]),
                 (.60,[.12,.61,-.62]),(.76,[.36,.37,-.16]),
                 (.90,[.33,.19,.03]),(1,[.28,.12,0])],t%1)


def heroic_run(t):
    phase=2*PI*t
    # An aligned lumbar/thoracic line: mild whole-body lean, open chest, high hip.
    # Brief absorption gives way to a high hip; the thorax remains open.
    height=keys([(0,.97),(.18,.942),(.48,.982),(.72,1.012),(1,.97)],(2*t)%1)
    lean=keys([(0,11),(.18,13),(.48,11),(.74,9),(1,11)],(2*t)%1)
    arms=[]
    for offset in (0,.5):
        q=(t+offset)%1
        swing=keys([(0,-47),(.22,-14),(.5,37),(.76,-3),(1,-47)],q)
        bend=keys([(0,67),(.22,81),(.5,94),(.76,83),(1,67)],q)
        arms.append([swing,bend])
    pose=rigging.base_pose(t)
    pose.update(pelvis=[.012+.012*math.sin(2*phase-.25),.010*math.sin(phase),height],
                lower=lean,upper=lean-2,head=-1.5+1.2*math.sin(2*phase-.65),
                hipYaw=-6.5*math.cos(phase),chestYaw=8*math.cos(phase-.24),
                feet=[foot(t),foot(t+.5)],arms=arms,
                scarf=31+5*math.sin(2*phase-1.05),cloth=-6+5*math.sin(2*phase-1.2),
                hair=-5+4*math.sin(2*phase-1.4),pouch=6*math.sin(phase-1.3),squash=1)
    return pose


NAME='ART_run_athletic_v4'
FRAMES=16
FPS=24
action=bpy.data.actions.new(NAME)
action.use_fake_user=True
for key,value in {'library_id':NAME,'fps':FPS,'frames':FRAMES,'loop':True,'status':'POLISH'}.items():action[key]=value
rig.animation_data.action=action
previous={}
for index in range(FRAMES+1):
    scene.frame_set(index+1)
    rigging.apply_pose(heroic_run(index/FRAMES))
    for bone in rig.pose.bones:
        if bone.name in previous:bone.rotation_quaternion.make_compatible(previous[bone.name])
        previous[bone.name]=bone.rotation_quaternion.copy()
        for prop in ('location','rotation_quaternion','scale'):bone.keyframe_insert(data_path=prop,frame=index+1,group=bone.name)
scene.frame_start,scene.frame_end=1,FRAMES
scene.render.fps=FPS
scene.frame_set(1)
scene['mission']='Original athletic run | reference-study refinement; human high-hip posture'
scene['pipeline_status']='POLISH | aesthetic approval pending'
source=OUT/'narulem_motion_v4.blend'
bpy.ops.wm.save_as_mainfile(filepath=str(source))
bpy.ops.wm.open_mainfile(filepath=str(source))
scene=bpy.context.scene
rig=bpy.data.objects['NARULEM | Traveler ART01']
rig.animation_data.action=bpy.data.actions[NAME]
clip={'id':NAME,'destinationId':'run','frames':FRAMES,'fps':FPS,'loop':True,'baseline':'run','status':'POLISH',
      'versionLabel':'ATHLETIC V4','rootMotion':'In-place visual; athletic hip compression and flight; no gameplay displacement','joints':[]}
folder=OUT/'frames'/NAME
folder.mkdir(parents=True,exist_ok=True)
for index in range(FRAMES):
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
    for name,point in points.items():
        uv=world_to_camera_view(scene,scene.camera,rig.matrix_world @ point)
        projected[name]=[round(uv.x*64,3),round((1-uv.y)*80,3)]
    clip['joints'].append(projected)
    if args.render:
        scene.render.filepath=str(folder/f'{index:02d}.png')
        bpy.ops.render.render(write_still=True)
meta={'version':'art-motion-v4','frameWidth':64,'frameHeight':80,'pivot':[32,76],'blender':bpy.app.version_string,
      'foundationSha256':hashlib.sha256((ROOT/'art/characters/foundation01/narulem_foundation01.blend').read_bytes()).hexdigest(),
      'provenance':{'source':source.relative_to(ROOT).as_posix(),'sourceSha256':hashlib.sha256(source.read_bytes()).hexdigest(),
                    'recipe':'tools/character_pipeline/motion_v4.py','previousSource':SOURCE.relative_to(ROOT).as_posix(),
                    'previousSha256':source_sha,'blender':bpy.app.version_string,'renderer':'Cycles CPU'},
      'animations':{NAME:clip}}
(OUT/'manifest-source.json').write_text(json.dumps(meta,indent=2),encoding='utf-8')
assert hashlib.sha256(SOURCE.read_bytes()).hexdigest()==source_sha,'v3 source changed'
print('ATHLETIC_V4_SAVED',FRAMES,'frames; v3 preserved',flush=True)
