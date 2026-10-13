import assert from 'node:assert/strict';
import {existsSync,mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {chromium,type Page} from 'playwright';
import {createServer as createViteServer} from 'vite';
import {createGameServer} from '../server/src/index.js';
import type {AnimationCatalog} from '../client/src/animation-library.js';

const output='test-results/motion-v2-lab';mkdirSync(output,{recursive:true});
const catalog=JSON.parse(readFileSync('client/public/assets/characters/animation-library/catalog.json','utf8')) as AnimationCatalog;
assert(catalog.entries.length>100);
const run=catalog.entries.find(entry=>entry.id===(catalog.featuredId||'ART_run_intense_v2'));assert(run?.asset,'Exporte e sincronize ART_run_intense_v2 antes do teste.');
const planned=catalog.entries.find(entry=>entry.status==='PLANNED'&&!entry.asset)!;assert(planned);
const oneShot=catalog.entries.find(entry=>entry.asset&&entry.asset.manifest.includes('/motion-v2/')&&!entry.loop);
process.env.NARULEM_DEV='1';
const app=await createGameServer({port:0,host:'127.0.0.1',dbPath:':memory:',dev:true});
const vite=await createViteServer({configFile:false,root:resolve('client'),server:{host:'127.0.0.1',port:0,strictPort:false,proxy:{'/ws':{target:`ws://127.0.0.1:${app.port}`,ws:true,configure(proxy){proxy.on('proxyReqWs',(outgoing,request)=>outgoing.setHeader('x-narulem-client-address',request.socket.remoteAddress??'unknown'));}}}}});
const browser=await chromium.launch({headless:true,args:['--disable-gpu']});
const errors:string[]=[],checks:string[]=[],captures:string[]=[];
const metrics=(page:Page)=>page.evaluate(()=>Reflect.get(window,'__NARULEM_METRICS__'));
const capture=async(page:Page,name:string)=>{await page.screenshot({path:`${output}/${name}.png`});captures.push(`${name}.png`);};
const loaded=(page:Page,id:string)=>page.waitForFunction(expected=>{const m=Reflect.get(window,'__NARULEM_METRICS__');return m?.libraryLoaded&&m.libraryId===expected;},id);
const frame=(page:Page,index:number,count:number)=>page.waitForFunction(({index,count})=>document.querySelector('#animation-lab-frame')?.textContent===`${index+1} / ${count}`,{index,count});
try{
 await vite.listen();const address=vite.httpServer!.address();assert(address&&typeof address==='object');
 const page=await browser.newPage({viewport:{width:1440,height:900}});page.on('pageerror',error=>errors.push(error.message));
 let artRequests=0;page.on('request',request=>{if(/\/characters\/(?:motion-v2|motion-v3|foundation01|animation-library)\//.test(request.url()))artRequests++;});
 await page.goto(`http://127.0.0.1:${address.port}/?renderer=canvas&audio=off`);
 await page.locator('#play-button').click();await page.locator('#player-name').fill('MotionLibraryQA');await page.locator('#login-button').click();await page.locator('#hud').waitFor({state:'visible'});
 const player=[...app.world.players.values()][0];player.invulnerableUntil=app.world.now+600000;const original={region:player.region,x:player.x,weapon:player.equippedWeapon};
 assert.equal(artRequests,0);checks.push('Normal gameplay boot does not request the optional art catalog or exports.');
 await page.locator('#dev-panel summary').click();await page.locator('#open-animation-lab').click();assert.equal(await page.locator('#animation-lab-animation option').count(),51);
 await page.route('**/animation-library/catalog.json',route=>route.abort());await page.locator('#animation-lab-source').selectOption('library');
 await page.waitForFunction(()=>document.querySelector('#animation-lab-library-count')?.textContent?.includes('fetch'));
 await page.unroute('**/animation-library/catalog.json');
 await page.route('**'+run.asset!.manifest,route=>route.abort());
 await page.locator('#animation-lab-reload').click();await page.waitForFunction(()=>document.querySelector('#animation-lab-status')?.textContent?.includes('não pôde ser carregado'));
 assert.equal((await metrics(page)).libraryLoaded,false);await page.unroute('**'+run.asset!.manifest);
 await page.locator('#animation-lab-reload').click();await loaded(page,run.id);
 assert.equal(await page.locator('#animation-lab-animation option').count(),catalog.entries.length);
 assert.equal((await metrics(page)).librarySpriteCount,3);checks.push('Catalog and export failures recover through Reload; new run uses three phase-matched bodies.');
 await page.locator('#animation-lab-play').click();await page.locator('#animation-lab-restart').click();await frame(page,0,run.frames);
 for(let index=1;index<run.frames;index++){await page.locator('#animation-lab-next').click();await frame(page,index,run.frames);}
 await page.locator('#animation-lab-next').click();await frame(page,0,run.frames);await page.locator('#animation-lab-prev').click();await frame(page,run.frames-1,run.frames);
 await page.locator('[data-lab-overlay="pivots"]').uncheck();await page.locator('[data-lab-overlay="grips"]').uncheck();await page.locator('#animation-lab-restart').click();await capture(page,'run-three-way');
 await page.locator('#animation-lab-direction').selectOption('-1');await capture(page,'run-three-way-left');await page.locator('#animation-lab-direction').selectOption('1');
 await page.locator('[data-lab-overlay="pivots"]').check();await page.locator('[data-lab-overlay="grips"]').check();await capture(page,'run-projected-joints');
 for(const speed of [.25,.5,1,2]){await page.locator(`[data-lab-speed="${speed}"]`).click();assert.equal(await page.locator(`[data-lab-speed="${speed}"]`).getAttribute('aria-pressed'),'true');await page.locator('#animation-lab-play').click();await page.waitForFunction(()=>Reflect.get(window,'__NARULEM_METRICS__')?.labFrame>0);await page.locator('#animation-lab-play').click();await page.locator('#animation-lab-restart').click();}
 checks.push('All run frames, loop wrap, mirror, projected joints, pause/restart and 0.25×/0.5×/1×/2× work.');
 for(const animation of ['idle','walk','run']){const id=`ART_foundation01_${animation}`;await page.locator('#animation-lab-animation').selectOption(id);await loaded(page,id);await frame(page,0,16);await page.locator('#animation-lab-next').click();await frame(page,1,16);assert.equal((await metrics(page)).librarySpriteCount,1);}
 checks.push('All three Foundation references use their original grouped atlas rows and projected joints.');
 await page.locator('#animation-lab-animation').selectOption(planned.id);await page.waitForFunction(()=>Reflect.get(window,'__NARULEM_METRICS__')?.libraryLoaded===false);assert(await page.locator('#animation-lab-play').isDisabled());assert.equal(await page.locator('#animation-lab-frame').textContent(),'— / —');await capture(page,'planned-entry');
 for(const category of catalog.categories){await page.locator('#animation-lab-category').selectOption(category);const ids=await page.locator('#animation-lab-animation option').evaluateAll(options=>options.map(option=>(option as HTMLOptionElement).value));assert.deepEqual(ids,catalog.entries.filter(entry=>entry.category===category).map(entry=>entry.id));}
 await page.locator('#animation-lab-category').selectOption('');await page.locator('#animation-lab-status-filter').selectOption('APPROVED');assert.equal(await page.locator('#animation-lab-animation option').count(),catalog.entries.filter(entry=>entry.status==='APPROVED').length);assert.equal((await metrics(page)).libraryLoaded,false);
 await page.locator('#animation-lab-status-filter').selectOption('PLANNED');assert((await page.locator('#animation-lab-animation option').allTextContents()).every(text=>text.includes('PLANNED')));await page.locator('#animation-lab-status-filter').selectOption('');
 checks.push('Every category and status filter matches the catalog; planned and empty results show no substitute sprite or playback.');
 // Hold the real manifest request to verify that a stale load cannot replace a planned selection.
 let release!:()=>void;const gate=new Promise<void>(resolve=>{release=resolve;});let requested!:()=>void;const requestSeen=new Promise<void>(resolve=>{requested=resolve;});let didContinue!:()=>void;const continued=new Promise<void>(resolve=>{didContinue=resolve;});
 await page.locator('#animation-lab-animation').selectOption(run.id);await loaded(page,run.id);
 await page.route('**'+run.asset!.manifest,async route=>{requested();await gate;await route.continue();didContinue();});await page.locator('#animation-lab-reload').click();await requestSeen;
 await page.locator('#animation-lab-animation').selectOption(planned.id);release();await continued;await page.unroute('**'+run.asset!.manifest);
 await page.waitForFunction(()=>document.querySelector('#animation-lab-status')?.textContent?.includes('Sem export'));assert.equal((await metrics(page)).libraryLoaded,false);
 await page.locator('#animation-lab-animation').selectOption(run.id);await loaded(page,run.id);checks.push('Changing selection during an in-flight export ignores the stale preview and allows the next selection.');
 if(oneShot){
  await page.locator('#animation-lab-animation').selectOption(oneShot.id);await loaded(page,oneShot.id);await page.locator('[data-lab-speed="2"]').click();await page.locator('#animation-lab-restart').click();
  if(await page.locator('#animation-lab-play').textContent()==='Reproduzir')await page.locator('#animation-lab-play').click();
  await frame(page,oneShot.frames-1,oneShot.frames);await page.waitForFunction(()=>document.querySelector('#animation-lab-play')?.textContent==='Reproduzir');
  await page.locator('#animation-lab-next').click();await frame(page,oneShot.frames-1,oneShot.frames);await page.locator('#animation-lab-restart').click();await frame(page,0,oneShot.frames);await page.locator('#animation-lab-prev').click();await frame(page,0,oneShot.frames);await capture(page,'one-shot');checks.push(`One-shot ${oneShot.id} holds its last frame, stops playback and clamps frame stepping at both ends.`);
 }
 await page.locator('#animation-lab-animation').selectOption(run.id);await loaded(page,run.id);await page.locator('#animation-lab-compare').uncheck();await page.waitForFunction(()=>Reflect.get(window,'__NARULEM_METRICS__')?.librarySpriteCount===1);await capture(page,'run-candidate-only');await page.locator('#animation-lab-compare').check();
 await page.setViewportSize({width:390,height:844});await page.waitForFunction(()=>document.documentElement.scrollWidth===innerWidth);await capture(page,'lab-portrait');await page.setViewportSize({width:844,height:390});await capture(page,'lab-landscape');await page.setViewportSize({width:1440,height:900});
 await page.locator('#animation-lab-source').selectOption('foundation01');await page.waitForFunction(()=>Reflect.get(window,'__NARULEM_METRICS__')?.foundationLoaded===true);assert.equal(await page.locator('#animation-lab-animation option').count(),3);
 await page.locator('#animation-lab-source').selectOption('beta4');assert.equal(await page.locator('#animation-lab-animation option').count(),51);assert(await page.locator('#animation-lab-weapon').isEnabled());await page.locator('#animation-lab-animation').selectOption('attack1');await page.locator('#animation-lab-next').click();await frame(page,1,8);
 await page.locator('#animation-lab-close').click();await page.waitForFunction(()=>Reflect.get(window,'__NARULEM_METRICS__')?.lab===false);assert.deepEqual({region:player.region,x:player.x,weapon:player.equippedWeapon},original);
 checks.push('Legacy Beta 51 tracks and Foundation 3 tracks remain available; review changes no real position, equipment, region or saves.');
 for(const gallery of ['test-results/art-motion-v2/index.html','test-results/art-motion-v3/index.html'].map(path=>resolve(path))){
 if(existsSync(gallery)){
  await page.goto(pathToFileURL(gallery).href);await page.locator('#frame').waitFor();
  const ids=await page.locator('#clip option').evaluateAll(options=>options.map(option=>(option as HTMLOptionElement).value));assert(ids.every(id=>catalog.entries.some(entry=>entry.id===id)));
  for(const id of ids){
   await page.locator('#clip').selectOption(id);await page.locator('#play').click();await page.locator('#restart').click();await page.waitForFunction(()=>document.querySelector('#frame')?.textContent?.startsWith('1 / '));
   await page.locator('#next').click();await page.waitForFunction(()=>document.querySelector('#frame')?.textContent?.startsWith('2 / '));await page.locator('#prev').click();await page.waitForFunction(()=>document.querySelector('#frame')?.textContent?.startsWith('1 / '));
   const last=Number(await page.locator('#scrub').getAttribute('max'));await page.locator('#scrub').fill(String(last));await page.waitForFunction(expected=>document.querySelector('#frame')?.textContent===`${expected+1} / ${expected+1}`,last);
   for(const speed of ['0.5','1']){await page.locator(`[data-speed="${speed}"]`).click();assert.equal(await page.locator(`[data-speed="${speed}"]`).getAttribute('aria-pressed'),'true');}
   await page.waitForFunction(()=>Array.from(document.images).every(image=>image.complete&&image.naturalWidth>0));
   for(const href of await page.locator('#links a').evaluateAll(links=>links.map(link=>(link as HTMLAnchorElement).href)))assert(existsSync(fileURLToPath(href)),`Missing gallery link: ${href}`);
   if(await page.locator('#compare').isEnabled()){await page.locator('#compare').uncheck();await page.locator('#compare').check();}
   await page.locator('#guides').check();await page.locator('#mirror').check();assert.equal(await page.locator('#error').textContent(),'');
  }
  await capture(page,gallery.includes('motion-v3')?'heroic-gallery':'offline-gallery');checks.push(`Offline gallery: ${ids.length} clips, frame stepping, scrub, 1×/0.5×, comparison/guides/mirror and every linked artifact/image checked.`);
 }
 }
 await page.goto(`http://127.0.0.1:${address.port}/art-review/motion-v3/index.html`);
 await page.waitForFunction(()=>document.querySelector('#frame')?.textContent?.includes('/ 16'));
 assert.equal(await page.locator('#error').textContent(),'');
 await capture(page,'heroic-web-preview');
 assert.deepEqual(errors,[]);
 writeFileSync(`${output}/browser-results.json`,JSON.stringify({date:new Date().toISOString(),status:'passed',renderer:'Canvas headless',isolatedSave:':memory:',catalogEntries:catalog.entries.length,oneShot:oneShot?.id||'not-yet-exported',checks,captures,errors},null,2));console.log(`PASS Animation Library: ${catalog.entries.length} entries, real run/three-way comparison, Foundation references, loading/retry, filters and isolation. One-shot: ${oneShot?.id||'not yet exported'}.`);
}catch(error){writeFileSync(`${output}/browser-errors.json`,JSON.stringify({date:new Date().toISOString(),errors,error:String(error)},null,2));throw error;}
finally{await browser.close();await vite.close();await app.close();}
