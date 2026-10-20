import assert from 'node:assert/strict';
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
import {createCanvas,loadImage} from '@napi-rs/canvas';
import {chromium} from 'playwright';
import {createServer} from 'vite';

const root='client/public/art-review/interior-house01';
const output='test-results/interior-house01';
mkdirSync(output,{recursive:true});
const manifest=JSON.parse(readFileSync(`${root}/assets/manifest.json`,'utf8')) as {sprites:{key:string;width:number;height:number;frames:number;sha256:string}[]};
assert.equal(manifest.sprites.length,8);
const alpha:unknown[]=[],captures:string[]=[],checks:string[]=[],samples:unknown[]=[],errors:string[]=[];
for(const sprite of manifest.sprites){
 const bytes=readFileSync(`${root}/assets/${sprite.key}.png`);
 assert.equal(createHash('sha256').update(bytes).digest('hex'),sprite.sha256);
 const image=await loadImage(bytes);
 assert.equal(image.width,sprite.width*sprite.frames);assert.equal(image.height,sprite.height);
 const canvas=createCanvas(image.width,image.height),ctx=canvas.getContext('2d');ctx.drawImage(image,0,0);
 const pixels=ctx.getImageData(0,0,image.width,image.height).data;let clear=0,solid=0;
 for(let i=3;i<pixels.length;i+=4){assert(pixels[i]===0||pixels[i]===255,`${sprite.key}: filtered alpha`);if(pixels[i]===0)clear++;else solid++;}
 assert(clear>0&&solid>0);alpha.push({key:sprite.key,clear,solid});
}
checks.push('Eight original sprite types: dimensions, SHA256 and binary transparent alpha.');
const vite=await createServer({configFile:false,root:resolve(root),server:{host:'127.0.0.1',port:0,hmr:false}});
const browser=await chromium.launch({headless:true,args:['--disable-gpu']});
try{
 await vite.listen();const address=vite.httpServer!.address();assert(address&&typeof address==='object');
 for(const [name,width,height]of [['desktop',1360,768],['mobile',390,844]] as const){
  const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,isMobile:name==='mobile',hasTouch:name==='mobile',reducedMotion:'reduce'});
  const page=await context.newPage();
  page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
  // Instrument only the test browser's Canvas calls; no production debug API.
  await page.addInitScript(`
   const original=CanvasRenderingContext2D.prototype.drawImage;
   CanvasRenderingContext2D.prototype.drawImage=function(...args){
    if(this.canvas.id==='scene'){
     if(args[0].src?.endsWith('/room.png'))window.__HOUSE_TRACE__=[];
     const matrix=this.getTransform();
     window.__HOUSE_TRACE__.push({key:args[0].src.split('/').pop(),args:args.slice(1),matrix:[matrix.a,matrix.b,matrix.c,matrix.d,matrix.e,matrix.f]});
    }
    return original.apply(this,args);
   };
  `);
  await page.goto(`http://127.0.0.1:${address.port}/index.html`);
  await page.locator('#loading').waitFor({state:'hidden'});
  await page.waitForFunction(()=>document.querySelector('#scene')?.getAttribute('data-location')==='interior');
  const capture=async(suffix:string)=>{const file=`${name}-${suffix}.png`;await page.screenshot({path:`${output}/${file}`,fullPage:true});captures.push(file);};
  let firstTrace:unknown;
  for(const quality of ['low','high']){
   await page.locator(`[data-quality="${quality}"]`).click();
   await page.waitForFunction(q=>document.querySelector('#scene')?.getAttribute('data-quality')===q,quality);
   const data=await page.evaluate(()=>({
    trace:Reflect.get(window,'__HOUSE_TRACE__'),
    canvas:document.querySelector('#scene')!.getBoundingClientRect().toJSON(),
    overflow:document.documentElement.scrollWidth>innerWidth,
    verticalOverflow:document.documentElement.scrollHeight>innerHeight,
    pageHeight:document.documentElement.scrollHeight,
    smooth:(document.querySelector('#scene') as HTMLCanvasElement).getContext('2d')!.imageSmoothingEnabled,
    storage:localStorage.length
   }));
   await capture(`interior-${quality}`);
   assert.equal(data.overflow,false);assert.equal(data.verticalOverflow,false,`${name}: page ${data.pageHeight}, viewport ${height}`);assert.equal(data.smooth,false);assert.equal(data.storage,0);
   if(quality==='low')firstTrace=data.trace;else assert.deepEqual(data.trace,firstTrace,'Quality moved/resized a sprite');
   samples.push({viewport:{width,height},name,quality,...data});
  }
  checks.push(`${name}: Low/High use identical drawImage arguments and matrices; no horizontal overflow, smoothing or storage.`);
  if(name==='desktop'){
   await page.keyboard.down('KeyD');await page.waitForTimeout(1050);await page.keyboard.up('KeyD');
  }else{
   const right=page.locator('#right');const box=await right.boundingBox();assert(box);
   await page.mouse.move(box.x+box.width/2,box.y+box.height/2);await page.mouse.down();
   await page.waitForTimeout(1050);await page.mouse.up();
  }
  await page.waitForFunction(()=>Number(document.querySelector('#scene')?.getAttribute('data-proxy-x'))>110);
  assert(await page.locator('#door-action').isDisabled());
  await page.keyboard.press('KeyE');assert.equal(await page.locator('#scene').getAttribute('data-location'),'interior');
  await page.locator('#reset').click();
  await page.waitForFunction(()=>document.querySelector('#scene')?.getAttribute('data-proxy-x')==='72');
  if(name==='desktop')await page.keyboard.press('KeyE');else await page.locator('#door-action').tap();
  await page.waitForFunction(()=>document.querySelector('#scene')?.getAttribute('data-location')==='exterior');
  await capture('exterior');
  if(name==='desktop')await page.keyboard.press('KeyE');else await page.locator('#door-action').tap();
  await page.waitForFunction(()=>document.querySelector('#scene')?.getAttribute('data-location')==='interior');
  assert.equal(await page.locator('#scene').getAttribute('data-proxy-x'),'72');
  for(const key of ['table','chair','bed','cupboard','door','lamp','proxy']){await page.locator('#object').selectOption(key);assert.match(await page.locator('#asset-info').innerText(),/alpha transparente/);}
  await page.locator('#object').selectOption('table');
  checks.push(`${name}: movement, far-door rejection, reset, exit/re-entry and seven object inspector choices.`);
  await context.close();
 }
 // Failed image must show an actionable state, never a silently blank room.
 const fail=await browser.newPage();
 await fail.route('**/assets/door.png',route=>route.abort());
 await fail.goto(`http://127.0.0.1:${address.port}/index.html`);
 await fail.waitForFunction(()=>document.querySelector('#loading')?.textContent?.includes('Recarregue'));
 assert(await fail.locator('#door-action').isDisabled());await fail.close();
 checks.push('Missing image presents reload guidance and disables entry/exit.');
 assert.deepEqual(errors,[]);
 writeFileSync(`${output}/results.json`,JSON.stringify({date:new Date().toISOString(),node:process.version,checks,alpha,samples,captures,errors,limitations:'Canvas Chromium headless; mobile viewport/touch emulation, not physical device. Pointer-hold movement emulated with mouse; touch tap checks door buttons.'},null,2));
 console.log(JSON.stringify({checks,captures,errors},null,2));
}finally{await browser.close();await vite.close();}
