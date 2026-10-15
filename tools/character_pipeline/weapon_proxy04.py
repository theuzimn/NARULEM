"""Greatsword only: spatially distinct strokes and body-clear recovery corridors."""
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
import weapon_proxy03 as prior
base=prior.base;motion=prior.motion;ROOT=base.ROOT
TEMP=ROOT/'test-results/weapon-proxy04'
SPECS={'stance_idle':(24,12),'attack_01':(44,24),'attack_02':(44,24),'attack_03':(48,24),'defend_parry_test':(36,24)}
GRIP=.100  # existing visible fingers span to 0.122 m; the shaft sits inside them
LEFT_GRIP=.100
ANGLE_FILE=Path(__file__).with_name('weapon_proxy04_poses.json')
ANGLE_KEYS=None

def bind(rig):
    # Explicit world-space segment lengths must not inherit parent shear.
    # Rest geometry/lengths are unchanged; each authored bone owns its scale.
    for bone in rig.data.bones:bone.inherit_scale='NONE'
    motion.bind(rig)
    root=bpy.data.objects['weapon_root']
    root.matrix_basis=Matrix.Translation((0,-rig.data.bones['hand.R'].length,0)) @ Matrix.Translation((0,GRIP,0)) @ base.hand_basis(rig,'R').inverted().to_matrix().to_4x4()
B0=[0,.86,8,8,-10,-10]
# World X/Y/Z, shaft azimuth/elevation, roll. +X forward, -Y camera-near side.
H0=[.45,-.16,1.10,-35,-25,0]
BODY={
 'attack_01':[(0,B0),(.28,[-.12,.80,-4,4,-35,-70]),(.45,[.13,.81,15,18,-5,-20]),(.56,[.20,.80,21,23,25,10]),(.67,[.18,.78,15,18,30,100]),(.80,[.10,.82,10,12,0,-20]),(.90,[.03,.84,8,8,-12,-20]),(1,B0)],
 'attack_02':[(0,B0),(.30,[.01,.83,5,10,-25,-60]),(.48,[.13,.83,17,20,-3,-15]),(.58,[.19,.82,24,22,24,15]),(.69,[.18,.82,13,15,35,45]),(.82,[.16,.82,14,18,0,-20]),(.91,[.02,.83,8,8,-12,-20]),(1,B0)],
 'attack_03':[(0,B0),(.23,[-.10,.81,-6,-4,-28,-65]),(.35,[-.05,.85,-5,-8,-20,-60]),(.47,[.17,.85,20,20,8,0]),(.58,[.22,.80,20,25,28,15]),(.68,[.20,.79,20,23,30,40]),(.83,[.08,.84,16,10,-5,-20]),(.92,[.02,.82,10,8,-15,-20]),(1,B0)],
 'defend_parry_test':[(0,B0),(.31,[.05,.82,10,12,-5,-25]),(.46,[-.03,.80,5,8,-20,-35]),(.70,[.02,.81,12,8,-15,-20]),(1,B0)],
}
HANDS={
 'attack_01':[(0,H0),(.30,[-.32,-.40,1.25,-100,0,0]),(.46,[.54,-.38,1.26,-50,5,0]),(.57,[.86,.02,1.22,10,-5,0]),(.69,[.76,.32,1.23,50,-8,0]),(.81,[.56,-.18,1.45,0,70,0]),(.91,[.40,-.38,1.18,-65,-15,0]),(1,H0)],
 'attack_02':[(0,H0),(.32,[-.16,-.48,1.07,-80,-35,0]),(.50,[.73,-.23,1.45,-25,25,0]),(.59,[.86,0,1.48,25,55,0]),(.70,[.78,-.02,1.58,55,72,0]),(.83,[.62,-.30,1.40,-65,55,0]),(.92,[.40,-.40,1.15,-60,-10,0]),(1,H0)],
 'attack_03':[(0,H0),(.24,[-.30,-.40,1.50,-110,50,0]),(.36,[-.30,-.40,1.61,-100,65,0]),(.49,[.74,-.28,1.53,-15,30,0]),(.59,[.87,.06,1.15,10,-20,0]),(.69,[.78,.23,1.15,50,-28,0]),(.84,[.52,-.30,1.13,-35,-15,0]),(.93,[.40,-.39,1.10,-55,-20,0]),(1,H0)],
 'defend_parry_test':[(0,H0),(.32,[.55,-.18,1.31,-20,70,0]),(.47,[.37,-.25,1.30,-35,75,0]),(.71,[.44,-.34,1.22,-60,30,0]),(.85,[.40,-.38,1.15,-45,-5,0]),(1,H0)],
}

def authored(kind,t):
    a=motion.base_pose(0)
    b=prior.path(BODY[kind],t) if kind!='stance_idle' else B0.copy()
    h=prior.path(HANDS[kind],t) if kind!='stance_idle' else H0.copy()
    if kind=='stance_idle':
        breath=math.sin(2*math.pi*t);b[1]+=.005*breath;b[3]+=.7*breath;h[2]+=.005*breath
    b[2]*=.55;b[4]*=.45
    a.update(pelvis=[b[0],0,b[1]],lower=b[2],upper=b[3],hipYaw=b[4],chestYaw=b[5],head=-b[3]*.2,
             feet=[[-.33,.12,0],[.37,.12,0]],scarf=61,cloth=0,hair=0,pouch=0)
    roll=0
    if kind.startswith('attack'):
        step=prior.path([(0,0),(.13,0),(.42,.14),(.77,.14),(.98,0),(1,0)],t)
        lift=0
        for start,end in ((.13,.42),(.77,.98)):
            if start<t<end:lift=.065*math.sin(math.pi*(t-start)/(end-start))
        a['feet'][1][0]+=step;a['feet'][1][1]+=lift
        roll=math.radians(prior.path([(0,0),(.32,0),(.47,12),(.66,10),(.82,0),(1,0)],t))
        a['feet'][0][0]+=.20*(1-math.cos(roll))+.055*math.sin(roll)
        a['feet'][0][1]+=.20*math.sin(roll)+.055*(math.cos(roll)-1)
        e=math.sin(math.pi*t)
        a.update(scarf=61+9*e*math.sin(math.pi*t-.3),cloth=8*e*math.sin(math.pi*t-.5),hair=4*e*math.sin(math.pi*t-.8),pouch=6*e*math.sin(math.pi*t-1))
    # A curved outside corridor, not a straight chord through the belly.
    # This controls the authored primary grip only; real hull checks still gate it.
    chest=motion.endpoints(a)['spine_upper'][1]
    radial=V((h[0]-chest.x,h[1]-chest.y,0))
    high=max(0,min(1,(h[2]-chest.z-.10)/.20));high=high*high*(3-2*high)
    corridor=.49-.11*high
    if radial.length<corridor:
        radial=radial.normalized()*corridor;h[0]=chest.x+radial.x;h[1]=chest.y+radial.y
    a['chestYaw']=.25*a['chestYaw']+.75*math.degrees(math.atan2(radial.y,radial.x))
    if kind=='attack_01':
        # Unfold the elbow before changing shaft roll; keep the whole grip
        # corridor outside the chest instead of flipping a folded forearm.
        extra=prior.path([(0,0),(.30,0),(.35,.025),(.40,.025),(.46,0),(1,0)],t)
        chest=motion.endpoints(a)['spine_upper'][1]
        outward=V((h[0]-chest.x,h[1]-chest.y,0)).normalized()
        h[0]+=outward.x*extra;h[1]+=outward.y*extra
    if kind=='attack_03':
        a['head']=-b[3]*.2+prior.path([(0,0),(.08,0),(.15,1),(.43,1),(.49,0),(1,0)],t)*b[3]*.75
        a['head']+=prior.path([(0,0),(.10,0),(.14,-3),(.42,-3),(.47,0),(1,0)],t)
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
        angles=prior.path(ANGLE_KEYS[kind],t)
    a,h,roll=authored(kind,t);motion.apply_pose(a)
    # Scapular abduction during the rising stroke keeps the shoulder pad
    # outside the collar. Bone lengths and the torso mesh remain unchanged.
    shoulder_open=prior.path([(0,0),(.15,1.5),(.32,1.5),(.45,0),(.50,0),(.59,1),(.70,1),(.83,0),(1,0)],t) if kind=='attack_02' else 0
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
    return {'joints':{k:base.project(scene,p) for k,p in points.items()},'gripErrorM':error,'limbLengths':lengths,
            'world':{k:[round(c,6) for c in v] for k,v in points.items()},'rearToe':list(b['foot.R'].tail),
            'elbowDegrees':{side:math.degrees((points['shoulder'+side]-points['elbow'+side]).angle(points['hand'+side]-points['elbow'+side])) for side in ('R','L')}}

def geometry_hash():
    import weapon_proxy04_clearance as clearance
    return hashlib.sha256(json.dumps(sorted((o.name,[list(v.co) for v in o.data.vertices]) for o in bpy.data.objects if o.type=='MESH' and not o.name.startswith(clearance.GUIDE_PREFIX))).encode()).hexdigest()

def bake(scene,rig):
    assert ANGLE_FILE.exists(),'Missing reviewed IK angle keys'
    for kind,(frames,fps) in SPECS.items():
        action=bpy.data.actions['PROXY_greatsword_'+kind];rig.animation_data.action=action
        for curve in prior.previous.curves(action):curve.keyframe_points.clear()
        previous={};last=frames if kind=='stance_idle' else frames-1
        for k in range(last*8+1):
            frame=1+k/8;scene.frame_set(math.floor(frame),subframe=frame%1)
            pose(rig,kind,(frame-1)/last)
            for bone in rig.pose.bones:
                if bone.name in previous:bone.rotation_quaternion.make_compatible(previous[bone.name])
                previous[bone.name]=bone.rotation_quaternion.copy()
                for prop in ('location','rotation_quaternion','scale'):bone.keyframe_insert(data_path=prop,frame=frame,group=bone.name)
        for curve in prior.previous.curves(action):
            for key in curve.keyframe_points:key.interpolation='LINEAR'
        action['frames']=frames;action['fps']=fps;action['polish']='Weapon Proxy 04: distinct spatial paths; authoring clearance'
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
        scene['weapon_proxy_revision']='04 | greatsword only | aesthetic approval pending'
        scene['clearance_purpose']='Authoring only; NOT gameplay hitboxes. Render-hidden conservative anatomy guides.'
        bpy.context.preferences.filepaths.save_version=0
        candidate=TEMP/'greatsword04-candidate.blend';bpy.ops.wm.save_as_mainfile(filepath=str(candidate),compress=True)
    else:
        assert str(scene.get('weapon_proxy_revision','')).startswith('04')
        candidate=file
    bpy.ops.wm.open_mainfile(filepath=str(candidate));scene=bpy.context.scene;rig=bpy.data.objects['NARULEM | Traveler ART01']
    assert geometry_hash()==original_geometry
    gate=audit_saved(scene,rig)
    (TEMP/'saved-clearance.json').write_text(json.dumps(gate,indent=2),encoding='utf-8')
    assert not gate['errors'] and gate['collisionCount']==0,'Saved actions failed; official source preserved; see saved-clearance.json'
    if args.bake:shutil.copyfile(candidate,file)
    result={'source':file.relative_to(ROOT).as_posix(),'sourceSha256':hashlib.sha256(file.read_bytes()).hexdigest(),
            'previousSourceSha256':original_source,'geometrySha256':original_geometry,'clearanceAudit':gate,
            'authoringSha256':{p.name:hashlib.sha256(p.read_bytes()).hexdigest() for p in (Path(__file__),ANGLE_FILE,Path(clearance.__file__))},'clips':{}}
    for kind in args.clips:
        frames,fps=SPECS[kind];rig.animation_data.action=bpy.data.actions['PROXY_greatsword_'+kind];scene.render.fps=fps
        clip={'frames':frames,'fps':fps,'loop':kind=='stance_idle','rendered':args.render,'poses':[]}
        for i in range(frames):
            scene.frame_set(i+1);clip['poses'].append(inspect(scene,rig))
            if args.render:base.render(scene,TEMP/'raw'/kind/f'{i:02d}.png')
        result['clips'][kind]=clip
    (TEMP/'greatsword.json').write_text(json.dumps(result,indent=2),encoding='utf-8')
    print('PROXY04_EXPORTED',list(result['clips']),flush=True)

if __name__=='__main__':main()
