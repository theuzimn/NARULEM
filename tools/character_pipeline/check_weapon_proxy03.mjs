// Only the offline pilot. No game, server or saves are opened.
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
const dir=resolve('client/public/art-review/weapon-proxy03');
const data=JSON.parse(await readFile(resolve(dir,'manifest.json'),'utf8'));
const validation=JSON.parse(await readFile(resolve(dir,'validation.json'),'utf8'));
assert.equal(data.clips.length,5);assert.equal(validation.frames,184);
assert.equal(createHash('sha256').update(await readFile(validation.source)).digest('hex'),validation.sourceSha256);
for(const c of data.clips){
  assert.equal(createHash('sha256').update(await readFile(resolve(dir,c.name+'.png'))).digest('hex'),validation.pixelAtlasSha256[c.name]);
  if(c.name.startsWith('attack')){
    assert(c.metrics.after.handVsChestHorizontalPx>c.metrics.before.handVsChestHorizontalPx);
    assert(c.metrics.durationAfterS>c.metrics.durationBeforeS);
  }
}
const browser=await chromium.launch({headless:true});
const errors=[];let stepped=0;
try{
  const page=await browser.newPage({viewport:{width:1200,height:1000}});
  page.on('pageerror',e=>errors.push(String(e)));
  await page.goto(pathToFileURL(resolve(dir,'index.html')).href);
  await page.waitForFunction(()=>window.__PROXY03__&&[...images.values()].every(i=>i.complete&&i.naturalWidth>0));
  for(const c of data.clips){
    await page.locator('#clip').selectOption(c.name);
    await page.locator('#mode').selectOption('phase');
    for(let i=0;i<c.after.frames;i++){
      const value=Math.min(1000,Math.ceil((i+.1)/c.after.frames*1000));
      await page.locator('#frame').evaluate((el,v)=>{el.value=v;el.dispatchEvent(new Event('input'))},String(value));
      await page.waitForFunction(i=>window.__PROXY03__.after===i,i);stepped++;
    }
  }
  await page.locator('#clip').selectOption('attack_03');
  await page.locator('#mode').selectOption('native');
  for(const speed of ['1','.5']){
    await page.locator('#speed').selectOption(speed);await page.locator('#restart').click();
    await page.waitForFunction(()=>window.__PROXY03__.elapsed>1.05&&window.__PROXY03__.elapsed<1.5);
    const mid=await page.evaluate(()=>window.__PROXY03__);assert.equal(mid.before,15);assert(mid.after<43);
    await page.waitForFunction(()=>window.__PROXY03__.elapsed>1.8&&!window.__PROXY03__.playing);
    assert.equal((await page.evaluate(()=>window.__PROXY03__)).after,43);
  }
  await page.locator('#mode').selectOption('phase');await page.locator('#trails').check();
  await page.locator('#frame').evaluate(el=>{el.value='550';el.dispatchEvent(new Event('input'))});
  const i=(await page.evaluate(()=>window.__PROXY03__)).after;await page.locator('#next').click();
  assert.equal((await page.evaluate(()=>window.__PROXY03__)).after,i+1);await page.locator('#prev').click();
  assert.equal((await page.evaluate(()=>window.__PROXY03__)).after,i);
  const qa=resolve('test-results/weapon-proxy03');await mkdir(qa,{recursive:true});
  await page.screenshot({path:resolve(qa,'gallery-desktop.png'),fullPage:true});
  await page.setViewportSize({width:390,height:844});
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  await page.screenshot({path:resolve(qa,'gallery-mobile.png'),fullPage:true});
  assert.equal(await page.locator('#error').textContent(),'');assert.deepEqual(errors,[]);
  const report={offline:true,clips:5,pixelFramesStepped:stepped,sourceAndPixelHashes:'PASS',nativeTiming:'PASS',phaseMode:'PASS',finalPoseHold:'PASS',controls:'PASS',mobileOverflow:false,javascriptErrors:errors};
  await writeFile(resolve(dir,'browser-validation.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report));
}finally{await browser.close()}
