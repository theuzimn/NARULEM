// Isolated art review only: no game server, gameplay, or player saves are used.
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {createHash} from 'node:crypto';

const dir=resolve('client/public/art-review/hero-foundation02');
const qa=resolve('test-results/hero-foundation02');
const manifest=JSON.parse(await readFile(resolve(dir,'manifest.json'),'utf8'));
const exported=JSON.parse(await readFile(resolve(dir,'export-validation.json'),'utf8'));
const previewUrl='http://127.0.0.1:5173/art-review/hero-foundation02/index.html';
const response=await fetch(previewUrl);assert.equal(response.status,200);assert((await response.text()).includes('Hero Foundation 02'));
const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
assert.equal(hash(await readFile(resolve(manifest.source))),manifest.sourceSha256);
assert.equal(exported.sourceDeformationValidation.status,'PASS');assert.equal(exported.sourceDeformationValidation.sourceSha256,manifest.sourceSha256);
assert.equal(exported.renderCount,200);assert.equal(exported.poses,80);assert.equal(exported.views,12);assert.equal(exported.details,12);assert.equal(exported.idleFrames,48);
assert(exported.paletteColors<=32);assert(exported.historicalPaletteColors<=32);assert.equal(exported.sharedPaletteAcross02,true);assert.equal(exported.recentered,false);
assert.deepEqual(exported.pixelSizes,{current:[64,80],coarse:[56,70]});assert.equal(exported.gifDurationMs,2000);
for(const [path,expected] of Object.entries(exported.assetSha256))assert.equal(hash(await readFile(resolve(dir,path))),expected,path);
for(const [name,stats] of Object.entries(exported.frameStats)){assert.equal(stats.intermediateAlphaPixels,0,name);assert.equal(stats.touchesFrameBorder,false,name);assert(stats.opaqueColorCount<=32,name)}

const browser=await chromium.launch({headless:true});
const errors=[],failedRequests=[];let poseStates=0,viewStates=0,stepped=0,pixelComparisons=0;
try{
 const page=await browser.newPage({viewport:{width:1360,height:1040}});
 page.on('pageerror',error=>errors.push(String(error)));page.on('requestfailed',request=>failedRequests.push(request.url()));
 // Same-origin HTTP permits exact canvas readback. file:// intentionally taints
 // image-backed canvases in Chromium; offline playback receives a separate check.
 await page.goto(previewUrl);await page.waitForFunction(()=>window.__HERO_FOUNDATION02_REVIEW__?.ready&&!window.__HERO_FOUNDATION02_REVIEW__.pending);
 const ready=()=>page.waitForFunction(()=>!window.__HERO_FOUNDATION02_REVIEW__.pending);
 const compareCanvas=async(id,expected)=>{const bytes=await page.locator('#'+id).evaluate(canvas=>Array.from(canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data));assert.equal(hash(Buffer.from(bytes)),expected,id);pixelComparisons++};
 await page.locator('#play').click();
 for(const base of manifest.bases){
  await page.locator('#base').selectOption(base);await ready();
  for(const view of ['front','threequarter','side','back']){
   await page.locator('#study').selectOption('neutral');await ready();await page.locator('[data-view='+view+']').click();await ready();
   assert.equal(await page.evaluate(()=>window.__HERO_FOUNDATION02_REVIEW__.view),view);
   assert.equal(await page.locator('#historical img').count(),3);assert.equal(await page.locator('#details img').count(),6);
   for(const kind of ['current','coarse']){const expected=exported.frameStats[manifest.views[base+'-'+view][kind]].pixelSha256;await compareCanvas('study-'+kind,expected);await compareCanvas('native-'+kind,expected)}viewStates++;
  }
  for(const pose of Object.keys(manifest.poseLabels)){
   await page.locator('#study').selectOption(pose);await ready();
   assert.equal(await page.locator('[data-view=side]').isVisible(),true);assert.equal(await page.locator('[data-view=back]').isVisible(),true);
   for(const view of ['front','threequarter','side','back']){await page.locator('[data-view='+view+']').click();await ready();for(const kind of ['current','coarse'])await compareCanvas('study-'+kind,exported.frameStats[manifest.poses[base+'-'+pose+'-'+view][kind]].pixelSha256);poseStates++}
  }
  for(const clip of ['idle','weight_study']){
   await page.locator('#clip').selectOption(clip);await ready();
  for(let frame=0;frame<24;frame++){
   await page.locator('#timeline').evaluate((input,value)=>{input.value=value;input.dispatchEvent(new Event('input'))},frame);
   assert.equal(await page.evaluate(()=>window.__HERO_FOUNDATION02_REVIEW__.frame),frame);assert.equal(await page.evaluate(()=>window.__HERO_FOUNDATION02_REVIEW__.playing),false);
   for(const kind of ['current','coarse'])await compareCanvas('idle-'+kind,exported.frameStats[`${clip}/${base}/${kind}/${String(frame).padStart(3,'0')}`].pixelSha256);stepped++;
  }
  }
  await page.locator('#next').click();assert.equal(await page.evaluate(()=>window.__HERO_FOUNDATION02_REVIEW__.frame),0);
  await page.locator('#previous').click();assert.equal(await page.evaluate(()=>window.__HERO_FOUNDATION02_REVIEW__.frame),23);
  for(const speed of [1,.5]){
   await page.locator('#speed').selectOption(String(speed));await page.locator('#play').click();
   const timing=await page.evaluate(async()=>{const state=window.__HERO_FOUNDATION02_REVIEW__,last=state.last,elapsed=state.elapsed;await new Promise(resolve=>setTimeout(resolve,350));return {wall:(state.last-last)/1000,elapsed:state.elapsed-elapsed,speed:state.speed}});
   assert(timing.wall>.15);assert.equal(timing.speed,speed);assert(Math.abs(timing.elapsed-timing.wall*speed)<.003);
   await page.locator('#play').click();const held=await page.evaluate(()=>window.__HERO_FOUNDATION02_REVIEW__.frame);await page.waitForTimeout(80);assert.equal(await page.evaluate(()=>window.__HERO_FOUNDATION02_REVIEW__.frame),held);
  }
 }
 await page.locator('#base').selectOption('male');await ready();await page.locator('#study').selectOption('neutral');await ready();await page.locator('[data-view=threequarter]').click();await ready();await page.locator('#speed').selectOption('1');
 await page.locator('img').evaluateAll(images=>images.forEach(image=>image.loading='eager'));await page.waitForFunction(()=>[...document.images].every(image=>image.complete&&image.naturalWidth>0));
 await mkdir(qa,{recursive:true});await page.evaluate(()=>scrollTo(0,0));await page.screenshot({path:resolve(qa,'preview-desktop.png')});await page.locator('#historical').screenshot({path:resolve(qa,'comparison-desktop.png')});
 for(const width of [390,1360]){await page.setViewportSize({width,height:950});for(const zoom of ['1','2','4']){await page.locator('#zoom').selectOption(zoom);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Overflow: '+width+'/'+zoom);for(const kind of ['current','coarse'])assert.equal(await page.locator('#study-'+kind).evaluate(canvas=>getComputedStyle(canvas).imageRendering),'pixelated')}}
 await page.setViewportSize({width:390,height:844});await page.evaluate(()=>scrollTo(0,0));await page.screenshot({path:resolve(qa,'preview-mobile.png')});
 await page.locator('#study-panels').screenshot({path:resolve(qa,'pixel-comparison-mobile.png')});
 assert.deepEqual(errors,[]);assert.deepEqual(failedRequests,[]);assert.equal(await page.locator('.error').count(),0);
 await page.goto(pathToFileURL(resolve(dir,'index.html')).href);await page.waitForFunction(()=>window.__HERO_FOUNDATION02_REVIEW__?.ready&&!window.__HERO_FOUNDATION02_REVIEW__.pending);
 await page.locator('#play').click();await page.locator('#next').click();assert.equal(await page.evaluate(()=>window.__HERO_FOUNDATION02_REVIEW__.playing),false);
 await page.locator('#base').selectOption('female');await ready();await page.locator('#study').selectOption('greatsword_load');await ready();
 await page.locator('img').evaluateAll(images=>images.forEach(image=>image.loading='eager'));await page.waitForFunction(()=>[...document.images].every(image=>image.complete&&image.naturalWidth>0));
 assert.deepEqual(errors,[]);assert.deepEqual(failedRequests,[]);
 const result={offlinePlaybackAndPoseSelection:'PASS',viewStates,poseStates,clipFramesStepped:stepped,pixelComparisons,sourceAndAssetHashes:'PASS',pixelCanvasMatchesExports:'PASS',nativeAndHalfSpeed:'PASS',pauseAndFrameStepping:'PASS',loopWrap:'PASS',fourViewsAndTenPoses:'PASS',detailsPerBase:6,nativePixelsAndThreeZooms:'PASS',desktopAnd390pxNoOverflow:'PASS',javascriptErrors:errors,failedRequests,httpPreview:response.status};
 await writeFile(resolve(dir,'browser-validation.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
}finally{await browser.close()}
