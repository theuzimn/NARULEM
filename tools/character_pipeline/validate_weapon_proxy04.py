"""Adversarial clearance tests; reads the saved greatsword, never saves it."""
import bpy,sys,json,hashlib,itertools,argparse
from pathlib import Path
import numpy as np
from mathutils import Matrix,Vector
sys.path.insert(0,str(Path(__file__).parent))
import weapon_proxy04 as recipe
import weapon_proxy04_clearance as c

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--source',type=Path,default=recipe.base.OUT/'greatsword.blend')
    args=parser.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else [])
    source=args.source.resolve();before=hashlib.sha256(source.read_bytes()).hexdigest()
    bpy.ops.wm.open_mainfile(filepath=str(source));rig=bpy.data.objects['NARULEM | Traveler ART01']
    hulls=c.volumes(rig);index={v.name:v for v in hulls};cases=[]
    def check(label,a,b,collision):
        gap,_=c.pair_clearance(a,b)
        assert (gap < -c.CONTACT_EPS)==collision,(label,gap)
        cases.append({'case':label,'expectedCollision':collision,'clearanceM':gap,'pass':True})
    for body in [v for v in hulls if v.category=='body']:
        for part in ('weapon.blade','weapon.guard','weapon.handle','weapon.pommel','hand.R','forearm.L'):
            moving=index[part]
            target=c.transform_volume(moving,Matrix.Translation(Vector(tuple(body.center-moving.center))))
            check(part+' inside '+body.name,target,body,True)
            check(part+' separated '+body.name,c.transform_volume(target,Matrix.Translation((10,10,10))),body,False)
        cube=c._hull('contained_probe','probe','',[body.center+np.asarray(d)*.0002 for d in itertools.product((-1,1),repeat=3)],('synthetic',))
        check('fully contained cube '+body.name,cube,body,True)
        assert not cube.bvh.overlap(body.bvh),'containment must be detected without surface crossing'
    try:c.transform_volume(index['hand.R'],Matrix.Scale(.5,4))
    except ValueError:cases.append({'case':'proxy shrinking rejected','pass':True})
    else:raise AssertionError('proxy shrinking accepted')
    zones=c._joint_zones(rig)
    for limb,body in [('upper_arm.R','thorax'),('forearm.R','thorax'),('hand.R','thorax'),('thigh.L','pelvis')]:
        moving=index[limb];target=index[body]
        shifted=c.transform_volume(moving,Matrix.Translation(Vector(tuple(target.center-moving.center))))
        assert c._exception(shifted,target,c._intersection(shifted,target),rig,zones) is None
        cases.append({'case':'whole '+limb+' inside '+body+' is not exempt','pass':True})
    for side in ('R','L'):
        a,b=index['upper_arm.'+side],index['forearm.'+side]
        zone=zones[frozenset((a.name,b.name))];center=zone['center'];radius=zone['radiusM']
        inside=np.asarray([center,center+np.asarray((radius-.001,0,0))])
        assert c._exception(a,b,inside,rig,zones) is not None
        outside=np.vstack((inside,center+np.asarray((radius+.001,0,0))))
        assert c._exception(a,b,outside,rig,zones) is None
        cases.append({'case':'one external elbow witness rejects local seam '+side,'radiusM':radius,'pass':True})
    assert hashlib.sha256(source.read_bytes()).hexdigest()==before
    result={'sourceSha256':before,'detectorSha256':hashlib.sha256(Path(c.__file__).read_bytes()).hexdigest(),
            'syntheticCaseCount':len(cases),'cases':cases,'sourceUnchanged':True,'pass':True}
    recipe.TEMP.mkdir(parents=True,exist_ok=True)
    (recipe.TEMP/'detector-validation.json').write_text(json.dumps(result,indent=2))
    print('DETECTOR_PASS',len(cases),'cases',flush=True)

if __name__=='__main__':main()
