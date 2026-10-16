// Checks the isolated art-review viewer; never boots the game or a save server.
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';

const dir=resolve('client/public/art-review/npc-modular01');
const data=JSON.parse(await readFile(resolve(dir,'manifest.json'),'utf8'));
const exported=JSON.parse(await readFile(resolve(dir,'export-validation.json'),'utf8'));
const qa=resolve('test-results/npc-modular01');
const hash=async path=>createHash('sha256').update(await readFile(path)).digest('hex');
assert.equal(data.npcs.length,6);assert.equal(data.bases.length,2);assert.equal(data.clips.length,3);
assert.equal(exported.frames,432);assert(exported.paletteColors<=64);assert.equal(exported.transparentBorders,true);
if(data.sourceSha256)assert.equal(await hash(resolve(data.source)),data.sourceSha256);
for(const [path,expected] of Object.entries(exported.assetSha256))assert.equal(await hash(resolve(dir,path)),expected,path);
for(const [id,frames] of Object.entries(exported.frameStats))for(const frame of frames){assert.equal(frame.intermediateAlphaPixels,0,id);assert.equal(frame.touchesFrameBorder,false,id);assert(frame.opaqueColorCount<=64,id)}
const browser=await chromium.launch({headless:true});
const errors=[],failedRequests=[];
let stepped=0;
try{
 const page=await browser.newPage({viewport:{width:1360,height:1000}});
 page.on('pageerror',e=>errors.push(String(e)));page.on('requestfailed',request=>failedRequests.push(request.url()));
 await page.goto(pathToFileURL(resolve(dir,'index.html')).href);await page.waitForFunction(()=>window.__NPC_MODULAR01_REVIEW__?.ready);
 assert.equal(await page.locator('.npc-card').count(),6);assert.equal(await page.locator('.module').count(),data.modules.length);
 assert.equal(await page.locator('.base-group').count(),2);
 await page.locator('#play').click();
 for(const clip of data.clips){
  await page.locator('#clip').selectOption(clip.id);
  for(const npc of data.npcs){
   await page.locator('[data-npc='+npc.id+']').click();
   assert.equal(await page.locator('#selected-name').textContent(),npc.name);
   assert.equal(await page.locator('#npc-stills img').count(),4);
   for(let frame=0;frame<clip.frames;frame++){
    await page.locator('#timeline').evaluate((el,value)=>{el.value=value;el.dispatchEvent(new Event('input'))},frame);
    const state=await page.evaluate(()=>window.__NPC_MODULAR01_REVIEW__);
    assert.equal(state.frame,frame);assert.equal(state.playing,false);assert.equal(state.npc,npc.id);stepped++;
   }
  }
  await page.locator('#next').click();assert.equal(await page.evaluate(()=>window.__NPC_MODULAR01_REVIEW__.frame),0);
  await page.locator('#previous').click();assert.equal(await page.evaluate(()=>window.__NPC_MODULAR01_REVIEW__.frame),clip.frames-1);
  for(const speed of [1,.5]){
   await page.locator('#speed').selectOption(String(speed));await page.locator('#play').click();
   const timing=await page.evaluate(async()=>{const state=window.__NPC_MODULAR01_REVIEW__,last=state.last,elapsed=state.elapsed;await new Promise(r=>setTimeout(r,350));return {wall:(state.last-last)/1000,clip:state.elapsed-elapsed,frame:state.frame,speed:state.speed}});
   assert(timing.wall>.15);assert(Math.abs(timing.clip-timing.wall*speed)<.003);assert.equal(timing.speed,speed);
   await page.locator('#play').click();const held=await page.evaluate(()=>window.__NPC_MODULAR01_REVIEW__.frame);
   await page.waitForTimeout(80);assert.equal(await page.evaluate(()=>window.__NPC_MODULAR01_REVIEW__.frame),held);
  }
 }
 for(const slot of [...new Set(data.modules.map(m=>m.slot))]){await page.locator('#module-filter').selectOption(slot);assert.equal(await page.locator('.module:not(.hidden)').count(),data.modules.filter(m=>m.slot===slot).length)}
 await page.locator('#module-filter').selectOption('all');await page.locator('#clip').selectOption('idle');
 await page.locator('[data-npc=blacksmith]').click();await page.locator('#speed').selectOption('1');
 await page.locator('#timeline').evaluate(el=>{el.value=0;el.dispatchEvent(new Event('input'))});
 // Force all still/module images to load before asserting the review has no broken images.
 await page.locator('img').evaluateAll(images=>images.forEach(image=>image.loading='eager'));
 await page.waitForFunction(()=>[...document.images].every(image=>image.complete&&image.naturalWidth>0));
 await mkdir(qa,{recursive:true});await page.screenshot({path:resolve(qa,'preview-desktop.png'),fullPage:false});
 await page.locator('#lineup').screenshot({path:resolve(qa,'lineup-desktop.png')});
 for(const width of [390,1360]){await page.setViewportSize({width,height:900});for(const scale of ['1','3']){await page.locator('#scale').selectOption(scale);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Overflow at '+width+'/'+scale)}}
 await page.setViewportSize({width:390,height:844});await page.locator('#scale').selectOption('1');await page.screenshot({path:resolve(qa,'preview-mobile.png')});
 assert.deepEqual(errors,[]);assert.deepEqual(failedRequests,[]);assert.equal(await page.locator('.error').count(),0);
 const result={offline:true,npcs:6,clips:3,framesStepped:stepped,sharedPlayback:'PASS',nativeTiming:'PASS',halfSpeedTiming:'PASS',pauseAndFrameStepping:'PASS',loopWrap:'PASS',moduleFilter:'PASS',imageAndSourceHashes:'PASS',desktopAnd390pxBothScales:'PASS',javascriptErrors:errors,failedRequests};
 const response=await fetch('http://127.0.0.1:5173/art-review/npc-modular01/index.html').catch(()=>null);
 result.httpPreview=response?.status??'unavailable';
 if(response){assert.equal(response.status,200);assert((await response.text()).includes('NPCs modulares 01'))}
 await writeFile(resolve(dir,'browser-validation.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
}finally{await browser.close()}
