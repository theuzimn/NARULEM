"""Hero Foundation02: adapt the existing continuous surface, original hero study.

--build reads NPC01 once and writes ONLY a new hero source. Export without that
flag reopens the saved source. No NPC recipe/runtime dependency is required.
"""
import argparse
import hashlib
import json
import math
import sys
from pathlib import Path
import bpy
from mathutils import Vector, Matrix, Quaternion
from mathutils.bvhtree import BVHTree

ROOT=Path(__file__).resolve().parents[2]
OUT=ROOT/'test-results/hero-foundation02'
SOURCE=ROOT/'art/characters/hero-foundation02/narulem_hero_foundation02.blend'
NPC=ROOT/'art/characters/npc-modular01/narulem_npc_modular01.blend'
OLD=ROOT/'art/characters/foundation01/narulem_foundation01.blend'
V=Vector;R=math.radians
rig=None;body=None;REST={}
POSES=[('arms_up','Braços elevados'),('cross_front','Braços à frente'),('lateral','Extensão lateral'),('counter_twist','Contrarrotação'),('forward_bend','Inclinação frontal'),('low_stance','Base baixa'),('wide_step','Passo largo'),('greatsword_load','Carga · gabarito de cabo'),('diagonal_guard','Guarda diagonal · gabarito'),('follow_through','Follow-through · gabarito')]
DETAILS=['head','shoulder','torso','hand','pelvis','leg']
VIEWS=['front','threequarter','side','back']

def sha(path):return hashlib.sha256(path.read_bytes()).hexdigest()
def clamp(x):return max(0.,min(1.,x))
def smooth(x):x=clamp(x);return x*x*(3-2*x)
def gauss(x,c,s):return math.exp(-((x-c)/s)**2)

def material(name,colors):
    m=bpy.data.materials.new(name);m.use_nodes=True;m.diffuse_color=(.52,.59,.66,1)
    n=m.node_tree.nodes;l=m.node_tree.links;n.clear()
    g=n.new('ShaderNodeNewGeometry');dot=n.new('ShaderNodeVectorMath');dot.operation='DOT_PRODUCT';dot.inputs[1].default_value=V((-.45,-.65,1)).normalized()
    scale=n.new('ShaderNodeMath');scale.operation='MULTIPLY_ADD';scale.inputs[1].default_value=.5;scale.inputs[2].default_value=.5
    ramp=n.new('ShaderNodeValToRGB');ramp.color_ramp.interpolation='CONSTANT'
    for el in list(ramp.color_ramp.elements)[1:]:ramp.color_ramp.elements.remove(el)
    for i,(pos,c) in enumerate(zip((0,.24,.42,.59,.74,.88),colors)):
        e=ramp.color_ramp.elements[0] if i==0 else ramp.color_ramp.elements.new(pos);e.position=pos
        rgb=[int(c[k:k+2],16)/255 for k in (0,2,4)];e.color=(*[v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4 for v in rgb],1)
    emit=n.new('ShaderNodeEmission');out=n.new('ShaderNodeOutputMaterial')
    l.new(g.outputs['Normal'],dot.inputs[0]);l.new(dot.outputs['Value'],scale.inputs[0]);l.new(scale.outputs[0],ramp.inputs[0]);l.new(ramp.outputs[0],emit.inputs[0]);l.new(emit.outputs[0],out.inputs[0]);return m

def bind():
    global rig,body,REST
    rig=next(o for o in bpy.data.objects if o.type=='ARMATURE');body=bpy.data.objects['Hero surface | shared M F']
    REST={b.name:(b.head_local.copy(),b.tail_local.copy()) for b in rig.data.bones}

def sculpt():
    # Keep all 2930 source vertices / 5168 faces. Refine in place, no voxel rebuild.
    body.shape_key_clear()
    original=[v.co.copy() for v in body.data.vertices]
    neighbors=[set() for v in original]
    for edge in body.data.edges:
        a,b=edge.vertices;neighbors[a].add(b);neighbors[b].add(a)
    coords=[v.copy() for v in original]
    for _ in range(3):
        target=[]
        for i,p in enumerate(coords):
            # Relax the angular shoulder cap and iliac discontinuity, not anatomy.
            strength=.24*max(gauss(abs(p.x),.235,.085)*gauss(p.z,1.49,.08),gauss(p.z,1.01,.08))
            avg=sum((coords[j] for j in neighbors[i]),V())/max(1,len(neighbors[i]))
            target.append(p.lerp(avg,strength))
        coords=target
    for i,p in enumerate(coords):
        x,y,z=p;ax=abs(x)
        torso=smooth((.235-ax)/.065)
        # Pectoral plane / sternum / abdominal side wall.
        if y<0:
            p.y-=.026*gauss(ax,.115,.083)*gauss(z,1.365,.080)*torso
            p.y+=.004*gauss(x,0,.028)*gauss(z,1.37,.10)
            p.y-=.008*gauss(ax,.045,.055)*gauss(z,1.20,.09)*torso
        else:
            p.y+=.018*gauss(ax,.115,.07)*gauss(z,1.39,.10)*torso
            p.y+=.018*gauss(ax,.10,.09)*gauss(z,.94,.08)
        p.x*=1-.027*gauss(z,1.14,.08)*torso
        # Calf asymmetry and quadriceps taper, preserving the knee/ankle hinges.
        if z<.87 and ax<.25:
            center=.125 if z<.75 else .11
            p.x+=(1 if x>0 else -1)*(ax-center)*.065*gauss(z,.75,.1)
            if y<0:p.y-=.009*gauss(z,.74,.11)
        if ax>.28 and z>1.05:
            p.y*=1+.085*gauss(z,1.31,.09)
        body.data.vertices[i].co=p
    body.shape_key_add(name='Hero Male Base');female=body.shape_key_add(name='Hero Female Base')
    for i,v in enumerate(female.data):
        p=body.data.vertices[i].co.copy();x,y,z=p;ax=abs(x)
        torso=smooth((.26-ax)/.08)
        p.x*=1+.090*gauss(z,.97,.12)-.060*gauss(z,1.15,.10)*torso-.070*gauss(z,1.43,.16)
        if ax>.27:p.y*=1-.075*gauss(z,1.30,.19)
        if y<0:p.y-=.018*gauss(ax,.105,.08)*gauss(z,1.36,.09)*torso
        v.co=p
    for key in body.data.shape_keys.key_blocks:key.slider_min=0;key.slider_max=1
    body['reuse']='NPC01 exact body topology, local planar sculpt, replaced smooth female form and hero weights'
    body['neutral_review']='No clothing mask, no final outfit or hair; anatomy deliberately simplified'

def weights():
    # Heat diffusion follows connected surface topology around axilla and groin.
    # Coincident twist helpers must not compete with the original forearm bones.
    body.vertex_groups.clear()
    for b in rig.data.bones:b.use_deform=b.name not in ['root','forearm_twist.L','forearm_twist.R']
    bpy.ops.object.select_all(action='DESELECT');body.select_set(True);rig.select_set(True)
    bpy.context.view_layer.objects.active=rig
    bpy.ops.object.parent_set(type='ARMATURE_AUTO')
    # Heat can leak a small thigh influence into the lower ribs. The lumbar
    # surface follows pelvis/spine, never the knee during a deep stance.
    for v in body.data.vertices:
        fade=1-smooth((v.co.z-1.00)/.10)
        for g in list(v.groups):
            group=body.vertex_groups[g.group]
            if group.name.startswith(('thigh.','shin.','foot.')):group.add([v.index],g.weight*fade,'REPLACE')
            if group.name.startswith(('upper_arm.','clavicle.','forearm.','hand.')):
                armfade=max(smooth((v.co.z-1.20)/.13),smooth((abs(v.co.x)-.15)/.12))
                group.add([v.index],g.weight*armfade,'REPLACE')
    for s in ['L','R']:
        name='forearm_twist.'+s;rig.data.bones[name].use_deform=True
        aux=body.vertex_groups.new(name=name);fore=body.vertex_groups['forearm.'+s]
        for v in body.data.vertices:
            value=next((g.weight for g in v.groups if g.group==fore.index),0)
            if value>0:
                blend=smooth((1.18-v.co.z)/.19)*.72
                aux.add([v.index],value*blend,'REPLACE');fore.add([v.index],value*(1-blend),'REPLACE')
    for v in body.data.vertices:
        total=sum(g.weight for g in v.groups)
        if total<1e-8:raise ValueError('Heat weights failed at vertex '+str(v.index))
        for g in list(v.groups):body.vertex_groups[g.group].add([v.index],g.weight/total,'REPLACE')
    joint_group=body.vertex_groups.new(name='Joint crease relaxation | non skin')
    for v in body.data.vertices:
        x,y,z=v.co
        strength=max(gauss(z,1.20,.12)*smooth((abs(x)-.25)/.06),gauss(z,.53,.13),gauss(z,.12,.07),.35*gauss(z,1.18,.05)*smooth((.20-abs(x))/.08))
        joint_group.add([v.index],strength,'REPLACE')
    relax=body.modifiers.new('Physical crease relaxation | no subdivision','SMOOTH')
    relax.factor=.55;relax.iterations=12;relax.vertex_group=joint_group.name
    axilla=body.vertex_groups.new(name='Axilla corrective | non skin')
    for v in body.data.vertices:axilla.add([v.index],gauss(abs(v.co.x),.22,.07)*gauss(v.co.z,1.36,.10),'REPLACE')
    correct=body.modifiers.new('Axilla fold corrective | authored control','SMOOTH')
    correct.iterations=12;correct.vertex_group=axilla.name
    rig['axilla_corrective']=0.;rig.id_properties_ui('axilla_corrective').update(min=0,max=1,description='Local axilla fold correction for lowered arms and compressed two-hand load; keyed per review action')
    d=correct.driver_add('factor').driver;d.type='SCRIPTED';v=d.variables.new();v.name='load';v.targets[0].id=rig;v.targets[0].data_path='["axilla_corrective"]';d.expression='0.55 * load'

def build():
    bpy.ops.wm.open_mainfile(filepath=str(NPC));scene=bpy.context.scene
    old=next(o for o in bpy.data.objects if o.type=='ARMATURE');old.animation_data_clear()
    for pb in old.pose.bones:pb.matrix_basis=Matrix.Identity(4)
    keep=[o for o in bpy.data.objects if o.type=='ARMATURE' or o.type=='CAMERA' or o.name=='Body shared | male + female shape' or (o.type=='MESH' and o.get('module')=='head_angular')]
    for ob in list(bpy.data.objects):
        if ob not in keep:bpy.data.objects.remove(ob,do_unlink=True)
    for a in list(bpy.data.actions):bpy.data.actions.remove(a)
    old.name='NARULEM | Hero Foundation02';old.data.name='Hero body chain v02'
    ob=bpy.data.objects['Body shared | male + female shape'];ob.name='Hero surface | shared M F'
    for m in list(ob.modifiers):
        if m.type!='ARMATURE':ob.modifiers.remove(m)
    for ob in bpy.data.objects:
        ob.hide_render=False;ob.hide_set(False)
    bpy.context.view_layer.objects.active=old;old.select_set(True);bpy.ops.object.mode_set(mode='EDIT')
    for name in ['coat.L','coat.R','hair','bag']:
        old.data.edit_bones.remove(old.data.edit_bones[name])
    for s in ['L','R']:
        b=old.data.edit_bones['forearm.'+s]
        aux=old.data.edit_bones.new('forearm_twist.'+s);aux.head=b.head;aux.tail=b.tail;aux.roll=b.roll;aux.parent=b
        aux['purpose']='Distributed axial roll toward wrist; preserves original segment length'
    bpy.ops.object.mode_set(mode='OBJECT');bind();sculpt();weights()
    clay=material('Hero neutral limestone',['354454','526577','7c8e9c','9facb6','c5cdd0','e4e5dc'])
    dark=material('Hero sculpt recess',['303c48','394954','4e606c','637481','74848f','919da4'])
    for ob in bpy.data.objects:
        if ob.type=='MESH':
            ob.data.materials.clear();ob.data.materials.append(dark if any(k in ob.name for k in ['eye','mouth']) else clay)
            if ob!=body:ob.name=ob.name.replace('head_angular','Hero head')
    # Two review sockets define future primary/support grips. No runtime contract.
    for s in ['L','R']:
        ob=bpy.data.objects.new('hero_grip.'+s,None);scene.collection.objects.link(ob);ob.empty_display_size=.025
        ob.parent=rig;ob.parent_type='BONE';ob.parent_bone='hand.'+s;bpy.context.view_layer.update()
        ob.matrix_world=Matrix.Translation((REST['hand.'+s][0]+REST['hand.'+s][1])*.5)
    # The small grip gauge exposes two-hand spacing without producing a weapon.
    bpy.ops.mesh.primitive_cylinder_add(vertices=8,radius=.014,depth=1)
    gauge=bpy.context.object;gauge.name='Two hand grip gauge | no gameplay';gauge.data.materials.append(dark);gauge.hide_render=True
    for key in ['module_manifest','npc_manifest','socket_manifest']:
        if key in scene:del scene[key]
    scene['mission']='Hero Character Foundation02 | neutral M/F | POLISH, pending aesthetic review'
    scene['reuse_source_sha256']=sha(NPC);scene['reuse_source']=str(NPC.relative_to(ROOT))
    scene['rig_contract']='23 bones:21 retained body bones,2 auxiliary forearm twists. Axis -Y forward, Z up. Offline authoring only.'
    scene['poses']=json.dumps(POSES,ensure_ascii=False)
    scene.render.engine='CYCLES';scene.cycles.samples=2;scene.cycles.max_bounces=0;scene.render.threads=2
    scene.render.film_transparent=True;scene.view_settings.view_transform='Standard';scene.render.image_settings.color_mode='RGBA'
    bake();configure('male');set_action('neutral');camera('threequarter')
    SOURCE.parent.mkdir(parents=True,exist_ok=True);bpy.ops.wm.save_as_mainfile(filepath=str(SOURCE))

def world_bone(name,start,end,roll=0):
    rest=rig.data.bones[name];a,b=V(start),V(end)
    q=Quaternion((b-a).normalized(),R(roll)) @ (REST[name][1]-REST[name][0]).rotation_difference(b-a) @ rest.matrix_local.to_quaternion()
    pb=rig.pose.bones[name];pb.rotation_mode='QUATERNION';pb.matrix=Matrix.Translation(a) @ q.to_matrix().to_4x4();bpy.context.view_layer.update()

def joint(a,b,l1,l2,pole):
    a,b,pole=V(a),V(b),V(pole);d=b-a;length=d.length
    if length>l1+l2-1e-5:raise ValueError(f'Unreachable limb {length:.5f} > {l1+l2:.5f}: {tuple(a)} -> {tuple(b)}')
    axis=d.normalized();along=(l1*l1-l2*l2+length*length)/(2*length);h=math.sqrt(max(0,l1*l1-along*along));p=pole-axis*pole.dot(axis)
    return a+axis*along+p.normalized()*h

def limb_bone(name,start,end,rest_normal,normal,roll=0):
    axis=(V(end)-V(start)).normalized();rest_axis=(REST[name][1]-REST[name][0]).normalized()
    swing=rest_axis.rotation_difference(axis)
    ref=swing@rest_normal;ref=(ref-axis*ref.dot(axis)).normalized()
    target=(normal-axis*normal.dot(axis)).normalized()
    angle=math.degrees(math.atan2(axis.dot(ref.cross(target)),ref.dot(target)))
    world_bone(name,start,end,angle+roll)

def pose(name,t=0):
    for pb in rig.pose.bones:pb.matrix_basis=Matrix.Identity(4);pb.rotation_mode='QUATERNION'
    rig['axilla_corrective']=1. if name in ('greatsword_load','neutral','idle','weight_study') else 0.
    root=V((0,0,-.035));py=0;cy=0;pitch=0;side=0;raise_sh=0;protract=0
    wrists={'L':V((.36,-.06,.90)),'R':V((-.36,-.06,.90))}
    feet={'L':V((.13,0,.10)),'R':V((-.13,0,.10))}
    if name=='idle':root.x=.009*math.sin(2*math.pi*t);root.z+=.002*math.sin(2*math.pi*t);py=1.5*math.sin(2*math.pi*t);cy=-2*math.sin(2*math.pi*t-.3)
    elif name=='weight_study':
        # Original planted compression/recovery exercise, not reference choreography.
        # Longer load, quick extension, smaller delayed settling: unequal spacing.
        keys=[(0,0),(.33,1),(.46,.08),(.62,.30),(1,0)]
        for (ta,a),(tb,b) in zip(keys,keys[1:]):
            if ta<=t<=tb:
                load=a+(b-a)*smooth((t-ta)/(tb-ta));break
        root.z-=.12*load;root.x=.025*load;root.y=.025*load
        pitch=9*load;py=-5*load;cy=4*load
        wrists={s:V((sign*(.36+.035*load),-.06-.13*load,.90-.10*load)) for s,sign in [('L',1),('R',-1)]}
    elif name=='arms_up':wrists={'L':V((.20,-.08,2.01)),'R':V((-.20,-.08,2.01))};raise_sh=12
    elif name=='cross_front':wrists={'L':V((-.06,-.48,1.43)),'R':V((.055,-.41,1.15))};raise_sh=8;protract=15
    elif name=='lateral':wrists={'L':V((.79,-.015,1.46)),'R':V((-.79,-.015,1.46))};raise_sh=3
    elif name=='counter_twist':py=-22;cy=32;wrists={'L':V((.46,-.15,1.04)),'R':V((-.44,-.27,.97))}
    elif name=='forward_bend':root=V((0,.06,-.10));pitch=43;wrists={'L':V((.35,-.43,.89)),'R':V((-.35,-.43,.89))}
    elif name=='low_stance':root.z=-.31;py=-8;cy=15;pitch=14;feet={'L':V((.30,-.07,.10)),'R':V((-.30,.07,.10))};wrists={'L':V((.33,-.48,1.01)),'R':V((-.33,-.48,1.01))};protract=10
    elif name=='wide_step':root.z=-.14;py=-10;cy=13;pitch=7;feet={'L':V((.25,-.40,.10)),'R':V((-.22,.32,.10))};wrists={'L':V((.38,-.22,.91)),'R':V((-.38,-.12,.87))}
    elif name=='greatsword_load':root.z=-.11;py=-16;cy=-10;wrists={'L':V((.22,-.43,1.67)),'R':V((.10,-.47,1.49))};feet={'L':V((.18,-.16,.10)),'R':V((-.18,.14,.10))};raise_sh=20;protract=25
    elif name=='diagonal_guard':root.z=-.08;py=8;cy=12;wrists={'L':V((.18,-.47,1.14)),'R':V((.04,-.42,1.04))};feet={'L':V((.18,-.10,.10)),'R':V((-.18,.10,.10))};protract=12
    elif name=='follow_through':root.z=-.14;py=25;cy=42;pitch=16;wrists={'L':V((.28,-.48,1.05)),'R':V((.15,-.46,.89))};feet={'L':V((.20,-.24,.10)),'R':V((-.20,.20,.10))};protract=15
    # Torso transforms preserve authored lengths. Yaw changes progressively.
    pelvis=V((0,0,.86))+root;pelvis_end=V((0,0,1.02))+root
    world_bone('root',root,root+V((0,0,.12)));world_bone('pelvis',pelvis,pelvis_end,py)
    lower=pelvis_end;lower_end=lower+V((0,-math.sin(R(pitch*.4)),math.cos(R(pitch*.4))))*.20
    world_bone('spine_lower',lower,lower_end,py*.6+cy*.4)
    upper_end=lower_end+V((0,-math.sin(R(pitch)),math.cos(R(pitch))))*.20;world_bone('spine_upper',lower_end,upper_end,cy)
    chest_end=upper_end+V((0,-math.sin(R(pitch*.7)),math.cos(R(pitch*.7))))*.10;world_bone('chest',upper_end,chest_end,cy)
    neck_end=chest_end+V((0,-math.sin(R(pitch*.35)),math.cos(R(pitch*.35))))*.11;world_bone('neck',chest_end,neck_end,cy*.6)
    world_bone('head',neck_end,neck_end+V((0,-math.sin(R(pitch*.15)),math.cos(R(pitch*.15))))*.23,cy*.35)
    for s,sign in [('L',1),('R',-1)]:
        hip=rig.pose.bones['pelvis'].matrix @ rig.data.bones['pelvis'].matrix_local.inverted() @ REST['thigh.'+s][0]
        ankle=feet[s];l1=(REST['thigh.'+s][1]-REST['thigh.'+s][0]).length;l2=(REST['shin.'+s][1]-REST['shin.'+s][0]).length
        knee=joint(hip,ankle,l1,l2,(sign*.25,-1,0))
        n=(knee-hip).cross(ankle-knee).normalized();rn=(REST['thigh.'+s][1]-REST['thigh.'+s][0]).cross(REST['shin.'+s][1]-REST['shin.'+s][0]).normalized()
        limb_bone('thigh.'+s,hip,knee,rn,n);limb_bone('shin.'+s,knee,ankle,rn,n);world_bone('foot.'+s,ankle,ankle+V((0,-.19,-.045)))
        clav_start=rig.pose.bones['chest'].matrix @ rig.data.bones['chest'].matrix_local.inverted() @ REST['clavicle.'+s][0]
        clav_dir=Quaternion(V((0,0,1)),R(cy-sign*protract)) @ V((sign*math.cos(R(raise_sh)),0,math.sin(R(raise_sh))))
        shoulder=clav_start+clav_dir*.235;world_bone('clavicle.'+s,clav_start,shoulder)
        hand=wrists[s];upper=(REST['upper_arm.'+s][1]-REST['upper_arm.'+s][0]).length;fore=(REST['forearm.'+s][1]-REST['forearm.'+s][0]).length
        pole=(sign*.45,-.05,-.7) if name in ('neutral','idle','weight_study','counter_twist','forward_bend','wide_step') else (sign*.9,-.38,-.15)
        if name=='low_stance':pole=(sign*.6,.1,-.6)
        elbow=joint(shoulder,hand,upper,fore,pole)
        n=(elbow-shoulder).cross(hand-elbow).normalized();rn=(REST['upper_arm.'+s][1]-REST['upper_arm.'+s][0]).cross(REST['forearm.'+s][1]-REST['forearm.'+s][0]).normalized()
        limb_bone('upper_arm.'+s,shoulder,elbow,rn,n);limb_bone('forearm.'+s,elbow,hand,rn,n)
        roll=(25 if name in ('greatsword_load','diagonal_guard','follow_through','cross_front') else 6)*sign
        limb_bone('forearm_twist.'+s,elbow,hand,rn,n,roll*.6)
        direction=(hand-elbow).normalized()
        limb_bone('hand.'+s,hand,hand+direction*(REST['hand.'+s][1]-REST['hand.'+s][0]).length,rn,n,roll)
    bpy.context.view_layer.update()

def bake():
    rig.animation_data_create()
    for name in ['neutral','idle','weight_study']+[n for n,l in POSES]:
        a=bpy.data.actions.new('HERO02_'+name);a.use_fake_user=True;rig.animation_data.action=a
        for f in (range(25) if name in ('idle','weight_study') else [0]):
            pose(name,f/24)
            rig.keyframe_insert(data_path='["axilla_corrective"]',frame=f+1,group='Physical shoulder corrective')
            for pb in rig.pose.bones:
                for prop in ['location','rotation_quaternion','scale']:pb.keyframe_insert(data_path=prop,frame=f+1,group=pb.name)
        a['purpose']='Deformation review only; not final combat';a['frames']=24 if name in ('idle','weight_study') else 1;a['fps']=12
        for layer in a.layers:
            for strip in layer.strips:
                for bag in strip.channelbags:
                    for fc in bag.fcurves:
                        for key in fc.keyframe_points:key.interpolation='LINEAR'

def configure(sex):body.data.shape_keys.key_blocks['Hero Female Base'].value=1 if sex=='female' else 0
def set_action(name,frame=1):
    rig.animation_data.action=bpy.data.actions['HERO02_'+name];bpy.context.scene.frame_set(frame)
    gauge=bpy.data.objects.get('Two hand grip gauge | no gameplay')
    if gauge:
        gauge.hide_render=name not in ['greatsword_load','diagonal_guard','follow_through']
        a=bpy.data.objects['hero_grip.L'].matrix_world.translation;b=bpy.data.objects['hero_grip.R'].matrix_world.translation
        gauge.location=(a+b)*.5;gauge.rotation_euler=(a-b).to_track_quat('Z','Y').to_euler();gauge.scale=(1,1,(a-b).length+.08)

def camera(view='threequarter',detail=None,old=False):
    scene=bpy.context.scene;cam=scene.camera;cam.data.type='ORTHO';cam.data.ortho_scale=2.36
    target=V((0,0,1.075));positions={'front':(0,-7,1.075),'threequarter':(4,-7,1.075),'side':(7,0,1.075),'back':(0,7,1.075)}
    pos=V(positions[view])
    if detail:
        targets={'head':((0,-.02,1.72),.42),'shoulder':((.205,0,1.44),.46),'torso':((0,0,1.32),.62),'hand':((.36,-.06,.85),.33),'pelvis':((0,0,.94),.52),'leg':((.12,0,.49),.83)}
        center,scale=targets[detail];target=V(center);pos=target+V((3,-7,1));cam.data.ortho_scale=scale
    if old:
        turn=Quaternion(V((0,0,1)),math.pi/2);pos=turn@pos
    cam.location=pos;cam.rotation_euler=(target-pos).to_track_quat('-Z','Y').to_euler()

def render(path,size):
    scene=bpy.context.scene;path.parent.mkdir(parents=True,exist_ok=True);scene.render.resolution_x,scene.render.resolution_y=size;scene.render.resolution_percentage=100;scene.render.filepath=str(path);bpy.ops.render.render(write_still=True)

def support_margin(points,center):
    # Convex hull of actual evaluated sole vertices projected onto the ground.
    points=sorted(set((p.x,p.y) for p in points))
    def cross(o,a,b):return (a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0])
    hull=[]
    for chain in (points,points[::-1]):
        half=[]
        for p in chain:
            while len(half)>=2 and cross(half[-2],half[-1],p)<=0:half.pop()
            half.append(p)
        hull.extend(half[:-1])
    return min(cross(a,b,center)/math.hypot(b[0]-a[0],b[1]-a[1]) for a,b in zip(hull,hull[1:]+hull[:1])),hull

def validate():
    scene=bpy.context.scene;errors=[];surface={};max_seam=0;max_scale=0;closure=0.;volumes={};support={};max_clav=0.;max_sole_drift=0.
    sole_ids={s:[v.index for v in body.data.vertices if v.co.z<.065 and v.co.x*sign>0] for s,sign in [('L',1),('R',-1)]}
    head_parts=[ob for ob in bpy.data.objects if ob.type=='MESH' and ob.name.startswith('Hero head')]
    neck_faces={f.index for f in body.data.polygons if all(body.data.vertices[i].co.z>1.52 and abs(body.data.vertices[i].co.x)<.10 for i in f.vertices)}
    for v in body.data.vertices:
        if abs(sum(g.weight for g in v.groups if body.vertex_groups[g.group].name in rig.data.bones)-1)>1e-5:errors.append('weight sum');break
    for sex in ['male','female']:
        configure(sex)
        first={};neutral_soles=None
        samples=[(n,1) for n in ['neutral']+[x for x,l in POSES]]+[(clip,f) for clip in ('idle','weight_study') for f in range(1,26)]
        for name,frame in samples:
            label=sex+'/'+name+(f'/{frame:02d}' if name in ('idle','weight_study') else '')
            set_action(name,frame);deps=bpy.context.evaluated_depsgraph_get();ev=body.evaluated_get(deps);me=ev.to_mesh();verts=[ev.matrix_world@v.co for v in me.vertices];faces=[tuple(f.vertices) for f in me.polygons]
            tree=BVHTree.FromPolygons(verts,faces)
            overlaps=[(a,b) for a,b in tree.overlap(tree) if a<b and not set(faces[a]).intersection(faces[b])]
            head_hits=[]
            for head in head_parts:
                he=head.evaluated_get(deps);hm=he.to_mesh()
                ht=BVHTree.FromPolygons([he.matrix_world@v.co for v in hm.vertices],[tuple(f.vertices) for f in hm.polygons])
                head_hits.extend((head.name,a,b) for a,b in tree.overlap(ht) if a not in neck_faces);he.to_mesh_clear()
            surface[label]={'nonAdjacentIntersections':len(overlaps),'headIntersectionsOutsideNeckJoin':len(head_hits),'pairs':overlaps[:20]}
            if overlaps:errors.append('surface '+label)
            if head_hits:errors.append('head clearance '+label)
            me.calc_loop_triangles()
            signed_volume=0.;moment=V()
            for tri in me.loop_triangles:
                a,b,c=(verts[i] for i in tri.vertices);v=a.dot(b.cross(c))/6
                signed_volume+=v;moment+=(a+b+c)*(v/4)
            volume=abs(signed_volume);center=moment/signed_volume
            soles={s:min(verts[i].z for i in ids) for s,ids in sole_ids.items()}
            if name=='neutral':neutral_soles=soles.copy()
            max_sole_drift=max(max_sole_drift,max(abs(soles[s]-neutral_soles[s]) for s in soles))
            contacts=[verts[i] for s,ids in sole_ids.items() for i in ids if verts[i].z<=soles[s]+.012]
            margin,hull=support_margin(contacts,center)
            support[label]={'uniformDensityBodyCentroid':list(center),'supportMarginMeters':margin,'soleMinZ':soles,'contactHullXY':hull}
            if margin<0:errors.append('body centroid outside planted support '+label)
            volumes[label]=volume
            if name in ('idle','weight_study') and frame==1:first[name]=[v.copy() for v in verts]
            if name in ('idle','weight_study') and frame==25:closure=max(closure,max((a-b).length for a,b in zip(verts,first[name])))
            ev.to_mesh_clear()
            for pb in rig.pose.bones:
                max_scale=max(max_scale,max(abs(s-1) for s in pb.scale))
            for s in ['L','R']:
                for child,parent in [('upper_arm.','clavicle.'),('forearm.','upper_arm.'),('hand.','forearm.'),('shin.','thigh.'),('foot.','shin.')]:max_seam=max(max_seam,(rig.pose.bones[child+s].head-rig.pose.bones[parent+s].tail).length)
                expected=rig.pose.bones['chest'].matrix @ rig.data.bones['chest'].matrix_local.inverted() @ REST['clavicle.'+s][0]
                max_clav=max(max_clav,(rig.pose.bones['clavicle.'+s].head-expected).length,abs(rig.pose.bones['clavicle.'+s].length-rig.data.bones['clavicle.'+s].length))
    if max_scale>1e-5:errors.append('bone stretch')
    if max_seam>.0001:errors.append('joint separation')
    if closure>.00001:errors.append('idle closure')
    if max_clav>.0001:errors.append('clavicle translation or stretch')
    if max_sole_drift>.008:errors.append('sole vertical drift > 8mm')
    preserved=sha(NPC)==scene['reuse_source_sha256']
    if not preserved:errors.append('NPC source changed')
    ratios={name:volume/volumes[name.split('/')[0]+'/neutral'] for name,volume in volumes.items()}
    result={'status':'PASS' if not errors else 'FAIL','sourceSha256':sha(SOURCE),'npcSourceUnchanged':preserved,'bodyVertices':len(body.data.vertices),'bodyPolygons':len(body.data.polygons),'rigBones':len(rig.data.bones),'evaluatedSamples':len(surface),'maxBoneScaleError':max_scale,'maxJointSeparationMeters':max_seam,'idleClosureMeters':closure,'bodyVolumeRatioRange':[min(ratios.values()),max(ratios.values())],'surfaceTests':surface,'supportTests':support,'minSupportMarginMeters':min(v['supportMarginMeters'] for v in support.values()),'maxClavicleAnchorOrLengthErrorMeters':max_clav,'maxSoleVerticalDriftMeters':max_sole_drift,'errors':errors,'limits':['122 discrete samples: neutral,10 extreme poses,25 idle and25 weight-study keys per base; not continuous collision proof. Uniform-density body volume centroid is a geometric COG proxy, not measured human mass distribution. Foot support hull uses evaluated sole vertices; margin >=0 and vertical sole drift <=8mm required.','Self-surface test excludes triangles sharing vertices. Body/head collisions exempt only the anatomical neck join (rest z>1.52m and |x|<0.10m).','One local axilla correction is keyed for lowered arms and the compressed load pose; new clips require new review.','Review poses, idle and original planted compression/recovery study only; no attacks, final weapon grip or runtime retarget.']}
    (OUT/'validation.json').write_text(json.dumps(result,indent=2),encoding='utf8');print('HERO02_VALIDATION',json.dumps(result),flush=True)
    return result

def main():
    p=argparse.ArgumentParser();p.add_argument('--build',action='store_true');p.add_argument('--validate',action='store_true');p.add_argument('--render',action='store_true');p.add_argument('--smoke',action='store_true');p.add_argument('--old',action='store_true');opt=p.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else [])
    OUT.mkdir(parents=True,exist_ok=True)
    if opt.build:build()
    bpy.ops.wm.open_mainfile(filepath=str(SOURCE));bind()
    result=validate() if opt.validate else None
    if result and result['status']!='PASS':raise RuntimeError('Fix source deformation before final rendering')
    manifest={'source':str(SOURCE.relative_to(ROOT)),'sourceSha256':sha(SOURCE),'variants':['male','female'],'views':VIEWS,'poses':[{'id':n,'label':l} for n,l in POSES],'details':DETAILS,'idle':{'frames':24,'fps':12},'status':'POLISH','rigBones':len(rig.data.bones),'validation':result,'reuse':{'source':str(NPC.relative_to(ROOT)),'sha256':sha(NPC),'vertices':len(body.data.vertices),'polygons':len(body.data.polygons)},'frameWidth':64,'frameHeight':80,'coarse':[56,70]}
    (OUT/'build.json').write_text(json.dumps(manifest,indent=2,ensure_ascii=False),encoding='utf8')
    if opt.smoke or opt.render:
        for sex in ['male','female']:
            configure(sex);set_action('neutral')
            for view in VIEWS:
                camera(view);render(OUT/'renders/views'/f'{sex}-{view}.png',(512,640))
            if opt.render:
                for detail in DETAILS:camera(detail=detail);render(OUT/'renders/details'/f'{sex}-{detail}.png',(384,384))
                for name,label in POSES:
                    set_action(name)
                    for view in VIEWS:camera(view);render(OUT/'renders/poses'/f'{sex}-{name}-{view}.png',(320,400))
                camera()
                for clip in ['idle','weight_study']:
                    for f in range(24):set_action(clip,f+1);render(OUT/'renders'/clip/sex/f'{f:03d}.png',(256,320))
    if opt.old:
        bpy.ops.wm.open_mainfile(filepath=str(OLD));scene=bpy.context.scene;scene.render.threads=2;scene.cycles.samples=2
        oldrig=next(o for o in bpy.data.objects if o.type=='ARMATURE');oldrig.animation_data.action=bpy.data.actions['ART01_idle'];scene.frame_set(1)
        for view in VIEWS:camera(view,old=True);render(OUT/'renders/views'/f'foundation01-{view}.png',(512,640))
    print('HERO02_DONE',sha(SOURCE),flush=True)
    if result and result['status']!='PASS':raise RuntimeError('Review validation failed; inspect report before final export')

if __name__=='__main__':main()
