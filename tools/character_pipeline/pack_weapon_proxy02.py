"""Pack changed clips only; compare with the frozen Proxy 01 pixels at equal timing."""
import argparse
import copy
import hashlib
import json
import math
from pathlib import Path
from PIL import Image, ImageDraw
from pack_foundation01 import binary_alpha, apply_palette

ROOT=Path(__file__).resolve().parents[2]
TEMP=ROOT/'test-results/weapon-proxy02'
BEFORE=ROOT/'client/public/art-review/weapon-proxy01'
OUT=ROOT/'client/public/art-review/weapon-proxy02'
BG='#18202b'
KINDS=['stance_idle','attack_01','attack_02','attack_03','defend_parry_test']


def excursion(points):
    return max(math.dist(a,b) for a in points for b in points)


def frame(atlas,row,i):
    return atlas.crop((i*144,row*128,(i+1)*144,(row+1)*128))


def main():
    parser=argparse.ArgumentParser();parser.add_argument('--family');args=parser.parse_args()
    old=json.loads((BEFORE/'manifest.json').read_text(encoding='utf-8'))
    records=[]
    for f in old['families']:
        path=TEMP/(f['id']+'.json')
        if args.family and args.family!=f['id']:continue
        if path.exists():
            r=json.loads(path.read_text(encoding='utf-8'))
            r['clips']={k:v for k,v in r['clips'].items() if v.get('rendered')}
            if r['clips']:records.append((f,r))
    assert records,'No saved-source renders available'
    OUT.mkdir(parents=True,exist_ok=True)
    colors=sorted({p[:3] for f in old['families'] for p in Image.open(BEFORE/f['atlas']).convert('RGBA').getdata() if p[3]})
    assert len(colors)<=32
    palette=Image.new('P',(1,1));rgb=[c for color in colors for c in color]
    palette.putpalette(rgb+[0]*(768-len(rgb)))
    payload={'title':'NARULEM · Weapon Proxy 02','status':'POLISH','approval':'pending','families':[]}
    audit={'changedClips':{},'frames':0,'maxGripErrorM':0,'clipping':0,'binaryAlpha':True,
           'fixedPaletteColors':len(colors),'sources':{},'pixelAtlasSha256':{},'motionComparison':{}}
    sheets={}
    for oldf,r in records:
        family=r['family']; previous=Image.open(BEFORE/oldf['atlas']).convert('RGBA')
        kinds=[k for k in KINDS if k in r['clips']]
        atlas=Image.new('RGBA',(2304,128*len(kinds)))
        f=copy.deepcopy(oldf);f['beforeAtlas']='../weapon-proxy01/'+oldf['atlas'];f['beforeClips']=copy.deepcopy(oldf['clips'])
        for clip in f['clips']:clip['atlas']=f['beforeAtlas'];clip['changed']=False
        changes={}
        for row,kind in enumerate(kinds):
            clip=r['clips'][kind];oldclip=next(c for c in oldf['clips'] if c['name']==kind)
            board=Image.new('RGB',(1152,574),BG);d=ImageDraw.Draw(board)
            d.text((12,8),f'{family} / {kind} | BEFORE: top 16 | AFTER: bottom 16 | same camera / fps',fill='white')
            for i in range(16):
                raw=Image.open(TEMP/'raw'/family/kind/f'{i:02d}.png').convert('RGBA')
                assert raw.size==(288,256)
                pix=apply_palette(binary_alpha(raw.resize((144,128),Image.Resampling.NEAREST)),palette)
                box=pix.getbbox();assert box and min(box[:2])>0 and box[2]<144 and box[3]<128,(family,kind,i,'clipping')
                assert set(pix.getchannel('A').getdata())<={0,255}
                atlas.paste(pix,(144*i,128*row))
                x=i%8*144;y=34+i//8*134
                before=frame(previous,oldclip['row'],i)
                board.paste(before,(x,y),before);board.paste(pix,(x,y+270),pix)
                pose=clip['poses'][i];audit['maxGripErrorM']=max(audit['maxGripErrorM'],pose['gripErrorM'])
                assert min(pose['world'][a][2] for a in ('ankleR','ankleL'))>=.1195,(family,kind,i,'ground penetration')
                audit['frames']+=1
            board.save(TEMP/f'{family}-{kind}-before-after.png')
            newclip=next(c for c in f['clips'] if c['name']==kind)
            newclip.update(row=row,atlas=family+'.png',changed=True,joints=[p['joints'] for p in clip['poses']])
            newclip['bodyTravelM']={j:round(excursion([p['world'][j] for p in clip['poses']]),4) for j in ('pelvis','chest')}
            for joint in ('pelvis','chest','gripR','shoulderR','shoulderL'):
                changes.setdefault(kind,{})[joint+'TravelPx']={
                    'before':round(excursion([p[joint] for p in oldclip['joints']]),3),
                    'after':round(excursion([p['joints'][joint] for p in clip['poses']]),3)}
        assert len({p[:3] for p in atlas.getdata() if p[3]})<=32
        atlas.save(OUT/(family+'.png'));sheets[family]=(previous,atlas)
        payload['families'].append(f);audit['changedClips'][family]=kinds;audit['motionComparison'][family]=changes
        audit['sources'][family]=r['sourceSha256'];audit['pixelAtlasSha256'][family]=hashlib.sha256((OUT/(family+'.png')).read_bytes()).hexdigest()
        primary=next(c for c in f['clips'] if c['name']=='attack_03')
        if not primary['changed']:continue
        gif=[];durations=[]
        for i in range(16):
            panel=Image.new('RGB',(864,432),BG);d=ImageDraw.Draw(panel)
            d.text((12,8),f['label']+' / attack_03 / '+str(primary['fps'])+' FPS / aprovacao pendente',fill='white')
            d.text((12,27),'ANTES - Proxy 01',fill='#9cb0c3');d.text((444,27),'DEPOIS - Proxy 02',fill='#a9dfbf')
            for x,p in [(0,frame(previous,3,i)),(432,frame(atlas,primary['row'],i))]:
                p=p.resize((432,384),Image.Resampling.NEAREST);panel.paste(p,(x,46),p)
            gif.append(panel);durations.append((round((i+1)*100/primary['fps'])-round(i*100/primary['fps']))*10)
        gif[0].save(OUT/f'{family}-attack03.gif',save_all=True,append_images=gif[1:],duration=durations,loop=0,optimize=True)
    (OUT/'manifest.json').write_text(json.dumps(payload,ensure_ascii=False,separators=(',',':'))+'\n',encoding='utf-8')
    (OUT/'validation.json').write_text(json.dumps(audit,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    template=Path(__file__).with_name('weapon-proxy02-review.html').read_text(encoding='utf-8')
    (OUT/'index.html').write_text(template.replace('__DATA__',json.dumps(payload,ensure_ascii=False).replace('<','\\u003c')),encoding='utf-8')
    if len(payload['families'])==9:
        sequence=[]
        for i in range(16):
            panel=Image.new('RGB',(864,850),BG);d=ImageDraw.Draw(panel)
            d.text((12,10),'NARULEM / Weapon Proxy 02 / attack_03 / aprovacao estetica pendente',fill='white')
            d.text((12,29),'Comparacao de familias por fase; FPS autoral nos pares antes/depois e no player.',fill='#a9bbca')
            for n,f in enumerate(payload['families']):
                clip=next(c for c in f['clips'] if c['name']=='attack_03')
                p=frame(sheets[f['id']][1],clip['row'],i).resize((288,256),Image.Resampling.NEAREST)
                x=n%3*288;y=50+n//3*264;d.text((x+10,y),f['label'],fill='white');panel.paste(p,(x,y+12),p)
            sequence.append(panel)
        sequence[0].save(OUT/'families-attack03.gif',save_all=True,append_images=sequence[1:],duration=70,loop=0,optimize=True)
        sequence[8].save(OUT/'overview.png')
    print(json.dumps({'families':len(records),'changedClips':sum(map(len,audit['changedClips'].values())),'frames':audit['frames'],'maxGripErrorM':audit['maxGripErrorM']}))


if __name__=='__main__':main()
