"""NARULEM ART 01: original editable character, three authored cycles, real Blender render.

blender --background --python tools/character_pipeline/foundation01.py -- --render
No imports from the old procedural pose library. Does not replace gameplay assets.
"""
import argparse
import json
import math
import sys
from pathlib import Path

import bpy
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Matrix, Quaternion, Vector

ROOT = Path(__file__).resolve().parents[2]
p = argparse.ArgumentParser()
p.add_argument('--render', action='store_true')
p.add_argument('--preview', action='store_true', help='Render first idle frame only')
p.add_argument('--out', default='art/characters/foundation01')
opt = p.parse_args(sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else [])
OUT = ROOT / opt.out
OUT.mkdir(parents=True, exist_ok=True)
V = Vector
PI = math.pi
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = 'CYCLES'
scene.cycles.device = 'CPU'
scene.cycles.samples = 8
scene.cycles.use_denoising = False
scene.cycles.max_bounces = 1
scene.render.threads_mode = 'FIXED'
scene.render.threads = 4
scene.render.resolution_x, scene.render.resolution_y = 256, 320
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = 'PNG'
scene.render.image_settings.color_mode = 'RGBA'
scene.render.film_transparent = True
scene.render.fps = 24
scene.render.image_settings.color_depth = '8'
scene.view_settings.view_transform = 'Standard'
scene.view_settings.look = 'None'
scene.world = bpy.data.worlds.new('Studio transparent')
scene.world.color = (.12, .12, .12)


def linear(rgb):
    c = [int(rgb[i:i+2], 16) / 255 for i in (0, 2, 4)]
    return tuple(x / 12.92 if x <= .04045 else ((x + .055) / 1.055)**2.4 for x in c)


def cel(name, colors):
    """Four discrete bands from actual surface normals, stable fixed art lighting."""
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*linear(colors[2]), 1)
    mat.use_nodes = True
    nodes, links = mat.node_tree.nodes, mat.node_tree.links
    nodes.clear()
    geom = nodes.new('ShaderNodeNewGeometry')
    dot = nodes.new('ShaderNodeVectorMath')
    dot.operation = 'DOT_PRODUCT'
    dot.inputs[1].default_value = V((-.35, -.65, 1)).normalized()
    ramp = nodes.new('ShaderNodeValToRGB')
    ramp.color_ramp.interpolation = 'CONSTANT'
    ramp.color_ramp.elements.remove(ramp.color_ramp.elements[1])
    for i, (stop, color) in enumerate(zip((0, .16, .48, .78), colors)):
        e = ramp.color_ramp.elements[0] if i == 0 else ramp.color_ramp.elements.new(stop)
        e.position, e.color = stop, (*linear(color), 1)
    emit = nodes.new('ShaderNodeEmission')
    out = nodes.new('ShaderNodeOutputMaterial')
    links.new(geom.outputs['Normal'], dot.inputs[0])
    links.new(dot.outputs['Value'], ramp.inputs[0])
    links.new(ramp.outputs[0], emit.inputs[0])
    links.new(emit.outputs[0], out.inputs[0])
    return mat


M = {
    'teal': cel('01 | Petrol wool', ['17353d','245560','3b7880','68a1a2']),
    'dark': cel('02 | Slate trousers', ['1d2836','2e4050','485b6b','687c87']),
    'skin': cel('03 | Warm skin', ['8d4f37','bd7950','e5ac75','f8d59b']),
    'hair': cel('04 | Chestnut hair', ['2b2026','503132','81513b','ad7850']),
    'scarf': cel('05 | Sand linen', ['806043','af8b55','ddba78','f1dba2']),
    'leather': cel('06 | Worn leather', ['382930','613c32','925d3e','ba8756']),
    'metal': cel('07 | Old brass', ['63513e','99835a','cbb884','f0e1af']),
    'eye': cel('08 | Ink', ['171e28']*4),
    'white': cel('09 | Eye ivory', ['dfd2b7']*4),
    'far_cloth': cel('10 | Far sleeve depth', ['162f38','214651','30616d','528b93']),
    'far_pants': cel('11 | Far leg depth', ['18212d','253744','3a4d5c','536974']),
}
parts = []


def mesh(name, verts, faces, mat, bone=None, weights=None):
    data = bpy.data.meshes.new(name)
    data.from_pydata(verts, [], faces)
    data.update()
    ob = bpy.data.objects.new(name, data)
    scene.collection.objects.link(ob)
    ob.data.materials.append(M[mat])
    if bone or weights:
        groups = weights or {bone: [(i, 1) for i in range(len(verts))]}
        for key, assignments in groups.items():
            g = ob.vertex_groups.new(name=key)
            for index, weight in assignments:
                if weight > 0:
                    g.add([index], weight, 'REPLACE')
        mod = ob.modifiers.new('Traveler armature', 'ARMATURE')
        mod.object = rig
        mod.use_deform_preserve_volume = True
    parts.append(ob)
    return ob


def ellipsoid(name, center, scale, mat, bone, segments=12, rings=8):
    verts, faces = [], []
    for j in range(rings + 1):
        lat = -PI/2 + PI*j/rings
        for i in range(segments):
            a = 2*PI*i/segments
            verts.append(tuple(V(center) + V((math.cos(lat)*math.cos(a)*scale[0], math.cos(lat)*math.sin(a)*scale[1], math.sin(lat)*scale[2]))))
    for j in range(rings):
        for i in range(segments):
            a, b = j*segments+i, j*segments+(i+1)%segments
            faces.append((a, b, b+segments, a+segments))
    return mesh(name, verts, faces, mat, bone)


def tube(name, centers, radii, mat, bone, segments=10):
    """Tapered loft, not rectangular blocks. Radius pairs describe side/depth."""
    points = [V(v) for v in centers]
    verts, faces = [], []
    for j, (c, r) in enumerate(zip(points, radii)):
        d = points[min(j+1, len(points)-1)] - points[max(0,j-1)]
        z = d.normalized()
        x = V((0,1,0)).cross(z).normalized()
        y = z.cross(x).normalized()
        for i in range(segments):
            a = 2*PI*i/segments
            verts.append(tuple(c + x*math.cos(a)*r[0] + y*math.sin(a)*r[1]))
    for j in range(len(points)-1):
        for i in range(segments):
            a, b = j*segments+i, j*segments+(i+1)%segments
            faces.append((a,b,b+segments,a+segments))
    faces += [tuple(range(segments-1,-1,-1)), tuple((len(points)-1)*segments+i for i in range(segments))]
    return mesh(name, verts, faces, mat, bone)


def segment(name, a, b, radius_a, radius_b, mat, bone):
    a, b = V(a), V(b)
    return tube(name, [a, a.lerp(b,.14), a.lerp(b,.7), b], [radius_a, radius_a, radius_b, (radius_b[0]*.85,radius_b[1]*.85)], mat, bone)


def ik_knee(hip, ankle, length=.455):
    direction = ankle-hip
    dist = min(direction.length, length*1.995)
    mid = (hip+ankle)*.5
    bend = V((-direction.z, 0, direction.x)).normalized()
    return mid + bend*math.sqrt(max(0, length*length-dist*dist/4))


def pose(name, t):
    w = 2*PI*t
    running, moving = name == 'run', name != 'idle'
    bob = (.042 if running else .025)*math.cos(2*w-.8) if moving else .009*math.sin(w)
    pelvis = V((-.035 if not moving else .005, 0, (.94 if running else .982 if moving else .999)+bob))
    lean = .14 if running else .035 if moving else -.014
    twist = (.04 if running else .028)*math.sin(w) if moving else .008*math.sin(w)
    chest = pelvis+V((lean, 0, .48))
    neck = chest+V((.01, 0, .15))
    head = neck+V((.015, 0, .20))
    bones = {'root': (V((0,0,0)), V((0,0,.15))), 'pelvis': (pelvis-V((0,0,.1)),pelvis+V((0,0,.1))),
             'spine': (pelvis, chest), 'chest': (chest, neck), 'head': (neck, head+V((0,0,.14)))}
    joints = {'pelvis': pelvis, 'chest': chest, 'head': head}
    for side, sign in [('L', 1), ('R', -1)]:
        phase = (t + (0 if side == 'R' else .5)) % 1
        depth = sign*.15
        hip = pelvis + V((sign*twist, depth, -.015))
        if moving:
            duty, stride = (.38,.40) if running else (.61,.285)
            if phase < duty:
                u = phase/duty
                x, z = stride*(1-2*u), .12 + .015*math.sin(PI*u)
                foot_angle = .22*max(0,(u-.8)/.2)
            else:
                u = (phase-duty)/(1-duty)
                x = -stride+2*stride*(u*u*(3-2*u))
                z = .12 + (.42 if running else .18)*math.sin(PI*u)
                foot_angle = .35*math.sin(PI*u)
        else:
            x, z, foot_angle = (-.12 if side == 'R' else .12), .12, 0
        ankle = V((x,depth,z))
        knee = ik_knee(hip,ankle)
        toe = ankle+V((.20*math.cos(foot_angle),0,-.055+.20*math.sin(foot_angle)))
        shoulder = chest+V((-sign*twist,sign*.235,.015))
        if moving:
            swing = -(.82 if running else .53)*math.cos(2*PI*phase)
            bend = 1.3 if running else .30 + .1*math.sin(2*PI*phase)
        else:
            swing = (.35 if side == 'L' else -.22) + .018*math.sin(w-.6)
            bend = .18
        elbow = shoulder+V((.295*math.sin(swing),sign*.018,-.295*math.cos(swing)))
        hand = elbow+V((.285*math.sin(swing+bend),sign*.007,-.285*math.cos(swing+bend)))
        finger = hand+V((.018,0,-.085))
        bones.update({f'thigh.{side}':(hip,knee), f'shin.{side}':(knee,ankle), f'foot.{side}':(ankle,toe),
                      f'upper_arm.{side}':(shoulder,elbow),f'forearm.{side}':(elbow,hand),f'hand.{side}':(hand,finger)})
        for k, val in [('shoulder',shoulder),('elbow',elbow),('hand',hand),('hip',hip),('knee',knee),('foot',ankle)]:
            joints[k+side] = val
    # Authored overlapping motion. Two articulated scarf tails, independent tunic hems and forelock.
    wind = .20 if running else .07 if moving else 0
    for side, sign in [('L',1),('R',-1)]:
        s = neck+V((-.075,sign*.135,-.02))
        wave = .025*math.sin(w-.8+sign*.4)
        e = s+V((-.16-wind,sign*.035,-.24+wave+wind*.4))
        tip = e+V((-.08-wind*.55,sign*.025,-.26+.045*math.sin(w-1.6)+wind*.55))
        bones[f'scarf_a.{side}'],bones[f'scarf_b.{side}']=(s,e),(e,tip)
        hem = pelvis+V((.045,sign*.14,.025))
        bones[f'coat.{side}']=(hem,hem+V((-.045-.035*math.sin(w+sign),sign*.02,-.22)))
    tuft=head+V((-.055,-.015,.16))
    bones['hair_tip']=(tuft,tuft+V((-.12-.025*math.sin(w-1),0,.1)))
    return bones,joints


rest, _ = pose('idle',0)
arm = bpy.data.armatures.new('ART01 | Traveler skeleton')
rig = bpy.data.objects.new('NARULEM | Traveler ART01',arm)
scene.collection.objects.link(rig)
bpy.context.view_layer.objects.active=rig
rig.select_set(True)
bpy.ops.object.mode_set(mode='EDIT')
for name,(a,b) in rest.items():
    bone=arm.edit_bones.new(name)
    bone.head,bone.tail=a,b
for bone in arm.edit_bones:
    n=bone.name
    parent='root'
    if n == 'spine': parent='pelvis'
    elif n == 'chest': parent='spine'
    elif n == 'head': parent='chest'
    elif n == 'hair_tip': parent='head'
    elif '.' in n:
        kind,side=n.split('.')
        parent={'thigh':'pelvis','shin':f'thigh.{side}','foot':f'shin.{side}', 'upper_arm':'chest','forearm':f'upper_arm.{side}','hand':f'forearm.{side}', 'scarf_a':'chest','scarf_b':f'scarf_a.{side}','coat':'pelvis'}[kind]
    if n != 'root': bone.parent=arm.edit_bones[parent]
bpy.ops.object.mode_set(mode='OBJECT')
rig.show_in_front=True
rig.data.display_type='OCTAHEDRAL'

# Tailored torso, tapered waist, rounded pelvis. No rectangular body parts.
hip=rest['spine'][0]
chest=rest['spine'][1]
tube('Tunic | shaped torso',[(hip.x,0,hip.z-.035),(hip.x,0,hip.z+.09),(chest.x,0,chest.z-.10),(chest.x,0,chest.z+.025)],[(.145,.17),(.137,.18),(.185,.245),(.15,.225)],'teal','spine',12)
ellipsoid('Trouser seat',hip-V((0,0,.06)),(.16,.175,.135),'dark','pelvis')
tube('Waist belt',[(hip.x,0,hip.z-.01),(hip.x,0,hip.z+.065)],[(.158,.185),(.157,.184)],'leather','pelvis',12)
ellipsoid('Belt buckle',(hip.x+.157,-.055,hip.z+.025),(.027,.048,.044),'metal','pelvis',8,4)
segment('Leather baldric', (chest.x+.045,-.235,chest.z-.015),(hip.x+.12,-.148,hip.z+.065),(.028,.018),(.028,.018),'leather','spine')
for side in ('L','R'):
    sign=1 if side=='L' else -1
    thigh,shin,foot=rest[f'thigh.{side}'],rest[f'shin.{side}'],rest[f'foot.{side}']
    ua,fa,hand=rest[f'upper_arm.{side}'],rest[f'forearm.{side}'],rest[f'hand.{side}']
    pants='far_pants' if side=='L' else 'dark'
    sleeve='far_cloth' if side=='L' else 'teal'
    segment('Trousers thigh '+side,*thigh,(.115,.112),(.082,.082),pants,f'thigh.{side}')
    ellipsoid('Knee '+side,thigh[1],(.09,.084,.096),pants,f'shin.{side}')
    segment('Trousers calf '+side,*shin,(.08,.08),(.058,.064),pants,f'shin.{side}')
    boot_top=shin[0].lerp(shin[1],.42)
    segment('Boot shaft '+side,boot_top,shin[1],(.09,.095),(.076,.088),'leather',f'shin.{side}')
    segment('Boot cuff '+side,boot_top,boot_top.lerp(shin[1],.14),(.099,.104),(.095,.10),'leather',f'shin.{side}')
    ellipsoid('Boot toe '+side,foot[0]+V((.07,0,-.055)),(.158,.091,.073),'leather',f'foot.{side}',12,6)
    ellipsoid('Boot sole '+side,foot[0]+V((.07,0,-.101)),(.158,.095,.021),'eye',f'foot.{side}',12,4)
    ellipsoid('Shoulder sleeve '+side,ua[0],(.109,.109,.12),sleeve,f'upper_arm.{side}')
    segment('Upper sleeve '+side,*ua,(.095,.102),(.077,.077),sleeve,f'upper_arm.{side}')
    ellipsoid('Elbow sleeve '+side,ua[1],(.077,.078,.073),sleeve,f'forearm.{side}')
    segment('Forearm sleeve '+side,*fa,(.075,.076),(.052,.052),sleeve,f'forearm.{side}')
    segment('Leather bracer '+side,fa[0].lerp(fa[1],.43),fa[1],(.069,.071),(.062,.06),'leather',f'forearm.{side}')
    segment('Bracer rim '+side,fa[0].lerp(fa[1],.40),fa[0].lerp(fa[1],.49),(.077,.077),(.073,.073),'metal',f'forearm.{side}')
    ellipsoid('Gloved palm '+side,hand[0]+V((.006,0,-.035)),(.054,.049,.072),'leather',f'hand.{side}')
    ellipsoid('Visible fingers '+side,hand[1],(.043,.043,.035),'skin',f'hand.{side}',8,6)
    ellipsoid('Thumb '+side,hand[0]+V((.048,-.007,-.018)),(.027,.03,.042),'skin',f'hand.{side}',8,6)
    a,b=rest[f'coat.{side}']
    # Split coat tails leave the knee passage readable.
    tube('Split tunic hem '+side,[a,b],[(.13,.077),(.15,.086)],'teal',f'coat.{side}',8)
    # Cloth strips have actual volume, a contrasting sewn hem and two bones.
    for part in ('a','b'):
        a,b=rest[f'scarf_{part}.{side}']
        tube('Scarf tail '+part+side,[a,b],[(.078,.017),(.060 if part=='b' else .077,.014)],'scarf',f'scarf_{part}.{side}',6)
    if side=='R':
        ellipsoid('Field pouch',hip+V((-.055,-.227,-.015)),(.095,.051,.103),'leather','pelvis',8,6)
        ellipsoid('Pouch clasp',hip+V((-.043,-.277,.01)),(.021,.008,.025),'metal','pelvis',8,4)

neck=rest['head'][0]
hc=neck+V((.015,0,.20))
segment('Neck',neck-V((0,0,.035)),neck+V((0,0,.085)),(.072,.08),(.065,.07),'skin','head')
segment('High tunic collar',chest-V((0,0,.03)),neck+V((0,0,.015)),(.119,.157),(.092,.106),'teal','chest')
# Chin, cheek, temples and crown form a custom facial volume along Z.
tube('Face | jaw cheek brow',[(hc.x+.023,0,hc.z-.16),(hc.x+.042,0,hc.z-.11),(hc.x+.025,0,hc.z-.015),(hc.x-.012,0,hc.z+.11),(hc.x-.035,0,hc.z+.165)],[(.095,.091),(.125,.125),(.158,.151),(.158,.15),(.102,.108)],'skin','head',12)
ellipsoid('Ear near',(hc.x-.023,-.151,hc.z-.015),(.044,.03,.066),'skin','head',10,6)
ellipsoid('Ear inner',(hc.x-.014,-.173,hc.z-.017),(.021,.008,.034),'leather','head',8,4)
# Nose wedge and readable near/far eyes in real 3D, no painted sprite face.
mesh('Nose plane',[(hc.x+.145,0,hc.z+.033),(hc.x+.208,0,hc.z-.04),(hc.x+.149,-.034,hc.z-.049),(hc.x+.149,.034,hc.z-.049)],[(0,1,2),(0,3,1),(1,3,2)],'skin','head')
ellipsoid('Near eye ivory',(hc.x+.113,-.121,hc.z+.021),(.046,.014,.026),'white','head',8,4)
ellipsoid('Near iris',(hc.x+.133,-.133,hc.z+.019),(.017,.008,.022),'eye','head',8,4)
ellipsoid('Near eye glint',(hc.x+.14,-.139,hc.z+.028),(.005,.004,.006),'white','head',6,4)
segment('Near brow',(hc.x+.078,-.139,hc.z+.059),(hc.x+.15,-.103,hc.z+.052),(.012,.012),(.010,.010),'hair','head')
segment('Mouth',(hc.x+.136,-.043,hc.z-.092),(hc.x+.136,.043,hc.z-.091),(.008,.007),(.006,.006),'leather','head')
ellipsoid('Far eye ivory',(hc.x+.113,.121,hc.z+.021),(.046,.014,.026),'white','head',8,4)
ellipsoid('Far iris',(hc.x+.133,.133,hc.z+.019),(.017,.008,.022),'eye','head',8,4)
ellipsoid('Far eye glint',(hc.x+.14,.139,hc.z+.028),(.005,.004,.006),'white','head',6,4)
segment('Far brow',(hc.x+.078,.139,hc.z+.059),(hc.x+.15,.103,hc.z+.052),(.012,.012),(.010,.010),'hair','head')
ellipsoid('Ear far',(hc.x-.023,.151,hc.z-.015),(.044,.03,.066),'skin','head',10,6)
# Hair cap follows skull; swept asymmetric locks establish silhouette at 64x80.
ellipsoid('Hair cap',hc+V((-.047,.015,.087)),(.18,.16,.164),'hair','head',12,8)
locks=[((.055,-.128,.17),(.105,-.143,.10),(.075,-.151,.047),.067),
       ((.013,-.143,.19),(.053,-.17,.063),(.012,-.175,-.035),.077),
       ((-.071,-.12,.18),(-.106,-.174,.035),(-.105,-.167,-.094),.072),
       ((-.128,-.061,.12),(-.197,-.091,.015),(-.172,-.074,-.105),.063),
       ((-.091,.075,.2),(-.188,.09,.215),(-.217,.09,.255),.081),
       ((-.019,.025,.22),(.051,.005,.248),(.08,-.011,.235),.062),
       ((-.098,-.024,.207),(-.20,-.035,.235),(-.244,-.03,.245),.061)]
for i,(a,b,c,r) in enumerate(locks):
    tube('Swept hair lock %02d'%i,[hc+V(a),hc+V(b),hc+V(c)],[(r,r*.62),(r*.65,r*.45),(.006,.005)],'hair','hair_tip' if i==6 else 'head',7)
for i in (0,2,3):
    a,b,c,r=locks[i]
    points=[hc+V((q[0]-.015,-q[1],q[2]+.022)) for q in (a,b,c)]
    tube('Far swept lock %02d'%i,points,[(r*.9,r*.6),(r*.55,r*.4),(.006,.005)],'hair','head',7)
# Deliberate heroic head proportion; preserve neck and all projected joint anchors.
for part in parts:
    if part.name != 'Neck' and any(g.name in ('head','hair_tip') for g in part.vertex_groups):
        for vertex in part.data.vertices:
            vertex.co = hc + (vertex.co-hc)*1.16
# Soft wrapped scarf forms a diagonal collar, rather than a horizontal rectangular bar.
tube('Scarf collar',[(neck.x,0,neck.z-.045),(neck.x-.015,0,neck.z+.015),(neck.x-.026,0,neck.z+.065)],[(.155,.219),(.152,.205),(.115,.155)],'scarf','chest',12)
ellipsoid('Scarf knot',(neck.x-.09,-.173,neck.z-.04),(.074,.049,.066),'scarf','chest',10,6)

# Orthographic profile with a small front view: visible near shoulder and second leg.
bpy.ops.object.camera_add(location=(4,-8,1.07))
camera=bpy.context.object
camera.name='ART01 | Ortho 64x80 | fixed ground'
target=V((0,0,1.07))
camera.rotation_euler=(target-camera.location).to_track_quat('-Z','Y').to_euler()
camera.data.type='ORTHO'
camera.data.ortho_scale=2.36
scene.camera=camera
bpy.ops.object.light_add(type='AREA',location=(-3,-4,6))
key=bpy.context.object
key.name='Studio key | viewport reference (cel materials use fixed normal bands)'
key.data.energy,key.data.size=450,4
key.rotation_euler=(V((0,0,1))-key.location).to_track_quat('-Z','Y').to_euler()


def set_pose(endpoints, animation, phase):
    for name,(a,b) in endpoints.items():
        bone=rig.pose.bones[name]
        bone.rotation_mode='QUATERNION'
        length=(b-a).length/(rest[name][1]-rest[name][0]).length
        # Use edit-bone roll orientation as reference to prevent limb roll flips.
        rest_q=(rest[name][1]-rest[name][0]).to_track_quat('Y','Z')
        target_q=(b-a).to_track_quat('Y','Z')
        rest_matrix=rig.data.bones[name].matrix_local.to_quaternion()
        turn=math.sin(2*PI*phase)*(.14 if animation=='run' else .09 if animation=='walk' else .018)
        twist={'pelvis':-turn*.7,'spine':turn,'chest':turn,'head':turn*.25}.get(name,0)
        rotation=(Quaternion((b-a).normalized(),twist) @ target_q @ rest_q.inverted() @ rest_matrix).to_matrix().to_4x4()
        bone.matrix=Matrix.Translation(a) @ rotation @ Matrix.Diagonal((1,length,1,1))
        bpy.context.view_layer.update()


rig.animation_data_create()
animations={}
for row,(name,fps) in enumerate([('idle',8),('walk',16),('run',24)]):
    action=bpy.data.actions.new('ART01_'+name)
    action.use_fake_user=True
    rig.animation_data.action=action
    joint_frames=[]
    for index in range(17):
        endpoints,joints=pose(name,index/16)
        scene.frame_set(index+1)
        set_pose(endpoints,name,index/16)
        for bone in rig.pose.bones:
            for prop in ('location','rotation_quaternion','scale'):
                bone.keyframe_insert(data_path=prop,frame=index+1,group=bone.name)
        if index<16:
            projected={}
            for joint,pos in joints.items():
                uv=world_to_camera_view(scene,camera,pos)
                projected[joint]=[round(uv.x*64,3),round((1-uv.y)*80,3)]
            joint_frames.append(projected)
    action['fps']=fps
    action['loop_frames']=16
    action['closing_key']=17
    animations[name]={'row':row,'startFrame':row*16,'frames':16,'fps':fps,'loop':True,'joints':joint_frames}
scene.frame_start,scene.frame_end=1,16
rig.animation_data.action=bpy.data.actions['ART01_idle']
scene.render.fps=8
scene.frame_set(1)
bpy.context.view_layer.objects.active=rig
bpy.ops.object.select_all(action='DESELECT')
rig.select_set(True)
scene['mission']='NARULEM ART 01 | three cycles only | original source'
scene['render_method']='Cycles CPU; four-band world-normal cel material; transparent RGBA; no denoiser'
scene['runtime_status']='Lab candidate; not approved as replacement for Beta 0.4 gameplay'
scene['authoring_note']='Actions have frames 1..16 plus matching closure 17. Export excludes closure. Per-action FPS metadata is authoritative.'
bpy.ops.wm.save_as_mainfile(filepath=str(OUT/'narulem_foundation01.blend'))
manifest={'version':'art-foundation01','frameWidth':64,'frameHeight':80,'columns':16,'pivot':[32,76],
          'animations':animations,'provenance':'Original mesh and three authored Blender actions; no Beta 0.4 pose import.',
          'blender':bpy.app.version_string,'sourceResolution':[256,320],
          'render':'Cycles CPU / fixed cel bands / transparent RGBA; baked art lighting, no runtime normal map',
          'source':'art/characters/foundation01/narulem_foundation01.blend','gameplayReplacement':False}
(OUT/'projection.json').write_text(json.dumps(manifest,indent=2),encoding='utf-8')
if opt.render or opt.preview:
    for name in (['idle'] if opt.preview else animations):
        rig.animation_data.action=bpy.data.actions['ART01_'+name]
        scene.render.fps=animations[name]['fps']
        folder=OUT/'frames'/name
        folder.mkdir(parents=True,exist_ok=True)
        for index in range(1 if opt.preview else 16):
            scene.frame_set(index+1)
            scene.render.filepath=str(folder/f'{index:02}.png')
            bpy.ops.render.render(write_still=True)
            print('ART01_RENDER',name,index,flush=True)
stats={'blender':bpy.app.version_string,'bones':len(arm.bones),'meshObjects':len(parts),
       'vertices':sum(len(o.data.vertices) for o in parts),'actions':list(animations),
       'rendered':'idle frame 0' if opt.preview else '48 frames' if opt.render else 'none',
       'source':str((OUT/'narulem_foundation01.blend').relative_to(ROOT))}
(OUT/'build.json').write_text(json.dumps(stats,indent=2),encoding='utf-8')
print('ART01_BUILD',json.dumps(stats),flush=True)
