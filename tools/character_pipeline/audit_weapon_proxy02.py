"""Reopen saved sources, comparing changed actions/geometry against the delivered 01 commit."""
import hashlib
import json
import math
import subprocess
import sys
from pathlib import Path
import bpy

sys.path.insert(0,str(Path(__file__).parent))
import weapon_proxy02 as polish
base=polish.base
BASELINE='805279a21ffd05574c2639c21552d322976fbdf9'
OUT=base.ROOT/'client/public/art-review/weapon-proxy02'


def structure():
    rig=bpy.data.objects['NARULEM | Traveler ART01']
    objects=[]
    for o in bpy.data.objects:
        if o.type=='MESH':objects.append((o.name,[(list(v.co)) for v in o.data.vertices],[list(p.vertices) for p in o.data.polygons]))
    rigdata=[(b.name,list(v for row in b.matrix_local for v in row),b.length) for b in rig.data.bones]
    anchors=[(o.name,o.parent.name if o.parent else None,o.parent_bone,list(v for row in o.matrix_basis for v in row))
             for o in bpy.data.objects if o.type=='EMPTY' and (o.name.startswith(('weapon_','grip_','trail_','knuckle_')))]
    for o in bpy.data.objects:
        if o.name.startswith('weapon_root'):assert not o.animation_data or not o.animation_data.action
    camera=bpy.context.scene.camera
    return {'geometry':hashlib.sha256(json.dumps(objects).encode()).hexdigest(),
            'rig':hashlib.sha256(json.dumps(rigdata).encode()).hexdigest(),'anchors':anchors,
            'camera':[list(camera.location),list(camera.rotation_euler),camera.data.ortho_scale]}


def main():
    report={'baselineCommit':BASELINE,'blender':bpy.app.version_string,'families':{},'changedActions':0,'preservedActions':0,
            'evaluatedPixelFrames':0,'maxGripErrorM':0,'maxRearToeTravelM':0,'geometryRigCameraAndBindingsPreserved':True}
    temporary=polish.TEMP/'audit-baseline.blend';temporary.parent.mkdir(parents=True,exist_ok=True)
    for family in base.FAMILIES:
        relative='art/weapons/proxy01/'+family+'.blend'
        temporary.write_bytes(subprocess.check_output(['git','show',BASELINE+':'+relative],cwd=base.ROOT))
        bpy.ops.wm.open_mainfile(filepath=str(temporary))
        before=structure();before_actions={a.name:polish.action_digest(a) for a in bpy.data.actions}
        path=base.ROOT/relative;bpy.ops.wm.open_mainfile(filepath=str(path))
        assert structure()==before,(family,'geometry/rig/camera/binding changed')
        after_actions={a.name:polish.action_digest(a) for a in bpy.data.actions}
        assert before_actions.keys()==after_actions.keys()
        changed=[a for a in before_actions if before_actions[a]!=after_actions[a]]
        expected=['PROXY_'+family+'_'+k for k in ['attack_03']+polish.SECONDARY[family]+(['stance_idle'] if family=='greatsword' else [])]
        assert set(changed)==set(expected),(family,changed,expected)
        rig=bpy.data.objects['NARULEM | Traveler ART01'];scene=bpy.context.scene
        data=json.loads((polish.TEMP/(family+'.json')).read_text(encoding='utf-8'))
        assert hashlib.sha256(path.read_bytes()).hexdigest()==data['sourceSha256']
        contact_drift=0;foot_lengths=[]
        for action in bpy.data.actions:
            rig.animation_data.action=action;toes=[]
            for i in range(16):
                scene.frame_set(i+1);pose=base.inspect(scene,rig,family)
                report['maxGripErrorM']=max(report['maxGripErrorM'],pose['gripErrorM']);report['evaluatedPixelFrames']+=1
                toes.append(list(rig.pose.bones['foot.R'].tail));foot_lengths.append(rig.pose.bones['foot.R'].length)
            # Rear forefoot is planted throughout these clips, including the new heel lift.
            drift=max(math.dist(a,b) for a in toes for b in toes)
            assert drift<.0005,(family,action.name,'rear toe slipped',drift)
            contact_drift=max(contact_drift,drift)
        assert max(foot_lengths)-min(foot_lengths)<.0001,(family,'boot stretch')
        report['maxRearToeTravelM']=max(report['maxRearToeTravelM'],contact_drift)
        report['families'][family]={'changed':[k.removeprefix('PROXY_'+family+'_') for k in changed],
            'preserved':[k.removeprefix('PROXY_'+family+'_') for k in before_actions if k not in changed],
            'sourceSha256':data['sourceSha256'],'geometryRigCameraAndBindings':'unchanged','rearToeTravelM':contact_drift}
        report['changedActions']+=len(changed);report['preservedActions']+=5-len(changed)
    assert report['changedActions']==22 and report['preservedActions']==23
    (OUT/'source-validation.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    print('SOURCE_AUDIT_PASS',report['changedActions'],'changed /',report['preservedActions'],'preserved; max grip m',report['maxGripErrorM'],flush=True)


if __name__=='__main__':main()
