"""Shared geometry used by the independently versioned heroic run recipe.
Only binds an existing rig; no scene creation, source save, or runtime gameplay.
"""
import copy
import math
import bpy
from mathutils import Matrix, Quaternion, Vector
V=Vector
PI=math.pi
rad=math.radians

def bind(source_rig):
    global rig,rest,order
    rig=source_rig
    rest={b.name:(b.head_local.copy(),b.tail_local.copy()) for b in rig.data.bones}
    order=sorted(rig.pose.bones,key=lambda b:len(b.parent_recursive))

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



def base_pose(t=0):
    w=2*PI*t
    return {'pelvis':[-.025+.022*math.sin(w),0,1.00+.016*math.sin(w)],
            'lower':-3+2*math.sin(w),'upper':2-3*math.sin(w-.4),'head':-2+1.4*math.sin(w-.9),
            'hipYaw':2*math.sin(w),'chestYaw':-3*math.sin(w-.3),'yaw':0,
            'feet':[[-.12,.12,0],[.12,.12,0]],'arms':[[-16,25],[17,18]],
            'scarf':60+3*math.sin(w-.9),'cloth':5*math.sin(w-.8),'hair':4*math.sin(w-1.2),
            'pouch':3*math.sin(w-1.7),'squash':1}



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


