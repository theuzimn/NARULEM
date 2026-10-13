"""Pixel exports and honest native-timing comparisons, greatsword only."""
import hashlib
import json
import math
from pathlib import Path
from PIL import Image, ImageDraw
from pack_foundation01 import binary_alpha, apply_palette
ROOT=Path(__file__).resolve().parents[2]
TEMP=ROOT/'test-results/weapon-proxy03'
BEFORE=ROOT/'client/public/art-review/weapon-proxy02'
OUT=ROOT/'client/public/art-review/weapon-proxy03'
BG='#18202b'

def excursion(points):return max(math.dist(a,b) for a in points for b in points)
def relative(points):return [[p['gripR'][i]-p['chest'][i] for i in (0,1)] for p in points]
def metrics(points):
    rel=relative(points)
    return {'handTravelPx':round(excursion([p['gripR'] for p in points]),2),
            'handVsChestTravelPx':round(excursion(rel),2),
            'handVsChestHorizontalPx':round(max(p[0] for p in rel)-min(p[0] for p in rel),2)}

def main():
    OUT.mkdir(parents=True,exist_ok=True)
    old=next(f for f in json.loads((BEFORE/'manifest.json').read_text(encoding='utf-8'))['families'] if f['id']=='greatsword')
    r=json.loads((TEMP/'greatsword.json').read_text(encoding='utf-8'))
    oldatlas=Image.open(BEFORE/'greatsword.png').convert('RGBA')
    colors=sorted({p[:3] for p in oldatlas.getdata() if p[3]})
    palette=Image.new('P',(1,1));rgb=[c for color in colors for c in color];palette.putpalette(rgb+[0]*(768-len(rgb)))
    data={'title':'NARULEM · Espadão piloto 03','status':'POLISH','approval':'pending','clips':[]}
    audit={'frames':0,'maxGripErrorM':0,'maxRearToeTravelM':0,'fixedPaletteColors':len(colors),'clipping':0,
           'source':r['source'],'sourceSha256':r['sourceSha256'],'pixelAtlasSha256':{},'comparison':{}}
    for kind,c in r['clips'].items():
        if not c['rendered']:continue
        oldc=next(c for c in old['clips'] if c['name']==kind);n=c['frames'];pixels=[]
        sheet=Image.new('RGBA',(1152,128*math.ceil(n/8)))
        for i in range(n):
            raw=Image.open(TEMP/'raw'/kind/f'{i:02d}.png').convert('RGBA')
            pix=apply_palette(binary_alpha(raw.resize((144,128),Image.Resampling.NEAREST)),palette)
            box=pix.getbbox();assert box and min(box[:2])>0 and box[2]<144 and box[3]<128,(kind,i,'clipping',box)
            assert set(pix.getchannel('A').getdata())<={0,255}
            assert {p[:3] for p in pix.getdata() if p[3]}<=set(colors)
            pixels.append(pix);sheet.paste(pix,(i%8*144,i//8*128))
        sheet.save(OUT/(kind+'.png'))
        joints=[p['joints'] for p in c['poses']]
        before={**oldc,'atlas':'../weapon-proxy02/greatsword.png','cols':16,'offsetRow':oldc['row']}
        after={'name':kind,'atlas':kind+'.png','cols':8,'offsetRow':0,'frames':n,'fps':c['fps'],'loop':c['loop'],'joints':joints,
               'elbowDegrees':[p['elbowDegrees'] for p in c['poses']]}
        comparison={'before':metrics(before['joints']),'after':metrics(joints),
                    'durationBeforeS':round(before['frames']/before['fps'],3),'durationAfterS':round(n/c['fps'],3),
                    'maxElbowDegrees':{side:max(p['elbowDegrees'][side] for p in c['poses']) for side in ('R','L')}}
        audit['comparison'][kind]=comparison;data['clips'].append({'name':kind,'before':before,'after':after,'metrics':comparison})
        audit['frames']+=n;audit['maxGripErrorM']=max(audit['maxGripErrorM'],max(p['gripErrorM'] for p in c['poses']))
        toe=excursion([p['rearToe'] for p in c['poses']]);assert toe<.0005,(kind,'rear toe drift',toe)
        audit['maxRearToeTravelM']=max(audit['maxRearToeTravelM'],toe)
        audit['pixelAtlasSha256'][kind]=hashlib.sha256((OUT/(kind+'.png')).read_bytes()).hexdigest()
        def oldframe(i):return oldatlas.crop((i*144,before['offsetRow']*128,(i+1)*144,(before['offsetRow']+1)*128))
        # Same real elapsed time, before holds its final pose; never retime old motion.
        gif=[];dur=[];ticks=math.ceil(max(n/c['fps'],16/before['fps'])*24)
        for tick in range(ticks):
            t=tick/24;bi=min(15,int(t*before['fps']));ai=min(n-1,int(t*c['fps']))
            panel=Image.new('RGB',(864,436),BG);d=ImageDraw.Draw(panel)
            d.text((12,7),kind+' | tempo real 1x | aprovacao estetica pendente',fill='white')
            d.text((12,26),f'ANTES 02 | {16/before["fps"]:.2f}s',fill='#a9b8ca')
            d.text((444,26),f'PILOTO 03 | {n/c["fps"]:.2f}s',fill='#a9dfbf')
            for x,p in [(0,oldframe(bi)),(432,pixels[ai])]:
                p=p.resize((432,384),Image.Resampling.NEAREST);panel.paste(p,(x,48),p)
            gif.append(panel);dur.append((round((tick+1)*100/24)-round(tick*100/24))*10)
        dur[-1]+=350 if not c['loop'] else 0
        gif[0].save(OUT/(kind+'.gif'),save_all=True,append_images=gif[1:],duration=dur,loop=0,optimize=True)
        # Phase-aligned board is explicitly diagnostic, not a timing comparison.
        board=Image.new('RGB',(1152,562),BG);d=ImageDraw.Draw(board)
        d.text((12,8),kind+' | poses por fase (NAO compara velocidade) | cima: 02 / baixo: 03',fill='white')
        phases=[0,.17,.35,.48,.55,.67,.83,1]
        for col,t in enumerate(phases):
            ai=round(t*(n-1));bi=round(t*15);x=col*144
            for row,p,j in [(0,oldframe(bi),before['joints'][bi]),(1,pixels[ai],joints[ai])]:
                y=28+row*264;p=p.resize((144,128),Image.Resampling.NEAREST);board.paste(p,(x,y),p)
                # Magnified arm evidence below each unmarked pixel silhouette.
                panel=Image.new('RGB',(144,128),BG);panel.paste(p,(0,0),p);pd=ImageDraw.Draw(panel)
                for side,color in [('R','#f3c565'),('L','#78d7f0')]:
                    pd.line([tuple(j[k+side]) for k in ('shoulder','elbow','hand','grip')],fill=color,width=1)
                    hx,hy=j['grip'+side];pd.ellipse((hx-2,hy-2,hx+2,hy+2),fill=color)
                board.paste(panel,(x,y+128));d.text((x+3,y),str(round(t*100))+'%',fill='white')
        board.save(OUT/(kind+'-poses.png'))
    (OUT/'manifest.json').write_text(json.dumps(data,ensure_ascii=False,separators=(',',':'))+'\n',encoding='utf-8')
    (OUT/'validation.json').write_text(json.dumps(audit,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    template=Path(__file__).with_name('weapon-proxy03-review.html')
    if template.exists():(OUT/'index.html').write_text(template.read_text(encoding='utf-8').replace('__DATA__',json.dumps(data,ensure_ascii=False).replace('<','\\u003c')),encoding='utf-8')
    print(json.dumps(audit['comparison'],ensure_ascii=False))

if __name__=='__main__':main()
