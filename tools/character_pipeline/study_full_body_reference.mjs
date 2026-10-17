import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const out=resolve('test-results/motion-reference-2026-10-16');
// Args: start end step prefix [video path]. Original remains a private study reference.
const video=pathToFileURL(resolve(process.argv[6]||'docs/references/motion/full_body_action_shot_2026-10-16.mp4')).href;
await mkdir(out,{recursive:true});
const html=resolve(out,'study.html');
await writeFile(html,`<video id="v" preload="auto" muted src="${video}"></video>`);
const browser=await chromium.launch({headless:true,args:['--allow-file-access-from-files']});
try {
 const page=await browser.newPage();await page.goto(pathToFileURL(html).href);
 await page.waitForFunction(()=>document.querySelector('video').readyState>=2,{},{timeout:60000});
 const meta=await page.evaluate(()=>{const v=document.querySelector('video');return {duration:v.duration,width:v.videoWidth,height:v.videoHeight}});
 const from=Number(process.argv[2]||0),to=Math.min(Number(process.argv[3]||meta.duration),meta.duration-.1),step=Number(process.argv[4]||15),prefix=process.argv[5]||'board';
 const times=[];for(let t=from;t<to;t+=step)times.push(t);times.push(to);
 for(let n=0;n<times.length;n+=16){
  const selected=times.slice(n,n+16);
  const url=await page.evaluate(async times=>{
   const v=document.querySelector('video'),c=document.createElement('canvas');c.width=1280;c.height=816;const x=c.getContext('2d');x.fillStyle='#142027';x.fillRect(0,0,c.width,c.height);x.font='17px sans-serif';
   for(let i=0;i<times.length;i++){
    const t=times[i];if(Math.abs(v.currentTime-t)>.001){await new Promise((ok,fail)=>{v.addEventListener('seeked',ok,{once:true});v.currentTime=t;setTimeout(()=>fail(new Error('seek timeout '+t)),15000)})}
    const px=i%4*320,py=Math.floor(i/4)*204;x.drawImage(v,px,py,320,180);x.fillStyle='#ffffff';x.fillText(`${Math.floor(t/60).toString().padStart(2,'0')}:${(t%60).toFixed(2).padStart(5,'0')}`,px+5,py+198);
   }
   return c.toDataURL('image/png');
  },selected);
  const name=`${prefix}-${String(n/16).padStart(2,'0')}.png`;await writeFile(resolve(out,name),Buffer.from(url.split(',')[1],'base64'));console.log(name,selected[0],selected.at(-1));
 }
 await writeFile(resolve(out,`${prefix}-coverage.json`),JSON.stringify({...meta,samplingSeconds:step,frames:times.length,timestamps:times},null,2));
 console.log(JSON.stringify(meta));
}finally{await browser.close()}
