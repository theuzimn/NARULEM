import assert from 'node:assert/strict';
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {chromium,type Page} from 'playwright';
import {createServer as createViteServer} from 'vite';
import {createGameServer} from '../server/src/index.js';
import type {AnimationCatalog} from '../client/src/animation-library.js';

// Review the existing UI in a disposable world. No save, server fixture mutations or clock hook.
const output='test-results/animation-validation24-final';mkdirSync(output,{recursive:true});
const catalog=JSON.parse(readFileSync('client/public/assets/characters/animation-library/catalog.json','utf8')) as AnimationCatalog;
const run=catalog.entries.find(entry=>entry.id===catalog.featuredId)!;
const oneShot=catalog.entries.find(entry=>entry.asset&&!entry.loop)!;
const planned=catalog.entries.find(entry=>!entry.asset&&entry.status==='PLANNED')!;
assert(run?.asset&&oneShot&&planned);
process.env.NARULEM_DEV='1';
const app=await createGameServer({port:0,host:'127.0.0.1',dbPath:':memory:',dev:true});
const vite=await createViteServer({configFile:false,root:resolve('client'),server:{host:'127.0.0.1',port:0,strictPort:false,proxy:{'/ws':{target:`ws://127.0.0.1:${app.port}`,ws:true,configure(proxy){proxy.on('proxyReqWs',(outgoing,request)=>outgoing.setHeader('x-narulem-client-address',request.socket.remoteAddress??'unknown'));}}}}});
if(process.argv.includes('--review')){
 await vite.listen();const address=vite.httpServer!.address();assert(address&&typeof address==='object');
 console.log(`Isolated manual review: http://127.0.0.1:${address.port}/?renderer=canvas&audio=off (enter to close)`);
 await new Promise<void>(done=>{process.stdin.resume();process.stdin.once('data',()=>done());});
 await vite.close();await app.close();process.exit(0);
}
const browser=await chromium.launch({headless:true,args:['--disable-gpu']});
const errors:string[]=[],checks:string[]=[],captures:string[]=[],samples:unknown[]=[];
const consoleErrors:{text:string;expectedExportProbe:boolean}[]=[];let expectedExportProbe=false;
let framesInspected=0;
const data=(page:Page)=>page.locator('#animation-lab-info').innerText();
const pause=async(page:Page)=>{if(await page.locator('#animation-lab-play').textContent()==='Pausar')await page.locator('#animation-lab-play').click();};
const frame=async(page:Page,index:number,count:number)=>{
 await page.waitForFunction(({index,count})=>document.querySelector('#animation-lab-frame')?.textContent===`${index+1} / ${count}`&&document.querySelector('#animation-lab-sprite-frame')?.textContent===`${index+1} / ${count}`,{index,count});
};
const capture=async(page:Page,name:string)=>{await page.screenshot({path:`${output}/${name}.png`});captures.push(`${name}.png`);};
const inspectFrames=async(page:Page,name:string,count:number,loop:boolean)=>{
 await pause(page);await page.locator('#animation-lab-restart').click();await frame(page,0,count);
 for(let index=0;index<count;index++){
  if(index){await page.locator('#animation-lab-next').click();await frame(page,index,count);}
  framesInspected++;
 }
 samples.push({name,lastFrame:await data(page)});
 await page.locator('#animation-lab-next').click();await frame(page,loop?0:count-1,count);
 await page.locator('#animation-lab-restart').click();await frame(page,0,count);
 await page.locator('#animation-lab-prev').click();await frame(page,loop?count-1:0,count);
 await page.locator('#animation-lab-restart').click();await frame(page,0,count);
 checks.push(`${name}: ${count} assigned/requested frames, next/previous/restart, ${loop?'wrap':'clamp'}.`);
};
const speeds=async(page:Page,name:string)=>{
 for(const speed of [.5,1,2]){
  await pause(page);await page.locator('#animation-lab-restart').click();
  await page.locator(`[data-lab-speed="${speed}"]`).click();
  assert.equal(await page.locator(`[data-lab-speed="${speed}"]`).getAttribute('aria-pressed'),'true');
  await page.locator('#animation-lab-play').click();
  await page.waitForFunction(()=>!document.querySelector('#animation-lab-frame')?.textContent?.startsWith('1 /'));
  await pause(page);const before=await data(page);await page.waitForTimeout(120);
  // Render FPS is a live measurement even while animation is paused.
  const frameBefore=before.split('FPS de render')[0];assert.equal((await data(page)).split('FPS de render')[0],frameBefore);
 }
 checks.push(`${name}: play/pause and 0.5×/1×/2×; UI speed selected, browser progression observed (not wall-time precision measurement).`);
};
try{
 await vite.listen();const address=vite.httpServer!.address();assert(address&&typeof address==='object');
 const page=await browser.newPage({viewport:{width:1440,height:900}});page.setDefaultTimeout(20000);
 page.on('pageerror',error=>errors.push(error.message));
 page.on('console',message=>{if(message.type()==='error')consoleErrors.push({text:message.text(),expectedExportProbe});});
 await page.goto(`http://127.0.0.1:${address.port}/?renderer=canvas&audio=off`);
 await page.locator('#play-button').click();await page.locator('#player-name').fill('Validation24');await page.locator('#login-button').click();await page.locator('#hud').waitFor({state:'visible'});
 const player=[...app.world.players.values()][0];const original={region:player.region,weapon:player.equippedWeapon,x:player.x};
 await page.locator('#dev-panel summary').click();await page.locator('#open-animation-lab').click();
 await page.locator('#animation-lab-preset').selectOption('low');
 for(const key of ['grips','pivots','tips'])await page.locator(`[data-lab-overlay="${key}"]`).uncheck();
 await pause(page);await page.locator('#animation-lab-animation').selectOption('idle');
 await inspectFrames(page,'Beta idle',8,true);assert.match(await page.locator('#animation-lab-authored-fps').innerText(),/FPS/);
 await speeds(page,'Beta');
 await page.locator('#animation-lab-animation').selectOption('attack1');await inspectFrames(page,'Beta attack1',8,true);
 await speeds(page,'Beta attack1');await pause(page);await page.locator('#animation-lab-restart').click();await frame(page,0,8);
 assert.equal(await page.locator('#animation-lab-authored-fps').innerText(),'Variável por fase');
 await page.locator('#animation-lab-next').click();await frame(page,1,8);
 await page.locator('#animation-lab-info').scrollIntoViewIfNeeded();await capture(page,'beta-attack-desktop');
 await page.locator('[data-lab-overlay="normals"]').check();await frame(page,1,8);await page.locator('[data-lab-overlay="normals"]').uncheck();
 checks.push('Beta combat atlas and normal atlas read back; phase-duration warning replaces a misleading fixed authored FPS.');

 await page.locator('#animation-lab-source').selectOption('foundation01');
 await page.waitForFunction(()=>Reflect.get(window,'__NARULEM_METRICS__')?.foundationLoaded);
 for(const animation of ['idle','walk','run']){
  await page.locator('#animation-lab-animation').selectOption(animation);await inspectFrames(page,`Foundation ${animation}`,16,true);
 }
 await speeds(page,'Foundation');await pause(page);await page.locator('#animation-lab-restart').click();
 await frame(page,0,16);await page.locator('#animation-lab-next').click();await frame(page,1,16);
 assert.equal(await page.locator('#animation-lab-authored-fps').innerText(),'24 FPS');
 await page.locator('#animation-lab-info').scrollIntoViewIfNeeded();await capture(page,'foundation-desktop');
 // A missing export must clear measured sprite data, not preserve the previous reading.
 expectedExportProbe=true;await page.route('**/foundation01/manifest.json',route=>route.abort());await page.locator('#animation-lab-reload').click();
 await page.waitForFunction(()=>document.querySelector('#animation-lab-status')?.textContent?.includes('não pôde ser carregado'));
 assert.equal(await page.locator('#animation-lab-sprite-frame').innerText(),'Indisponível');
 assert.equal(await page.locator('#animation-lab-authored-fps').innerText(),'Indisponível');
 await page.unroute('**/foundation01/manifest.json');await page.locator('#animation-lab-reload').click();
 await page.waitForFunction(()=>Reflect.get(window,'__NARULEM_METRICS__')?.foundationLoaded);
 expectedExportProbe=false;checks.push('Missing Foundation export reports unavailable assigned frame/authored FPS; reload recovers.');

 await page.locator('#animation-lab-source').selectOption('library');
 await page.waitForFunction(()=>Reflect.get(window,'__NARULEM_METRICS__')?.libraryLoaded);
 await page.locator('#animation-lab-animation').selectOption(run.id);
 await page.waitForFunction(id=>Reflect.get(window,'__NARULEM_METRICS__')?.libraryLoaded&&Reflect.get(window,'__NARULEM_METRICS__')?.libraryId===id,run.id);
 await inspectFrames(page,run.id,run.frames,true);await speeds(page,'Library loop');
 await pause(page);await page.locator('#animation-lab-restart').click();await frame(page,0,run.frames);
 await page.locator('#animation-lab-info').scrollIntoViewIfNeeded();await capture(page,'library-desktop');
 await page.locator('#animation-lab-animation').selectOption('ART_foundation01_walk');
 await page.waitForFunction(()=>Reflect.get(window,'__NARULEM_METRICS__')?.libraryLoaded&&Reflect.get(window,'__NARULEM_METRICS__')?.libraryId==='ART_foundation01_walk');
 await inspectFrames(page,'Library grouped atlas walk',16,true);
 await page.locator('#animation-lab-animation').selectOption(oneShot.id);
 await page.waitForFunction(id=>Reflect.get(window,'__NARULEM_METRICS__')?.libraryLoaded&&Reflect.get(window,'__NARULEM_METRICS__')?.libraryId===id,oneShot.id);
 await inspectFrames(page,oneShot.id,oneShot.frames,false);await speeds(page,'Library one-shot');
 await page.locator('#animation-lab-restart').click();await page.locator('#animation-lab-play').click();
 await page.waitForFunction(()=>document.querySelector('#animation-lab-play')?.textContent==='Reproduzir');await frame(page,oneShot.frames-1,oneShot.frames);
 await page.waitForTimeout(180);await frame(page,oneShot.frames-1,oneShot.frames);
 await page.locator('#animation-lab-info').scrollIntoViewIfNeeded();await capture(page,'one-shot-desktop');
 checks.push(`One-shot ${oneShot.id} stops automatically and retains its last assigned frame.`);

 await page.locator('#animation-lab-animation').selectOption(planned.id);
 await page.waitForFunction(()=>document.querySelector('#animation-lab-frame')?.textContent==='— / —');
 assert.equal(await page.locator('#animation-lab-sprite-frame').innerText(),'Indisponível');assert.equal(await page.locator('#animation-lab-authored-fps').innerText(),'Indisponível');
 assert(await page.locator('#animation-lab-play').isDisabled());
 await page.locator('#animation-lab-info').scrollIntoViewIfNeeded();await capture(page,'planned-desktop');
 checks.push('PLANNED placeholder clears sprite/autoria telemetry, shows no substitute and disables transport.');
 await page.setViewportSize({width:390,height:844});
 await page.locator('#animation-lab-info').scrollIntoViewIfNeeded();
 assert(await page.evaluate(()=>document.documentElement.scrollWidth===innerWidth));
 assert(await page.locator('.lab-inspector').evaluate(el=>el.scrollWidth<=el.clientWidth));
 await capture(page,'planned-mobile');
 await page.locator('#animation-lab-animation').selectOption(run.id);
 await page.waitForFunction(id=>Reflect.get(window,'__NARULEM_METRICS__')?.libraryLoaded&&Reflect.get(window,'__NARULEM_METRICS__')?.libraryId===id,run.id);
 await pause(page);await page.locator('#animation-lab-restart').click();await frame(page,0,run.frames);
 await page.locator('#animation-lab-next').click();await frame(page,1,run.frames);await page.locator('#animation-lab-prev').click();await frame(page,0,run.frames);
 await page.locator('#animation-lab-info').scrollIntoViewIfNeeded();assert(await page.locator('.lab-inspector').evaluate(el=>el.scrollWidth<=el.clientWidth));await capture(page,'library-mobile');
 checks.push('390×844 viewport: no page/inspector horizontal overflow, frame controls and readback function; emulation, not a physical phone.');
 await page.locator('#animation-lab-close').click();
 assert.deepEqual({region:player.region,weapon:player.equippedWeapon,x:player.x},original);
 assert.deepEqual(errors,[]);assert.deepEqual(consoleErrors.filter(entry=>!entry.expectedExportProbe),[]);checks.push('No browser page errors; player region/equipment/x preserved without server fixture mutations.');
 writeFileSync(`${output}/browser-results.json`,JSON.stringify({date:new Date().toISOString(),status:'passed',renderer:'Chromium headless Canvas, software',isolatedSave:':memory:',framesInspected,run:run.id,oneShot:oneShot.id,checks,samples,captures,errors,consoleErrors},null,2));
 console.log(JSON.stringify({status:'passed',framesInspected,checks,captures}));
}catch(error){writeFileSync(`${output}/browser-errors.json`,JSON.stringify({date:new Date().toISOString(),errors,checks,error:String(error)},null,2));throw error;}
finally{await browser.close();await vite.close();await app.close();}
