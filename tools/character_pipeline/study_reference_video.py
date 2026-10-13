"""Read a user-supplied reference video. Analysis artifacts stay outside the game.

python study_reference_video.py --source PATH --out PATH [--start 0 --end 60 --step .1 --name segment]
No sprite segmentation, tracing, rig import or gameplay assets are produced.
PyAV is installed in the task-local ../../work/video-analysis-deps folder.
"""
import argparse
import hashlib
import json
import math
from pathlib import Path
import sys
from PIL import Image,ImageDraw,ImageFont

ROOT=Path(__file__).resolve().parents[2]
sys.path.insert(0,str(ROOT.parent.parent/'work/video-analysis-deps'))
import av

def stamp(seconds):
    minutes=int(seconds//60)
    return f'{minutes:02d}:{seconds-minutes*60:06.3f}'

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--source',default='C:/Users/jessi/Downloads/videoplayback.mp4')
    p.add_argument('--out',default='../../work/dead-cells-study')
    p.add_argument('--name',default='overview')
    p.add_argument('--start',type=float,default=0)
    p.add_argument('--end',type=float)
    p.add_argument('--step',type=float,default=20)
    p.add_argument('--columns',type=int,default=4)
    p.add_argument('--rows',type=int,default=4)
    p.add_argument('--crop',help='Optional analysis-only x,y,width,height, after first inspecting full frames.')
    args=p.parse_args()
    source=Path(args.source)
    out=Path(args.out).resolve()/args.name
    out.mkdir(parents=True,exist_ok=True)
    if not 0<args.step<=120:raise ValueError('Invalid sampling interval')
    font=ImageFont.truetype('C:/Windows/Fonts/consola.ttf',16)
    crop=tuple(map(int,args.crop.split(','))) if args.crop else None
    with av.open(str(source)) as container:
        stream=container.streams.video[0]
        stream.thread_type='AUTO'
        duration=float(stream.duration*stream.time_base)
        end=min(args.end if args.end is not None else duration-.05,duration-.05)
        metadata={'source':str(source),'bytes':source.stat().st_size,'duration':duration,'width':stream.width,'height':stream.height,
                  'captureFps':str(stream.average_rate),'totalVideoFrames':stream.frames,'start':args.start,'end':end,
                  'samplingStepSec':args.step,'crop':crop,'frames':[],'sheets':[],
                  'scope':'Private visual reference analysis only. Capture FPS is not authored animation FPS. No runtime sprite extraction.'}
        times=[args.start+i*args.step for i in range(math.floor((end-args.start)/args.step)+1)]
        previous=-1
        for i,time in enumerate(times):
            # Seek to prior keyframe and decode to the actual capture frame at/after t.
            container.seek(int(time/stream.time_base),stream=stream,backward=True,any_frame=False)
            target=None
            for frame in container.decode(stream):
                actual=float(frame.pts*stream.time_base)
                if actual+1e-6>=time:target=frame;break
            if target is None:continue
            frame_index=round(actual*float(stream.average_rate))
            if frame_index==previous:continue
            previous=frame_index
            im=target.to_image().convert('RGB')
            name=f'frame-{frame_index:07d}.jpg'
            im.save(out/name,quality=94)
            metadata['frames'].append({'file':name,'requestedSec':round(time,6),'actualSec':round(actual,6),
                                       'captureFrame':frame_index,'pts':target.pts,'stamp':stamp(actual)})
            if i%30==0:print(args.name,len(metadata['frames']),stamp(actual),flush=True)
        cols,rows=args.columns,args.rows
        tw,th=(320,180) if not crop else (crop[2]*2,crop[3]*2)
        cw,ch=tw+12,th+38
        for page in range(math.ceil(len(metadata['frames'])/(cols*rows))):
            entries=metadata['frames'][page*cols*rows:(page+1)*cols*rows]
            sheet=Image.new('RGB',(cols*cw,48+math.ceil(len(entries)/cols)*ch),'#12232c')
            draw=ImageDraw.Draw(sheet)
            draw.text((12,12),f'{args.name} | {page+1} | actual capture timestamps | analysis only',font=font,fill='#ead597')
            for j,entry in enumerate(entries):
                im=Image.open(out/entry['file'])
                if crop:
                    x,y,w,h=crop
                    im=im.crop((x,y,x+w,y+h)).resize((tw,th),Image.Resampling.NEAREST)
                else:im=im.resize((tw,th),Image.Resampling.LANCZOS)
                x,y=j%cols*cw+6,j//cols*ch+48
                sheet.paste(im,(x,y))
                draw.text((x,y+th+5),f'{entry["stamp"]} | f{entry["captureFrame"]}',font=font,fill='#d5e5df')
            file=f'sheet-{page+1:02d}.jpg'
            sheet.save(out/file,quality=94)
            metadata['sheets'].append(file)
        (out/'index.json').write_text(json.dumps(metadata,indent=2),encoding='utf-8')
        if args.name=='overview':
            metadata['sourceSha256']=hashlib.sha256(source.read_bytes()).hexdigest()
            (out/'index.json').write_text(json.dumps(metadata,indent=2),encoding='utf-8')
    print(json.dumps({'folder':str(out),'frames':len(metadata['frames']),'sheets':len(metadata['sheets'])}),flush=True)

if __name__=='__main__':main()
