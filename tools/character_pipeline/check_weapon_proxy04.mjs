// Review controls only: no game/server/saves are started.
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
const dir=resolve('client/public/art-review/weapon-proxy04');
const data=JSON.parse(await readFile(resolve(dir,'manifest.json'),'utf8'));
const report=JSON.parse(await readFile(resolve(dir,'validation.json'),'utf8'));
assert.equal(data.clips.length,5);assert.equal(report.frames,196);assert.equal(report.clearance.collisionCount,0);
const hash=async path=>createHash('sha256').update(await readFile(path)).digest('hex');
assert.equal(await hash(report.source),report.sourceSha256);
// Preserve independent evidence with the same source hash as the pixel export.
for(const name of ['source-preservation-audit.json','detector-validation.json','close-passes-validation.json']){
 const evidence=JSON.parse(await readFile(resolve('test-results/weapon-proxy04',name),'utf8'));
 assert.equal(evidence.sourceSha256??evidence.candidateSourceSha256,report.sourceSha256,name+' source mismatch');
 assert.equal(evidence.pass??!evidence.errors?.length,true,name+' failed');
 if(evidence.candidate)evidence.candidate=report.source;
 await writeFile(resolve(dir,name),JSON.stringify(evidence,null,2)+'\n');
}
for(const clip of data.clips){
 assert.equal(await hash(resolve(dir,clip.name+'.png')),report.pixelAtlasSha256[clip.name]);
 if(clip.name.startsWith('attack')){
  assert(clip.metrics.gripWorldRangesM.Y>.35,clip.name+' requires lateral travel');
  assert(clip.metrics.maxElbowDegrees.R>135,clip.name+' requires extension');
 }
}
const browser=await chromium.launch({headless:true});const errors=[];let stepped=0;
try{
 const page=await browser.newPage({viewport:{width:1200,height:950}});page.on('pageerror',e=>errors.push(String(e)));
 await page.goto(pathToFileURL(resolve(dir,'index.html')).href);
 await page.waitForFunction(()=>window.__PROXY04_REVIEW__?.ready);
 assert.equal(await page.locator('article').count(),5);
 for(const clip of data.clips){
  const panel=page.locator('#'+clip.name);await panel.scrollIntoViewIfNeeded();
  for(let i=0;i<clip.after.frames;i++){
   await panel.locator('.timeline').evaluate((el,i)=>{el.value=i;el.dispatchEvent(new Event('input'))},i);
   assert.equal(await page.evaluate(n=>window.__PROXY04_REVIEW__.panels[n].frame,clip.name),i);stepped++;
  }
  await panel.locator('[data-action=previous]').click();assert.equal(await page.evaluate(n=>window.__PROXY04_REVIEW__.panels[n].frame,clip.name),clip.after.frames-2);
  await panel.locator('[data-action=next]').click();assert.equal(await page.evaluate(n=>window.__PROXY04_REVIEW__.panels[n].frame,clip.name),clip.after.frames-1);
  await panel.locator('[data-action=guides]').check();await panel.locator('[data-action=restart]').click();
  if(clip.name.startsWith('attack')){
   await panel.locator('[data-action=play]').click();
   await page.waitForFunction(n=>{const s=window.__PROXY04_REVIEW__.panels[n];return s.elapsed>.3&&s.elapsed<1},clip.name);
   const snapshot=await page.evaluate(()=>window.__PROXY04_REVIEW__.panels);
   assert.equal(snapshot[clip.name].frame,Math.floor(snapshot[clip.name].elapsed*clip.after.fps));
   assert(Object.entries(snapshot).filter(([n])=>n!==clip.name).every(([,s])=>!s.playing));
   await page.waitForFunction(n=>!window.__PROXY04_REVIEW__.panels[n].playing,clip.name);
   assert.equal(await page.evaluate(n=>window.__PROXY04_REVIEW__.panels[n].frame,clip.name),clip.after.frames-1);
  }
 }
 const qa=resolve('test-results/weapon-proxy04');await mkdir(qa,{recursive:true});
 await page.screenshot({path:resolve(qa,'preview-desktop.png'),fullPage:true});
 await page.setViewportSize({width:390,height:844});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await page.screenshot({path:resolve(qa,'preview-mobile.png'),fullPage:true});
 assert.deepEqual(errors,[]);assert.equal(await page.locator('.error').count(),0);
 const result={offline:true,visibleIndependentPanels:5,pixelFramesStepped:stepped,native1xTiming:'PASS',independentPlayback:'PASS',frameStepping:'PASS',finalPoseHold:'PASS',mobileOverflow:false,sourceAndPixelHashes:'PASS',javascriptErrors:errors};
 await writeFile(resolve(dir,'browser-validation.json'),JSON.stringify(result,null,2)+'\n');console.log(result);
}finally{await browser.close()}
