import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {chromium,type Page} from 'playwright';
import {createServer as createViteServer} from 'vite';
import {createGameServer} from '../server/src/index.js';

// Art-only review against the current source, with an isolated in-memory world.
const output='test-results/foundation01';mkdirSync(output,{recursive:true});
process.env.NARULEM_DEV='1';
const app=await createGameServer({port:0,host:'127.0.0.1',dbPath:':memory:',dev:true});
const vite=await createViteServer({configFile:false,root:resolve('client'),server:{host:'127.0.0.1',port:0,strictPort:false,proxy:{'/ws':{target:`ws://127.0.0.1:${app.port}`,ws:true,configure(proxy){proxy.on('proxyReqWs',(outgoing,request)=>outgoing.setHeader('x-narulem-client-address',request.socket.remoteAddress??'unknown'));}}}}});
const browser=await chromium.launch({headless:true,args:['--disable-gpu']});
const errors:string[]=[],captures:string[]=[],checks:string[]=[];
const metrics=(page:Page)=>page.evaluate(()=>Reflect.get(window,'__NARULEM_METRICS__'));
const frame=async(page:Page,index:number)=>page.waitForFunction(expected=>document.querySelector('#animation-lab-frame')?.textContent===`${expected+1} / 16`,index);
const capture=async(page:Page,name:string)=>{await page.screenshot({path:`${output}/${name}.png`});captures.push(`${name}.png`);};
try{
 await vite.listen();
 const address=vite.httpServer!.address();assert(address&&typeof address==='object');
 const page=await browser.newPage({viewport:{width:1440,height:900}});
 page.on('pageerror',error=>errors.push(error.message));
 let foundationRequests=0;page.on('request',request=>{if(request.url().includes('/foundation01/'))foundationRequests++;});
 await page.goto(`http://127.0.0.1:${address.port}/?renderer=canvas&audio=off`);
 await page.locator('#play-button').click();await page.locator('#player-name').fill('FoundationQA');await page.locator('#login-button').click();await page.locator('#hud').waitFor({state:'visible'});
 const player=[...app.world.players.values()][0];player.invulnerableUntil=app.world.now+600000;
 const original={region:player.region,weapon:player.equippedWeapon,x:player.x};
 assert.equal(foundationRequests,0);checks.push('Foundation assets are absent from the normal game boot.');
 await page.locator('#dev-panel summary').click();await page.locator('#open-animation-lab').click();
 assert.equal(await page.locator('#animation-lab-animation option').count(),51);
 await page.route('**/foundation01/manifest.json',route=>route.abort());
 await page.locator('#animation-lab-source').selectOption('foundation01');
 await page.waitForFunction(()=>document.querySelector('#animation-lab-status')?.textContent?.includes('não pôde ser carregado'));
 assert.equal(await page.locator('#play-button').isVisible(),false);assert.equal(await page.locator('#animation-lab').isVisible(),true);
 await page.unroute('**/foundation01/manifest.json');await page.locator('#animation-lab-reload').click();
 await page.waitForFunction(()=>Reflect.get(window,'__NARULEM_METRICS__')?.foundationLoaded===true);
 checks.push('Missing export reports a recoverable lab error; reloading loads the real atlas without reopening boot/menu.');
 assert.equal(await page.locator('#animation-lab-animation option').count(),3);
 for(const id of ['weapon','stance','light'])assert(await page.locator(`#animation-lab-${id}`).isDisabled());
 for(const key of ['hitboxes','hurtboxes','tips','trails','normals'])assert(await page.locator(`[data-lab-overlay="${key}"]`).isDisabled());
 await page.locator('#animation-lab-play').click();await page.locator('#animation-lab-restart').click();await frame(page,0);
 await page.locator('#animation-lab-prev').click();await frame(page,15);await page.locator('#animation-lab-next').click();await frame(page,0);
 for(const animation of ['idle','walk','run']){
  await page.locator('#animation-lab-animation').selectOption(animation);await frame(page,0);
  for(let index=1;index<16;index++){await page.locator('#animation-lab-next').click();await frame(page,index);}
  await page.locator('#animation-lab-restart').click();await frame(page,0);
  for(const direction of ['1','-1']){
   await page.locator('#animation-lab-direction').selectOption(direction);
   await page.locator('[data-lab-overlay="pivots"]').uncheck();await page.locator('[data-lab-overlay="grips"]').uncheck();
   await capture(page,`${animation}-${direction==='1'?'right':'left'}-comparison`);
  }
 }
 checks.push('Idle/walk/run expose all 16 frames; previous/next wrap, restart and both directions work.');
 await page.locator('#animation-lab-direction').selectOption('1');await page.locator('[data-lab-overlay="pivots"]').check();await page.locator('[data-lab-overlay="grips"]').check();await capture(page,'run-rig-guides');
 for(const speed of [.25,.5,1,2]){
  await page.locator(`[data-lab-speed="${speed}"]`).click();assert.equal(await page.locator(`[data-lab-speed="${speed}"]`).getAttribute('aria-pressed'),'true');
  const before=(await metrics(page)).labFrame;await page.locator('#animation-lab-play').click();
  await page.waitForFunction(previous=>Reflect.get(window,'__NARULEM_METRICS__')?.labFrame!==previous,before);
  await page.locator('#animation-lab-play').click();
 }
 checks.push('Projected rig/hand overlays and all four playback speed controls work.');
 await page.locator('#animation-lab-compare').uncheck();await page.waitForFunction(()=>Reflect.get(window,'__NARULEM_METRICS__')?.labComparison===false);await capture(page,'foundation-only');
 await page.locator('#animation-lab-compare').check();
 await page.setViewportSize({width:390,height:844});await page.waitForFunction(()=>document.documentElement.scrollWidth===innerWidth);await capture(page,'lab-portrait');
 await page.setViewportSize({width:844,height:390});await page.waitForFunction(()=>document.documentElement.scrollWidth===innerWidth);await capture(page,'lab-landscape');
 await page.setViewportSize({width:1440,height:900});await page.locator('#animation-lab-source').selectOption('beta4');
 assert.equal(await page.locator('#animation-lab-animation option').count(),51);assert.equal(await page.locator('#animation-lab-weapon').isEnabled(),true);
 await page.locator('#animation-lab-animation').selectOption('attack1');await page.locator('#animation-lab-restart').click();await page.locator('#animation-lab-next').click();
 await page.waitForFunction(()=>document.querySelector('#animation-lab-frame')?.textContent==='2 / 8');
 await page.locator('#animation-lab-close').click();await page.waitForFunction(()=>Reflect.get(window,'__NARULEM_METRICS__')?.lab===false);
 assert.equal(player.region,original.region);assert.equal(player.equippedWeapon,original.weapon);assert.equal(player.x,original.x);
 checks.push('Comparison toggle, narrow layouts, legacy 51-animation review and closing preserve real player position/equipment/region.');
 assert.deepEqual(errors,[]);
 writeFileSync(`${output}/browser-results.json`,JSON.stringify({date:new Date().toISOString(),status:'passed',renderer:'Canvas headless',isolatedSave:':memory:',checks,captures,errors},null,2));
 console.log('PASS Foundation 01 lab: lazy load/recovery, 3 × 16 frames, comparison, rig guides, transport, legacy mode and state isolation.');
}catch(error){writeFileSync(`${output}/browser-errors.json`,JSON.stringify({date:new Date().toISOString(),errors,error:String(error)},null,2));throw error;}
finally{await browser.close();await vite.close();await app.close();}
