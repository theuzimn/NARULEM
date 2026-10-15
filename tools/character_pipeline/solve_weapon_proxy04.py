"""Offline pose search against unchanged convex anatomy; never an approval gate."""
import sys, math, json, time, argparse, hashlib
from pathlib import Path
import bpy
import numpy as np
from mathutils import Matrix, Quaternion, Vector as V
sys.path.insert(0,str(Path(__file__).parent))
import weapon_proxy04 as recipe
import weapon_proxy04_clearance as clearance
RECIPE_HASH=hashlib.sha256(Path(recipe.__file__).read_bytes()).hexdigest()

def bone_matrix(rig,name,start,end,yaw):
    return recipe.segment_matrix(rig,name,start,end,yaw)

def prepare(rig,kind,t,seed=None):
    candidates=([seed] if seed is not None else [])+[[a,b,0,0] for a in (90,30,150,0,-90,180) for b in (-90,-150,-30,0,90,180)]
    for initial in candidates:
        try:recipe.pose(rig,kind,t,initial,use_keys=False);break
        except ValueError:continue
    else:raise ValueError(f'{kind} {t}: no reachable wrist orientation')
    hulls=clearance.volumes(rig)
    mats={b.name:b.matrix.copy() for b in rig.pose.bones}
    root=bpy.data.objects['weapon_root'].matrix_world.copy()
    a,h,_=recipe.authored(kind,t)
    shaft=Quaternion(V((0,0,1)),math.radians(h[3])) @ Quaternion(V((0,1,0)),math.radians(90-h[4]))
    grips={'R':V(h[:3]),'L':V(h[:3])+shaft @ V((0,0,-.19))}
    zones=clearance._joint_zones(rig)
    # Author with 3 mm reserve inside local seams. The approval detector keeps
    # its actual anatomical bounds; this prevents borderline interpolated poses.
    zones={key:({**zone,'radiusM':zone['radiusM']-.003} if zone['kind']=='joint_sphere' else zone) for key,zone in zones.items()}
    def evaluate(values,detail=False):
        transforms={};candidate_zones=zones.copy();bends=[]
        for i,side in enumerate(('R','L')):
            q=shaft @ Quaternion(V((0,0,1)),math.radians(values[i]))
            orient=q @ recipe.base.hand_basis(rig,side)
            wrist=grips[side]-orient @ V((0,recipe.GRIP if side=='R' else recipe.LEFT_GRIP,0))
            shoulder=mats['upper_arm.'+side].translation
            try: elbow=recipe.elbow(shoulder,wrist,side,values[2+i],a['chestYaw'])
            except ValueError:return (1000.,None)
            for name,start,end in [('upper_arm.'+side,shoulder,elbow),('forearm.'+side,elbow,wrist)]:
                transforms[name]=bone_matrix(rig,name,start,end,a['chestYaw']) @ mats[name].inverted()
            hand=Matrix.Translation(wrist) @ orient.to_matrix().to_4x4()
            transforms['hand.'+side]=hand @ mats['hand.'+side].inverted()
            for pair,center in [(('upper_arm.'+side,'forearm.'+side),elbow),(('forearm.'+side,'hand.'+side),wrist)]:
                key=frozenset(pair);candidate_zones[key]={**zones[key],'center':np.asarray(center)}
            bends.append(max(0.,.35-(wrist-elbow).normalized().dot(orient @ V((0,1,0))))**2)
            if side=='R':
                newroot=Matrix.Translation(grips[side]) @ q.to_matrix().to_4x4()
                weapon_transform=newroot @ root.inverted()
        candidate=[]
        for v in hulls:
            if v.category=='weapon' or v.name in transforms:
                tr=weapon_transform if v.category=='weapon' else transforms[v.name]
                try:candidate.append(clearance.transform_volume(v,tr))
                except ValueError:
                    print('TRANSFORM',v.name,'scale',tuple(tr.to_scale()),'root',tuple(root.to_scale()),flush=True);raise
            else:candidate.append(v)
        result=clearance.inspect_volumes(candidate,rig,detail=detail,focus=set(transforms)|{v.name for v in hulls if v.category=='weapon'},zones=candidate_zones)
        score=sum((c['depthM']+.003)**2 for c in result['collisions'])*10000
        # Anatomical preference only; it cannot excuse a collision.
        score+=sum(bends)*.02
        score+=sum((values[i]/180)**2 for i in (2,3))*.00001
        return score,result
    evaluate.seed=initial
    return evaluate

def search(rig,kind,t,start=None):
    evaluate=prepare(rig,kind,t,start)
    starts=([start] if start is not None else [])+[evaluate.seed,[90,-90,0,0],[90,90,0,0],[0,0,0,0],[180,180,0,0]]
    best=(math.inf,None,None);count=0
    for initial in starts:
        values=list(initial);score,result=evaluate(values);count+=1
        # Keep a feasible incoming orientation. Refining a tiny comfort score
        # used to introduce unnecessary wrist/edge flips between valid poses.
        if result is not None and not result['collisions']:
            best=(score,values,result);break
        for step in (60,30,15,7.5,3.75,1.875,.9375):
            for iteration in range(4):
                changed=False
                for index in (2,0,3,1):
                    options=[]
                    for delta in (-step,step):
                        trial=values.copy();trial[index]+=delta
                        trial[index]=(trial[index]+180)%360-180
                        cost,found=evaluate(trial);count+=1;options.append((cost,trial,found))
                    cost,trial,found=min(options,key=lambda v:v[0])
                    if cost<score-1e-8:score,values,result=cost,trial,found;changed=True
                if not changed:break
                if result is not None and not result['collisions']:break
            if result is not None and not result['collisions']:break
            if score<.0001:break
        if score<best[0]:best=(score,values,result)
        if result is not None and not result['collisions']:break
    print('SOLUTION',kind,round(t,5),'cost',round(best[0],5),'angles',best[1],
          'collisions',[(c['pair'],round(c['depthM'],4)) for c in best[2]['collisions']],'evals',count,flush=True)
    recipe.pose(rig,kind,t,best[1])
    actual=clearance.inspect(bpy.context.scene,rig,detail=True)
    print('FULL_POSE',[(c['pair'],round(c['depthM'],4)) for c in actual['collisions']],flush=True)
    (recipe.TEMP/'last-solved-clearance.json').write_text(json.dumps(actual,indent=2))
    recipe.base.render(bpy.context.scene,recipe.TEMP/'solved'/f'{kind}-{t:.3f}.png')
    row={'t':t,'angles':best[1],'cost':best[0],'collisions':best[2]['collisions'],'fullCollisions':actual['collisions'],'recipeSha256':RECIPE_HASH}
    folder=recipe.TEMP/'solutions'/kind;folder.mkdir(parents=True,exist_ok=True)
    (folder/f'{t:.5f}.json').write_text(json.dumps(row,indent=2))
    return row

if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--clip',default='stance_idle');p.add_argument('--times',nargs='+',type=float,default=[0]);p.add_argument('--start',nargs=4,type=float)
    args=p.parse_args(sys.argv[sys.argv.index('--')+1:])
    bpy.ops.wm.open_mainfile(filepath=str(recipe.base.OUT/'greatsword.blend'))
    rig=bpy.data.objects['NARULEM | Traveler ART01'];recipe.bind(rig);rig.animation_data.action=None
    results=[];start=args.start
    for t in args.times:
        row=search(rig,args.clip,t,start);results.append(row);start=row['angles']
        (recipe.TEMP/('solve-'+args.clip+'.json')).write_text(json.dumps(results,indent=2))
