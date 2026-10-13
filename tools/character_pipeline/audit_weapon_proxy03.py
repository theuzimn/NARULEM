"""Saved-source audit against the delivered Proxy02; no other-family evaluation."""
import hashlib
import json
import math
import subprocess
import sys
from pathlib import Path
import bpy
sys.path.insert(0,str(Path(__file__).parent))
import weapon_proxy03 as pilot
from audit_weapon_proxy02 import structure
ROOT=pilot.ROOT
BASELINE='10385b963ad88624578bc43766d4d71162c50fd6'
OUT=ROOT/'client/public/art-review/weapon-proxy03'

def main():
    relative='art/weapons/proxy01/greatsword.blend'
    baseline=pilot.TEMP/'audit-baseline.blend'
    baseline.write_bytes(subprocess.check_output(['git','show',BASELINE+':'+relative],cwd=ROOT))
    bpy.ops.wm.open_mainfile(filepath=str(baseline))
    before=structure();actions={a.name:pilot.previous.action_digest(a) for a in bpy.data.actions}
    bpy.ops.wm.open_mainfile(filepath=str(ROOT/relative))
    assert structure()==before,'Geometry/rig/camera/grip bind changed'
    assert set(actions)=={a.name for a in bpy.data.actions}
    assert all(actions[a.name]!=pilot.previous.action_digest(a) for a in bpy.data.actions)
    preserved={}
    for f in pilot.base.FAMILIES:
        if f=='greatsword':continue
        name='art/weapons/proxy01/'+f+'.blend';old=subprocess.check_output(['git','show',BASELINE+':'+name],cwd=ROOT)
        now=(ROOT/name).read_bytes();assert old==now,(f,'unrelated source modified')
        preserved[f]=hashlib.sha256(now).hexdigest()
    rig=bpy.data.objects['NARULEM | Traveler ART01'];scene=bpy.context.scene
    r={'baselineCommit':BASELINE,'blender':bpy.app.version_string,'geometryRigCameraBindings':'unchanged',
       'otherEightSourcesSha256':preserved,'maxGripErrorM':0,'maxRearToeTravelM':0,'frames':0,'clips':{}}
    saved=json.loads((pilot.TEMP/'greatsword.json').read_text(encoding='utf-8'))
    assert saved['sourceSha256']==hashlib.sha256((ROOT/relative).read_bytes()).hexdigest()
    r['sourceSha256']=saved['sourceSha256']
    for kind,(n,fps) in pilot.SPECS.items():
        action=bpy.data.actions['PROXY_greatsword_'+kind];rig.animation_data.action=action
        assert action['frames']==n and action['fps']==fps
        toes=[];boots=[];angles=[];minimum_tip=100
        poses=[]
        for i in range(n):
            scene.frame_set(i+1);p=pilot.inspect(scene,rig);poses.append(p)
            r['maxGripErrorM']=max(r['maxGripErrorM'],p['gripErrorM']);r['frames']+=1
            toes.append(p['rearToe']);boots.append(rig.pose.bones['foot.R'].length)
            minimum_tip=min(minimum_tip,p['world']['weapon_tip'][2])
            if .46<=i/(n-1)<=.70:angles.append(p['elbowDegrees']['R'])
        drift=max(math.dist(a,b) for a in toes for b in toes)
        assert drift<.0005 and max(boots)-min(boots)<.0001,(kind,'foot slip/stretch')
        assert minimum_tip>.05,(kind,'blade penetrates floor',minimum_tip)
        r['maxRearToeTravelM']=max(r['maxRearToeTravelM'],drift)
        if kind.startswith('attack'):assert max(angles)>150,(kind,'no active extension',max(angles))
        if kind=='stance_idle':scene.frame_set(n+1);closing=pilot.inspect(scene,rig)
        else:closing=poses[-1]
        close_error=max(math.dist(poses[0]['world'][j],closing['world'][j]) for j in poses[0]['world'])
        assert close_error<.0005,(kind,'guard mismatch',close_error)
        r['clips'][kind]={'frames':n,'fps':fps,'durationS':n/fps,'activeMaxElbowR':max(angles),
                          'guardClosureErrorM':close_error,'minimumBladeTipZ':minimum_tip}
    (OUT/'source-validation.json').write_text(json.dumps(r,indent=2)+'\n',encoding='utf-8')
    print('SOURCE_PASS',r['frames'],'frames; all five actions changed; other eight sources identical; max grip',r['maxGripErrorM'],flush=True)

if __name__=='__main__':main()
