"""Extract saved 3D volumes in Blender, then draw orthographic diagnostics in Python.

blender -b --python this.py -- --extract
python this.py
The diagnostic is supplementary; the review animation remains pixelated.
"""
import json,sys,hashlib,math
from pathlib import Path
ROOT=Path(__file__).resolve().parents[2]
TEMP=ROOT/'test-results/weapon-proxy04';OUT=ROOT/'client/public/art-review/weapon-proxy04'

def extract():
    import bpy
    sys.path.insert(0,str(Path(__file__).parent))
    import weapon_proxy04 as recipe
    import weapon_proxy04_clearance as c
    report=json.loads((TEMP/'greatsword.json').read_text());source=ROOT/report['source']
    assert hashlib.sha256(source.read_bytes()).hexdigest()==report['sourceSha256']
    bpy.ops.wm.open_mainfile(filepath=str(source));scene=bpy.context.scene;rig=bpy.data.objects['NARULEM | Traveler ART01']
    result={'sourceSha256':report['sourceSha256'],'poses':[],'camera':{'matrix':[list(row) for row in scene.camera.matrix_world],'orthoScale':scene.camera.data.ortho_scale}}
    for kind,t in [('attack_01',.57),('attack_02',.65),('attack_03',.49)]:
        clip=report['clips'][kind];frame=1+round(t*(clip['frames']-1))
        rig.animation_data.action=bpy.data.actions['PROXY_greatsword_'+kind];scene.frame_set(frame)
        check=c.inspect(scene,rig);assert not check['collisions']
        hulls=c.volumes(rig)
        result['poses'].append({'clip':kind,'frame':frame,'frames':clip['frames'],
            'path':[p['world']['gripR'] for p in clip['poses']],
            'joints':clip['poses'][frame-1]['world'],
            'hulls':[{'name':h.name,'category':h.category,'vertices':h.vertices.tolist(),'edges':h.edges} for h in hulls]})
    (TEMP/'geometry-evidence.json').write_text(json.dumps(result))
    print('GEOMETRY_EVIDENCE_EXTRACTED',flush=True)

def draw():
    from PIL import Image,ImageDraw
    data=json.loads((TEMP/'geometry-evidence.json').read_text())
    page=Image.new('RGB',(1200,1100),'#111820');d=ImageDraw.Draw(page)
    d.text((20,16),'PROXY 04 | Diagnostico 3D da fonte salva | volumes de autoria, sem hitboxes de gameplay',fill='white')
    d.text((20,35),'As linhas ciano mostram o percurso completo do grip. A arma e o corpo mostram o quadro identificado.',fill='#b9c5d0')
    axes=[('Superior XY',lambda p:(p[0],p[1]),(-.8,2.5,-1.9,1.6)),
          ('Lateral XZ',lambda p:(p[0],p[2]),(-.8,2.5,-.1,3.4)),
          ('Vista obliqua',lambda p:(.894*p[0]+.447*p[1],p[2]-.12*p[0]+.24*p[1]),(-1,2.3,-.2,3.3))]
    for row,pose in enumerate(data['poses']):
        y=70+row*340
        d.text((20,y),pose['clip']+' | quadro '+str(pose['frame'])+'/'+str(pose['frames']),fill='#e9c26b')
        for col,(label,projection,bounds) in enumerate(axes):
            x=col*400;d.text((x+20,y+20),label,fill='white')
            def project(v):
                px,py=projection(v);lo,hi,bot,top=bounds
                return (x+20+(px-lo)/(hi-lo)*360,y+318-(py-bot)/(top-bot)*272)
            for hull in pose['hulls']:
                color='#c6cdd4' if hull['category']=='weapon' else '#e9c26b' if hull['name'].startswith('hand.') else '#506a7b'
                width=2 if hull['category']=='weapon' else 1
                pts=[project(p) for p in hull['vertices']]
                for a,b in hull['edges']:d.line((pts[a],pts[b]),fill=color,width=width)
            d.line([project(p) for p in pose['path']],fill='#5acbb4',width=2)
            for side,color in [('R','#f4c96a'),('L','#8cdaed')]:
                d.line([project(pose['joints'][n+side]) for n in ('shoulder','elbow','hand','grip')],fill=color,width=2)
            p=project(pose['joints']['gripR']);d.ellipse((p[0]-3,p[1]-3,p[0]+3,p[1]+3),fill='white')
    OUT.mkdir(parents=True,exist_ok=True);page.save(OUT/'clearance-3d.png')
    (OUT/'geometry-evidence.json').write_text(json.dumps(data,separators=(',',':')))
    print('GEOMETRY_EVIDENCE_DRAWN')

if __name__=='__main__':
    extract() if '--extract' in sys.argv else draw()
