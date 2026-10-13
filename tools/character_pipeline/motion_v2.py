"""Extend the actual Foundation01 .blend with authored full-body motion (no gameplay).

blender --background --python tools/character_pipeline/motion_v2.py -- --only ART_run_intense_v2 --render
The original .blend, actions, atlas and comparison remain untouched.
"""
import argparse
import copy
import hashlib
import json
import math
import sys
from pathlib import Path
import bpy
from mathutils import Matrix, Quaternion, Vector
from bpy_extras.object_utils import world_to_camera_view

ROOT=Path(__file__).resolve().parents[2]
SOURCE=ROOT/'art/characters/foundation01/narulem_foundation01.blend'
OUT=ROOT/'art/characters/motion-v2'
OUT.mkdir(parents=True,exist_ok=True)
p=argparse.ArgumentParser()
p.add_argument('--only',default='all')
p.add_argument('--render',action='store_true')
p.add_argument('--include-drafts',action='store_true',help='Explicitly build the unreviewed Air/Dash recipes; default preserves the nine exported base clips.')
args=p.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else [])
source_hash=hashlib.sha256(SOURCE.read_bytes()).hexdigest()
bpy.ops.wm.open_mainfile(filepath=str(SOURCE))
scene=bpy.context.scene
rig=bpy.data.objects['NARULEM | Traveler ART01']
rig.animation_data.action=None
for b in rig.pose.bones:
    b.matrix_basis=Matrix.Identity(4)
V=Vector
PI=math.pi
rad=math.radians
rest={b.name:(b.head_local.copy(),b.tail_local.copy()) for b in rig.data.bones}

# The original torso was weighted to one rigid segment. Articulate lumbar/thoracic
# volumes separately and give neck, loose hair and pouch their own follow-through.
bpy.context.view_layer.objects.active=rig
bpy.ops.object.mode_set(mode='EDIT')
hip,chest=rest['spine']
neck=rest['head'][0]
mid=hip.lerp(chest,.5)
extra={
 'spine_lower':(hip,mid,'pelvis'), 'spine_upper':(mid,chest,'spine_lower'),
 'neck':(neck,neck+V((0,0,.12)),'chest'),
 'hair_near':(neck+V((.015,-.04,.32)),neck+V((.015,-.04,.14)),'head'),
 'hair_far':(neck+V((.015,.04,.32)),neck+V((.015,.04,.14)),'head'),
 'pouch':(hip+V((-.055,-.227,.075)),hip+V((-.055,-.227,-.095)),'pelvis')}
for name,(a,b,parent) in extra.items():
    bone=rig.data.edit_bones.new(name)
    bone.head,bone.tail=a,b
    bone.parent=rig.data.edit_bones[parent]
bpy.ops.object.mode_set(mode='OBJECT')
rest={b.name:(b.head_local.copy(),b.tail_local.copy()) for b in rig.data.bones}

for ob in scene.objects:
    if ob.type!='MESH':continue
    if ob.name in ('Tunic | shaped torso','Leather baldric'):
        ob.vertex_groups.clear()
        lower=ob.vertex_groups.new(name='spine_lower')
        upper=ob.vertex_groups.new(name='spine_upper')
        for vert in ob.data.vertices:
            t=max(0,min(1,(vert.co.z-(mid.z-.11))/.22))
            lower.add([vert.index],1-t,'REPLACE')
            upper.add([vert.index],t,'REPLACE')
    elif ob.name in ('Neck','Field pouch','Pouch clasp'):
        ob.vertex_groups.clear()
        g=ob.vertex_groups.new(name='neck' if ob.name=='Neck' else 'pouch')
        g.add(list(range(len(ob.data.vertices))),1,'REPLACE')
    elif ob.name.startswith(('Swept hair lock','Far swept lock')) and not ob.name.endswith('06'):
        ob.vertex_groups.clear()
        fixed=ob.vertex_groups.new(name='head')
        loose=ob.vertex_groups.new(name='hair_far' if ob.name.startswith('Far') else 'hair_near')
        # Three loft rings: fixed at scalp, progressively loose at tips.
        for vert in ob.data.vertices:
            weight=(vert.index//7)*.30
            fixed.add([vert.index],1-weight,'REPLACE')
            loose.add([vert.index],weight,'REPLACE')


def mix(a,b,t):
    if isinstance(a,dict):return {k:mix(a[k],b[k],t) for k in a}
    if isinstance(a,(tuple,list)):return [mix(x,y,t) for x,y in zip(a,b)]
    return a+(b-a)*t


def keys(data,t):
    """Explicit pose keys with smooth spacing, independent of playback speed."""
    if t<=data[0][0]:return copy.deepcopy(data[0][1])
    for (ta,a),(tb,b) in zip(data,data[1:]):
        if t<=tb:
            u=(t-ta)/(tb-ta)
            return mix(a,b,u*u*(3-2*u))
    return copy.deepcopy(data[-1][1])


def foot_run(t):
    return keys([(0,[.44,.12,0]),(.12,[.04,.12,0]),(.24,[-.50,.18,-.4]),
                 (.32,[-.59,.38,-.8]),(.43,[-.35,.65,-1.05]),(.57,[.02,.68,-.8]),
                 (.70,[.33,.54,-.4]),(.83,[.54,.31,.04]),(.94,[.55,.18,.07]),(1,[.44,.12,0])],t%1)


def base_pose(t=0):
    w=2*PI*t
    return {'pelvis':[-.025+.022*math.sin(w),0,1.00+.016*math.sin(w)],
            'lower':-3+2*math.sin(w),'upper':2-3*math.sin(w-.4),'head':-2+1.4*math.sin(w-.9),
            'hipYaw':2*math.sin(w),'chestYaw':-3*math.sin(w-.3),'yaw':0,
            'feet':[[-.12,.12,0],[.12,.12,0]],'arms':[[-16,25],[17,18]],
            'scarf':60+3*math.sin(w-.9),'cloth':5*math.sin(w-.8),'hair':4*math.sin(w-1.2),
            'pouch':3*math.sin(w-1.7),'squash':1}


def run_pose(t):
    half=(t*2)%1
    pos=keys([(0,[.00,.82,31]),(.22,[.075,.735,42]),(.48,[.01,.82,36]),
              (.74,[-.025,.965,27]),(1,[.00,.82,31])],half)
    a=base_pose(t)
    a.update(pelvis=[pos[0],.025*math.sin(2*PI*t),pos[1]],lower=pos[2]-6,
             upper=pos[2]+8,head=5-5*math.sin(4*PI*t-.5),
             hipYaw=-16*math.cos(2*PI*t),chestYaw=19*math.cos(2*PI*t-.25),
             feet=[foot_run(t),foot_run(t+.5)],
             arms=[[keys([(0,-67),(.25,-8),(.5,62),(.75,0),(1,-67)],(t+offset)%1),85+7*math.sin(2*PI*(t+offset))] for offset in (0,.5)],
             scarf=18+10*math.sin(4*PI*t-1.05),cloth=-15+12*math.sin(4*PI*t-1.2),
             hair=-9+9*math.sin(4*PI*t-1.65),pouch=13*math.sin(2*PI*t-1.4),
             squash=.98+.02*math.cos(4*PI*t-.4))
    return a


def walk_pose(t):
    a=base_pose(t)
    w=2*PI*t
    feet=[]
    for offset in (0,.5):
        q=(t+offset)%1
        feet.append(keys([(0,[.31,.12,0]),(.28,[0,.12,0]),(.58,[-.30,.14,-.2]),
                          (.76,[-.16,.34,-.35]),(.9,[.20,.26,.08]),(1,[.31,.12,0])],q))
    a.update(pelvis=[.025*math.sin(2*w),.02*math.sin(w),.97-.035*math.cos(2*w)],
             lower=7+4*math.sin(2*w-.2),upper=3-6*math.sin(2*w-.6),head=-2*math.sin(2*w-.9),
             hipYaw=-10*math.cos(w),chestYaw=12*math.cos(w-.3),feet=feet,
             arms=[[-35*math.cos(w),24],[-35*math.cos(w+PI),24]],scarf=46+7*math.sin(2*w-.8),
             cloth=8*math.sin(w-1),hair=5*math.sin(2*w-1.1),pouch=7*math.sin(w-1.4))
    return a


def altered(base,**updates):
    result=copy.deepcopy(base)
    result.update(updates)
    return result


def run_start(t):
    return keys([(0,base_pose()),(.17,altered(base_pose(),pelvis=[-.04,0,.85],lower=14,upper=24,
                     arms=[[-42,60],[38,60]],scarf=64,hair=6,pouch=-4)),
                 (.39,altered(run_pose(.20),pelvis=[.04,0,.77],lower=38,upper=48,
                     feet=[[-.39,.13,-.16],[.28,.29,-.2]],scarf=49,hair=3)),
                 (.66,altered(run_pose(.72),pelvis=[.035,0,.94],scarf=29,hair=-10)),
                 (1,run_pose(0))],t)


def run_stop(t):
    return keys([(0,run_pose(0)),(.17,altered(run_pose(0),pelvis=[.13,0,.76],lower=20,upper=40,
                      feet=[[.53,.12,0],[-.26,.16,-.15]],arms=[[25,68],[-55,85]],scarf=6,hair=-18,pouch=-10)),
                 (.39,altered(base_pose(),pelvis=[.16,0,.84],lower=-13,upper=-2,head=6,
                      feet=[[.53,.12,0],[-.26,.12,0]],arms=[[44,62],[-32,60]],scarf=83,hair=18,pouch=19)),
                 (.60,altered(base_pose(),pelvis=[.035,0,.92],lower=-9,upper=-1,
                      feet=[[.12,.31,.03],[-.26,.12,0]],arms=[[14,38],[-10,35]],scarf=98,hair=10,pouch=-12)),
                 (.80,altered(base_pose(),pelvis=[-.025,0,.97],feet=[[-.12,.12,0],[.04,.26,0]],
                      scarf=51,hair=-6,pouch=8)),(1,base_pose())],t)


def walk_start(t):
    return keys([(0,base_pose()),(.25,altered(base_pose(),pelvis=[-.065,.01,.94],lower=4,upper=8,
                      feet=[[-.12,.12,0],[.12,.12,0]],arms=[[-23,25],[24,22]],scarf=65)),
                 (.63,altered(walk_pose(.85),pelvis=[-.01,0,.96],feet=[[.15,.28,.06],[.12,.12,0]],
                      scarf=58)),(1,walk_pose(0))],t)


def walk_stop(t):
    return keys([(0,walk_pose(0)),(.25,altered(walk_pose(0),pelvis=[.07,0,.91],lower=0,upper=11,
                      feet=[[.31,.12,0],[-.22,.12,0]],scarf=37,pouch=9)),
                 (.55,altered(base_pose(),pelvis=[.015,0,.96],lower=-5,upper=-4,
                      feet=[[.04,.26,0],[-.22,.12,0]],scarf=72,hair=6)),
                 (.80,altered(base_pose(),feet=[[-.12,.12,0],[.02,.23,0]],scarf=68)),(1,base_pose())],t)


def turn_pose(t,quick=False):
    # The root stays anchored. The facing changes through actual authored yaw;
    # raised passing feet release each support before the new direction settles.
    if quick:
        return keys([(0,run_pose(0)),(.19,altered(run_pose(0),pelvis=[.08,0,.75],lower=20,upper=34,
                       feet=[[.49,.12,0],[-.20,.12,0]],hipYaw=-25,chestYaw=28,scarf=10,hair=-18)),
                     (.39,altered(base_pose(),pelvis=[0,0,.78],lower=16,upper=-4,yaw=58,
                       feet=[[.30,.12,0],[-.12,.33,-.2]],hipYaw=22,chestYaw=-18,
                       arms=[[-44,90],[62,70]],scarf=30,hair=14,pouch=17)),
                     (.63,altered(run_pose(.3),yaw=154,pelvis=[0,0,.78],scarf=75,hair=20,pouch=-13)),
                     (.80,altered(run_pose(.76),yaw=182,scarf=30,hair=-13)),
                     (1,altered(run_pose(0),yaw=180))],t)
    return keys([(0,base_pose()),(.22,altered(base_pose(),pelvis=[-.04,0,.91],lower=1,upper=-5,
                   hipYaw=12,chestYaw=-16,head=-5,scarf=56)),
                 (.48,altered(base_pose(),yaw=82,pelvis=[0,0,.95],feet=[[-.12,.12,0],[.12,.29,0]],
                   hipYaw=15,chestYaw=-17,arms=[[-30,45],[24,30]],scarf=75,hair=10,pouch=8)),
                 (.72,altered(base_pose(),yaw=165,pelvis=[0,0,.94],feet=[[-.12,.24,0],[.12,.12,0]],
                   hipYaw=5,chestYaw=-8,scarf=84,hair=9)),
                 (.88,altered(base_pose(),yaw=184,scarf=65,hair=-5,pouch=-6)),
                 (1,altered(base_pose(),yaw=180))],t)


def jump_crouch():
    return altered(base_pose(),pelvis=[-.04,0,.72],lower=24,upper=41,head=1,
                   feet=[[-.18,.12,0],[.18,.12,0]],arms=[[-58,28],[-48,36]],scarf=68,cloth=15,hair=8,pouch=-7)


def launch_pose():
    return altered(base_pose(),pelvis=[.01,0,1.02],lower=9,upper=0,head=-5,
                   feet=[[.24,.44,-.3],[-.24,.25,-.4]],arms=[[111,35],[92,43]],
                   hipYaw=-9,chestYaw=10,scarf=77,cloth=17,hair=12,pouch=14)


def apex_pose():
    return altered(base_pose(),pelvis=[0,0,1.02],lower=6,upper=-8,head=-4,
                   feet=[[.28,.49,-.35],[-.20,.37,-.2]],arms=[[77,48],[57,59]],
                   hipYaw=-4,chestYaw=8,scarf=21,cloth=-4,hair=-4,pouch=2)


def fall_pose(t):
    w=2*PI*t
    return altered(base_pose(),pelvis=[.01+.01*math.sin(w),0,.96+.012*math.sin(w)],
                   lower=14+3*math.sin(w),upper=-1-4*math.sin(w-.6),head=-4+2*math.sin(w-.8),
                   feet=[[.13,.20+.016*math.sin(w),-.20],[-.18,.29+.02*math.sin(w-.8),-.3]],
                   arms=[[39+4*math.sin(w),50],[5+5*math.sin(w-.6),56]],
                   hipYaw=3*math.sin(w),chestYaw=-6*math.sin(w-.4),
                   scarf=-27+7*math.sin(w-1),cloth=-22+5*math.sin(w-.9),hair=-13+5*math.sin(w-1.3),pouch=-7+5*math.sin(w-1.4))


def jump_anticipation(t):
    return keys([(0,base_pose()),(.20,altered(base_pose(),pelvis=[0,0,1.025],lower=-5,upper=-3,
                    arms=[[5,24],[12,23]],scarf=55)),(1,jump_crouch())],t)


def jump_takeoff(t):
    return keys([(0,jump_crouch()),(.37,altered(jump_crouch(),pelvis=[.025,0,.86],lower=18,upper=21,
                    arms=[[40,46],[27,52]],scarf=76,hair=13)),
                 (.70,altered(launch_pose(),pelvis=[.01,0,1.03],feet=[[.16,.24,-.2],[-.17,.17,-.2]],
                    arms=[[120,31],[103,34]],scarf=84)),(1,launch_pose())],t)


def jump_rise(t):
    return keys([(0,launch_pose()),(.45,altered(launch_pose(),pelvis=[0,0,1.035],lower=4,upper=-7,
                    feet=[[.32,.51,-.4],[-.22,.38,-.3]],arms=[[95,43],[79,48]],scarf=69,hair=6)),(1,apex_pose())],t)


def jump_apex(t):
    return keys([(0,apex_pose()),(.43,altered(apex_pose(),pelvis=[-.015,0,1.0],lower=8,upper=-10,
                    arms=[[54,51],[30,58]],scarf=-4,cloth=-17,hair=-9)),(1,fall_pose(0))],t)


def landing(t,strength):
    depth=[.88,.76,.64][strength]
    lean=[15,29,43][strength]
    wide=[.18,.26,.34][strength]
    impact=altered(base_pose(),pelvis=[.035,0,depth],lower=lean,upper=lean+14,head=-1,
                   feet=[[wide,.12,0],[-wide,.12,0]],arms=[[25+12*strength,26],[-12,42]],
                   scarf=-10,cloth=-24,hair=-16,pouch=-10,squash=.97)
    sink=altered(impact,pelvis=[.04,0,depth-.02],upper=lean+18,
                 arms=[[20+10*strength,18],[-20,30]],scarf=57,cloth=15,hair=13,pouch=17)
    return keys([(0,fall_pose(0)),(.17,impact),(.32,sink),
                 (.62,altered(base_pose(),pelvis=[-.015,0,.94],lower=-4,upper=1,
                     feet=[[.12,.23,0],[-wide,.12,0]],arms=[[2,30],[-12,30]],scarf=82,hair=8,pouch=-9)),
                 (.82,altered(base_pose(),pelvis=[-.025,0,1.015],feet=[[-.12,.12,0],[.10,.20,0]],
                     scarf=54,hair=-4,pouch=5)),(1,base_pose())],t)


def dash_pose(t):
    w=2*PI*t
    return altered(base_pose(),pelvis=[-.015+.025*math.sin(w),0,.73+.025*math.sin(w)],
                   lower=52+3*math.sin(w),upper=66-4*math.sin(w-.5),head=12,
                   feet=[[-.47,.26+.02*math.sin(w),-.5],[.13,.43+.025*math.sin(w-.7),-.6]],
                   arms=[[-78,36],[35,97]],hipYaw=-11,chestYaw=14,
                   scarf=-2+6*math.sin(w-1),cloth=-27+5*math.sin(w-1.1),hair=-19+4*math.sin(w-1.2),pouch=11+5*math.sin(w-1.4))


def dash_start(t):
    return keys([(0,base_pose()),(.37,altered(base_pose(),pelvis=[-.08,0,.68],lower=35,upper=51,head=4,
                    feet=[[-.30,.12,0],[.28,.12,0]],arms=[[-62,52],[26,78]],scarf=64,cloth=14,hair=8)),
                 (.70,altered(dash_pose(0),scarf=28,hair=-6,feet=[[-.45,.14,-.25],[.10,.40,-.5]])),(1,dash_pose(0))],t)


def dash_end(t):
    return keys([(0,dash_pose(0)),(.23,altered(run_stop(.17),pelvis=[.14,0,.71],lower=30,upper=53,
                    scarf=-12,hair=-19)),(.52,run_stop(.39)),(.78,run_stop(.70)),(1,base_pose())],t)


def knee(hip,foot):
    length=.455
    d=foot-hip
    # Fixed femur/tibia lengths. Reach is handled by root/ankle authoring, never hidden stretch.
    if d.length>length*1.999:
        foot=hip+d.normalized()*length*1.999
        d=foot-hip
    pole=V((-d.z,0,d.x)).normalized()
    return (hip+foot)*.5+pole*math.sqrt(max(0,length*length-d.length_squared/4)),foot


def endpoints(a):
    pelvis=V(a['pelvis'])
    lumbar=pelvis+V((math.sin(rad(a['lower'])),0,math.cos(rad(a['lower']))))*.24*a['squash']
    chest=lumbar+V((math.sin(rad(a['upper'])),0,math.cos(rad(a['upper']))))*.24*a['squash']
    neck=chest+V((math.sin(rad(a['upper']*.5)),0,math.cos(rad(a['upper']*.5))))*.15
    headDir=V((math.sin(rad(a['head'])),0,math.cos(rad(a['head']))))
    b={'root':(V((0,0,0)),V((0,0,.15))), 'pelvis':(pelvis-V((0,0,.1)),pelvis+V((0,0,.1))),
       'spine':(pelvis,chest),'spine_lower':(pelvis,lumbar),'spine_upper':(lumbar,chest),
       'chest':(chest,neck),'neck':(neck,neck+headDir*.12),'head':(neck,neck+headDir*.34)}
    hipRot=Quaternion(V((0,0,1)),rad(a['hipYaw']))
    shoulderRot=Quaternion(V((0,0,1)),rad(a['chestYaw']))
    for index,side in enumerate(('R','L')):
        sign=-1 if side=='R' else 1
        hip=pelvis+hipRot @ V((0,sign*.15,-.015))
        x,z,footAngle=a['feet'][index]
        ankle=V((x,sign*.15,z))
        kneep,ankle=knee(hip,ankle)
        toe=ankle+V((.20*math.cos(footAngle),0,-.055+.20*math.sin(footAngle)))
        shoulder=chest+shoulderRot @ V((0,sign*.235,.015))
        swing,bend=map(rad,a['arms'][index])
        elbow=shoulder+V((.295*math.sin(swing),sign*.018,-.295*math.cos(swing)))
        hand=elbow+V((.285*math.sin(swing+bend),sign*.007,-.285*math.cos(swing+bend)))
        fingers=hand+(hand-elbow).normalized()*.087
        b.update({f'thigh.{side}':(hip,kneep),f'shin.{side}':(kneep,ankle),f'foot.{side}':(ankle,toe),
                  f'upper_arm.{side}':(shoulder,elbow),f'forearm.{side}':(elbow,hand),f'hand.{side}':(hand,fingers)})
        start=neck+V((-.075,sign*.135,-.02))
        angle=rad(a['scarf']+sign*4)
        aLen=(rest[f'scarf_a.{side}'][1]-rest[f'scarf_a.{side}'][0]).length
        bLen=(rest[f'scarf_b.{side}'][1]-rest[f'scarf_b.{side}'][0]).length
        end=start+V((-math.cos(angle),sign*.08,-math.sin(angle))).normalized()*aLen
        tipAngle=rad(a['scarf']*.8+a['cloth']*.35+sign*6)
        tip=end+V((-math.cos(tipAngle),sign*.08,-math.sin(tipAngle))).normalized()*bLen
        b[f'scarf_a.{side}'],b[f'scarf_b.{side}']=(start,end),(end,tip)
        hem=pelvis+hipRot @ V((.045,sign*.14,.025))
        hlen=(rest[f'coat.{side}'][1]-rest[f'coat.{side}'][0]).length
        b[f'coat.{side}']=(hem,hem+V((math.sin(rad(a['cloth']+sign*4)),sign*.08,-math.cos(rad(a['cloth']+sign*4)))).normalized()*hlen)
    hc=neck+headDir*.20
    for name,sign in [('hair_near',-1),('hair_far',1)]:
        start=hc+V((0,sign*.04,.12))
        b[name]=(start,start+V((math.sin(rad(a['hair'])),0,-math.cos(rad(a['hair']))))*.18)
    tuft=hc+V((-.055,-.015,.16))
    direction=Quaternion(V((0,1,0)),rad(a['hair'])) @ (rest['hair_tip'][1]-rest['hair_tip'][0])
    b['hair_tip']=(tuft,tuft+direction)
    pouch=pelvis+V((-.055,-.227,.075))
    b['pouch']=(pouch,pouch+V((math.sin(rad(a['pouch'])),0,-math.cos(rad(a['pouch']))))*.17)
    return b


order=sorted(rig.pose.bones,key=lambda b:len(b.parent_recursive))
def apply_pose(a):
    b=endpoints(a)
    turn=Quaternion(V((0,0,1)),rad(a['yaw']))
    for pb in order:
        name=pb.name
        start,end=b[name]
        # Preserve the rest roll. A global up-track is singular at vertical and
        # flipped the head/hair by 180 degrees when its compensation crossed zero.
        swing=(rest[name][1]-rest[name][0]).rotation_difference(end-start)
        twist={'pelvis':a['hipYaw'],'spine_lower':a['hipYaw']*.4,
               'spine':a['chestYaw']*.5,'spine_upper':a['chestYaw'],'chest':a['chestYaw'],'head':a['chestYaw']*.2}.get(name,0)
        rotation=turn @ Quaternion((end-start).normalized(),rad(twist)) @ swing @ rig.data.bones[name].matrix_local.to_quaternion()
        length=(end-start).length/(rest[name][1]-rest[name][0]).length
        pb.rotation_mode='QUATERNION'
        pb.matrix=Matrix.Translation(turn @ start) @ rotation.to_matrix().to_4x4() @ Matrix.Diagonal((1,length,1,1))
        bpy.context.view_layer.update()


# First production priority: a new running performance. The catalog's other
# states are authored below only after this cycle is reviewed, never auto-approved.
CLIPS={
 'ART_run_intense_v2':{'frames':16,'fps':24,'loop':True,'baseline':'run','sample':run_pose},
 'ART_idle_base_v2':{'frames':24,'fps':12,'loop':True,'baseline':'idle','sample':base_pose},
 'ART_walk_v2':{'frames':20,'fps':20,'loop':True,'baseline':'walk','sample':walk_pose},
 'ART_walk_start_v2':{'frames':12,'fps':20,'loop':False,'baseline':None,'sample':walk_start},
 'ART_walk_stop_v2':{'frames':14,'fps':20,'loop':False,'baseline':None,'sample':walk_stop},
 'ART_run_start_v2':{'frames':14,'fps':24,'loop':False,'baseline':None,'sample':run_start},
 'ART_run_stop_v2':{'frames':20,'fps':24,'loop':False,'baseline':None,'sample':run_stop},
 'ART_turn_180_v2':{'frames':18,'fps':24,'loop':False,'baseline':None,'sample':turn_pose},
 'ART_quick_turn_v2':{'frames':16,'fps':24,'loop':False,'baseline':None,'sample':lambda t:turn_pose(t,True)},
}
# Written before the user's heroic-run feedback. Not rendered, exported or claimed
# complete. Revisit their posture after the v3 review; they are opt-in only.
DRAFT_CLIPS={
 'ART_jump_anticipation_v2':{'frames':8,'fps':24,'loop':False,'baseline':None,'sample':jump_anticipation,'status':'BLOCKOUT'},
 'ART_jump_takeoff_v2':{'frames':8,'fps':24,'loop':False,'baseline':None,'sample':jump_takeoff,'status':'BLOCKOUT'},
 'ART_jump_rise_v2':{'frames':10,'fps':20,'loop':False,'baseline':None,'sample':jump_rise,'status':'BLOCKOUT'},
 'ART_jump_apex_v2':{'frames':8,'fps':16,'loop':False,'baseline':None,'sample':jump_apex,'status':'BLOCKOUT'},
 'ART_fall_v2':{'frames':12,'fps':18,'loop':True,'baseline':None,'sample':fall_pose,'status':'BLOCKOUT'},
 'ART_land_light_v2':{'frames':10,'fps':24,'loop':False,'baseline':None,'sample':lambda t:landing(t,0),'status':'BLOCKOUT'},
 'ART_land_medium_v2':{'frames':14,'fps':24,'loop':False,'baseline':None,'sample':lambda t:landing(t,1),'status':'BLOCKOUT'},
 'ART_land_heavy_v2':{'frames':18,'fps':24,'loop':False,'baseline':None,'sample':lambda t:landing(t,2),'status':'BLOCKOUT'},
 'ART_dash_start_v2':{'frames':8,'fps':30,'loop':False,'baseline':None,'sample':dash_start,'status':'BLOCKOUT'},
 'ART_dash_v2':{'frames':8,'fps':24,'loop':True,'baseline':None,'sample':dash_pose,'status':'BLOCKOUT'},
 'ART_dash_end_v2':{'frames':12,'fps':24,'loop':False,'baseline':None,'sample':dash_end,'status':'BLOCKOUT'},
}
if args.include_drafts:CLIPS.update(DRAFT_CLIPS)

meta={'frameWidth':64,'frameHeight':80,'pivot':[32,76],'blender':bpy.app.version_string,
      'foundationSource':str(SOURCE.relative_to(ROOT)).replace('\\','/'),'foundationSha256':source_hash,
      'render':'Cycles CPU / original cel materials / fixed Foundation camera',
      'provenance':{'source':'art/characters/motion-v2/narulem_motion_v2.blend','recipe':'tools/character_pipeline/motion_v2.py',
                    'foundationSha256':source_hash,'blender':bpy.app.version_string,'renderer':'Cycles CPU'},'animations':{}}
for name,clip in CLIPS.items():
    action=bpy.data.actions.new(name)
    action.use_fake_user=True
    action['library_id']=name
    action['fps']=clip['fps']
    action['frames']=clip['frames']
    action['loop']=clip['loop']
    action['status']=clip.get('status','POLISH')
    rig.animation_data.action=action
    n=clip['frames']
    previous={}
    for index in range(n+(1 if clip['loop'] else 0)):
        t=index/n if clip['loop'] else index/(n-1)
        scene.frame_set(index+1)
        apply_pose(clip['sample'](t))
        for pb in rig.pose.bones:
            if pb.name in previous:
                pb.rotation_quaternion.make_compatible(previous[pb.name])
            previous[pb.name]=pb.rotation_quaternion.copy()
            for prop in ('location','rotation_quaternion','scale'):
                pb.keyframe_insert(data_path=prop,frame=index+1,group=pb.name)
    meta['animations'][name]={k:v for k,v in clip.items() if k!='sample'}
    meta['animations'][name].update(id=name,status=action['status'],joints=[])
rig.animation_data.action=bpy.data.actions['ART_run_intense_v2']
scene.frame_start,scene.frame_end=1,16
scene.render.fps=24
scene.frame_set(1)
scene['mission']='Animation Bible | full-body motion v2 | aesthetic review required'
scene['rig_extension']='Lumbar/thoracic weighted torso; neck; two loose hair controls; pouch; fixed-length scarf'
scene['pipeline_status']='POLISH, never automatically APPROVED'
bpy.ops.wm.save_as_mainfile(filepath=str(OUT/'narulem_motion_v2.blend'))
# Reload the saved artist source before extracting guides and rendering.
bpy.ops.wm.open_mainfile(filepath=str(OUT/'narulem_motion_v2.blend'))
scene=bpy.context.scene
rig=bpy.data.objects['NARULEM | Traveler ART01']
for name,clip in meta['animations'].items():
    rig.animation_data.action=bpy.data.actions[name]
    folder=OUT/'frames'/name
    folder.mkdir(parents=True,exist_ok=True)
    for index in range(clip['frames']):
        scene.frame_set(index+1)
        b=rig.pose.bones
        joints={'pelvis':b['spine_lower'].head,'lumbar':b['spine_lower'].tail,'chest':b['spine_upper'].tail,
                'neck':b['head'].head,'head':b['head'].head.lerp(b['head'].tail,.2/.34)}
        for s in ('L','R'):
            joints.update({f'shoulder{s}':b[f'upper_arm.{s}'].head,f'elbow{s}':b[f'upper_arm.{s}'].tail,
                           f'hand{s}':b[f'forearm.{s}'].tail,f'hip{s}':b[f'thigh.{s}'].head,
                           f'knee{s}':b[f'thigh.{s}'].tail,f'foot{s}':b[f'shin.{s}'].tail,
                           f'scarf{s}':b[f'scarf_b.{s}'].tail})
        projected={}
        for key,point in joints.items():
            uv=world_to_camera_view(scene,scene.camera,rig.matrix_world @ point)
            projected[key]=[round(uv.x*64,3),round((1-uv.y)*80,3)]
        clip['joints'].append(projected)
        if args.render and args.only in ('all',name):
            scene.render.filepath=str(folder/f'{index:02}.png')
            bpy.ops.render.render(write_still=True)
    clip['rootMotion']='In-place visual; authored center-of-mass offsets only; no gameplay displacement'
(OUT/'manifest-source.json').write_text(json.dumps(meta,indent=2),encoding='utf-8')
assert hashlib.sha256(SOURCE.read_bytes()).hexdigest()==source_hash
print('MOTION_V2_SAVED',len(meta['animations']),len(rig.data.bones),'bones; Foundation source unchanged',flush=True)
