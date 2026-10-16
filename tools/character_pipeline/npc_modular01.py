"""Original NARULEM modular human pilot. Blender 5.2, no gameplay integration.

Build: blender -b -t 2 --python this.py -- --build --stills
Export saved/manual source: blender -b -t 2 --python this.py -- --render --validate
The build flag recreates ONLY the dedicated NPC source, never the existing hero.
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

ROOT = Path(__file__).resolve().parents[2]
SOURCE = ROOT/'art/characters/npc-modular01/narulem_npc_modular01.blend'
OUT = ROOT/'test-results/npc-modular01'
V = Vector
PI = math.pi
RAD = math.radians
CLIPS = [{'id':c,'frames':24,'fps':24 if c=='walk' else 12} for c in ('idle','gesture','walk')]
LIBRARY = ['idle','shift','look','gesture','hand','wave','bow','walk']
PALETTES = {
 'blacksmith':dict(skin='ae795c',hair='382d2a',cloth='849894',accent='845039',pants='394855',leather='49332c',metal='889b9f'),
 'merchant':dict(skin='cf9e7c',hair='292b31',cloth='ddc7a1',accent='7d3c57',pants='4f3c54',leather='634539',metal='c7a76a'),
 'guard':dict(skin='976c54',hair='30262b',cloth='445e7c',accent='c3a164',pants='303b4d',leather='493e39',metal='92a6ad'),
 'farmer':dict(skin='c48d65',hair='766049',cloth='a9ab7a',accent='b38951',pants='6e6958',leather='694a32',metal='778482'),
 'traveler':dict(skin='c7a084',hair='8b4635',cloth='557e7c',accent='304e59',pants='3b4752',leather='a3734d',metal='b99b68'),
 'civilian':dict(skin='795640',hair='b7b0a1',cloth='a9a2ba',accent='6e596a',pants='595d6b',leather='594232',metal='bea077')}
NPCS = [
 dict(id='blacksmith',name='Ferreiro · Oren',base='male',modules=dict(head='head_broad',hair='hair_short',facial='beard_full',torso='shirt_rolled',outer='apron',lower='trousers',feet='boots',waist='belt',accessory=['hammer','gloves'])),
 dict(id='merchant',name='Comerciante · Nália',base='female',modules=dict(head='head_oval',hair='hair_tied',facial='none',torso='shirt_long',outer='vest',lower='skirt',feet='shoes',waist='belt',accessory=['pouch','pendant'])),
 dict(id='guard',name='Guarda · Íria',base='female',modules=dict(head='head_angular',hair='hair_short',facial='none',torso='shirt_long',outer='cuirass',lower='trousers',feet='boots',waist='belt',accessory=['helmet','gloves','tabard'])),
 dict(id='farmer',name='Trabalhador · Tavo',base='male',modules=dict(head='head_oval',hair='hair_medium',facial='moustache',torso='shirt_rolled',outer='none',lower='breeches',feet='sandals',waist='belt',accessory=['straw_hat','pouch','sickle'])),
 dict(id='traveler',name='Viajante · Sera',base='female',modules=dict(head='head_angular',hair='hair_long',facial='none',torso='shirt_long',outer='coat',lower='trousers',feet='boots',waist='belt',accessory=['backpack','scarf'])),
 dict(id='civilian',name='Civil · Beren',base='male',modules=dict(head='head_broad',hair='hair_medium',facial='beard_short',torso='shirt_rolled',outer='vest',lower='trousers',feet='shoes',waist='belt',accessory=['pouch']))]
for n in NPCS:n['palette']=PALETTES[n['id']]
MODULES={}
PARTS=[]
REST={}
PARENTS={}
M={}
rig=None

def material(name,color):
    mat=bpy.data.materials.new(name);mat.use_nodes=True
    nodes=mat.node_tree.nodes;links=mat.node_tree.links;nodes.clear()
    g=nodes.new('ShaderNodeNewGeometry');d=nodes.new('ShaderNodeVectorMath');d.operation='DOT_PRODUCT';d.inputs[1].default_value=V((-.5,-.7,1)).normalized()
    ramp=nodes.new('ShaderNodeValToRGB');ramp.color_ramp.interpolation='CONSTANT'
    for pos in (.24,.57):ramp.color_ramp.elements.new(pos)
    out=nodes.new('ShaderNodeOutputMaterial');e=nodes.new('ShaderNodeEmission')
    links.new(g.outputs['Normal'],d.inputs[0]);links.new(d.outputs['Value'],ramp.inputs[0]);links.new(ramp.outputs[0],e.inputs[0]);links.new(e.outputs[0],out.inputs[0])
    set_color(mat,color);return mat

def set_color(mat,color):
    rgb=[int(color[i:i+2],16)/255 for i in (0,2,4)]
    mat.diffuse_color=(*rgb,1)
    ramp=next(n for n in mat.node_tree.nodes if n.type=='VALTORGB').color_ramp
    for el,f in zip(ramp.elements,(.48,.70,.9,1.14)):
        sr=[min(1,x*f) for x in rgb]
        el.color=(*[x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in sr],1)

def point_segment(p,a,b):
    u=max(0,min(1,(p-a).dot(b-a)/(b-a).length_squared));return (p-(a+(b-a)*u)).length

def auto_weights(ob):
    """Shared envelope weights, limited anatomically; no per-NPC hand fitting."""
    for b in REST:ob.vertex_groups.new(name=b)
    for v in ob.data.vertices:
        p=v.co;x,z=abs(p.x),p.z;s='L' if p.x>0 else 'R'
        if z>1.59:candidates=['head','neck']
        elif z>1.48 and x<.12:candidates=['neck','chest']
        elif x>.23 and z>.78:candidates=[f'upper_arm.{s}',f'forearm.{s}',f'hand.{s}',f'clavicle.{s}']
        elif z<.89:candidates=[f'thigh.{s}',f'shin.{s}',f'foot.{s}','pelvis']
        else:candidates=['pelvis','spine_lower','spine_upper','chest']
        distances=sorted([(point_segment(p,*REST[b]),b) for b in candidates])[:2]
        vals=[1/max(.025,d)**5 for d,b in distances];total=sum(vals)
        for (d,b),w in zip(distances,vals):ob.vertex_groups[b].add([v.index],w/total,'REPLACE')

def mesh(name,verts,faces,mat='cloth',bone=None,module=None,weights=True):
    data=bpy.data.meshes.new(name);data.from_pydata(verts,[],faces);data.update()
    ob=bpy.data.objects.new(name,data);bpy.context.scene.collection.objects.link(ob);data.materials.append(M[mat])
    if weights:
        if bone:ob.vertex_groups.new(name=bone).add(list(range(len(verts))),1,'REPLACE')
        else:auto_weights(ob)
        mod=ob.modifiers.new('Shared NPC skin','ARMATURE');mod.object=rig;mod.use_deform_preserve_volume=True
    ob['module']=module or name;ob['material_slot']=mat;PARTS.append(ob)
    return ob

def loft(name,rings,mat='cloth',bone=None,module=None,n=12,cap=True,weights=True):
    # Rings are authored anatomical cross sections, x/y radii and forward offset.
    verts=[];faces=[]
    for x,y,z,rx,ry in rings:
        for k in range(n):
            a=2*PI*k/n;verts.append((x+rx*math.cos(a),y+ry*math.sin(a),z))
    for j in range(len(rings)-1):
        for k in range(n):
            a=j*n+k;b=j*n+(k+1)%n;faces.append((a,b,b+n,a+n))
    if cap:faces += [tuple(range(n-1,-1,-1)),tuple((len(rings)-1)*n+k for k in range(n))]
    return mesh(name,verts,faces,mat,bone,module,weights)

def limb(name,points,radii,mat='skin',bone=None,module=None,n=10,weights=True):
    verts=[];faces=[]
    for j,(p,r) in enumerate(zip(points,radii)):
        p=V(p);d=V(points[min(j+1,len(points)-1)])-V(points[max(0,j-1)])
        x=V((0,1,0));y=d.normalized().cross(x).normalized()
        for k in range(n):
            a=2*PI*k/n;verts.append(tuple(p+x*(math.cos(a)*r[1])+y*(math.sin(a)*r[0])))
    for j in range(len(points)-1):
        for k in range(n):
            a=j*n+k;b=j*n+(k+1)%n;faces.append((a,b,b+n,a+n))
    faces += [tuple(range(n-1,-1,-1)),tuple((len(points)-1)*n+k for k in range(n))]
    return mesh(name,verts,faces,mat,bone,module,weights)

def box(name,c,s,mat,bone,module,bevel=.015):
    # Beveled accessory or deliberate planar detail; never used as a body segment.
    bpy.ops.mesh.primitive_cube_add(size=1,location=c);ob=bpy.context.object;ob.name=name;ob.scale=s
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    if bevel:
        md=ob.modifiers.new('Tailored edges','BEVEL');md.width=bevel;md.segments=1
        bpy.ops.object.modifier_apply(modifier=md.name)
    for v in ob.data.vertices:v.co+=V(c)
    ob.location=(0,0,0);ob.data.materials.append(M[mat]);ob.vertex_groups.new(name=bone).add(list(range(len(ob.data.vertices))),1,'REPLACE')
    md=ob.modifiers.new('Shared NPC skin','ARMATURE');md.object=rig
    ob['module']=module;ob['material_slot']=mat;PARTS.append(ob);return ob

def add_module(id,slot,label):MODULES[id]=dict(id=id,slot=slot,label=label)

def make_rig():
    global rig,REST,PARENTS
    def b(name,a,z,parent):REST[name]=(V(a),V(z));PARENTS[name]=parent
    b('root',(0,0,0),(0,0,.12),None);b('pelvis',(0,0,.86),(0,0,1.02),'root')
    b('spine_lower',(0,0,1.02),(0,0,1.22),'pelvis');b('spine_upper',(0,0,1.22),(0,0,1.42),'spine_lower')
    b('chest',(0,0,1.42),(0,0,1.52),'spine_upper');b('neck',(0,0,1.52),(0,0,1.63),'chest');b('head',(0,0,1.63),(0,0,1.86),'neck')
    for s,sign in [('L',1),('R',-1)]:
        b('clavicle.'+s,(0,0,1.49),(sign*.235,0,1.49),'chest')
        b('upper_arm.'+s,(sign*.235,0,1.49),(sign*.40,0,1.20),'clavicle.'+s)
        b('forearm.'+s,(sign*.40,0,1.20),(sign*.50,-.015,.96),'upper_arm.'+s)
        b('hand.'+s,(sign*.50,-.015,.96),(sign*.535,-.015,.85),'forearm.'+s)
        b('thigh.'+s,(sign*.105,0,.94),(sign*.13,-.015,.53),'pelvis')
        b('shin.'+s,(sign*.13,-.015,.53),(sign*.13,0,.10),'thigh.'+s)
        b('foot.'+s,(sign*.13,0,.10),(sign*.13,-.19,.055),'shin.'+s)
        b('coat.'+s,(sign*.12,.02,.99),(sign*.15,.02,.59),'pelvis')
    b('hair',(0,.085,1.76),(0,.12,1.48),'head');b('bag',(0,.18,1.40),(0,.18,1.12),'chest')
    arm=bpy.data.armatures.new('NPC shared humanoid v1');rig=bpy.data.objects.new('NARULEM | shared NPC rig',arm);bpy.context.scene.collection.objects.link(rig)
    bpy.context.view_layer.objects.active=rig;rig.select_set(True);bpy.ops.object.mode_set(mode='EDIT')
    for name,(a,z) in REST.items():eb=arm.edit_bones.new(name);eb.head=a;eb.tail=z
    for name,parent in PARENTS.items():
        if parent:arm.edit_bones[name].parent=arm.edit_bones[parent]
    bpy.ops.object.mode_set(mode='OBJECT');rig.show_in_front=True
    sockets={'head':('head',(0,0,1.63)),'hair':('head',(0,0,1.80)),'hat':('head',(0,0,1.86)),'torso':('chest',(0,0,1.42)),'waist':('pelvis',(0,0,1.02)),'hand.L':('hand.L',(.51,-.015,.92)),'hand.R':('hand.R',(-.51,-.015,.92)),'back':('chest',(0,.17,1.37)),'side.L':('pelvis',(.20,0,1.02)),'side.R':('pelvis',(-.20,0,1.02)),'tool':('pelvis',(.22,0,1.02))}
    for name,(bone,p) in sockets.items():
        ob=bpy.data.objects.new('socket.'+name,None);bpy.context.scene.collection.objects.link(ob);ob.empty_display_size=.035
        ob.parent=rig;ob.parent_type='BONE';ob.parent_bone=bone
        ob.matrix_world=Matrix.Translation(V(p));ob['slot']=name
    return sockets

def build_body():
    before=set(PARTS)
    loft('Anatomy torso',[(0,0,.84,.105,.085),(0,0,.94,.173,.115),(0,0,1.04,.165,.115),(0,0,1.14,.134,.09),(0,-.008,1.26,.165,.108),(0,-.008,1.39,.214,.13),(0,0,1.47,.225,.105),(0,0,1.52,.115,.075),(0,0,1.56,.065,.063),(0,0,1.65,.064,.064)],'skin',weights=False,n=16)
    for s,sign in [('L',1),('R',-1)]:
        limb('Arm '+s,[(sign*.20,0,1.47),(sign*.28,0,1.41),(sign*.35,-.004,1.29),(sign*.40,0,1.20),(sign*.435,-.005,1.12),(sign*.48,-.013,1.01),(sign*.50,-.015,.96),(sign*.527,-.015,.88),(sign*.54,-.015,.845)],[(.08,.084),(.09,.083),(.072,.066),(.052,.05),(.067,.055),(.041,.04),(.029,.03),(.042,.025),(.029,.02)],weights=False,n=12)
        limb('Thumb '+s,[(sign*.506,-.04,.925),(sign*.48,-.045,.89),(sign*.478,-.045,.87)],[(.022,.022),(.018,.019),(.012,.014)],weights=False,n=8)
        loft('Leg '+s,[(sign*.11,0,.99,.105,.104),(sign*.105,0,.86,.104,.105),(sign*.125,-.009,.73,.088,.093),(sign*.13,-.015,.57,.059,.06),(sign*.13,-.015,.51,.054,.056),(sign*.13,.005,.40,.069,.066),(sign*.13,.014,.29,.057,.05),(sign*.13,0,.12,.033,.036),(sign*.13,-.028,.075,.041,.065)],'skin',weights=False,n=12)
        loft('Foot '+s,[(sign*.13,-.065,.025,.052,.128),(sign*.13,-.065,.065,.055,.125),(sign*.13,-.025,.11,.037,.067)],'skin',weights=False,n=12)
    objects=[o for o in PARTS if o not in before]
    bpy.ops.object.select_all(action='DESELECT')
    for ob in objects:ob.select_set(True)
    bpy.context.view_layer.objects.active=objects[0];bpy.ops.object.join();body=objects[0];body.name='Body shared | male + female shape'
    rem=body.modifiers.new('Continuous anatomical surface','REMESH');rem.mode='VOXEL';rem.voxel_size=.012;rem.use_smooth_shade=False;bpy.ops.object.modifier_apply(modifier=rem.name)
    sm=body.modifiers.new('Surface relaxation','SMOOTH');sm.factor=.6;sm.iterations=3;bpy.ops.object.modifier_apply(modifier=sm.name)
    de=body.modifiers.new('Authored planar reduction','DECIMATE');de.ratio=.15;bpy.ops.object.modifier_apply(modifier=de.name)
    PARTS[:]=[o for o in PARTS if o not in objects]+[body]
    body['module']='body';body['material_slot']='skin'
    auto_weights(body);md=body.modifiers.new('Shared NPC skin','ARMATURE');md.object=rig;md.use_deform_preserve_volume=True
    body.shape_key_add(name='Basis');f=body.shape_key_add(name='Female')
    for vert in f.data:
        x,y,z=vert.co
        if .83<z<1.1:vert.co.x*=1.06
        elif 1.1<=z<1.26:vert.co.x*=.94
        elif 1.26<=z<1.51 and abs(x)<.23:vert.co.x*=.94;vert.co.y-=.011*max(0,1-abs(z-1.36)/.12)
    # Standard garment occlusion masks remove only covered interior surfaces.
    g=body.vertex_groups.new(name='visible_under_clothes')
    for v in body.data.vertices:
        x,y,z=v.co
        visible=z>1.515 or (abs(x)>.418 and z<1.19) or z<.105
        if visible:g.add([v.index],1,'REPLACE')
    mask=body.modifiers.new('Garment interior mask','MASK');mask.vertex_group=g.name;mask.show_viewport=False;mask.show_render=False
    return body

def head_module(id,width,jaw,depth):
    add_module(id,'head',{'head_broad':'Rosto amplo','head_oval':'Rosto oval','head_angular':'Rosto angular'}[id])
    loft(id,[(0,-.005,1.605,jaw*.65,.05),(0,-.018,1.64,jaw,.078),(0,0,1.70,width,.094*depth),(0,.002,1.77,width*.96,.099*depth),(0,.008,1.83,width*.72,.076),(0,.01,1.86,.032,.032)],'skin','head',id,n=12)
    mesh(id+' nose',[(-.018,-.087,1.735),(.018,-.087,1.735),(.019,-.12,1.685),(-.019,-.12,1.685),(0,-.145,1.697)],[(0,1,4),(1,2,4),(2,3,4),(3,0,4),(0,3,2,1)],'skin','head',id)
    for sign in [-1,1]:
        box(id+' eye', (sign*.044,-.085*depth,1.723),(.023,.012,.012),'ink','head',id,.003)
        box(id+' brow',(sign*.044,-.083*depth,1.744),(.033,.015,.009),'hair','head',id,.003)
        loft(id+' ear',[(sign*width,0,1.672,.020,.023),(sign*(width+.009),0,1.714,.024,.028),(sign*width,0,1.742,.016,.019)],'skin','head',id,n=8)
    box(id+' mouth',(0,-.091,1.658),(.037,.008,.006),'leather','head',id,.001)

def hair():
    for id,label in [('hair_short','Cabelo curto'),('hair_medium','Cabelo médio'),('hair_long','Cabelo longo'),('hair_tied','Cabelo preso')]:
        add_module(id,'hair',label)
        loft(id+' cap',[(0,.02,1.78,.102,.094),(0,.014,1.84,.098,.096),(0,.018,1.88,.056,.06),(0,.01,1.89,.016,.02)],'hair','head',id,n=12)
        # Asymmetric planar sweep with deliberate forehead opening.
        mesh(id+' fringe',[(-.10,-.03,1.85),(.07,-.07,1.86),(.092,-.089,1.79),(.025,-.104,1.805),(-.07,-.102,1.758),(-.111,-.055,1.77)],[(0,1,3),(1,2,3),(0,3,4,5)],'hair','head',id)
        if id in ('hair_medium','hair_long'):
            for sign in [-1,1]:
                end=1.58 if id=='hair_medium' else 1.40
                limb(id+' lock',[(sign*.09,.035,1.80),(sign*.102,.06,1.68),(sign*.12,.09,end+.06),(sign*.09,.08,end)],[(.043,.05),(.046,.046),(.033,.032),(.008,.012)],'hair','head' if id=='hair_medium' else 'hair',id,n=7)
        if id=='hair_tied':
            loft('Tied bun',[(0,.117,1.76,.05,.045),(0,.14,1.82,.064,.052),(0,.13,1.86,.035,.028)],'hair','head',id,n=10)
            box('Hair tie',(0,.178,1.81),(.09,.02,.02),'accent','head',id,.005)
    for id,label in [('beard_short','Barba curta'),('beard_full','Barba longa'),('moustache','Bigode')]:
        add_module(id,'facial',label)
        if id!='moustache':
            mesh(id,[(-.078,-.067,1.685),(-.07,-.088,1.63),(0,-.10,1.59 if id=='beard_short' else 1.52),(.07,-.088,1.63),(.078,-.067,1.685),(.052,-.103,1.656),(-.052,-.103,1.656)],[(0,1,6),(1,2,5,6),(2,3,5),(3,4,5),(5,4,0,6)],'hair','head',id)
        for sign in [-1,1]:box(id+' moustache',(sign*.027,-.108,1.668),(.049,.023,.016),'hair','head',id,.006)

def clothes():
    torso=[(0,0,.94,.19,.135),(0,0,1.04,.185,.133),(0,0,1.14,.159,.118),(0,-.008,1.26,.19,.137),(0,-.008,1.39,.235,.151),(0,0,1.47,.24,.13),(0,0,1.515,.095,.085)]
    for id,label in [('shirt_rolled','Camisa · mangas enroladas'),('shirt_long','Camisa · mangas longas')]:
        add_module(id,'torso',label);loft(id,torso,'cloth',module=id,n=16)
        for s,sign in [('L',1),('R',-1)]:
            pts=[(sign*.20,0,1.47),(sign*.28,0,1.41),(sign*.35,-.004,1.29),(sign*.40,0,1.20)]
            r=[(.101,.108),(.107,.104),(.089,.084),(.075,.073)]
            if id=='shirt_long':pts += [(sign*.435,-.005,1.12),(sign*.48,-.013,1.01)];r += [(.083,.071),(.055,.052)]
            limb(id+' sleeve '+s,pts,r,'cloth',module=id,n=10)
            p=V(pts[-1]);d=(V(pts[-1])-V(pts[-2])).normalized()
            limb(id+' cuff '+s,[p-d*.035,p+d*.008],[(r[-1][0]+.006,r[-1][1]+.006)]*2,'accent',module=id,n=10)
        box(id+' placket',(0,-.148,1.365),(.035,.012,.21),'accent','spine_upper',id,.004)
    add_module('vest','outer','Colete com lapelas')
    loft('Vest',[(x,y,z,rx+.013,ry+.014) for x,y,z,rx,ry in torso[:-1]]+[(0,.018,1.49,.19,.125)],'accent',module='vest',n=12)
    for sign in [-1,1]:
        mesh('Vest lapel',[(sign*.06,-.163,1.27),(sign*.045,-.154,1.48),(sign*.11,-.156,1.45),(sign*.09,-.171,1.31)],[(0,1,2,3)],'cloth','spine_upper','vest')
    add_module('apron','outer','Avental de couro')
    mesh('Apron', [(-.13,-.16,1.40),(.13,-.16,1.40),(.15,-.16,1.10),(-.15,-.16,1.10),(-.19,-.16,.99),(.19,-.16,.99),(.20,-.17,.64),(-.20,-.17,.64)],[(0,1,2,3),(3,2,5,4),(4,5,6,7)],'leather',None,'apron')
    box('Apron pocket',(0,-.177,.94),(.23,.028,.16),'accent','pelvis','apron',.014)
    add_module('cuirass','outer','Peitoral facetado e ombreiras')
    loft('Cuirass',[(0,0,1.04,.197,.155),(0,-.01,1.16,.18,.15),(0,-.017,1.35,.247,.177),(0,0,1.46,.245,.155),(0,0,1.5,.118,.10)],'metal',module='cuirass',n=10)
    for s,sign in [('L',1),('R',-1)]:
        limb('Pauldron '+s,[(sign*.22,0,1.48),(sign*.29,0,1.40),(sign*.32,0,1.35)],[(.125,.133),(.13,.13),(.105,.11)],'metal','upper_arm.'+s,'cuirass',n=8)
    add_module('coat','outer','Casaco aberto com abas')
    # Back/side panels keep the front clear and articulate through shared coat bones.
    for s,sign in [('L',1),('R',-1)]:
        mesh('Coat panel '+s,[(sign*.04,.16,1.43),(sign*.22,.10,1.43),(sign*.215,.08,1.02),(sign*.24,.09,.59),(sign*.025,.18,.59),(sign*.025,.17,1.02)],[(0,1,2,5),(5,2,3,4)],'accent',None,'coat')
    add_module('trousers','lower','Calça de tecido');add_module('breeches','lower','Calça curta de trabalho')
    for id in ['trousers','breeches']:
        loft(id+' hip',[(0,0,.85,.15,.12),(0,0,.95,.191,.138),(0,0,1.025,.185,.134)],'pants','pelvis',id,n=12)
        for s,sign in [('L',1),('R',-1)]:
            rings=[(sign*.105,0,.97,.118,.125),(sign*.11,0,.82,.115,.125),(sign*.125,-.01,.68,.098,.108),(sign*.13,-.015,.53,.078,.083)]
            if id=='trousers':rings += [(sign*.13,.005,.40,.083,.08),(sign*.13,0,.18,.057,.058)]
            loft(id+' '+s,list(reversed(rings)),'pants',module=id,n=12)
    add_module('skirt','lower','Saia dividida para caminhada')
    # Two broad split panels, weighted to the same thighs rather than rigid pelvis.
    for s,sign in [('L',1),('R',-1)]:
        loft('Skirt panel '+s,[(sign*.15,0,.47,.135,.18),(sign*.12,0,.70,.126,.16),(sign*.095,0,.94,.105,.15),(sign*.085,0,1.01,.103,.14)],'accent',module='skirt',n=10)
    for id,label,top in [('boots','Botas altas',.37),('shoes','Sapatos simples',.13),('sandals','Sandálias de trabalho',.08)]:
        add_module(id,'feet',label)
        for s,sign in [('L',1),('R',-1)]:
            loft(id+' foot '+s,[(sign*.13,-.062,.022,.064,.142),(sign*.13,-.062,.067,.067,.143),(sign*.13,-.025,.12 if id!='sandals' else .078,.05,.093)],'leather','foot.'+s,id,n=12)
            if top>.13:loft(id+' shaft '+s,[(sign*.13,0,.12,.05,.06),(sign*.13,0,.26,.069,.069),(sign*.13,0,top,.085,.081)],'leather',module=id,n=12)
            if id=='sandals':box('Sandal strap',(sign*.13,-.095,.086),(.122,.035,.025),'accent','foot.'+s,id,.004)

def accessories():
    add_module('belt','waist','Cinto universal')
    loft('Belt',[(0,0,1.00,.201,.157),(0,0,1.055,.201,.157)],'leather','pelvis','belt',n=16)
    box('Buckle',(0,-.164,1.027),(.063,.025,.055),'metal','pelvis','belt',.008)
    add_module('pouch','side.L','Bolsa lateral')
    box('Pouch',(.22,-.02,.94),(.15,.16,.19),'leather','pelvis','pouch',.028)
    box('Pouch flap',(.22,-.11,.98),(.14,.025,.08),'accent','pelvis','pouch',.009)
    add_module('backpack','back','Mochila pequena')
    box('Backpack',(0,.21,1.30),(.32,.20,.38),'leather','bag','backpack',.05)
    box('Bedroll',(0,.22,1.52),(.38,.16,.11),'cloth','bag','backpack',.035)
    for sign in [-1,1]:box('Pack strap',(sign*.10,-.15,1.36),(.035,.018,.28),'leather','spine_upper','backpack',.006)
    add_module('hammer','tool','Martelo de profissão no cinto')
    box('Hammer shaft',(.25,.015,.79),(.032,.034,.35),'wood','pelvis','hammer',.005)
    box('Hammer head',(.25,.015,.93),(.18,.09,.09),'metal','pelvis','hammer',.013)
    add_module('sickle','tool','Foice no cinto')
    box('Sickle handle',(-.25,0,.87),(.032,.033,.25),'wood','pelvis','sickle',.005)
    mesh('Sickle blade',[(-.25,-.005,.98),(-.37,-.005,1.02),(-.41,-.005,.94),(-.39,-.005,.85),(-.385,-.005,.94),(-.35,-.005,.978)],[(0,1,2,5),(2,3,4,5)],'metal','pelvis','sickle')
    add_module('gloves','hands','Luvas e braçadeiras')
    for s,sign in [('L',1),('R',-1)]:
        limb('Glove '+s,[(sign*.48,-.013,1.01),(sign*.50,-.015,.96),(sign*.527,-.015,.88),(sign*.54,-.015,.845)],[(.049,.047),(.037,.037),(.049,.032),(.035,.026)],'leather',module='gloves',n=10)
    add_module('straw_hat','hat','Chapéu de palha')
    loft('Straw brim',[(0,.005,1.817,.22,.21),(0,.005,1.84,.22,.21)],'accent','head','straw_hat',n=16)
    loft('Straw crown',[(0,.005,1.838,.115,.113),(0,.005,1.91,.105,.098),(0,.005,1.96,.055,.06)],'accent','head','straw_hat',n=12)
    add_module('helmet','hat','Capacete aberto')
    loft('Helmet',[(0,.018,1.79,.114,.111),(0,.018,1.85,.111,.115),(0,.018,1.91,.045,.06)],'metal','head','helmet',n=12)
    box('Helmet noseguard',(0,-.106,1.765),(.022,.025,.12),'metal','head','helmet',.004)
    add_module('scarf','torso','Lenço e ponta traseira')
    loft('Scarf collar',[(0,0,1.515,.112,.093),(0,0,1.565,.10,.088)],'cloth','chest','scarf',n=12)
    mesh('Scarf tail',[(-.06,.11,1.55),(.055,.11,1.55),(.065,.19,1.20),(-.05,.18,1.14)],[(0,1,2,3)],'cloth','chest','scarf')
    add_module('pendant','torso','Medalhão do comércio');box('Pendant',(0,-.175,1.39),(.043,.016,.055),'metal','spine_upper','pendant',.009)
    add_module('tabard','waist','Tabardo dividido')
    for s,sign in [('L',1),('R',-1)]:
        mesh('Tabard '+s,[(sign*.015,-.18,1.02),(sign*.12,-.18,1.02),(sign*.13,-.20,.66),(sign*.02,-.19,.63)],[(0,1,2,3)],'accent','coat.'+s,'tabard')

def solve_pose(clip,t):
    # Explicit full-body choreography; common to every module combination.
    w=2*PI*t;points={k:(a.copy(),b.copy()) for k,(a,b) in REST.items()}
    moving=clip=='walk';talk=clip in ('gesture','hand','wave')
    shift=(.027 if clip=='shift' else .014)*math.sin(w) if clip in ('idle','shift') else .008*math.sin(w)
    bob=.008*math.cos(2*w) if moving else .003*math.sin(w)
    root=V((shift,0,bob-.035));lean=RAD(8*math.sin(PI*t)**2 if clip=='bow' else 0)
    for b in rig.pose.bones:b.matrix_basis=Matrix.Identity(4)
    def target(name,a,b):
        a,b=V(a),V(b);rest=rig.data.bones[name]
        q=(REST[name][1]-REST[name][0]).rotation_difference(b-a) @ rest.matrix_local.to_quaternion()
        rig.pose.bones[name].matrix=Matrix.Translation(a) @ q.to_matrix().to_4x4()
        bpy.context.view_layer.update()
    # Local rotations propagate through the existing hierarchy without stretch.
    for pb in rig.pose.bones:pb.rotation_mode='XYZ'
    rig.pose.bones['root'].matrix=Matrix.Translation(root) @ rig.data.bones['root'].matrix_local
    rig.pose.bones['spine_lower'].rotation_euler.x=lean*.45
    rig.pose.bones['spine_upper'].rotation_euler.x=lean*.55
    rig.pose.bones['spine_upper'].rotation_euler.y=RAD(2*math.sin(w-.5))
    rig.pose.bones['head'].rotation_euler.y=RAD((13 if clip=='look' else 3)*math.sin(w-.7))
    bpy.context.view_layer.update()
    for s,sign in [('L',1),('R',-1)]:
        phase=t+(0 if s=='L' else .5);u=phase%1
        hip=rig.pose.bones['pelvis'].matrix @ rig.data.bones['pelvis'].matrix_local.inverted() @ V((sign*.105,0,.94))
        if moving:
            duty=.60
            if u<duty:y=-.18+.36*u/duty;z=.10
            else:q=(u-duty)/(1-duty);y=.18-.36*(q*q*(3-2*q));z=.10+.095*math.sin(PI*q)
        else:y=0;z=.10
        ankle=V((sign*.13,y,z));d=ankle-hip;upper=(REST['thigh.'+s][1]-REST['thigh.'+s][0]).length;lower=(REST['shin.'+s][1]-REST['shin.'+s][0]).length
        length=d.length;along=(upper*upper-lower*lower+length*length)/(2*length);height=math.sqrt(max(0,upper*upper-along*along));direction=d.normalized();pole=V((0,-1,0));pole=(pole-direction*pole.dot(direction)).normalized();knee=hip+direction*along+pole*height
        target('thigh.'+s,hip,knee);target('shin.'+s,knee,ankle);target('foot.'+s,ankle,ankle+V((0,-.19,-.045)))
        shoulder=rig.pose.bones['clavicle.'+s].tail.copy()
        armwave=.24*math.sin(2*PI*phase) if moving else .025*math.sin(w+sign)
        # A relaxed arm is kept outside clothes; hand never passes across torso.
        elbow=shoulder+V((sign*.10,armwave,-.31)).normalized()*(REST['upper_arm.'+s][1]-REST['upper_arm.'+s][0]).length
        direction=V((sign*.085,-.03,-.25))
        if talk and s=='L':
            lift=math.sin(PI*t)**2
            elbow=shoulder+V((sign*(.10+.08*lift),-.06-.11*lift,-.29+.13*lift)).normalized()*(REST['upper_arm.'+s][1]-REST['upper_arm.'+s][0]).length
            direction=V((.12,-.15,-.23+.47*lift))
            if clip=='hand':direction=V((.09,-.09,-.23+.22*lift))
            if clip=='wave':direction=V((.06+.055*math.sin(4*w),-.07,.24))
        hand=elbow+direction.normalized()*(REST['forearm.'+s][1]-REST['forearm.'+s][0]).length
        target('upper_arm.'+s,shoulder,elbow);target('forearm.'+s,elbow,hand);target('hand.'+s,hand,hand+direction.normalized()*.115)
        rig.pose.bones['coat.'+s].rotation_euler.x=RAD(4*math.sin(2*PI*phase-.6) if moving else math.sin(w-.6))
    rig.pose.bones['hair'].rotation_euler.x=RAD(2*math.sin(w-1))
    rig.pose.bones['bag'].rotation_euler.x=RAD(math.sin(w-.6))
    bpy.context.view_layer.update()

def bake():
    rig.animation_data_create()
    for clip in LIBRARY:
        action=bpy.data.actions.new('NPC01_'+clip);action.use_fake_user=True;rig.animation_data.action=action
        for f in range(25):
            solve_pose(clip,f/24)
            for pb in rig.pose.bones:
                for prop in ('location','rotation_euler','scale'):pb.keyframe_insert(data_path=prop,frame=f+1,group=pb.name)
        action['frames']=24;action['fps']=24 if clip=='walk' else 12
        for layer in action.layers:
            for strip in layer.strips:
                for bag in strip.channelbags:
                    for curve in bag.fcurves:
                        for key in curve.keyframe_points:key.interpolation='LINEAR'

def configure(npc=None,base=None,module=None):
    body=bpy.data.objects.get('Body shared | male + female shape')
    selected={'body'}
    if npc:
        for value in npc['modules'].values():selected.update(value if isinstance(value,list) else [value])
        pal=npc['palette'];female=npc['base']=='female'
    else:
        selected.update(['head_oval']);pal=dict(skin='a1a4a7',hair='555d66',cloth='668b9c',accent='b39168',pants='515c68',leather='6e5143',metal='a4b5bb');female=base=='female'
    if module:selected={module};pal=PALETTES['merchant']
    for slot,color in pal.items():set_color(bpy.data.materials['NPC '+slot],color)
    body.data.shape_keys.key_blocks['Female'].value=1 if female else 0
    if npc:
        hem={'trousers':.22,'breeches':.57,'skirt':.51}[npc['modules']['lower']]
        visible=body.vertex_groups['visible_under_clothes']
        visible.remove(list(range(len(body.data.vertices))))
        for v in body.data.vertices:
            x,y,z=v.co
            if z>1.515 or (abs(x)>.418 and z<1.19) or z<hem:
                visible.add([v.index],1,'REPLACE')
    mask=body.modifiers['Garment interior mask'];mask.show_render=bool(npc);mask.show_viewport=bool(npc)
    for ob in bpy.data.objects:
        if ob.type=='MESH':ob.hide_render=ob.get('module') not in selected;ob.hide_set(ob.hide_render)
    rig['selected_npc']=npc['id'] if npc else 'base_'+str(base)

def camera(view='threequarter',module=None):
    scene=bpy.context.scene;cam=scene.camera
    positions={'front':(0,-7,1.12),'threequarter':(4,-7,1.22),'side':(7,-.02,1.12),'back':(0,7,1.12)}
    target=V((0,0,.99));cam.location=positions[view];cam.data.ortho_scale=2.20
    if module:
        deps=bpy.context.evaluated_depsgraph_get();coords=[]
        for ob in bpy.data.objects:
            if ob.type=='MESH' and not ob.hide_render:
                ev=ob.evaluated_get(deps);coords.extend([ev.matrix_world @ V(v) for v in ev.bound_box])
        low=V(tuple(min(p[i] for p in coords) for i in range(3)));high=V(tuple(max(p[i] for p in coords) for i in range(3)))
        target=(low+high)*.5;cam.data.ortho_scale=max((high-low).z,(high-low).x*1.4,.25)*1.28;cam.location=target+V((3,-7,2))
    cam.rotation_euler=(target-cam.location).to_track_quat('-Z','Y').to_euler()

def render(path,size=(192,256)):
    scene=bpy.context.scene;path.parent.mkdir(parents=True,exist_ok=True);scene.render.resolution_x,scene.render.resolution_y=size;scene.render.filepath=str(path);bpy.ops.render.render(write_still=True)

def build():
    bpy.ops.wm.read_factory_settings(use_empty=True);scene=bpy.context.scene
    scene.render.engine='CYCLES';scene.cycles.samples=1;scene.cycles.use_denoising=False;scene.cycles.max_bounces=0;scene.render.threads_mode='FIXED';scene.render.threads=2
    scene.render.image_settings.file_format='PNG';scene.render.image_settings.color_mode='RGBA';scene.render.film_transparent=True;scene.render.resolution_percentage=100
    scene.view_settings.view_transform='Standard';scene.view_settings.look='None';scene.render.fps=12
    scene.world=bpy.data.worlds.new('Transparent studio');scene.world.color=(.15,.15,.15)
    for k,c in dict(**PALETTES['merchant'],ink='28323b',wood='876140').items():M[k]=material('NPC '+k,c)
    sockets=make_rig();body=build_body()
    head_module('head_broad',.103,.081,1.0);head_module('head_oval',.091,.065,1.0);head_module('head_angular',.096,.073,.95)
    hair();clothes();accessories();bake()
    bpy.ops.object.camera_add();scene.camera=bpy.context.object;scene.camera.name='NPC fixed ortho';scene.camera.data.type='ORTHO';camera()
    rig.animation_data.action=bpy.data.actions['NPC01_idle'];scene.frame_set(1);configure(NPCS[0])
    scene['mission']='NPC modular01 | six original noncombatant presets | aesthetic review pending'
    scene['module_manifest']=json.dumps(list(MODULES.values()),ensure_ascii=False)
    scene['npc_manifest']=json.dumps(NPCS,ensure_ascii=False)
    scene['socket_manifest']=json.dumps({k:{'bone':v[0],'restPosition':v[1]} for k,v in sockets.items()})
    SOURCE.parent.mkdir(parents=True,exist_ok=True);bpy.ops.wm.save_as_mainfile(filepath=str(SOURCE))

def load():
    global rig,REST,PARENTS,MODULES
    bpy.ops.wm.open_mainfile(filepath=str(SOURCE));rig=next(ob for ob in bpy.data.objects if ob.type=='ARMATURE')
    REST={b.name:(b.head_local.copy(),b.tail_local.copy()) for b in rig.data.bones}
    PARENTS={b.name:b.parent.name if b.parent else None for b in rig.data.bones}
    MODULES={x['id']:x for x in json.loads(bpy.context.scene['module_manifest'])}

def validate():
    scene=bpy.context.scene;errors=[];samples=0;minz=10;maxz=-10
    actions={c:bpy.data.actions.get('NPC01_'+c) for c in LIBRARY}
    assert len([ob for ob in bpy.data.objects if ob.type=='ARMATURE'])==1
    body=bpy.data.objects['Body shared | male + female shape']
    for ob in bpy.data.objects:
        if ob.type!='MESH':continue
        mods=[m for m in ob.modifiers if m.type=='ARMATURE']
        if len(mods)!=1 or mods[0].object!=rig:errors.append('wrong rig '+ob.name)
        for v in ob.data.vertices:
            weights=sum(g.weight for g in v.groups if ob.vertex_groups[g.group].name in REST)
            if abs(weights-1)>1e-5:errors.append('weight '+ob.name);break
    for n in NPCS:
        configure(n)
        for clip in LIBRARY:
            rig.animation_data.action=actions[clip]
            for f in range(49):
                scene.frame_set(1+f//2,subframe=(f%2)/2);samples+=1
                for pb in rig.pose.bones:
                    if max(abs(s-1) for s in pb.scale)>1e-4:errors.append('stretch '+pb.name)
                    if not all(math.isfinite(x) for row in pb.matrix for x in row):errors.append('nonfinite '+pb.name)
                # Ground range uses evaluated boots/shoes, not rest geometry.
                if clip in ('idle','gesture','walk'):
                    deps=bpy.context.evaluated_depsgraph_get()
                    for ob in bpy.data.objects:
                        if ob.type=='MESH' and not ob.hide_render and ob.get('module')==n['modules']['feet']:
                            ev=ob.evaluated_get(deps);z=min((ev.matrix_world @ v.co).z for v in ev.data.vertices);minz=min(minz,z);maxz=max(maxz,z)
    # Closure and identical reused action IDs are measured from the saved source.
    closure={}
    for clip in LIBRARY:
        rig.animation_data.action=actions[clip];scene.frame_set(1);first={pb.name:pb.matrix.copy() for pb in rig.pose.bones};scene.frame_set(25)
        closure[clip]=max(abs(first[pb.name][i][j]-pb.matrix[i][j]) for pb in rig.pose.bones for i in range(4) for j in range(4))
        if closure[clip]>1e-5:errors.append('closure '+clip)
    result=dict(status='PASS' if not errors else 'FAIL',sourceSha256=hashlib.sha256(SOURCE.read_bytes()).hexdigest(),rigCount=1,bones=len(REST),bodyMeshes=1,shapeKeys=['Basis','Female'],samples=samples,actionReuse='the same 8 Blender Action datablocks for all six presets',closureMax=closure,groundEvaluatedMin=minz,groundEvaluatedMax=maxz,errors=sorted(set(errors)),limits=['Skin weights, finite matrices, fixed scale, loop closure and ground measured. This is not continuous full cloth self-collision proof.','Garment interior body mask is a standard modular occlusion mask; visible limbs remain real weighted geometry.','Hair and garments use shared auxiliary bones; no cloth simulation or facial rig.'])
    (OUT/'validation.json').write_text(json.dumps(result,indent=2),encoding='utf8')
    if errors:raise RuntimeError(result)
    return result

def main():
    p=argparse.ArgumentParser();p.add_argument('--build',action='store_true');p.add_argument('--stills',action='store_true');p.add_argument('--render',action='store_true');p.add_argument('--validate',action='store_true');p.add_argument('--smoke',action='store_true');opt=p.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else [])
    OUT.mkdir(parents=True,exist_ok=True)
    if opt.build:build()
    load();scene=bpy.context.scene;validation=validate() if opt.validate else None
    manifest=dict(version='npc-modular01',status='POLISH',source=str(SOURCE.relative_to(ROOT)),sourceSha256=hashlib.sha256(SOURCE.read_bytes()).hexdigest(),npcs=NPCS,modules=list(MODULES.values()),clips=CLIPS,bases=[dict(id='base_male',name='Base masculina'),dict(id='base_female',name='Base feminina')],bones=len(REST),sockets=json.loads(scene['socket_manifest']),library=LIBRARY,validation=validation)
    (OUT/'build.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2),encoding='utf8')
    if opt.smoke:
        for n in NPCS:
            configure(n);rig.animation_data.action=bpy.data.actions['NPC01_idle'];scene.frame_set(1);camera();render(OUT/'smoke'/f"{n['id']}.png",(384,512))
        for base in ['male','female']:
            configure(base=base);rig.animation_data.action=None
            for pb in rig.pose.bones:pb.matrix_basis=Matrix.Identity(4)
            bpy.context.view_layer.update();camera();render(OUT/'smoke'/f'base_{base}.png',(384,512))
    if opt.stills:
        for n in NPCS+[None,None]:
            base='male' if n is None and not hasattr(main,'female_done') else 'female'
            if n is None:main.female_done=True
            configure(n,base);rig.animation_data.action=None
            for pb in rig.pose.bones:pb.matrix_basis=Matrix.Identity(4)
            bpy.context.view_layer.update()
            for view in ['front','threequarter','side','back']:
                camera(view);render(OUT/'renders/stills'/f"{n['id'] if n else 'base_'+base}-{view}.png",(384,512))
        for id in MODULES:
            configure(module=id);camera(module=id);render(OUT/'renders/modules'/f'{id}.png',(192,256))
    if opt.render:
        camera()
        for n in NPCS:
            configure(n)
            for clip in CLIPS:
                rig.animation_data.action=bpy.data.actions['NPC01_'+clip['id']];scene.render.fps=clip['fps']
                for f in range(clip['frames']):
                    path=OUT/'renders'/n['id']/clip['id']/f'{f:03d}.png';scene.frame_set(f+1);render(path)
                print('NPC_EXPORT',n['id'],clip['id'],flush=True)
    print('NPC_DONE',json.dumps(dict(source=str(SOURCE),modules=len(MODULES),npcs=len(NPCS))),flush=True)

if __name__=='__main__':main()
