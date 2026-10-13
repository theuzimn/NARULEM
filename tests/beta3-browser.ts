import { chromium, type Page } from 'playwright';
import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';
import { createGameServer } from '../server/src/index.js';
import { ELYRA_POINTS } from '../shared/world.js';
import { addItem } from '../server/src/inventory.js';

const dir='test-results/beta4/elyra-regression';mkdirSync(dir,{recursive:true});
const app=await createGameServer({port:0,host:'127.0.0.1',dbPath:':memory:',dev:false});
const browser=await chromium.launch({headless:true,args:['--disable-gpu']});
const issues:string[]=[],url=`http://127.0.0.1:${app.port}/?renderer=canvas&audio=off`;
const watch=(p:Page)=>{p.on('pageerror',e=>issues.push(e.message));p.on('console',e=>{if(e.type()==='error')issues.push(e.text());});p.on('response',r=>{if(r.status()>=400)issues.push(`${r.status()} ${r.url()}`);});};
async function until(predicate:()=>boolean,label:string){const end=Date.now()+6000;while(!predicate()){if(Date.now()>end)throw new Error(label);await new Promise(r=>setTimeout(r,30));}}
async function login(p:Page,name:string,at=url){watch(p);await p.goto(at);await p.locator('#play-button').click();await p.locator('#player-name').fill(name);await p.locator('#login-button').click();await p.locator('#hud').waitFor({state:'visible'});}
const capture=async(p:Page,name:string)=>{await p.screenshot({path:`${dir}/${name}.png`});};
try{
 const p=await browser.newPage({viewport:{width:1440,height:900}});await login(p,'ElyraQA');
 const me=[...app.world.players.values()][0];me.invulnerableUntil=0;
 for(const e of app.world.enemies.values()){e.staggerUntil=app.world.now+180000;e.state='stagger';}
 await p.waitForTimeout(700);await capture(p,'idle');
 await p.waitForFunction(()=>Reflect.get(window,'__NARULEM_METRICS__')?.animation==='idleLook',null,{timeout:15000});await capture(p,'idle-long-look');
 await p.waitForFunction(()=>Reflect.get(window,'__NARULEM_METRICS__')?.animation==='idleRest',null,{timeout:15000});await capture(p,'idle-long-rest');
 await p.keyboard.down('KeyD');await p.waitForTimeout(200);await p.keyboard.up('KeyD');await p.waitForTimeout(300);
 const animation=await p.evaluate(()=>Reflect.get(window,'__NARULEM_METRICS__')?.animation);assert.notEqual(animation,'idleRest');
 console.log('PASS natural long-idle chain, rest and reset through real keyboard movement.');
 await p.keyboard.press('KeyM');await p.locator('#world-atlas-svg').waitFor({state:'visible'});
 assert.equal(await p.locator('#atlas-region-select option').count(),12);await capture(p,'world-atlas');
 await p.locator('#atlas-region-select').selectOption('solvar');assert.match(await p.locator('#atlas-detail').innerText(),/PLANEJADO/);assert.equal(me.region,'village');
 await p.keyboard.press('Escape');
 app.world.teleport(me,'forest',1530);await p.waitForTimeout(400);await p.keyboard.press('KeyE');await until(()=>me.region==='elyra','portal to Elyra');
 assert(me.discoveredRegions.includes('elyra'));await p.waitForTimeout(1200);await capture(p,'elyra-arrival');
 const touch=async(point:{x:number;y:number})=>{me.x=point.x;me.y=point.y;me.vx=me.vy=0;me.grounded=true;await p.waitForTimeout(420);await p.keyboard.press('KeyE');await p.waitForTimeout(420);};
 await touch(ELYRA_POINTS.warden);assert.equal(me.elyraQuest.status,'ACTIVE');await p.locator('#dialogue-panel').waitFor({state:'visible'});await capture(p,'elyra-warden');await p.keyboard.press('KeyE');
 for(const totem of ELYRA_POINTS.totems)await touch(totem);
 assert.equal(me.elyraQuest.totems.length,3);
 await touch(ELYRA_POINTS.secret);assert(me.elyraSecretFound);await capture(p,'elyra-canopy-secret');await p.keyboard.press('KeyE');
 app.world.environment.force('elyra','clear',app.world.now);await touch(ELYRA_POINTS.flower);assert.equal(me.elyraQuest.flowerCollected,false);
 app.world.environment.force('elyra','rain',app.world.now);await touch(ELYRA_POINTS.flower);assert(me.elyraQuest.flowerCollected);
 await p.waitForTimeout(1500);await capture(p,'elyra-rain');
 app.world.environment.force('elyra','mist',app.world.now);await p.waitForTimeout(1800);await capture(p,'elyra-mist');
 await p.keyboard.press('KeyM');await p.locator('#atlas-local-mode').click();await capture(p,'elyra-local-map');
 assert.match(await p.locator('#local-map-points').innerText(),/Ninho do Primeiro Orvalho/);await p.keyboard.press('Escape');
 addItem(me.inventory,'hammer_ancient',1);addItem(me.inventory,'shovel_vale',1);addItem(me.inventory,'pickaxe_vale',1);
 await p.waitForTimeout(300);await p.keyboard.press('KeyI');await p.locator('[data-item-id="hammer_ancient"]').click();await p.locator('[data-equip="hammer_ancient"]').click();await until(()=>me.equippedWeapon==='hammer_ancient','hammer equip');await capture(p,'inventory');await p.keyboard.press('Tab');
 app.world.teleport(me,'elyra',3020);const elite=app.world.enemies.get('elderbloom-1')!;elite.x=3100;elite.staggerUntil=app.world.now+60000;elite.state='stagger';await p.waitForTimeout(900);await capture(p,'elyra-elite');
 for(let i=0;i<50&&elite.hp>0;i++){
  me.stamina=100;me.x=elite.x-62;me.vx=0;await p.waitForTimeout(100);await p.mouse.click(1220,675);
  await until(()=>me.attack!==null,'real elite attack starts');
  if(i===0){await p.waitForTimeout(250);await capture(p,'elyra-heavy-attack');}
  await until(()=>me.attack===null,'elite attack recovery');
 }
 assert.equal(elite.hp,0,'real attacks defeat full-health elite');assert(me.elyraQuest.eliteDefeated);assert.equal(me.elyraQuest.status,'OBJECTIVE_COMPLETE');
 await touch(ELYRA_POINTS.warden);assert.equal(me.elyraQuest.status,'COMPLETED');await p.keyboard.press('KeyE');
 const id=me.id;await p.reload();await p.locator('#continue-button').click();await p.locator('#hud').waitFor({state:'visible'});await until(()=>app.world.players.has(id),'reconnect');assert.equal(app.world.players.get(id)!.elyraQuest.status,'COMPLETED');
 console.log('PASS Elyra: portal, NPC, three totems, elevated secret, weather-gated flower, full-health elite by real input, quest reward and reconnect.');
 await p.close();
 const mobile=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1}),m=await mobile.newPage();await login(m,'ElyraTouch');
 const mobilePlayer=[...app.world.players.values()].find(p=>p.name==='ElyraTouch')!;app.world.teleport(mobilePlayer,'elyra',1750);mobilePlayer.invulnerableUntil=0;
 await m.waitForTimeout(1000);await capture(m,'mobile-portrait');await m.locator('#quest-collapse').tap();assert.equal(await m.locator('#quest-collapse').getAttribute('aria-expanded'),'true');await m.locator('#quest-collapse').tap();
 await m.locator('#map-toggle').tap();await m.locator('#atlas-region-select').selectOption('elyra');await capture(m,'mobile-map');assert.equal(await m.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 await m.locator('[data-close="menu-modal"]').tap();await m.setViewportSize({width:844,height:390});await m.waitForTimeout(600);await capture(m,'mobile-landscape');
 for(const button of await m.locator('#touch-controls button').all()){const box=await button.boundingBox();assert(box&&box.width>=44&&box.height>=44&&box.x>=0&&box.y>=0&&box.x+box.width<=846&&box.y+box.height<=392);}
 await m.close();await mobile.close();
 const previous=process.env.NARULEM_DEV;process.env.NARULEM_DEV='1';const lab=await createGameServer({port:0,host:'127.0.0.1',dbPath:':memory:',dev:true});
 try{
  const d=await browser.newPage({viewport:{width:1440,height:900}});await login(d,'AnimLab',`http://127.0.0.1:${lab.port}/?renderer=canvas&audio=off`);await d.locator('#dev-panel summary').click();
  await d.locator('[data-dev="teleport"][data-region="elyra"]').click();await d.locator('#lab-weather').selectOption('wind');await d.locator('#lab-weather-apply').click();await d.locator('#lab-animation').selectOption('idleRest');
  await until(()=>lab.world.environment.current('elyra',lab.world.now).kind==='wind','authorized DEV weather');await d.waitForFunction(()=>Reflect.get(window,'__NARULEM_METRICS__')?.animation==='idleRest');await capture(d,'dev-weather-animation');
  const labPlayer=[...lab.world.players.values()][0];lab.world.teleport(labPlayer,'elyra',1560);
  for(const enemy of lab.world.enemies.values()){enemy.staggerUntil=lab.world.now+60000;enemy.state='stagger';}
  await d.waitForTimeout(800);
  for(const [weapon,animation]of [['pickaxe_vale','mine'],['shovel_vale','dig'],['spear_vale','stanceSpear'],['daggers_vale','stanceDaggers']] as const){
   await d.locator('#lab-weapon').selectOption(weapon);await d.locator('#lab-equip').click();await until(()=>[...lab.world.players.values()][0].equippedWeapon===weapon,'lab equips pose weapon');
   await d.locator('#lab-animation').selectOption(animation);await d.locator('#dev-panel summary').click();await d.waitForTimeout(120);await capture(d,`preview-${animation}`);await d.locator('#dev-panel summary').click();
  }
  await d.close();
 }finally{await lab.close();if(previous===undefined)delete process.env.NARULEM_DEV;else process.env.NARULEM_DEV=previous;}
 assert.deepEqual(issues,[],'no errors or missing assets');writeFileSync(`${dir}/browser-results.json`,JSON.stringify({date:new Date().toISOString(),version:'0.4.0',suite:'Elyra / Beta 0.3 regression',checks:['natural AFK chain','12-region atlas','real region portal','quest and elevated secret','weather-gated flora','full-health elite with mouse attacks','saved reconnect','mobile map and controls','protected DEV weather and animation'],issues},null,2));
 console.log('PASS Beta0.3 browser, mobile map, DEV animation/weather. No console or asset errors.');
}finally{await browser.close();await app.close();}
