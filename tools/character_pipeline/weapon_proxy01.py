"""Editable neutral weapon studies; never touches gameplay or prior Blender sources.

Blender --background --python tools/character_pipeline/weapon_proxy01.py -- --proxies
Blender --background --python tools/character_pipeline/weapon_proxy01.py -- --family sword
Blender --background --python tools/character_pipeline/weapon_proxy01.py -- --family all --export-only
Raw renders are disposable under test-results/weapon-proxy01/raw; source files are compressed.
"""
import argparse
import hashlib
import json
import math
import sys
from pathlib import Path

import bpy
from mathutils import Matrix, Quaternion, Vector as V
from bpy_extras.object_utils import world_to_camera_view

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(Path(__file__).parent))
import motion_rig as motion

SOURCE = ROOT / 'art/characters/motion-v4/narulem_motion_v4.blend'
OUT = ROOT / 'art/weapons/proxy01'
TEMP = ROOT / 'test-results/weapon-proxy01'
SIZE = (144, 128)
KINDS = ['stance_idle', 'attack_01', 'attack_02', 'attack_03', 'defend_parry_test']
# Metres, relative to the existing ~1.9m traveler. Neutral geometry only.
FAMILIES = {
 'sword': dict(label='Espada', length=.98, secondary=0, height=.96, span=.23, guard=28, fps=24, weight=1),
 'greatsword': dict(label='Espadão', length=1.55, secondary=.19, height=.88, span=.31, guard=22, fps=18, weight=1.7),
 'dagger': dict(label='Adaga', length=.43, secondary=0, height=.95, span=.23, guard=62, fps=30, weight=.55),
 'scythe': dict(label='Foice', length=1.60, secondary=.25, height=.90, span=.30, guard=14, fps=20, weight=1.4),
 'axe': dict(label='Machado', length=.87, secondary=0, height=.93, span=.27, guard=25, fps=22, weight=1.4),
 'shovel': dict(label='Pá', length=1.16, secondary=.23, height=.91, span=.29, guard=48, fps=21, weight=1.1),
 'wand': dict(label='Varinha', length=.38, secondary=0, height=.98, span=.20, guard=10, fps=22, weight=.35),
 'staff': dict(label='Cajado', length=1.66, secondary=.28, height=.94, span=.28, guard=12, fps=23, weight=1.0),
 'gauntlets': dict(label='Manoplas', length=.20, secondary=0, height=.92, span=.27, guard=80, fps=28, weight=.7),
}
# Each attack is independently authored: preparation angle, release angle,
# guard-relative hand reach, release height, lateral body drive and torso turn.
ATTACKS = {
 'sword': [(-65,125,.33,-.24,.10,17), (140,20,.31,.02,.07,-20), (85,90,.48,-.03,.12,10)],
 'greatsword': [(-60,135,.27,-.27,.10,22), (140,-45,.24,.00,.08,-25), (145,-25,.25,.13,.08,18)],
 'dagger': [(95,88,.47,-.07,.11,12), (155,55,.32,-.18,.06,-18), (-5,115,.39,-.08,.10,20)],
 'scythe': [(-65,100,.29,-.15,.07,26), (125,-20,.24,.04,.06,-27), (70,105,.08,-.16,-.06,-19)],
 'axe': [(-50,145,.32,-.25,.10,17), (145,45,.32,-.03,.07,-22), (-15,115,.40,-.19,.11,23)],
 'shovel': [(120,-25,.27,.06,.05,-14), (80,88,.42,-.13,.10,12), (-35,135,.30,-.23,.08,20)],
 'wand': [(-10,32,.30,.04,.035,9), (45,80,.38,-.07,.05,-12), (-35,18,.26,.14,-.02,14)],
 'staff': [(80,87,.41,-.08,.09,12), (130,-40,.24,.07,.06,-24), (-40,110,.30,-.13,.08,20)],
 'gauntlets': [(80,90,.48,-.02,.10,17), (85,82,.24,-.08,.09,-24), (115,5,.33,.18,.07,18)],
}


def shader():
    mat = bpy.data.materials.new('PROXY | neutral gray / no texture')
    mat.diffuse_color = (.42,.42,.42,1)
    mat.use_nodes = True
    n, links = mat.node_tree.nodes, mat.node_tree.links
    n.clear()
    normal=n.new('ShaderNodeNewGeometry'); dot=n.new('ShaderNodeVectorMath'); dot.operation='DOT_PRODUCT'
    dot.inputs[1].default_value=V((-.35,-.65,1)).normalized()
    ramp=n.new('ShaderNodeValToRGB'); ramp.color_ramp.interpolation='CONSTANT'
    ramp.color_ramp.elements.remove(ramp.color_ramp.elements[1])
    for i,(stop,tone) in enumerate([(0,.10),(.18,.25),(.48,.47),(.78,.73)]):
        e=ramp.color_ramp.elements[0] if i==0 else ramp.color_ramp.elements.new(stop)
        e.position=stop; e.color=(tone,tone,tone,1)
    emit=n.new('ShaderNodeEmission'); out=n.new('ShaderNodeOutputMaterial')
    links.new(normal.outputs['Normal'],dot.inputs[0]); links.new(dot.outputs['Value'],ramp.inputs[0])
    links.new(ramp.outputs[0],emit.inputs[0]); links.new(emit.outputs[0],out.inputs[0])
    return mat


def solid(name, outline, depth, parent, mat):
    # Watertight low-poly prism. Front/back use opposite winding.
    verts=[(x,y,z) for y in (-depth/2,depth/2) for x,z in outline]
    n=len(outline); faces=[tuple(range(n-1,-1,-1)),tuple(range(n,2*n))]
    faces += [(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]
    mesh=bpy.data.meshes.new(name);mesh.from_pydata(verts,[],faces);mesh.update()
    ob=bpy.data.objects.new(name,mesh);bpy.context.scene.collection.objects.link(ob)
    ob.parent=parent;ob.data.materials.append(mat)
    return ob


def box(name,x0,x1,z0,z1,depth,parent,mat):
    return solid(name,[(x0,z0),(x1,z0),(x1,z1),(x0,z1)],depth,parent,mat)


def empty(name,parent=None,position=(0,0,0)):
    ob=bpy.data.objects.new(name,None);bpy.context.scene.collection.objects.link(ob)
    ob.empty_display_type='ARROWS';ob.empty_display_size=.10;ob.parent=parent;ob.location=position
    return ob


def hand_basis(rig,side):
    rest=rig.data.bones['hand.'+side]
    # Local hand Y (fingers) is perpendicular to the handle axis. Fixed wrist bind.
    return (rest.tail_local-rest.head_local).rotation_difference(V((1,0,0))) @ rest.matrix_local.to_quaternion()


def root_for_hand(rig,side,name):
    root=empty(name);root.parent=rig;root.parent_type='BONE';root.parent_bone='hand.'+side
    root.matrix_basis=Matrix.Translation((0,-rig.data.bones['hand.'+side].length,0)) @ Matrix.Translation((0,.045,0)) @ hand_basis(rig,side).inverted().to_matrix().to_4x4()
    root['driven_by']='Rigid bone parenting to hand; NO independent weapon animation curves'
    empty('grip_primary'+('' if side=='R' else '_left'),root)
    return root


def make_proxy(family,rig):
    cfg=FAMILIES[family]; mat=shader();root=root_for_hand(rig,'R','weapon_root')
    if family in ('sword','greatsword','dagger'):
        length=cfg['length']; width={'sword':.075,'greatsword':.12,'dagger':.06}[family]
        box('Proxy | handle',-.033,.033,-.20 if family=='greatsword' else -.11,.10,.065,root,mat)
        box('Proxy | plain guard',-width*1.9,width*1.9,.08,.13,.07,root,mat)
        solid('Proxy | tapered blade',[(-width,.13),(width,.13),(width*.72,length-.20),(0,length-.11),(-width*.72,length-.20)],.045,root,mat)
        tip=(0,0,length-.11)
    elif family in ('scythe','staff','shovel'):
        bottom={'scythe':-.55,'staff':-.73,'shovel':-.39}[family]
        top=bottom+cfg['length'];box('Proxy | shaft',-.032,.032,bottom,top,.064,root,mat)
        if family=='scythe':
            solid('Proxy | hooked blade',[(0,top-.08),(0,top+.13),(.30,top+.12),(.62,top-.02),(.77,top-.26),(.47,top-.11),(.24,top-.05)],.055,root,mat)
            tip=(.77,0,top-.26)
        elif family=='shovel':
            solid('Proxy | spade',[(-.15,top-.30),(.15,top-.30),(.16,top-.05),(.09,top+.03),(-.09,top+.03),(-.16,top-.05)],.075,root,mat)
            tip=(0,0,top+.03)
        else:
            box('Proxy | simple staff cap',-.065,.065,top-.12,top,.095,root,mat);tip=(0,0,top)
            empty('trail_butt',root,(0,0,bottom))
    elif family=='axe':
        box('Proxy | haft',-.036,.036,-.14,.60,.072,root,mat)
        solid('Proxy | heavy axe head',[(-.07,.42),(.15,.39),(.32,.32),(.37,.66),(.16,.63),(-.07,.63)],.12,root,mat)
        tip=(.37,0,.52)
    elif family=='wand':
        solid('Proxy | tapered wand',[(-.025,-.09),(.025,-.09),(.018,.29),(-.018,.29)],.042,root,mat)
        tip=(0,0,.29)
    else:
        left=root_for_hand(rig,'L','weapon_root_left')
        for side,p in [('right',root),('left',left)]:
            box('Proxy | '+side+' cuff',-.085,.015,-.072,.072,.14,p,mat)
            solid('Proxy | '+side+' knuckles',[(.005,-.07),(.095,-.065),(.12,-.03),(.12,.045),(.08,.072),(.005,.07)],.145,p,mat)
            empty('knuckle_'+side,p,(.12,0,0))
        return
    empty('weapon_tip',root,tip);empty('trail_base',root,(0,0,.10))
    if cfg['secondary']:empty('grip_secondary',root,(0,0,-cfg['secondary']))
    root['family']=family;root['nominal_length_m']=cfg['length']


def setup(family):
    bpy.ops.wm.open_mainfile(filepath=str(SOURCE));scene=bpy.context.scene
    rig=bpy.data.objects['NARULEM | Traveler ART01'];rig.animation_data_clear()
    for action in list(bpy.data.actions):bpy.data.actions.remove(action)
    for bone in rig.pose.bones:bone.matrix_basis=Matrix.Identity(4)
    scene.render.resolution_x,scene.render.resolution_y=SIZE[0]*2,SIZE[1]*2
    scene.render.resolution_percentage=100;scene.cycles.samples=4
    scene.render.threads_mode='FIXED';scene.render.threads=4
    scene.render.film_transparent=True;scene.render.use_file_extension=True
    scene.camera.location=(4,-8,1.35);target=V((.1,0,1.35))
    scene.camera.rotation_euler=(target-scene.camera.location).to_track_quat('-Z','Y').to_euler()
    scene.camera.data.ortho_scale=4.65
    scene['weapon_family']=family;scene['status']='BLOCKOUT | aesthetic approval pending'
    scene['preview_only']='No gameplay timings, stats, hitboxes, events or runtime integration'
    bpy.context.preferences.filepaths.save_version=0
    make_proxy(family,rig);motion.bind(rig)
    rig['authoring']='Original family-specific body poses + two-bone arm solve; hand drives proxy'
    return scene,rig


def authored(family,kind,t):
    c=FAMILIES[family]; a=motion.base_pose(t)
    a.update(pelvis=[0,0,c['height']],lower=3,upper=1,head=0,hipYaw=-3,chestYaw=4,
             feet=[[-c['span'],.12,0],[c['span'],.12,0]],arms=[[-15,75],[15,70]],
             scarf=61,cloth=0,hair=0,pouch=0)
    hand=[.27,-.15,c['guard']]; energy=0;left_punch=0
    if kind=='stance_idle':
        breath=math.sin(t*2*math.pi);a['pelvis'][2]+=.009*breath
        a['upper']+=1.8*breath;a['chestYaw']+=1.6*breath;hand[1]+=.01*breath
    elif kind.startswith('attack'):
        attack=int(kind[-2:])-1;prep,release,reach,lift,drive,turn=ATTACKS[family][attack]
        # Family-specific authored accents, at native clip time, not speed hacks.
        p=.34 if family in ('greatsword','axe') else .25 if family=='dagger' else .30
        impact=p+(.16 if family in ('greatsword','axe') else .14)
        u=motion.keys([(0,0),(p,-.42),(impact,1),(.64,.75),(1,0)],t)
        energy=motion.keys([(0,0),(p,.5),(impact,1),(.7,.35),(1,0)],t)
        angle=motion.keys([(0,c['guard']),(p,prep),(impact,release),(.68,release+8),(1,c['guard'])],t)
        hand=[motion.keys([(0,.27),(p,.17),(impact,reach),(.68,reach*.85),(1,.27)],t),
              motion.keys([(0,-.15),(p,.18 if prep<0 else -.19),(impact,lift),(.68,lift-.025),(1,-.15)],t),angle]
        a['pelvis'][0]=drive*u*1.45;a['pelvis'][2]-=(.060*c['weight'])*energy
        a['lower']=3+13*u*c['weight'];a['upper']=1+10*u*c['weight']
        a['hipYaw']=-3+turn*u*.65;a['chestYaw']=4+turn*u
        a['head']=-3*energy
        # A deliberate front-foot adjustment has lift during travel, with held contacts.
        stride=.06 if family=='wand' else .13
        step=motion.keys([(0,0),(.14,0),(p,stride),(.68,stride),(.93,0),(1,0)],t)
        lift_foot=.08*math.sin(math.pi*min(1,max(0,(t-.14)/(p-.14)))) if .14<t<p else 0
        if .68<t<.93:lift_foot=.065*math.sin(math.pi*(t-.68)/.25)
        a['feet'][1][0]+=step;a['feet'][1][1]+=lift_foot
        if family=='gauntlets' and attack==1:left_punch=energy
    else:
        energy=motion.keys([(0,0),(.22,1),(.48,.86),(.7,.28),(1,0)],t)
        hand=[.27-.065*energy,-.15+.20*energy,c['guard']+(70-c['guard'])*energy]
        if family=='wand':hand[2]=12+32*energy
        if family=='gauntlets':hand=[.27-.12*energy,-.15+.13*energy,80-45*energy]
        a['pelvis'][0]=-.05*energy;a['pelvis'][2]-=.025*energy
        a['lower']=3-7*energy;a['upper']=1-5*energy;a['chestYaw']=4-16*energy
    a['scarf']=61+7*energy*math.sin(math.pi*t)
    a['cloth']=7*energy*math.sin(math.pi*t-.7)
    a['hair']=3*energy*math.sin(math.pi*t-.9);a['pouch']=5*energy*math.sin(math.pi*t-1.1)
    return a,hand,left_punch


def elbow(shoulder,wrist,side):
    d=wrist-shoulder;length=d.length;upper,lower=.295,.285
    if not .015<length<upper+lower-.0001:raise ValueError(f'Unreachable {side} arm: {length:.4f}m')
    axis=d/length;along=(upper**2-lower**2+length**2)/(2*length)
    pole=V((-.2,-.35 if side=='R' else .35,-1))
    bend=(pole-axis*pole.dot(axis)).normalized()
    return shoulder+axis*along+bend*math.sqrt(max(0,upper**2-along**2))


def pose(rig,family,kind,t):
    a,hand,left_punch=authored(family,kind,t);motion.apply_pose(a)
    chest=rig.pose.bones['spine_upper'].tail.copy()
    turn=Quaternion(V((0,0,1)),math.radians(a['chestYaw']*.28))
    q=turn @ Quaternion(V((0,1,0)),math.radians(hand[2]))
    depth=(-.04-.17*abs(math.sin(math.radians(hand[2])))) if FAMILIES[family]['secondary'] else -.22
    center=chest+V((hand[0],depth,hand[1]))
    targets={'R':(center,q)}
    secondary=FAMILIES[family]['secondary']
    if secondary:targets['L']=(center+q @ V((0,0,-secondary)),q)
    else:
        guard=chest+V((.06,.11,-.20))
        if family=='gauntlets':guard=chest+V((.17+left_punch*.29,.07-left_punch*.14,-.04+left_punch*.03))
        elif kind.startswith('attack'):guard+=V((-.06,0,.06))*math.sin(math.pi*t)
        targets['L']=(guard,Quaternion(V((0,1,0)),math.radians(85 if family=='gauntlets' else 15)))
    for side,(grip,qhand) in targets.items():
        orientation=qhand @ hand_basis(rig,side)
        wrist=grip-orientation @ V((0,.045,0))
        shoulder=rig.pose.bones['upper_arm.'+side].head.copy();joint=elbow(shoulder,wrist,side)
        for name,start,end in [('upper_arm.'+side,shoulder,joint),('forearm.'+side,joint,wrist)]:
            bone=rig.pose.bones[name];rs,re=motion.rest[name]
            rotation=(re-rs).rotation_difference(end-start) @ rig.data.bones[name].matrix_local.to_quaternion()
            bone.matrix=Matrix.Translation(start) @ rotation.to_matrix().to_4x4()
            bpy.context.view_layer.update()
        rig.pose.bones['hand.'+side].matrix=Matrix.Translation(wrist) @ orientation.to_matrix().to_4x4()
        bpy.context.view_layer.update()


def project(scene,point):
    uv=world_to_camera_view(scene,scene.camera,point)
    return [round(uv.x*SIZE[0],4),round((1-uv.y)*SIZE[1],4)]


def inspect(scene,rig,family):
    bpy.context.view_layer.update();b=rig.pose.bones
    points={'pelvis':b['spine_lower'].head,'chest':b['spine_upper'].tail,'head':b['head'].head}
    for side in ('R','L'):
        points.update({f'shoulder{side}':b['upper_arm.'+side].head,f'elbow{side}':b['forearm.'+side].head,
                       f'hand{side}':b['hand.'+side].head,f'grip{side}':b['hand.'+side].matrix @ V((0,.045,0)),
                       f'knee{side}':b['shin.'+side].head,f'ankle{side}':b['foot.'+side].head})
    names=['grip_primary','grip_secondary','weapon_tip','trail_base','trail_butt','knuckle_right','knuckle_left','grip_primary_left']
    for name in names:
        ob=bpy.data.objects.get(name)
        if ob:points[name]=ob.matrix_world.translation.copy()
    error=(points['grip_primary']-points['gripR']).length
    if FAMILIES[family]['secondary']:error=max(error,(points['grip_secondary']-points['gripL']).length)
    if family=='gauntlets':error=max(error,(points['grip_primary_left']-points['gripL']).length)
    assert error<.0005,(family,'grip drift',error)  # 0.5mm / <0.02 pixel at this camera
    lengths={name:round((b[name].tail-b[name].head).length,6) for name in ('upper_arm.R','forearm.R','upper_arm.L','forearm.L','thigh.R','shin.R','thigh.L','shin.L')}
    for name,actual in lengths.items():assert abs(actual-rig.data.bones[name].length)<.0001,(family,name,actual)
    return {'joints':{k:project(scene,p) for k,p in points.items()},'gripErrorM':error,'limbLengths':lengths,
            'world':{k:[round(c,5) for c in v] for k,v in points.items()}}


def render(scene,path):
    path.parent.mkdir(parents=True,exist_ok=True);scene.render.filepath=str(path)
    bpy.ops.render.render(write_still=True)


def create_proxies():
    for family in FAMILIES:
        scene,rig=setup(family);pose(rig,family,'stance_idle',0)
        info=inspect(scene,rig,family)
        OUT.mkdir(parents=True,exist_ok=True)
        bpy.ops.wm.save_as_mainfile(filepath=str(OUT/(family+'.blend')),compress=True)
        render(scene,TEMP/'static'/f'{family}.png')
        (TEMP/'static'/f'{family}.json').write_text(json.dumps(info),encoding='utf-8')
    print('PROXIES_READY: 9 neutral sources; static grips and limb lengths passed',flush=True)


def animate(family,export_only=False):
    path=OUT/(family+'.blend');bpy.ops.wm.open_mainfile(filepath=str(path))
    scene=bpy.context.scene;rig=bpy.data.objects['NARULEM | Traveler ART01'];motion.bind(rig)
    bpy.context.preferences.filepaths.save_version=0;rig.animation_data_create()
    if not export_only:
        rig.animation_data.action=None
        for action in list(bpy.data.actions):bpy.data.actions.remove(action)
        for kind in KINDS:
            action=bpy.data.actions.new('PROXY_'+family+'_'+kind);action.use_fake_user=True
            action['family']=family;action['clip']=kind;action['frames']=16
            action['fps']=8 if kind=='stance_idle' else FAMILIES[family]['fps']
            action['visual_only']=True;rig.animation_data.action=action;previous={}
            for i in range(17 if kind=='stance_idle' else 16):
                scene.frame_set(i+1);pose(rig,family,kind,i/(16 if kind=='stance_idle' else 15))
                inspect(scene,rig,family)
                for bone in rig.pose.bones:
                    bone.rotation_mode='QUATERNION'
                    if bone.name in previous:bone.rotation_quaternion.make_compatible(previous[bone.name])
                    previous[bone.name]=bone.rotation_quaternion.copy()
                    for prop in ('location','rotation_quaternion','scale'):bone.keyframe_insert(data_path=prop,frame=i+1,group=bone.name)
            # Integer-frame pixel export is the deliverable; linear curves avoid spline overshoot.
            for layer in action.layers:
                for strip in layer.strips:
                    for bag in strip.channelbags:
                        for curve in bag.fcurves:
                            for key in curve.keyframe_points:key.interpolation='LINEAR'
        rig.animation_data.action=bpy.data.actions['PROXY_'+family+'_stance_idle']
        scene.frame_start=1;scene.frame_end=16;scene.render.fps=8;scene.frame_set(1)
        bpy.ops.wm.save_as_mainfile(filepath=str(path),compress=True)
    # Reopen editable source and export its evaluated poses, not the author's live scene.
    bpy.ops.wm.open_mainfile(filepath=str(path));scene=bpy.context.scene;rig=bpy.data.objects['NARULEM | Traveler ART01']
    report={'family':family,'label':FAMILIES[family]['label'],'status':'BLOCKOUT','size':SIZE,'source':str(path.relative_to(ROOT)).replace('\\','/'),
            'sourceSha256':hashlib.sha256(path.read_bytes()).hexdigest(),'clips':{},'camera':{'orthoScale':scene.camera.data.ortho_scale,'fixed':True}}
    for kind in KINDS:
        action=bpy.data.actions['PROXY_'+family+'_'+kind];rig.animation_data.action=action;scene.render.fps=action['fps']
        clip={'id':action.name,'kind':kind,'fps':action['fps'],'frames':16,'loop':kind=='stance_idle','poses':[]}
        for i in range(16):
            scene.frame_set(i+1);clip['poses'].append(inspect(scene,rig,family))
            render(scene,TEMP/'raw'/family/kind/f'{i:02d}.png')
        report['clips'][kind]=clip
    (TEMP/(family+'.json')).write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
    print('FAMILY_EXPORTED',family,'5 clips / 80 frames; source reopened; grip PASS',flush=True)


if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('--proxies',action='store_true')
    parser.add_argument('--family',choices=list(FAMILIES)+['all']);parser.add_argument('--export-only',action='store_true')
    args=parser.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else [])
    TEMP.mkdir(parents=True,exist_ok=True)
    if args.proxies:create_proxies()
    if args.family:
        for family in FAMILIES if args.family=='all' else [args.family]:animate(family,args.export_only)
