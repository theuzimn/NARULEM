"""Refine near-contact intervals of the saved source; never modifies the source."""
import bpy,sys,json,math,hashlib,argparse
from pathlib import Path
sys.path.insert(0,str(Path(__file__).parent))
import weapon_proxy05 as r
import weapon_proxy04_clearance as c
parser=argparse.ArgumentParser();parser.add_argument('--source',type=Path,default=r.base.OUT/'greatsword.blend')
args=parser.parse_args(sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else [])
source=args.source;sha=hashlib.sha256(source.read_bytes()).hexdigest()
bpy.ops.wm.open_mainfile(filepath=str(source));scene=bpy.context.scene;rig=bpy.data.objects['NARULEM | Traveler ART01']
report={'sourceSha256':sha,'sampleStepFrames':1/64,'clips':{},'errors':[]}
for clip,pair in [('attack_02',('neck','upper_arm.R')),('attack_03',('forearm.L','weapon.pommel'))]:
    rig.animation_data.action=bpy.data.actions['PROXY_greatsword_'+clip];last=r.SPECS[clip][0]-1
    nearest=(math.inf,0)
    for k in range(last*8+1):
        frame=1+k/8;scene.frame_set(math.floor(frame),subframe=frame%1)
        hulls={v.name:v for v in c.volumes(rig)};gap,_=c.pair_clearance(hulls[pair[0]],hulls[pair[1]])
        if gap>=0 and gap<nearest[0]:nearest=(gap,frame)
    start=max(64,round((nearest[1]-.25)*64));end=min((last+1)*64,round((nearest[1]+.25)*64));minimum=math.inf
    print('REFINING',clip,pair,nearest,flush=True)
    for k in range(start,end+1):
        frame=k/64;scene.frame_set(math.floor(frame),subframe=frame%1)
        check=c.inspect(scene,rig,detail=False);minimum=min(minimum,check['minClearance'])
        if check['collisions']:report['errors'].append({'clip':clip,'frame':frame,'collisions':check['collisions']})
    report['clips'][clip]={'focusedPair':pair,'coarseMinimumM':nearest[0],'coarseFrame':nearest[1],
        'refinedFrames':[start/64,end/64],'samples':end-start+1,'minimumClearanceM':minimum}
    (r.TEMP/'close-passes-validation.json').write_text(json.dumps(report,indent=2))
assert hashlib.sha256(source.read_bytes()).hexdigest()==sha
assert not report['errors'],report['errors']
print('CLOSE_PASSES_PASS',report['clips'],flush=True)
