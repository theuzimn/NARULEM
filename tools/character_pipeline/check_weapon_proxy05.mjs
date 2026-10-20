// Review controls only. Does not start gameplay, server, or saves.
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';
const dir=resolve('client/public/art-review/weapon-proxy05');
const data=JSON.parse(await readFile(resolve(dir,'manifest.json'),'utf8'));
const report=JSON.parse(await readFile(resolve(dir,'validation.json'),'utf8'));
const baseline=JSON.parse(await readFile(resolve(dir,'../weapon-proxy04/validation.json'),'utf8'));
assert.equal(report.clearance.collisionCount,0);
assert.equal(report.clearance.savedSourceReopened,true);
assert.deepEqual(report.clearance.errors,[]);
assert.equal(report.frames,data.clips.reduce((total,c)=>total+c.after.frames,0));
assert.equal(data.beforeSourceSha256,baseline.sourceSha256);
assert.equal(report.sourcePreservationGate.pass,true);
assert.equal(report.sourcePreservationGate.candidateSourceSha256,report.sourceSha256);
assert.equal(report.sourcePreservationGate.baselineSourceSha256,baseline.sourceSha256);
assert.equal(report.excursionAuthoring401Samples.samplesPerClip,401);
const hash=async path=>createHash('sha256').update(await readFile(path)).digest('hex');
assert.equal(await hash(report.source),report.sourceSha256);
for(const name of ['attack_01','attack_02','attack_03'])assert(data.clips.some(c=>c.name===name));
for(const clip of data.clips){
 assert.equal(await hash(resolve(dir,clip.after.atlas)),report.pixelAtlasSha256[clip.name]);
 assert.equal(await hash(resolve(dir,clip.before.atlas)),baseline.pixelAtlasSha256[clip.name]);
 for(const c of [clip.before,clip.after]){
  assert.equal(c.joints.length,c.frames);assert.equal(c.speed.seconds.length,c.frames-1);
  assert.equal(c.speed.unit,'px/s');
  for(const k of ['grip','tip'])assert(c.speed[k].length===c.frames-1&&c.speed[k].every(v=>Number.isFinite(v)&&v>=0));
 }
 if(clip.name.startsWith('attack')){
  assert(clip.metrics.gripWorldRangesM.Y>.35,clip.name+' requires lateral travel');
  assert(clip.metrics.maxElbowDegrees.R>135,clip.name+' requires arm extension');
  const measured=report.excursionAuthoring401Samples;
  assert(measured.after[clip.name]>=measured.before[clip.name]-.002,clip.name+' requires hand travel at corresponding authoring phases');
 }
}
const browser=await chromium.launch({headless:true});const errors=[];let beforeStepped=0,afterStepped=0;
try{
 const page=await browser.newPage({viewport:{width:1280,height:1100}});page.on('pageerror',e=>errors.push(String(e)));
 await page.goto(pathToFileURL(resolve(dir,'index.html')).href);await page.waitForFunction(()=>window.__PROXY05_REVIEW__?.ready);
 assert.equal(await page.locator('article').count(),data.clips.length);
 for(const clip of data.clips){
  const panel=page.locator('#'+clip.name);await panel.scrollIntoViewIfNeeded();
  for(const key of ['before','after']){
   const figure=panel.locator('[data-version='+key+']'),c=clip[key];
   for(let i=0;i<c.frames;i++){
    await figure.locator('.timeline').evaluate((el,i)=>{el.value=i;el.dispatchEvent(new Event('input'))},i);
    const state=await page.evaluate(n=>window.__PROXY05_REVIEW__.panels[n],clip.name);
    assert.equal(state[key+'Frame'],i);assert.equal(state.playing,false);if(key==='before')beforeStepped++;else afterStepped++;
   }
   await figure.locator('[data-action=previous]').click();assert.equal(await page.evaluate(([n,k])=>window.__PROXY05_REVIEW__.panels[n][k+'Frame'],[clip.name,key]),c.frames-2);
   await figure.locator('[data-action=next]').click();assert.equal(await page.evaluate(([n,k])=>window.__PROXY05_REVIEW__.panels[n][k+'Frame'],[clip.name,key]),c.frames-1);
  }
  await panel.locator('[data-action=guides]').check();await panel.locator('[data-action=guides]').uncheck();
  if(clip.name.startsWith('attack'))for(const rate of [1,.5]){
   await panel.locator('[data-action=speed]').selectOption(String(rate));await panel.locator('[data-action=restart]').click();
   await panel.locator('[data-action=play]').click();
   await page.waitForFunction(n=>window.__PROXY05_REVIEW__.panels[n].elapsed>.12,clip.name);
   const snapshot=await page.evaluate(()=>window.__PROXY05_REVIEW__.panels),s=snapshot[clip.name];
   assert.equal(s.speed,rate);assert.equal(s.afterFrame,Math.min(clip.after.frames-1,Math.floor(s.elapsed*clip.after.fps+1e-7)));
   assert.equal(s.beforeFrame,Math.min(clip.before.frames-1,Math.floor(s.elapsed*clip.before.fps+1e-7)));
   assert(Object.entries(snapshot).filter(([n])=>n!==clip.name).every(([,other])=>!other.playing));
   // Compare the author's elapsed clock with RAF wall time, not automation latency.
   const timing=await page.evaluate(async n=>{const s=window.__PROXY05_REVIEW__.panels[n],t=s.last,e=s.elapsed;await new Promise(r=>setTimeout(r,250));return {wall:(s.last-t)/1000,clip:s.elapsed-e}},clip.name);
   assert(timing.wall>.1);assert(Math.abs(timing.clip-timing.wall*rate)<.002);
   await panel.locator('[data-action=play]').click();const held=await page.evaluate(n=>window.__PROXY05_REVIEW__.panels[n].elapsed,clip.name);
   await page.waitForTimeout(80);assert.equal(await page.evaluate(n=>window.__PROXY05_REVIEW__.panels[n].elapsed,clip.name),held);
   if(rate===1){await panel.locator('[data-action=play]').click();await page.waitForFunction(n=>!window.__PROXY05_REVIEW__.panels[n].playing,clip.name);
    const end=await page.evaluate(n=>window.__PROXY05_REVIEW__.panels[n],clip.name);
    assert.equal(end.beforeFrame,clip.before.frames-1);assert.equal(end.afterFrame,clip.after.frames-1);
   }
  }
  await panel.locator('[data-action=speed]').selectOption('1');await panel.locator('[data-action=restart]').click();
 }
 const qa=resolve('test-results/weapon-proxy05');await mkdir(qa,{recursive:true});
 await page.locator('#attack_01').screenshot({path:resolve(qa,'preview-desktop.png')});
 await page.setViewportSize({width:390,height:844});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await page.locator('#attack_01').screenshot({path:resolve(qa,'preview-mobile.png')});
 assert.deepEqual(errors,[]);assert.equal(await page.locator('.error').count(),0);
 const result={offline:true,visibleIndependentPanels:data.clips.length,beforePixelFramesStepped:beforeStepped,
  afterPixelFramesStepped:afterStepped,native1xTiming:'PASS',halfSpeedTiming:'PASS',independentPlayback:'PASS',
  frameSteppingBothVersions:'PASS',finalPoseHoldBothVersions:'PASS',mobileOverflow:false,
  sourceAndPixelHashes:'PASS',speedCurveUnits:'projected px/s; fixed camera; no mass/force inference',javascriptErrors:errors};
 await writeFile(resolve(dir,'browser-validation.json'),JSON.stringify(result,null,2)+'\n');console.log(result);
}finally{await browser.close()}
