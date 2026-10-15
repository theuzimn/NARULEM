"""Greatsword-only pixel exports; requires a passing reopened-source 3D audit."""
import hashlib,json,math
from pathlib import Path
from PIL import Image,ImageDraw
from pack_foundation01 import binary_alpha,apply_palette
from pack_weapon_proxy03 import metrics,excursion
ROOT=Path(__file__).resolve().parents[2]
TEMP=ROOT/'test-results/weapon-proxy04'
BEFORE=ROOT/'client/public/art-review/weapon-proxy03'
OUT=ROOT/'client/public/art-review/weapon-proxy04'
BG='#18202b'
# Measured from the saved Proxy03 source at commit 12d3def, SHA256 below.
# Both revisions use maximum 3D displacement of primary grip relative to chest.
BEFORE_SOURCE_SHA='1cec119b2d5528ad6e8619bb742c8bc23fdd77c0b1a11b226909eb2f50e105db'
BEFORE_SPATIAL={'attack_01':1.0212661774150653,'attack_02':1.0232828331182946,'attack_03':.9854575584005701}

def main():
    r=json.loads((TEMP/'greatsword.json').read_text(encoding='utf-8'))
    gate=r['clearanceAudit'];assert gate['collisionCount']==0 and not gate['errors'] and gate['savedSourceReopened']
    assert hashlib.sha256((ROOT/r['source']).read_bytes()).hexdigest()==r['sourceSha256'],'Source changed after render'
    for name,sha in r['authoringSha256'].items():
        assert hashlib.sha256(Path(__file__).with_name(name).read_bytes()).hexdigest()==sha,('Recipe changed after render',name)
    old=json.loads((BEFORE/'manifest.json').read_text(encoding='utf-8'))
    colors=sorted({p[:3] for c in old['clips'] for p in Image.open(BEFORE/c['after']['atlas']).convert('RGBA').getdata() if p[3]})
    assert len(colors)<=32
    palette=Image.new('P',(1,1));rgb=[v for c in colors for v in c];palette.putpalette(rgb+[0]*(768-len(rgb)))
    data={'title':'NARULEM · Espadão Proxy 04','status':'POLISH','approval':'pending','clips':[],'clearance':gate}
    audit={'frames':0,'paletteColors':len(colors),'maxGripErrorM':0,'sourceSha256':r['sourceSha256'],'source':r['source'],
           'clearance':gate,'authoringSha256':r['authoringSha256'],'pixelAtlasSha256':{},'comparison':{}}
    OUT.mkdir(parents=True,exist_ok=True)
    for kind,c in r['clips'].items():
        assert c['rendered'],kind
        n=c['frames'];pixels=[];sheet=Image.new('RGBA',(1152,128*math.ceil(n/8)))
        for i in range(n):
            raw=Image.open(TEMP/'raw'/kind/f'{i:02d}.png').convert('RGBA')
            pix=apply_palette(binary_alpha(raw.resize((144,128),Image.Resampling.NEAREST)),palette)
            box=pix.getbbox();assert box and min(box[:2])>0 and box[2]<144 and box[3]<128,(kind,i,'clipping',box)
            assert set(pix.getchannel('A').getdata())<={0,255}
            assert {p[:3] for p in pix.getdata() if p[3]}<=set(colors)
            pixels.append(pix);sheet.paste(pix,(i%8*144,i//8*128))
        sheet.save(OUT/(kind+'.png'))
        previous=next(e['after'] for e in old['clips'] if e['name']==kind)
        before={**previous,'atlas':'../weapon-proxy03/'+previous['atlas']}
        after={'name':kind,'atlas':kind+'.png','cols':8,'offsetRow':0,'frames':n,'fps':c['fps'],'loop':c['loop'],
               'joints':[p['joints'] for p in c['poses']],'elbowDegrees':[p['elbowDegrees'] for p in c['poses']]}
        relative=[[p['world']['gripR'][j]-p['world']['chest'][j] for j in range(3)] for p in c['poses']]
        comparison={'before':metrics(before['joints']),'after':metrics(after['joints']),
                    'handVsChestTravelM':excursion(relative),
                    'handVsChestPathLengthM':sum(math.dist(a,b) for a,b in zip(relative,relative[1:])),
                    'gripWorldRangesM':{axis:max(p['world']['gripR'][j] for p in c['poses'])-min(p['world']['gripR'][j] for p in c['poses']) for j,axis in enumerate('XYZ')},
                    'durationBeforeS':before['frames']/before['fps'],'durationAfterS':n/c['fps'],
                    'maxElbowDegrees':{side:max(p['elbowDegrees'][side] for p in c['poses']) for side in ('R','L')}}
        if kind in BEFORE_SPATIAL:
            comparison['beforeHandVsChestTravelM']=BEFORE_SPATIAL[kind]
            comparison['beforeSourceSha256']=BEFORE_SOURCE_SHA
            assert comparison['handVsChestTravelM']>=BEFORE_SPATIAL[kind]-.002,(kind,'3D hand travel regressed')
        data['clips'].append({'name':kind,'before':before,'after':after,'metrics':comparison});audit['comparison'][kind]=comparison
        audit['frames']+=n;audit['maxGripErrorM']=max(audit['maxGripErrorM'],max(p['gripErrorM'] for p in c['poses']))
        audit['pixelAtlasSha256'][kind]=hashlib.sha256((OUT/(kind+'.png')).read_bytes()).hexdigest()
        gif=[];dur=[]
        for i,pix in enumerate(pixels):
            panel=Image.new('RGB',(576,568),BG);d=ImageDraw.Draw(panel)
            d.text((16,10),'NARULEM | PROXY 04 | '+kind,fill='white')
            d.text((16,29),'1x | '+str(c['fps'])+' FPS | POLISH / aprovacao pendente',fill='#a8d9c7')
            large=pix.resize((576,512),Image.Resampling.NEAREST);panel.paste(large,(0,56),large);gif.append(panel)
            dur.append((round((i+1)*100/c['fps'])-round(i*100/c['fps']))*10)
        # Repetition is a review convenience; authored timing is unchanged.
        gif[0].save(OUT/(kind+'.gif'),save_all=True,append_images=gif[1:],duration=dur,loop=0,optimize=True)
        board=Image.new('RGB',(1152,28+256*math.ceil(n/8)),BG);d=ImageDraw.Draw(board)
        d.text((10,6),kind+' | todos os quadros em ordem | POLISH',fill='white')
        for i,pix in enumerate(pixels):
            x=i%8*144;y=28+i//8*256;board.paste(pix,(x,y),pix);d.text((x+4,y+2),str(i+1),fill='white')
            evidence=Image.new('RGB',(144,128),BG);evidence.paste(pix,(0,0),pix);ed=ImageDraw.Draw(evidence);j=after['joints'][i]
            for side,color in [('R','#f4c96a'),('L','#8cdaed')]:ed.line([tuple(j[k+side]) for k in ('shoulder','elbow','hand','grip')],fill=color,width=1)
            board.paste(evidence,(x,y+128))
        board.save(OUT/(kind+'-poses.png'))
    (OUT/'manifest.json').write_text(json.dumps(data,ensure_ascii=False,separators=(',',':'))+'\n',encoding='utf-8')
    (OUT/'validation.json').write_text(json.dumps(audit,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    (OUT/'index.html').write_text(Path(__file__).with_name('weapon-proxy04-review.html').read_text(encoding='utf-8').replace('__DATA__',json.dumps(data,ensure_ascii=False).replace('<','\\u003c')),encoding='utf-8')
    print(json.dumps(audit['comparison'],indent=2))

if __name__=='__main__':main()
