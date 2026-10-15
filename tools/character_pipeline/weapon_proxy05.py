"""Proxy 05: loaded timing, pelvis lead and controlled body absorption.

Only the saved greatsword is edited. Spatial routes and clearance hulls are inherited
from Proxy 04; authoring timing is independent of gameplay.
"""
import argparse
import hashlib
import json
import math
import sys
import shutil
from pathlib import Path
import bpy
from mathutils import Matrix, Quaternion, Vector as V
sys.path.insert(0,str(Path(__file__).parent))
import weapon_proxy04 as foundation
import weapon_proxy03 as prior
base=prior.base;motion=prior.motion;ROOT=base.ROOT
TEMP=ROOT/'test-results/weapon-proxy05'
SPECS={'stance_idle':(24,12),'attack_01':(54,24),'attack_02':(54,24),'attack_03':(60,24),'defend_parry_test':(36,24)}
GRIP=.100  # existing visible fingers span to 0.122 m; the shaft sits inside them
LEFT_GRIP=.100
ANGLE_FILE=Path(__file__).with_name('weapon_proxy05_poses.json')
ANGLE_KEYS=None

def bind(rig):
    # Explicit world-space segment lengths must not inherit parent shear.
    # Rest geometry/lengths are unchanged; each authored bone owns its scale.
    for bone in rig.data.bones:bone.inherit_scale='NONE'
    motion.bind(rig)
    root=bpy.data.objects['weapon_root']
    root.matrix_basis=Matrix.Translation((0,-rig.data.bones['hand.R'].length,0)) @ Matrix.Translation((0,GRIP,0)) @ base.hand_basis(rig,'R').inverted().to_matrix().to_4x4()
# Times are clip-local, not gameplay frame data. Slow load, late release,
# continuing arc and deliberate control/reset. No global playback slowdown.
PHASE = {
 'attack_01':[(0,0),(.27,.21),(.41,.30),(.47,.37),(.55,.57),(.63,.69),(.78,.81),(.93,.91),(1,1)],
 'attack_02':[(0,0),(.29,.24),(.43,.32),(.49,.40),(.57,.59),(.65,.70),(.80,.83),(.94,.92),(1,1)],
 'attack_03':[(0,0),(.25,.24),(.43,.36),(.49,.40),(.57,.59),(.66,.69),(.81,.84),(.94,.93),(1,1)],
}

def motion_phase(kind,t):
    return prior.path(PHASE[kind],t) if kind in PHASE else t

def authored(kind,t):
    u=motion_phase(kind,t)
    a,h,roll=foundation.authored(kind,u)
    if kind not in PHASE:return a,h,roll
    # The pelvis winds against the thorax, then opens while the blade is still
    # loaded. The thorax absorbs later; actual hands keep their world-space arc.
    lead=prior.path([(0,0),(.14,-2),(.28,-4),(.36,4),(.44,8),(.50,3),(.58,-2),(.70,-3),(.80,-2),(.93,0),(1,0)],t)
    a['hipYaw']+=lead
    chest_before=motion.endpoints(a)['spine_upper'][1]
    absorb=prior.path([(0,0),(.53,0),(.68,3),(.83,-1),(1,0)],t)
    a['lower']-=absorb
    a['upper']+=absorb
    # Opposed lumbar/thorax bend articulates the trunk without consuming the
    # established hand excursion. Millimetric pelvis shift preserves chest position.
    shift=chest_before-motion.endpoints(a)['spine_upper'][1]
    a['pelvis']=[v+d for v,d in zip(a['pelvis'],shift)]
    # Small delayed nod/settle, preserving the high-load head/collar corridor.
    a['head']+=prior.path([(0,0),(.46,0),(.60,-1.5),(.73,2),(.88,-.6),(1,0)],t)
    # Plant before late blade acceleration, keep the support through braking.
    step=prior.path([(0,0),(.13,0),(.37,.12),(.76,.14),(.98,0),(1,0)],t)
    lift=0
    for start,end in ((.13,.37),(.76,.98)):
        if start<t<end:lift=.055*math.sin(math.pi*(t-start)/(end-start))
    a['feet'][1]=[.37+step,.12+lift,0]
    # Rear heel follows the hip rather than the weapon, with the toe anchored.
    roll=math.radians(prior.path([(0,0),(.29,0),(.45,12),(.63,10),(.80,0),(1,0)],t))
    a['feet'][0]=[-.33+.20*(1-math.cos(roll))+.055*math.sin(roll),.12+.20*math.sin(roll)+.055*(math.cos(roll)-1),0]
    return a,h,roll

def elbow(shoulder,wrist,side,pole_angle=0,yaw=0):
    d=wrist-shoulder;length=d.length;upper,lower=.295,.285
    if not .015<length<upper+lower-.0001:raise ValueError(f'{side} arm unreachable {length:.5f}')
    axis=d/length;along=(upper**2-lower**2+length**2)/(2*length)
    pole=Quaternion(V((0,0,1)),math.radians(yaw)) @ V((.25,.95 if side=='L' else -.95,-.3))
    bend=(pole-axis*pole.dot(axis)).normalized()
    bend=Quaternion(axis,math.radians(pole_angle)) @ bend
    return shoulder+axis*along+bend*math.sqrt(max(0,upper**2-along**2))

def segment_matrix(rig,name,start,end,yaw=0):
    rs,re=motion.rest[name];turn=Quaternion(V((0,0,1)),math.radians(yaw))
    rotation=(turn @ (re-rs)).rotation_difference(end-start) @ turn @ rig.data.bones[name].matrix_local.to_quaternion()
    return Matrix.Translation(start) @ rotation.to_matrix().to_4x4()

def set_arm(rig,side,grip,q,pole_angle=0,yaw=0):
    orientation=q @ base.hand_basis(rig,side);wrist=grip-orientation @ V((0,GRIP if side=='R' else LEFT_GRIP,0))
    shoulder=rig.pose.bones['upper_arm.'+side].head.copy()
    joint=elbow(shoulder,wrist,side,pole_angle,yaw)
    for name,start,end in [('upper_arm.'+side,shoulder,joint),('forearm.'+side,joint,wrist)]:
        rig.pose.bones[name].matrix=segment_matrix(rig,name,start,end,yaw)
        bpy.context.view_layer.update()
    rig.pose.bones['hand.'+side].matrix=Matrix.Translation(wrist) @ orientation.to_matrix().to_4x4();bpy.context.view_layer.update()

def pose(rig,kind,t,angles=None,use_keys=True):
    global ANGLE_KEYS
    if angles is None and use_keys and ANGLE_FILE.exists():
        if ANGLE_KEYS is None:ANGLE_KEYS=json.loads(ANGLE_FILE.read_text(encoding='utf-8'))['clips']
        angles=prior.path(ANGLE_KEYS[kind],motion_phase(kind,t))
    a,h,roll=authored(kind,t);motion.apply_pose(a)
    # Scapular abduction during the rising stroke keeps the shoulder pad
    # outside the collar. Bone lengths and the torso mesh remain unchanged.
    shoulder_open=prior.path([(0,0),(.15,1.5),(.32,1.5),(.45,0),(.50,0),(.59,1),(.70,1),(.83,0),(1,0)],motion_phase(kind,t)) if kind=='attack_02' else 0
    if shoulder_open:
        turn=Quaternion(V((0,0,1)),math.radians(a['chestYaw']))
        for side,sign in [('R',-1),('L',1)]:
            bone=rig.pose.bones['upper_arm.'+side];matrix=bone.matrix.copy()
            matrix.translation+=turn @ V((.01,sign*.035,-.01))*shoulder_open
            bone.matrix=matrix;bpy.context.view_layer.update()
    hip_turn=Quaternion(V((0,0,1)),math.radians(a['hipYaw']))
    for side in ('R','L'):
        hip=rig.pose.bones['thigh.'+side].head.copy();ankle=rig.pose.bones['foot.'+side].head.copy()
        delta=ankle-hip;axis=delta.normalized();pole=hip_turn @ V((1,0,0));pole=(pole-axis*pole.dot(axis)).normalized()
        joint=(hip+ankle)*.5+pole*math.sqrt(max(0,.455**2-delta.length_squared/4))
        for name,start,end in [('thigh.'+side,hip,joint),('shin.'+side,joint,ankle)]:
            rig.pose.bones[name].matrix=segment_matrix(rig,name,start,end,a['hipYaw']);bpy.context.view_layer.update()
        # Foot remains planted in its authored direction while the knee follows the hip.
        rs,re=motion.rest['foot.'+side];direction=V((.20,0,-.055))
        rig.pose.bones['foot.'+side].matrix=segment_matrix(rig,'foot.'+side,ankle,ankle+direction);bpy.context.view_layer.update()
    if roll:
        b=rig.pose.bones['foot.R'];start=b.head.copy();direction=Quaternion(V((0,1,0)),roll) @ V((.20,0,-.055))
        rs,re=motion.rest['foot.R'];rotation=(re-rs).rotation_difference(direction) @ rig.data.bones['foot.R'].matrix_local.to_quaternion()
        b.matrix=Matrix.Translation(start) @ rotation.to_matrix().to_4x4() @ Matrix.Diagonal((1,direction.length/(re-rs).length,1,1));bpy.context.view_layer.update()
    shaft=Quaternion(V((0,0,1)),math.radians(h[3])) @ Quaternion(V((0,1,0)),math.radians(90-h[4]))
    center=V(h[:3])
    for i,(side,grip) in enumerate([('R',center),('L',center+shaft @ V((0,0,-.19)))]):
        reach=grip-rig.pose.bones['upper_arm.'+side].head
        roll_angle=math.atan2(reach.dot(shaft @ V((0,1,0))),reach.dot(shaft @ V((1,0,0))))
        q=shaft @ Quaternion(V((0,0,1)),math.radians(angles[i]) if angles is not None else roll_angle+math.radians(h[5]))
        set_arm(rig,side,grip,q,pole_angle=angles[2+i] if angles is not None else 0,yaw=a['chestYaw'])
    for i,side in enumerate(('R','L')):
        expected=V((a['feet'][i][0],-.15 if side=='R' else .15,a['feet'][i][1]))
        assert (rig.pose.bones['foot.'+side].head-expected).length<.0005,(kind,t,'leg reach')

def inspect(scene,rig):
    bpy.context.view_layer.update();b=rig.pose.bones
    points={'pelvis':b['spine_lower'].head,'chest':b['spine_upper'].tail,'head':b['head'].head}
    for side in ('R','L'):
        points.update({f'shoulder{side}':b['upper_arm.'+side].head,f'elbow{side}':b['forearm.'+side].head,
                       f'hand{side}':b['hand.'+side].head,f'grip{side}':b['hand.'+side].matrix @ V((0,GRIP if side=='R' else LEFT_GRIP,0)),
                       f'knee{side}':b['shin.'+side].head,f'ankle{side}':b['foot.'+side].head})
    for name in ('grip_primary','grip_secondary','weapon_tip','trail_base','trail_butt'):
        if name in bpy.data.objects:points[name]=bpy.data.objects[name].matrix_world.translation.copy()
    error=max((points['grip_primary']-points['gripR']).length,(points['grip_secondary']-points['gripL']).length)
    assert error<.0005,('grip drift',error)
    lengths={name:round((b[name].tail-b[name].head).length,6) for name in ('upper_arm.R','forearm.R','upper_arm.L','forearm.L','thigh.R','shin.R','thigh.L','shin.L')}
    for name,actual in lengths.items():assert abs(actual-rig.data.bones[name].length)<.0001,(name,actual)
    def yaw_between(a,b):
        d=b-a
        return math.degrees(math.atan2(-d.x,d.y))
    def lean(name):
        d=b[name].tail-b[name].head
        return math.degrees(math.atan2(d.x,d.z))
    body_angles={'pelvisYaw':yaw_between(b['thigh.R'].head,b['thigh.L'].head),
                 'chestYaw':yaw_between(b['upper_arm.R'].head,b['upper_arm.L'].head),
                 'lumbarLean':lean('spine_lower'),'chestLean':lean('spine_upper'),'headLean':lean('head')}
    return {'bodyAnglesDegrees':body_angles,'joints':{k:base.project(scene,p) for k,p in points.items()},'gripErrorM':error,'limbLengths':lengths,
            'world':{k:[round(c,6) for c in v] for k,v in points.items()},'rearToe':list(b['foot.R'].tail),
            'elbowDegrees':{side:math.degrees((points['shoulder'+side]-points['elbow'+side]).angle(points['hand'+side]-points['elbow'+side])) for side in ('R','L')}}

def geometry_hash():
    import weapon_proxy04_clearance as clearance
    return hashlib.sha256(json.dumps(sorted((o.name,[list(v.co) for v in o.data.vertices]) for o in bpy.data.objects if o.type=='MESH' and not o.name.startswith(clearance.GUIDE_PREFIX))).encode()).hexdigest()

def bake(scene,rig):
    assert ANGLE_FILE.exists(),'Missing reviewed IK angle keys'
    for kind,(frames,fps) in SPECS.items():
        if not kind.startswith('attack_'):continue
        action=bpy.data.actions['PROXY_greatsword_'+kind]
        curves=list(prior.previous.curves(action))
        # Evaluate authoring without an action overriding the procedural pose.
        # Collect channels first; bulk insert avoids quadratic per-key Blender updates.
        rig.animation_data.action=None
        channels={};previous={};last=frames-1
        for k in range(last*8+1):
            frame=1+k/8
            pose(rig,kind,(frame-1)/last)
            for bone in rig.pose.bones:
                if bone.name in previous:bone.rotation_quaternion.make_compatible(previous[bone.name])
                previous[bone.name]=bone.rotation_quaternion.copy()
                for prop in ('location','rotation_quaternion','scale'):
                    data_path=bone.path_from_id(prop)
                    for index,value in enumerate(getattr(bone,prop)):
                        channels.setdefault((data_path,index),[]).extend((frame,float(value)))
            if k%160==0:print('AUTHOR_PROGRESS',kind,frame,flush=True)
        for curve in curves:
            values=channels.pop((curve.data_path,curve.array_index))
            curve.keyframe_points.clear()
            curve.keyframe_points.add(len(values)//2)
            curve.keyframe_points.foreach_set('co',values)
            for key in curve.keyframe_points:key.interpolation='LINEAR'
            curve.update()
        assert not channels,'All bone channels must already exist in saved rig'
        action['frames']=frames;action['fps']=fps
        action['polish']='Weapon Proxy 05: load, late acceleration, pelvis lead and body absorption'
        rig.animation_data.action=action
        print('BAKED',kind,flush=True)

def audit_saved(scene,rig):
    import weapon_proxy04_clearance as clearance
    audit={'savedSourceReopened':True,'sampleStepFrames':.125,'samples':0,'collisionCount':0,'maxGripErrorM':0,
           'continuousCollisionProof':False,'method':'Saved actions sampled at every eighth frame; evaluated convex anatomy/weapon; bounded anatomical seam contacts',
           'volumeCount':21,'pairsPerSample':204,'clips':{},'errors':[]}
    for kind,(frames,fps) in SPECS.items():
        rig.animation_data.action=bpy.data.actions['PROXY_greatsword_'+kind]
        last=frames if kind=='stance_idle' else frames-1
        clip={'samples':0,'collisions':0,'minimumClearanceM':math.inf,'nearestPair':None,'maxGripErrorM':0}
        for k in range(last*8+1):
            frame=1+k/8;scene.frame_set(math.floor(frame),subframe=frame%1)
            try:metrics=inspect(scene,rig)
            except AssertionError as error:
                audit['errors'].append({'clip':kind,'frame':frame,'error':str(error)});continue
            check=clearance.inspect(scene,rig,detail=False)
            assert check['volumeCount']==21 and check['testedPairs']==204
            clip['samples']+=1;audit['samples']+=1
            clip['maxGripErrorM']=max(clip['maxGripErrorM'],metrics['gripErrorM'])
            if check['minClearance']<clip['minimumClearanceM']:clip['minimumClearanceM']=check['minClearance'];clip['nearestPair']=check['nearestPair']
            if check['collisions']:
                clip['collisions']+=len(check['collisions']);audit['collisionCount']+=len(check['collisions'])
                audit['errors'].append({'clip':kind,'frame':frame,'collisions':check['collisions']})
            if k%80==0:print('SAVED_PROGRESS',kind,frame,'collisions',clip['collisions'],'errors',len(audit['errors']),flush=True)
        audit['maxGripErrorM']=max(audit['maxGripErrorM'],clip['maxGripErrorM']);audit['clips'][kind]=clip
        print('SAVED_CLEARANCE',kind,clip,flush=True)
    audit['guides']=[o.name for o in bpy.data.objects if o.name.startswith(clearance.GUIDE_PREFIX)]
    assert len(audit['guides'])==20
    assert all(bpy.data.objects[n].hide_render for n in audit['guides'])
    return audit

def main():
    p=argparse.ArgumentParser();p.add_argument('--clips',nargs='+',choices=list(SPECS),default=list(SPECS))
    p.add_argument('--probe',action='store_true');p.add_argument('--clearance',action='store_true');p.add_argument('--render',action='store_true');p.add_argument('--export-only',action='store_true');p.add_argument('--bake',action='store_true');p.add_argument('--samples',type=int,default=61)
    args=p.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else [])
    TEMP.mkdir(parents=True,exist_ok=True);file=base.OUT/'greatsword.blend'
    bpy.ops.wm.open_mainfile(filepath=str(file));scene=bpy.context.scene;rig=bpy.data.objects['NARULEM | Traveler ART01'];bind(rig)
    report={'clips':{},'errors':[]}
    if args.probe:
        rig.animation_data.action=None
        for kind in args.clips:
            poses=[]
            for i in range(args.samples):
                t=i/(args.samples-1)
                try:
                    pose(rig,kind,t);result=inspect(scene,rig)
                    if args.clearance:
                        import weapon_proxy04_clearance as clearance
                        result['clearance']=clearance.inspect(scene,rig)
                        print('CLEARANCE',kind,round(t,3),[(c['pair'],round(c['depthM'],4)) for c in result['clearance']['collisions']],flush=True)
                    poses.append(result)
                    if args.render:base.render(scene,TEMP/'probe'/kind/f'{i:02d}.png')
                except (ValueError,AssertionError) as e:report['errors'].append({'clip':kind,'t':t,'error':str(e)})
            report['clips'][kind]={'poses':poses}
        (TEMP/'probe.json').write_text(json.dumps(report,indent=2),encoding='utf-8')
        print('PROBE',json.dumps(report['errors']),flush=True);return
    assert args.bake or args.export_only,'Use --bake or --export-only explicitly'
    import weapon_proxy04_clearance as clearance
    original_geometry=geometry_hash();original_source=hashlib.sha256(file.read_bytes()).hexdigest()
    if args.bake:
        bake(scene,rig);clearance.add_guides(rig)
        assert geometry_hash()==original_geometry
        rig.animation_data.action=bpy.data.actions['PROXY_greatsword_stance_idle']
        scene.frame_start=1;scene.frame_end=24;scene.render.fps=12;scene.frame_set(1)
        scene['weapon_proxy_revision']='05 | greatsword only | aesthetic approval pending'
        scene['clearance_purpose']='Authoring only; NOT gameplay hitboxes. Render-hidden conservative anatomy guides.'
        bpy.context.preferences.filepaths.save_version=0
        candidate=TEMP/'greatsword05-candidate.blend';bpy.ops.wm.save_as_mainfile(filepath=str(candidate),compress=True)
    else:
        assert str(scene.get('weapon_proxy_revision','')).startswith('05')
        candidate=file
    bpy.ops.wm.open_mainfile(filepath=str(candidate));scene=bpy.context.scene;rig=bpy.data.objects['NARULEM | Traveler ART01']
    assert geometry_hash()==original_geometry
    gate=audit_saved(scene,rig)
    (TEMP/'saved-clearance.json').write_text(json.dumps(gate,indent=2),encoding='utf-8')
    assert not gate['errors'] and gate['collisionCount']==0,'Saved actions failed; official source preserved; see saved-clearance.json'
    if args.bake:shutil.copyfile(candidate,file)
    result={'source':file.relative_to(ROOT).as_posix(),'sourceSha256':hashlib.sha256(file.read_bytes()).hexdigest(),
            'previousSourceSha256':original_source,'geometrySha256':original_geometry,'clearanceAudit':gate,
            'authoringSha256':{p.name:hashlib.sha256(p.read_bytes()).hexdigest() for p in (Path(__file__),ANGLE_FILE,Path(foundation.__file__),Path(clearance.__file__))},'clips':{}}
    for kind in args.clips:
        frames,fps=SPECS[kind];rig.animation_data.action=bpy.data.actions['PROXY_greatsword_'+kind];scene.render.fps=fps
        clip={'frames':frames,'fps':fps,'loop':kind=='stance_idle','rendered':args.render,'poses':[]}
        for i in range(frames):
            scene.frame_set(i+1);clip['poses'].append(inspect(scene,rig))
            if args.render:base.render(scene,TEMP/'raw'/kind/f'{i:02d}.png')
        result['clips'][kind]=clip
    (TEMP/'greatsword.json').write_text(json.dumps(result,indent=2),encoding='utf-8')
    print('PROXY05_EXPORTED',list(result['clips']),flush=True)

if __name__=='__main__':main()
