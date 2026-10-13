"""Pack evaluated Blender weapon studies into one compact, offline pixel gallery.

Uses the established palette/alpha/GIF utilities. No gameplay assets overwritten.
Raw Blender renders remain disposable; only useful pixel atlases, small previews,
editable sources, and validation metadata are versioned.
"""
import argparse
import hashlib
import json
import math
from pathlib import Path
from PIL import Image, ImageDraw
from pack_foundation01 import binary_alpha, make_palette, apply_palette

ROOT=Path(__file__).resolve().parents[2]
TEMP=ROOT/'test-results/weapon-proxy01'
OUT=ROOT/'client/public/art-review/weapon-proxy01'
SIZE=(144,128)
KINDS=['stance_idle','attack_01','attack_02','attack_03','defend_parry_test']
FAMILIES=['sword','greatsword','dagger','scythe','axe','shovel','wand','staff','gauntlets']
BG='#18202b'


def main():
    parser=argparse.ArgumentParser();parser.add_argument('--family',choices=FAMILIES)
    args=parser.parse_args();families=[args.family] if args.family else FAMILIES
    OUT.mkdir(parents=True,exist_ok=True)
    records={};frames=[];loaded={}
    for family in families:
        report=json.loads((TEMP/(family+'.json')).read_text(encoding='utf-8'))
        records[family]=report;loaded[family]={}
        for kind in KINDS:
            loaded[family][kind]=[]
            for i in range(16):
                raw=Image.open(TEMP/'raw'/family/kind/f'{i:02d}.png').convert('RGBA')
                assert raw.size==(288,256)
                frame=binary_alpha(raw.resize(SIZE,Image.Resampling.NEAREST))
                box=frame.getbbox();assert box and box[0]>0 and box[1]>0 and box[2]<144 and box[3]<128,(family,kind,i,'clipped')
                loaded[family][kind].append(frame);frames.append(frame)
    palette,colors=make_palette(frames,32)
    payload={'title':'NARULEM · Weapon Proxies 01','status':'BLOCKOUT','approval':'pending','width':144,'height':128,
             'pixelPipeline':'Cycles CPU 288x256 → nearest 144x128 → shared 32-color palette, binary alpha, no dither',
             'families':[]}
    audit={'frames':0,'families':len(families),'clips':len(families)*5,'maxGripErrorM':0,'clipping':0,'alpha':'binary','paletteMax':32,'approval':'pending','sources':{}}
    for family in families:
        report=records[family];atlas=Image.new('RGBA',(144*16,128*5))
        # Complete frame board, authored order: five blocks of two rows each.
        board=Image.new('RGB',(144*8,148*10+36),BG);draw=ImageDraw.Draw(board)
        draw.text((12,9),family+' | 80 frames | native pixels | BLOCKOUT',fill='white')
        info={'id':family,'label':report['label'],'atlas':family+'.png','source':report['source'],'clips':[]}
        gif=[];durations=[]
        for row,kind in enumerate(KINDS):
            clip=report['clips'][kind];pixels=[]
            for i,raw in enumerate(loaded[family][kind]):
                frame=apply_palette(raw,palette);pixels.append(frame)
                assert set(frame.getchannel('A').getdata())<={0,255}
                atlas.paste(frame,(i*144,row*128))
                x=i%8*144;y=36+(row*2+i//8)*148
                board.paste(frame,(x,y+17),frame);draw.text((x+4,y+1),f'{kind.replace('attack_', 'atk')[:8]} {i:02}',fill='#8da2b6')
                panel=Image.new('RGB',(432,414),BG);d=ImageDraw.Draw(panel)
                d.text((12,8),report['label']+' | '+kind,fill='white')
                zoom=frame.resize((432,384),Image.Resampling.NEAREST);panel.paste(zoom,(0,28),zoom)
                gif.append(panel)
                durations.append((round((i+1)*100/clip['fps'])-round(i*100/clip['fps']))*10)
                audit['maxGripErrorM']=max(audit['maxGripErrorM'],clip['poses'][i]['gripErrorM'])
                audit['frames']+=1
            assert any(pixels[i].tobytes()!=pixels[0].tobytes() for i in range(1,16)),(family,kind,'static clip')
            pelvis=[p['world']['pelvis'] for p in clip['poses']]
            chest=[p['world']['chest'] for p in clip['poses']]
            excursion=lambda points:max(math.dist(a,b) for a in points for b in points)
            assert excursion(pelvis)>.006 and excursion(chest)>.006,(family,kind,'body inactive')
            # Fixed feet during stance; grounded ankles during attack contact holds.
            contacts=[p for i,p in enumerate(clip['poses']) if kind=='stance_idle' or i in (0,8,9,10,15)]
            assert max(abs(p['world'][k][2]-.12) for p in contacts for k in ('ankleR','ankleL'))<.0005,(family,kind,'foot contact')
            info['clips'].append({'id':clip['id'],'name':kind,'row':row,'frames':16,'fps':clip['fps'],'loop':clip['loop'],
                 'joints':[p['joints'] for p in clip['poses']], 'bodyTravelM':{'pelvis':round(excursion(pelvis),4),'chest':round(excursion(chest),4)}})
        assert len(set(atlas.getdata())-{(0,0,0,0)})<=32
        atlas.save(OUT/(family+'.png'));board.save(TEMP/(family+'-all-frames.png'))
        gif[0].save(OUT/(family+'.gif'),save_all=True,append_images=gif[1:],duration=durations,loop=0,optimize=True)
        # One retained clean render next to its pixel result is enough to audit the conversion.
        raw=Image.open(TEMP/'raw'/family/'attack_01'/'06.png').convert('RGBA')
        comp=Image.new('RGB',(576,282),BG);d=ImageDraw.Draw(comp)
        d.text((8,8),'Blender 288x256',fill='white');d.text((296,8),'Pixel 144x128 / nearest 2x',fill='white')
        comp.paste(raw,(0,26),raw)
        pix=atlas.crop((6*144,128,7*144,256)).resize((288,256),Image.Resampling.NEAREST);comp.paste(pix,(288,26),pix)
        comp.save(OUT/(family+'-conversion.png'))
        payload['families'].append(info);audit['sources'][family]=report['sourceSha256']
    (OUT/'manifest.json').write_text(json.dumps(payload,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    template=Path(__file__).with_name('weapon-proxy01-review.html').read_text(encoding='utf-8')
    (OUT/'index.html').write_text(template.replace('__DATA__',json.dumps(payload,ensure_ascii=False).replace('<','\\u003c')),encoding='utf-8')
    audit['pixelAtlasSha256']={f:hashlib.sha256((OUT/(f+'.png')).read_bytes()).hexdigest() for f in families}
    (OUT/'validation.json').write_text(json.dumps(audit,indent=2)+'\n',encoding='utf-8')
    # In-chat comparison: synchronized phase, explicitly not authoritative timing.
    preview=[]
    for row,kind in enumerate(KINDS):
        for i in range(16):
            panel=Image.new('RGB',(864,850),BG);d=ImageDraw.Draw(panel)
            d.text((16,10),'NARULEM | 9 proxies cinza | '+kind+' | BLOCKOUT',fill='white')
            d.text((16,28),'Comparacao por fase; tempos autorais no player. Aprovacao estetica pendente.',fill='#a9becd')
            for f,info in enumerate(payload['families']):
                x=f%3*288;y=50+f//3*264
                d.text((x+10,y),info['label'],fill='white')
                sheet=Image.open(OUT/(info['id']+'.png')).convert('RGBA')
                frame=sheet.crop((i*144,row*128,(i+1)*144,(row+1)*128)).resize((288,256),Image.Resampling.NEAREST)
                panel.paste(frame,(x,y+12),frame)
            preview.append(panel)
    preview[0].save(OUT/'families.gif',save_all=True,append_images=preview[1:],duration=70,loop=0,optimize=True)
    preview[22].save(OUT/'overview.png')
    print(json.dumps(audit,ensure_ascii=False))


if __name__=='__main__':main()
