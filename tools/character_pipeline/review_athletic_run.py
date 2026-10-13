"""Compare preserved v3 with original athletic v4; publish a self-contained local review."""
import json
from pathlib import Path
import shutil
from PIL import Image,ImageDraw
from pack_foundation01 import ROOT,BG,INK,MUTED,ACCENT,FONT,TITLE,draw_sprite,text
from pack_motion_v2 import save_gif

QA=ROOT/'test-results/art-motion-v4'
PUBLIC=ROOT/'client/public/art-review/motion-v4'
NAME='ART_run_athletic_v4'
FOLDER=QA/NAME
old=json.loads((ROOT/'art/exports/motion-v3/ART_run_heroic_v3.json').read_text())
new=json.loads((ROOT/'art/exports/motion-v4/ART_run_athletic_v4.json').read_text())
old_sheet=Image.open(ROOT/'art/exports/motion-v3/ART_run_heroic_v3.png').convert('RGBA')
new_sheet=Image.open(ROOT/'art/exports/motion-v4/ART_run_athletic_v4.png').convert('RGBA')
panels=[]
for index in range(new['frames']):
    panel=Image.new('RGB',(800,400),BG)
    draw=ImageDraw.Draw(panel)
    text(draw,(18,12),'NARULEM | Corrida humana e atletica',ACCENT,TITLE)
    text(draw,(18,40),'Mesmos 16 quadros / 24 FPS | mesma camera, escala e linha dos pes',MUTED,FONT)
    draw.line((10,334,790,334),fill='#617e80')
    for x,sheet,label in [(200,old_sheet,'Heroic v3 | versao anterior'),(600,new_sheet,'Athletic v4 | candidata em revisao')]:
        text(draw,(x-182,76),label,INK,FONT)
        frame=sheet.crop((index*64,0,(index+1)*64,80))
        draw_sprite(panel,frame,x,334,3,(32,76))
    text(draw,(18,363),f'Quadro {index+1}/16 | POLISH nao significa aprovacao estetica.',MUTED,FONT)
    panels.append(panel)
evidence=[]
for speed,suffix in [(1,'1x'),(.5,'0.5x')]:
    evidence.append(save_gif(FOLDER/f'v3-v4-{suffix}.gif',panels,24,True,speed))
selected=[0,2,4,6]
plate=Image.new('RGB',(800,400*len(selected)),BG)
for row,index in enumerate(selected):plate.paste(panels[index],(0,row*400))
plate.save(FOLDER/'v3-v4-poses.png')
# The interactive gallery keeps Foundation01 as the middle reference, with v2 on
# the left. All images stay within the review directory, also usable via file://.
reference=QA/'references'/'heroic-v3.png'
shutil.copyfile(ROOT/'art/exports/motion-v3/ART_run_heroic_v3.png',reference)
foundation=json.loads((ROOT/'art/exports/foundation01/manifest.json').read_text())
payload={'animations':[new],'references':{
    'beta':{'label':'Heroic v3 · anterior','image':'references/heroic-v3.png','animations':{'run':old}},
    'foundation':{'label':'Foundation 01','image':'references/foundation.png','animations':foundation['animations']}}}
template=(Path(__file__).parent/'motion-v2-review.html').read_text(encoding='utf-8')
html=template.replace('__MOTION_V2_DATA__',json.dumps(payload,ensure_ascii=False).replace('<','\\u003c'))
html=html.replace('<title>NARULEM · Motion v2</title>','<title>NARULEM · Corrida atletica v4</title>')
html=html.replace('Corpo inteiro em movimento','Corrida humana, atlética e heroica')
html=html.replace('<nav id="links"></nav>','<nav><a href="'+NAME+'/v3-v4-1x.gif">Anterior × heroica · GIF 1×</a><a href="'+NAME+'/v3-v4-0.5x.gif">GIF 0,5×</a><a href="'+NAME+'/v3-v4-poses.png">Comparação de poses</a></nav><nav id="links"></nav>')
html=html.replace('Beta 0.4 e Foundation 01 são retimadas','Heroic v3 e Foundation 01 são retimadas')
(QA/'index.html').write_text(html,encoding='utf-8')
(QA/'heroic-review.json').write_text(json.dumps({'previousId':old['id'],'candidateId':new['id'],'sameFps':old['fps']==new['fps'],
    'sameFrameCount':old['frames']==new['frames'],'approval':'pending','gifs':evidence},indent=2),encoding='utf-8')
PUBLIC.mkdir(parents=True,exist_ok=True)
shutil.copytree(QA,PUBLIC,dirs_exist_ok=True)
print('Self-contained preview: /art-review/motion-v4/ ; old source and exports unchanged.')
