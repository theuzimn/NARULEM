"""Reopen NPC source: physical attachment/visible-limb and wardrobe checks.

This deliberately reports measured, discrete checks; it is not a general-purpose
cloth collision solver. Visual inspection is also required for the pilot.
"""
import hashlib
import json
import sys
from pathlib import Path
import bpy
from mathutils import Vector
sys.path.insert(0,str(Path(__file__).resolve().parent))
import npc_modular01 as npc

npc.load();scene=bpy.context.scene;rig=npc.rig
rig.animation_data.action=None
for pb in rig.pose.bones:pb.matrix_basis.identity()
bpy.context.view_layer.update()
socket_errors={}
for name,info in json.loads(scene['socket_manifest']).items():
    ob=bpy.data.objects['socket.'+name]
    socket_errors[name]=(ob.matrix_world.translation-Vector(info['restPosition'])).length
errors=[]
if max(socket_errors.values())>.0001:errors.append('socket rest location')
body=bpy.data.objects['Body shared | male + female shape']
topology=hashlib.sha256(str([(tuple(v.co)) for v in body.data.vertices]).encode()).hexdigest()
max_seam=0.;min_hand_clearance=10.;min_support=10.;max_support=-10.;checks=0
attachments={}
for n in npc.NPCS:
    npc.configure(n);records=[]
    for clip in npc.CLIPS:
        rig.animation_data.action=bpy.data.actions['NPC01_'+clip['id']]
        for f in range(48):
            scene.frame_set(1+f//2,subframe=(f%2)/2);deps=bpy.context.evaluated_depsgraph_get();checks+=1
            for s in ['L','R']:
                for child,parent in [('forearm.','upper_arm.'),('hand.','forearm.'),('shin.','thigh.'),('foot.','shin.')]:
                    seam=(rig.pose.bones[child+s].head-rig.pose.bones[parent+s].tail).length;max_seam=max(max_seam,seam)
                    if seam>.0001:errors.append('articulated seam '+n['id']+':'+clip['id']+':'+child+s)
                # In spine coordinates, test wrist center against a conservative
                # dressed torso cross section, excluding shoulders and hips.
                hand=rig.pose.bones['hand.'+s].head
                chest=rig.pose.bones['spine_upper'].head+Vector((0,0,.01))
                delta=hand-chest
                # Conservative lower bound on distance from the centered ellipsoid,
                # with a 4cm hand radius. This is only the trunk, not all garments.
                norm=(sum((delta[i]/r)**2 for i,r in enumerate((.25,.18,.24))))**.5
                clearance=(norm-1)*.18-.04;min_hand_clearance=min(min_hand_clearance,clearance)
                if clearance<0:errors.append('wrist versus torso envelope '+n['id']+':'+clip['id']+':'+str(f))
            support=[]
            for ob in bpy.data.objects:
                if ob.type=='MESH' and not ob.hide_render and ob.get('module')==n['modules']['feet']:
                    ev=ob.evaluated_get(deps);support.extend((ev.matrix_world @ v.co).z for v in ev.data.vertices)
            z=min(support);min_support=min(min_support,z);max_support=max(max_support,z)
    attachments[n['id']]=dict(rig=rig.name,bodyTopology=topology,shape=body.data.shape_keys.key_blocks['Female'].value,actions=[bpy.data.actions['NPC01_'+c['id']].name for c in npc.CLIPS])
result=dict(status='PASS' if not errors else 'FAIL',sourceSha256=hashlib.sha256(npc.SOURCE.read_bytes()).hexdigest(),sampleCount=checks,socketRestErrorMeters=socket_errors,maxArticulatedSeamMeters=max_seam,minWristTorsoEnvelopeClearanceMeters=min_hand_clearance,supportRangeMeters=[min_support,max_support],attachments=attachments,errors=sorted(set(errors)),limits=['Three exported clips, six presets, samples every half frame.','Wrist clearance is a torso-envelope sanity check, not full surface/continuous cloth collision.','All garment/body masking and full-frame boards must also be visually reviewed.'])
(npc.OUT/'attachment-validation.json').write_text(json.dumps(result,indent=2),encoding='utf8')
print('NPC_ATTACHMENT_AUDIT',json.dumps(result),flush=True)
if errors:raise RuntimeError('NPC attachment audit failed')
