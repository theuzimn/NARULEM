"""Incremental pose polish of saved Proxy 01 files; never constructs meshes or rigs.

Phase 1: --family sword --stage primary [--render]
Phase 2, only after primary review: --family all --stage secondary --render
--export-only renders the already saved actions without editing their keys.
"""
import argparse
import hashlib
import json
import math
import sys
from pathlib import Path

import bpy
from mathutils import Matrix, Quaternion, Vector as V

sys.path.insert(0, str(Path(__file__).parent))
import weapon_proxy01 as base
import motion_rig as motion

ROOT = base.ROOT
TEMP = ROOT / 'test-results/weapon-proxy02'
SECONDARY = {
    'sword': ['attack_01', 'attack_02'],
    'greatsword': ['attack_01', 'attack_02', 'defend_parry_test'],
    'dagger': [], 'scythe': ['attack_01', 'attack_02'],
    'axe': ['attack_01', 'attack_02'], 'shovel': ['attack_01'],
    'wand': [], 'staff': ['attack_02'], 'gauntlets': ['attack_02'],
}
# Load / drive / follow: pelvis X, height, lumbar tilt, chest tilt, hip and chest yaw.
# Angles are authored body poses, not independent proxy curves. Compact families
# keep smaller amplitude; long/heavy families use wider transfers and delayed recovery.
PROFILES = {
 'sword': dict(load=.27, hit=.47, step=.22,
   body=[[-.11,.90,-10,-6,-22,-32],[.19,.87,23,19,22,35],[.24,.85,28,24,29,40]],
   hands=[[.06,-.08,78],[.46,-.06,91],[.39,-.11,94]]),
 'greatsword': dict(load=.33, hit=.55, step=.12,
   body=[[-.14,.70,-4,2,-23,-32],[.14,.84,12,9,24,33],[.19,.81,17,13,32,42]],
   hands=[[.15,-.37,125],[.30,.19,-22],[.20,.24,-34]]),
 'dagger': dict(load=.20, hit=.37, step=.14,
   body=[[-.085,.88,-6,-2,-20,-29],[.13,.85,19,16,22,34],[.16,.86,22,20,26,37]],
   hands=[[.04,-.03,20],[.38,-.12,96],[.27,-.19,110]]),
 'scythe': dict(load=.30, hit=.51, step=.17,
   body=[[-.09,.85,-4,-6,-26,-40],[.19,.80,24,20,30,46],[.23,.78,30,27,37,53]],
   hands=[[.31,-.02,67],[.20,-.21,99],[.05,-.29,111]]),
 'axe': dict(load=.33, hit=.53, step=.19,
   body=[[-.10,.94,-11,-17,-22,-32],[.17,.82,25,31,24,35],[.22,.79,31,35,30,43]],
   hands=[[.06,.22,-12],[.38,-.22,114],[.26,-.31,137]]),
 'shovel': dict(load=.30, hit=.50, step=.16,
   body=[[-.09,.89,-5,-10,-17,-28],[.15,.79,23,27,20,31],[.20,.77,29,32,26,40]],
   hands=[[.12,.16,-23],[.33,-.23,124],[.24,-.33,138]]),
 'wand': dict(load=.26, hit=.46, step=.055,
   body=[[-.055,.95,-7,-8,-17,-24],[.07,.94,10,8,16,24],[.085,.94,13,11,20,28]],
   hands=[[.10,-.07,-14],[.33,.12,22],[.30,.09,27]]),
 'staff': dict(load=.30, hit=.50, step=.18,
   body=[[-.09,.89,-9,-13,-24,-37],[.17,.84,21,25,27,41],[.22,.82,27,30,33,48]],
   hands=[[.12,.18,-32],[.32,-.13,105],[.20,-.24,119]]),
 'gauntlets': dict(load=.24, hit=.43, step=.12,
   body=[[-.11,.77,-9,-4,-25,-34],[.14,.91,12,7,27,40],[.17,.89,16,11,34,46]],
   hands=[[.12,-.34,35],[.30,.13,-30],[.20,.20,-43]]),
}


def guard(family):
    a, hand, _ = base.authored(family, 'stance_idle', 0)
    if family == 'greatsword':
        a['pelvis'][2] = .84
        a['feet'][0][0], a['feet'][1][0] = -.32, .37
        a.update(lower=6, upper=4, hipYaw=-8, chestYaw=-5)
        hand = [.23, -.19, 20]
    return a, hand


def profile(family, kind):
    import copy
    p = copy.deepcopy(PROFILES[family])
    if kind == 'attack_03':
        return p
    if family == 'gauntlets':  # Left cross: opposite shoulder travels, rear hand guards.
        p['body'] = [[-.08,.86,-4,0,25,34],[.16,.84,15,19,-27,-43],[.20,.83,19,24,-33,-49]]
        p['hands'] = [[.19,-.09,50],[.22,-.06,40],[.18,-.08,45]]
        return p
    prep, release, reach, lift, drive, turn = base.ATTACKS[family][int(kind[-2:])-1]
    heavy = family in ('greatsword', 'axe')
    h = .84 if family == 'greatsword' else base.FAMILIES[family]['height']
    if kind == 'attack_01' and family == 'shovel':  # Dig and lift, led by knee extension.
        p['body'] = [[-.08,.75,16,21,-20,-30],[.13,.88,-3,-5,22,33],[.18,.85,-7,-8,29,40]]
        p['hands'] = [[.12,-.36,118],[.30,.12,-20],[.22,.18,-30]]
        return p
    reverse = kind == 'attack_02'
    sign = -1 if reverse else 1
    p['step'] = min(p['step'],.18)
    p['body'] = [
        [-.10,h-.12,-8,-12,-23*sign,-34*sign],
        [.16,h-.09,22,27,26*sign,40*sign],
        [.21,h-.12,29,33,33*sign,48*sign],
    ]
    p['hands'] = [[.10,.14 if prep < 0 else -.24,prep],
                  [min(.36,reach+.05),max(-.25,lift),release],
                  [.22,max(-.32,lift-.08),release+(10 if not reverse else -10)]]
    return p


def authored(family, kind, t):
    a, gh = guard(family)
    if kind == 'stance_idle':
        breath = math.sin(2*math.pi*t)
        a['pelvis'][2] += .007*breath
        a['upper'] += 1.2*breath
        gh[1] += .008*breath
        return a, gh, 0
    if kind == 'defend_parry_test':  # Only greatsword: brace, absorb, then recover.
        e = motion.keys([(0,0),(.24,.7),(.40,1),(.63,.8),(1,0)],t)
        a['pelvis'][0] -= .10*e; a['pelvis'][2] -= .085*e
        a['lower'] -= 11*e; a['upper'] -= 16*e
        a['hipYaw'] -= 12*e; a['chestYaw'] -= 22*e
        return a, [.23-.07*e,-.19+.22*e,20+42*e], e
    p = profile(family, kind); load, hit = p['load'], p['hit']
    b0 = [a['pelvis'][0],a['pelvis'][2],a['lower'],a['upper'],a['hipYaw'],a['chestYaw']]
    # Hips begin driving before the chest and wrists. Recovery retains the follow pose
    # longer for heavy weapons while the free limbs counterbalance the working side.
    follow = hit+.12
    settle = .79 if family in ('greatsword','axe','scythe','staff') else .74
    body = motion.keys([(0,b0),(load,p['body'][0]),(hit-.055,p['body'][1]),
                        (follow,p['body'][2]),(settle,p['body'][2]),(1,b0)],t)
    chest = motion.keys([(0,b0),(load+.025,p['body'][0]),(hit-.02,p['body'][1]),
                         (follow+.025,p['body'][2]),(settle,p['body'][2]),(1,b0)],t)
    a['pelvis'][0],a['pelvis'][2],a['lower'],_,a['hipYaw'],_ = body
    a['upper'],a['chestYaw'] = chest[3],chest[5]
    hand = motion.keys([(0,gh),(load+.04,p['hands'][0]),(hit,p['hands'][1]),
                        (follow+.04,p['hands'][2]),(settle,p['hands'][2]),(1,gh)],t)
    # Front foot lands before delivery. Return travel lifts; planted positions hold.
    start, land, return_start, end = .09, max(.24,hit-.12), .76, .98
    step = motion.keys([(0,0),(start,0),(land,p['step']),(return_start,p['step']),(end,0),(1,0)],t)
    lift = 0
    if start < t < land: lift = .075*math.sin(math.pi*(t-start)/(land-start))
    if return_start < t < end: lift = .07*math.sin(math.pi*(t-return_start)/(end-return_start))
    a['feet'][1][0] += step; a['feet'][1][1] += lift
    if family == 'gauntlets':
        # Rotate the rear boot around its planted toe, before the fist arrives.
        roll = math.radians(motion.keys([(0,0),(load,0),(hit-.06,24),(follow,20),(.76,7),(.88,0),(1,0)],t))
        a['_rearRoll'] = roll
        a['feet'][0][0] += .20*(1-math.cos(roll))+.055*math.sin(roll)
        a['feet'][0][1] += .20*math.sin(roll)+.055*(math.cos(roll)-1)
    e = motion.keys([(0,0),(load,.55),(hit,1),(settle,.8),(1,0)],t)
    a['head'] = max(-10,min(7,-a['upper']*.3))
    a['scarf'] = 61+13*e*math.sin(math.pi*t-.35)
    a['cloth'] = 10*e*math.sin(math.pi*t-.5)
    a['hair'] = 5*e*math.sin(math.pi*t-.8)
    a['pouch'] = 8*e*math.sin(math.pi*t-1.05)
    return a,hand,e


def pose(rig, family, kind, t):
    if family != 'greatsword' and (t == 0 or t == 1):
        base.pose(rig,family,kind,t)
        return
    a, hand, e = authored(family,kind,t)
    if family == 'greatsword' and (t == 0 or t == 1):
        a['head'] = 0
    motion.apply_pose(a)
    if a.get('_rearRoll'):
        # The legacy foot endpoint equation changes length when tilted; use a rigid
        # rotated rest-size vector here so the boot does not stretch during toe-off.
        foot=rig.pose.bones['foot.R'];start=foot.head.copy()
        direction=Quaternion(V((0,1,0)),a['_rearRoll']) @ V((.20,0,-.055))
        rs,re=motion.rest['foot.R']
        rotation=(re-rs).rotation_difference(direction) @ rig.data.bones['foot.R'].matrix_local.to_quaternion()
        foot.matrix=Matrix.Translation(start) @ rotation.to_matrix().to_4x4() @ Matrix.Diagonal((1,direction.length/(re-rs).length,1,1))
        bpy.context.view_layer.update()
    chest = rig.pose.bones['spine_upper'].tail.copy()
    turn = Quaternion(V((0,0,1)), math.radians(a['chestYaw']))
    # Keep the staff sweep readable in the fixed review camera: the hands offset
    # the shaft plane from the chest turn, while the hand centres follow the torso.
    shaft_turn = Quaternion(V((0,0,1)), math.radians(a['chestYaw']*(.5 if family=='staff' and kind=='attack_02' else 1)))
    q = shaft_turn @ Quaternion(V((0,1,0)), math.radians(hand[2]))
    secondary = base.FAMILIES[family]['secondary']
    center = chest + turn @ V((hand[0],-.055 if secondary else -.19,hand[1]))
    targets = {'R':(center,q)}
    if secondary:
        targets['L'] = (center+q @ V((0,0,-secondary)),q)
    else:
        free = V((.055-.10*e,.19,-.21+.055*e))
        fq = turn @ Quaternion(V((0,1,0)),math.radians(15))
        if family == 'gauntlets':
            free = V((.18,.19,-.07))
            fq = turn @ Quaternion(V((0,1,0)),math.radians(35))
            if kind == 'attack_02':
                p = profile(family,kind); hit=p['hit']
                extension = motion.keys([(0,0),(p['load']+.02,-.18),(hit,1),(hit+.15,.75),(.76,.45),(1,0)],t)
                free = V((.18+.29*extension,.19,-.07-.025*extension))
                fq = turn @ Quaternion(V((0,1,0)),math.radians(35*(1-max(0,extension))))
        targets['L'] = (chest+turn @ free,fq)
    for side,(grip,qhand) in targets.items():
        orientation = qhand @ base.hand_basis(rig,side)
        wrist = grip-orientation @ V((0,.045,0))
        shoulder = rig.pose.bones['upper_arm.'+side].head.copy()
        joint = base.elbow(shoulder,wrist,side)
        for name,start,end in [('upper_arm.'+side,shoulder,joint),('forearm.'+side,joint,wrist)]:
            rs,re = motion.rest[name]
            rotation = (re-rs).rotation_difference(end-start) @ rig.data.bones[name].matrix_local.to_quaternion()
            rig.pose.bones[name].matrix = Matrix.Translation(start) @ rotation.to_matrix().to_4x4()
            bpy.context.view_layer.update()
        rig.pose.bones['hand.'+side].matrix = Matrix.Translation(wrist) @ orientation.to_matrix().to_4x4()
        bpy.context.view_layer.update()
    # Do not silently accept the legacy leg solver's reach clamp.
    for i,side in enumerate(('R','L')):
        expected=V((a['feet'][i][0],-.15 if side=='R' else .15,a['feet'][i][1]))
        assert (rig.pose.bones['foot.'+side].head-expected).length < .0005,(family,kind,t,'ankle reach')


def curves(action):
    return [c for layer in action.layers for strip in layer.strips for bag in strip.channelbags for c in bag.fcurves]


def action_digest(action):
    data=[(c.data_path,c.array_index,[(tuple(k.co),k.interpolation) for k in c.keyframe_points]) for c in curves(action)]
    return hashlib.sha256(json.dumps(data,sort_keys=True).encode()).hexdigest()


def run(family, stage, render=False, export_only=False):
    kinds = ['attack_03']+(['stance_idle'] if family=='greatsword' else []) if stage=='primary' else SECONDARY[family]
    if stage == 'all': kinds = ['attack_03']+SECONDARY[family]+(['stance_idle'] if family=='greatsword' else [])
    if not kinds: return
    path=base.OUT/(family+'.blend')
    bpy.ops.wm.open_mainfile(filepath=str(path))
    scene=bpy.context.scene; rig=bpy.data.objects['NARULEM | Traveler ART01']; motion.bind(rig)
    bpy.context.preferences.filepaths.save_version=0
    before={a.name:action_digest(a) for a in bpy.data.actions}
    mesh_hash=lambda:hashlib.sha256(json.dumps([(o.name,[list(v.co) for v in o.data.vertices]) for o in bpy.data.objects if o.type=='MESH']).encode()).hexdigest()
    geometry=mesh_hash()
    modified=['PROXY_'+family+'_'+k for k in kinds]
    if not export_only:
        for kind in kinds:
            action=bpy.data.actions['PROXY_'+family+'_'+kind]
            rig.animation_data.action=action; previous={}
            # Replace keys on the existing action, retaining names, fps and clip metadata.
            for i in range(17 if kind=='stance_idle' else 16):
                scene.frame_set(i+1); pose(rig,family,kind,i/(16 if kind=='stance_idle' else 15)); base.inspect(scene,rig,family)
                for bone in rig.pose.bones:
                    bone.rotation_mode='QUATERNION'
                    if bone.name in previous: bone.rotation_quaternion.make_compatible(previous[bone.name])
                    previous[bone.name]=bone.rotation_quaternion.copy()
                    for prop in ('location','rotation_quaternion','scale'): bone.keyframe_insert(data_path=prop,frame=i+1,group=bone.name)
            for curve in curves(action):
                for key in curve.keyframe_points: key.interpolation='LINEAR'
            action['polish']='Weapon Proxy 02: body-led transfer and staggered hips/chest/hands'
        for action in bpy.data.actions:
            if action.name not in modified: assert action_digest(action)==before[action.name],('unrelated action changed',action.name)
        assert mesh_hash()==geometry,'Proxy or character geometry changed'
        rig.animation_data.action=bpy.data.actions['PROXY_'+family+'_stance_idle']
        scene.frame_set(1);scene.render.fps=8
        scene['weapon_proxy_revision']='02 | animation polish | aesthetic approval pending'
        bpy.ops.wm.save_as_mainfile(filepath=str(path),compress=True)
    bpy.ops.wm.open_mainfile(filepath=str(path));scene=bpy.context.scene;rig=bpy.data.objects['NARULEM | Traveler ART01']
    report_path=TEMP/(family+'.json')
    report=json.loads(report_path.read_text()) if report_path.exists() else {'family':family,'label':base.FAMILIES[family]['label'],'clips':{}}
    report.update(source=str(path.relative_to(ROOT)).replace('\\','/'),sourceSha256=hashlib.sha256(path.read_bytes()).hexdigest(),geometrySha256=geometry)
    for kind in kinds:
        action=bpy.data.actions['PROXY_'+family+'_'+kind];rig.animation_data.action=action
        scene.render.fps=action['fps']
        clip={'id':action.name,'kind':kind,'fps':action['fps'],'frames':16,'loop':kind=='stance_idle','poses':[],'rendered':render}
        for i in range(16):
            scene.frame_set(i+1);clip['poses'].append(base.inspect(scene,rig,family))
            if render: base.render(scene,TEMP/'raw'/family/kind/f'{i:02d}.png')
        report['clips'][kind]=clip
    report['unchangedActionsVerified']=[a for a in before if a not in modified]
    report_path.parent.mkdir(parents=True,exist_ok=True)
    report_path.write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
    print('POLISH_PASS',family,','.join(kinds),'rendered='+str(render),flush=True)


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--family',choices=list(base.FAMILIES)+['all'],required=True)
    parser.add_argument('--stage',choices=['primary','secondary','all'],default='primary')
    parser.add_argument('--render',action='store_true');parser.add_argument('--export-only',action='store_true')
    args=parser.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else [])
    for family in base.FAMILIES if args.family=='all' else [args.family]: run(family,args.stage,args.render,args.export_only)
