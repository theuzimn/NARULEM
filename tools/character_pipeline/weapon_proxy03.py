"""Greatsword-only pilot. Edit saved actions; world-space grips drive rigid arms.

Blender --background --python this.py -- [--render] [--export-only] [--clips ...]
No mesh/rig construction, no runtime or other-family output.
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
import weapon_proxy02 as previous
import motion_rig as motion

ROOT = base.ROOT
TEMP = ROOT / 'test-results/weapon-proxy03'
SPECS = {'stance_idle': (24,12), 'attack_01': (40,24), 'attack_02': (44,24),
         'attack_03': (44,24), 'defend_parry_test': (32,24)}
# Body: root X/Z, lumbar/chest tilt, hip/chest yaw. Hands: world X/Z, blade tilt.
B0 = [0,.86,8,8,-8,-12]
H0 = [-.08,.88,-110]
BODY = {
 'attack_01': [(0,B0),(.31,[-.08,.80,-7,-3,-20,-25]),(.49,[.17,.80,20,22,20,8]),(.64,[.22,.76,28,30,24,12]),(.82,[.12,.82,12,14,5,2]),(1,B0)],
 'attack_02': [(0,B0),(.16,[0,.82,8,10,-16,-18]),(.31,[-.08,.77,5,7,-22,-15]),(.50,[.13,.84,14,20,20,8]),(.65,[.16,.85,10,12,18,10]),(.83,[.07,.84,8,10,0,-5]),(1,B0)],
 'attack_03': [(0,B0),(.32,[-.12,.81,-7,-10,-24,-38]),(.49,[.18,.80,21,24,20,0]),(.64,[.22,.77,27,31,24,12]),(.83,[.10,.82,12,12,2,0]),(1,B0)],
 'defend_parry_test': [(0,B0),(.29,[.02,.83,10,12,2,0]),(.43,[-.07,.79,-6,-8,-15,-14]),(.62,[-.03,.80,4,5,-10,-7]),(1,B0)],
}
HANDS = {
 'attack_01': [(0,H0),(.35,[-.28,1.70,-50]),(.54,[.976,1.15,103]),(.66,[.86,.80,110]),(.83,[.40,1.37,30]),(1,H0)],
 'attack_02': [(0,H0),(.17,[.40,1.36,45]),(.35,[.22,.86,110]),(.48,[.60,1.20,75]),(.56,[.825,1.56,32]),(.67,[.48,1.78,-10]),(.84,[.20,1.10,-90]),(1,H0)],
 'attack_03': [(0,H0),(.36,[-.52,1.23,-82]),(.54,[.97,1.18,100]),(.67,[.97,.96,122]),(.84,[.40,1.35,25]),(1,H0)],
 'defend_parry_test': [(0,H0),(.31,[.45,1.30,-10]),(.45,[.26,1.29,-28]),(.64,[.40,1.16,15]),(.83,[.20,1.20,-65]),(1,H0)],
}

def path(keys,t):
    """Shape-preserving cubic with continuous velocity through monotone keys."""
    if isinstance(keys[0][1], (list,tuple)):
        return [path([(x,y[j]) for x,y in keys],t) for j in range(len(keys[0][1]))]
    x,y=zip(*keys); n=len(x)
    d=[(y[i+1]-y[i])/(x[i+1]-x[i]) for i in range(n-1)]
    m=[0.0]*n
    for i in range(1,n-1):
        if d[i-1]*d[i]>0:
            h0=x[i]-x[i-1];h1=x[i+1]-x[i]
            w1=2*h1+h0;w2=h1+2*h0
            m[i]=(w1+w2)/(w1/d[i-1]+w2/d[i])
    i=next((i for i in range(n-1) if t<=x[i+1]),n-2)
    h=x[i+1]-x[i];u=max(0,min(1,(t-x[i])/h))
    return (2*u**3-3*u*u+1)*y[i]+(u**3-2*u*u+u)*h*m[i]+(-2*u**3+3*u*u)*y[i+1]+(u**3-u*u)*h*m[i+1]

def authored(kind,t):
    a=motion.base_pose(0)
    b=path(BODY[kind],t) if kind!='stance_idle' else B0.copy()
    h=path(HANDS[kind],t) if kind!='stance_idle' else H0.copy()
    if kind=='stance_idle':
        breath=math.sin(2*math.pi*t)
        b[1]+=.006*breath;b[3]+=.8*breath;h[1]+=.006*breath
    a.update(pelvis=[b[0],0,b[1]],lower=b[2],upper=b[3],hipYaw=b[4],chestYaw=b[5],head=-b[3]*.20,
             feet=[[-.33,.12,0],[.37,.12,0]],scarf=61,cloth=0,hair=0,pouch=0)
    roll=0
    if kind.startswith('attack'):
        step=path([(0,0),(.13,0),(.42,.14),(.77,.14),(.98,0),(1,0)],t)
        lift=0
        for start,end in ((.13,.42),(.77,.98)):
            if start<t<end:lift=.065*math.sin(math.pi*(t-start)/(end-start))
        a['feet'][1][0]+=step;a['feet'][1][1]+=lift
        roll=math.radians(path([(0,0),(.32,0),(.47,12),(.66,10),(.82,0),(1,0)],t))
        a['feet'][0][0]+=.20*(1-math.cos(roll))+.055*math.sin(roll)
        a['feet'][0][1]+=.20*math.sin(roll)+.055*(math.cos(roll)-1)
        e=math.sin(math.pi*t)
        a.update(scarf=61+9*e*math.sin(math.pi*t-.3),cloth=8*e*math.sin(math.pi*t-.5),hair=4*e*math.sin(math.pi*t-.8),pouch=6*e*math.sin(math.pi*t-1))
    return a,h,roll

def pose(rig,kind,t):
    a,h,roll=authored(kind,t);motion.apply_pose(a)
    if roll:
        foot=rig.pose.bones['foot.R'];start=foot.head.copy()
        direction=Quaternion(V((0,1,0)),roll) @ V((.20,0,-.055))
        rs,re=motion.rest['foot.R']
        rotation=(re-rs).rotation_difference(direction) @ rig.data.bones['foot.R'].matrix_local.to_quaternion()
        foot.matrix=Matrix.Translation(start) @ rotation.to_matrix().to_4x4() @ Matrix.Diagonal((1,direction.length/(re-rs).length,1,1))
        bpy.context.view_layer.update()
    # Explicit world trajectory: the grip is not a small chest-local orbit.
    q=Quaternion(V((0,0,1)),math.radians(-8)) @ Quaternion(V((0,1,0)),math.radians(h[2]))
    center=V((h[0],-.08,h[1]))
    for side,grip in [('R',center),('L',center+q @ V((0,0,-.19)))]:
        orientation=q @ base.hand_basis(rig,side)
        wrist=grip-orientation @ V((0,.045,0))
        shoulder=rig.pose.bones['upper_arm.'+side].head.copy()
        try: joint=base.elbow(shoulder,wrist,side)
        except ValueError as e: raise ValueError((kind,round(t,4),str(e),list(shoulder),list(wrist))) from e
        for name,start,end in [('upper_arm.'+side,shoulder,joint),('forearm.'+side,joint,wrist)]:
            rs,re=motion.rest[name]
            rotation=(re-rs).rotation_difference(end-start) @ rig.data.bones[name].matrix_local.to_quaternion()
            rig.pose.bones[name].matrix=Matrix.Translation(start) @ rotation.to_matrix().to_4x4()
            bpy.context.view_layer.update()
        rig.pose.bones['hand.'+side].matrix=Matrix.Translation(wrist) @ orientation.to_matrix().to_4x4()
        bpy.context.view_layer.update()
    for i,side in enumerate(('R','L')):
        expected=V((a['feet'][i][0],-.15 if side=='R' else .15,a['feet'][i][1]))
        assert (rig.pose.bones['foot.'+side].head-expected).length<.0005,(kind,t,'leg reach')

def inspect(scene,rig):
    result=base.inspect(scene,rig,'greatsword')
    result['elbowDegrees']={}
    for side in ('R','L'):
        w=result['world'];s,e,h=[V(w[n+side]) for n in ('shoulder','elbow','hand')]
        result['elbowDegrees'][side]=round(math.degrees((s-e).angle(h-e)),3)
    result['rearToe']=list(rig.pose.bones['foot.R'].tail)
    return result

def main():
    p=argparse.ArgumentParser();p.add_argument('--clips',nargs='+',choices=list(SPECS),default=list(SPECS))
    p.add_argument('--render',action='store_true');p.add_argument('--export-only',action='store_true')
    p.add_argument('--check-only',action='store_true')
    args=p.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else [])
    file=base.OUT/'greatsword.blend';bpy.ops.wm.open_mainfile(filepath=str(file))
    scene=bpy.context.scene;rig=bpy.data.objects['NARULEM | Traveler ART01'];motion.bind(rig)
    bpy.context.preferences.filepaths.save_version=0
    geometry=lambda:hashlib.sha256(json.dumps([(o.name,[list(v.co) for v in o.data.vertices]) for o in bpy.data.objects if o.type=='MESH']).encode()).hexdigest()
    original_geometry=geometry()
    if not args.export_only:
        # Validate dense authored samples before touching saved actions.
        for kind in args.clips:
            extent=[]
            for i in range(121):
                pose(rig,kind,i/120);p=inspect(scene,rig)
                if .46<i/120<.7:extent.append(p['elbowDegrees']['R'])
            print('REACH_PASS',kind,'active elbow max',round(max(extent),1),flush=True)
        if args.check_only:return
        for kind in args.clips:
            frames,fps=SPECS[kind];action=bpy.data.actions['PROXY_greatsword_'+kind]
            rig.animation_data.action=action
            for c in previous.curves(action):c.keyframe_points.clear()
            prior={}
            for i in range(frames+1 if kind=='stance_idle' else frames):
                scene.frame_set(i+1);pose(rig,kind,i/(frames if kind=='stance_idle' else frames-1))
                for b in rig.pose.bones:
                    if b.name in prior:b.rotation_quaternion.make_compatible(prior[b.name])
                    prior[b.name]=b.rotation_quaternion.copy()
                    for prop in ('location','rotation_quaternion','scale'):b.keyframe_insert(data_path=prop,frame=i+1,group=b.name)
            for c in previous.curves(action):
                for k in c.keyframe_points:k.interpolation='LINEAR'
            action['frames']=frames;action['fps']=fps
            action['polish']='Weapon Proxy 03: world grip paths, extended arms, heavy recovery'
        assert geometry()==original_geometry
        rig.animation_data.action=bpy.data.actions['PROXY_greatsword_stance_idle']
        scene.frame_start=1;scene.frame_end=24;scene.render.fps=12;scene.frame_set(1)
        scene['weapon_proxy_revision']='03 | greatsword pilot | aesthetic approval pending'
        bpy.ops.wm.save_as_mainfile(filepath=str(file),compress=True)
    bpy.ops.wm.open_mainfile(filepath=str(file));scene=bpy.context.scene;rig=bpy.data.objects['NARULEM | Traveler ART01']
    output=TEMP/'greatsword.json';TEMP.mkdir(parents=True,exist_ok=True)
    report=json.loads(output.read_text()) if output.exists() else {'clips':{}}
    report.update(source=str(file.relative_to(ROOT)).replace('\\','/'),sourceSha256=hashlib.sha256(file.read_bytes()).hexdigest())
    for kind in args.clips:
        action=bpy.data.actions['PROXY_greatsword_'+kind];rig.animation_data.action=action
        n,fps=action['frames'],action['fps'];scene.render.fps=fps
        clip={'frames':n,'fps':fps,'loop':kind=='stance_idle','poses':[],'rendered':args.render}
        for i in range(n):
            scene.frame_set(i+1);clip['poses'].append(inspect(scene,rig))
            if args.render:base.render(scene,TEMP/'raw'/kind/f'{i:02d}.png')
        report['clips'][kind]=clip
    output.write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
    print('PILOT_EXPORTED',list(report['clips']),flush=True)

if __name__=='__main__':main()
