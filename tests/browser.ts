import { chromium, type Page } from 'playwright';
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { createGameServer } from '../server/src/index.js';
import { WEAPON_LIST } from '../shared/weapons.js';
import { addItem } from '../server/src/inventory.js';
import { CONFIG } from '../shared/config.js';

if(!existsSync('dist/client/index.html'))throw new Error('Execute npm run build antes de npm run test:browser.');
const output='test-results/beta4/regression';mkdirSync(output,{recursive:true});
const app=await createGameServer({port:0,host:'127.0.0.1',dbPath:':memory:',dev:false});
const browser=await chromium.launch({headless:true,args:['--disable-gpu']});
const issues:string[]=[];
// Explicit Canvas avoids software WebGL contention on Windows CI without a GPU.
const url=`http://127.0.0.1:${app.port}/?renderer=canvas&audio=off`;
const watch=(page:Page)=>{
 page.on('pageerror',error=>issues.push(error.message));
 page.on('console',message=>{if(message.type()==='error')issues.push(message.text());});
 page.on('response',response=>{if(response.status()>=400)issues.push(`${response.status()} ${response.url()}`);});
};
const login=async(page:Page,name:string)=>{
 watch(page);await page.goto(url);await page.locator('#play-button').click();await page.locator('#player-name').fill(name);await page.locator('#login-button').click();
 await page.locator('#hud').waitFor({state:'visible'});await page.locator('canvas').waitFor({state:'visible'});
};
async function until(predicate:()=>boolean,label:string){const start=Date.now();while(!predicate()){if(Date.now()-start>5000)throw new Error(label);await new Promise(r=>setTimeout(r,30));}}
try{
 const desktop=await browser.newContext({viewport:{width:1440,height:900}});
 const a=await desktop.newPage();await a.goto(url);await a.locator('#play-button').waitFor();
 await a.screenshot({path:`${output}/login.png`,animations:'disabled'});
 await login(a,'Aurora');
 const second=await browser.newContext({viewport:{width:1280,height:800}});
 const b=await second.newPage();await login(b,'Brisa');
 await until(()=>app.world.players.size===2,'two browser players');
 const pa=[...app.world.players.values()].find(p=>p.name==='Aurora')!;
 const pb=[...app.world.players.values()].find(p=>p.name==='Brisa')!;
 await a.bringToFront();
 const startX=pa.x;await a.keyboard.down('KeyD');await a.waitForTimeout(350);await a.keyboard.up('KeyD');
 await until(()=>pa.x>startX+40,'keyboard movement');
 await a.keyboard.press('Space');await until(()=>pa.y<500,'jump');
 await a.waitForTimeout(900);await a.keyboard.press('ShiftLeft');await until(()=>pa.stamina<90,'dash');
 await a.waitForTimeout(300);
 assert.equal(await a.locator('#touch-controls').isVisible(),false,'desktop hides touch controls');
 app.world.teleport(pa,'village',910);app.world.teleport(pb,'village',780);
 await a.waitForTimeout(300);await a.keyboard.press('KeyE');
 await a.locator('#dialogue-panel').waitFor({state:'visible'});assert.equal(pa.quest.status,'ACTIVE');
 await a.keyboard.press('KeyE');await a.locator('#dialogue-panel').waitFor({state:'hidden'});
 await a.keyboard.press('KeyI');await a.locator('#inventory-modal').waitFor({state:'visible'});
 assert.equal(await a.locator('.inventory-slot').count(),CONFIG.inventory.slots);
 await a.screenshot({path:`${output}/inventory.png`});await a.keyboard.press('Tab');await a.locator('#inventory-modal').waitFor({state:'hidden'});
 await a.keyboard.press('Enter');await a.locator('#chat-input').fill('Juntos no vale! <img src=x>');await a.locator('#chat-input').press('Enter');
 await b.getByText('Juntos no vale! img src=x',{exact:false}).waitFor();assert.equal(await b.locator('#chat-messages img').count(),0);
 await a.locator('#menu-toggle').click();await a.locator('#menu-modal').waitFor({state:'visible'});await a.keyboard.press('Escape');
 await a.waitForTimeout(600);await a.screenshot({path:`${output}/village.png`});
 // Observe the authoritative hit clock. Playwright may return from a mouse click after a
 // short startup already elapsed on a slow renderer; wall-clock callback order is not a hit rule.
 const hitWindows:{weapon:string;elapsed:number;startup:number;active:number}[]=[];
 const applyDamage=app.world.damageEnemy.bind(app.world);
 app.world.damageEnemy=(enemy,amount,attacker,definition)=>{if(attacker.attack){const attack=attacker.attack;hitWindows.push({weapon:attack.weaponId,elapsed:app.world.now-attack.startedAt,startup:attack.startup,active:attack.active});}applyDamage(enemy,amount,attacker,definition);};
 // Only acquisition/placement is shortened here; equip and attacks use real UI + WebSocket.
 for(const weapon of WEAPON_LIST.filter(w=>w.id.endsWith('_vale')))addItem(pa.inventory,weapon.id,1);
 await a.waitForTimeout(150);
 for(const weapon of WEAPON_LIST.filter(w=>w.id.endsWith('_vale'))){
  await a.keyboard.press('KeyI');await a.locator(`[data-item-id="${weapon.id}"]`).click();
  await a.locator(`[data-equip="${weapon.id}"]`).click();
  await until(()=>pa.equippedWeapon===weapon.id,`equip ${weapon.category}`);
  await a.keyboard.press('Tab');
  app.world.teleport(pa,'ruins',840);const target=app.world.enemies.get('sentinel-2')!;
  target.x=882;target.y=540;target.hp=target.maxHp;target.staggerUntil=app.world.now+4000;target.state='stagger';pa.invulnerableUntil=app.world.now+4000;pa.stamina=100;
  await a.waitForTimeout(500);const hp=target.hp;
  await a.mouse.move(1150,682);await a.mouse.click(1150,682);
  await until(()=>target.hp<hp,`active hit ${weapon.category}`);
  const hit=[...hitWindows].reverse().find(h=>h.weapon===weapon.id)!;assert(hit,'real accepted attack hit');assert(hit.elapsed>=hit.startup&&hit.elapsed<hit.startup+hit.active,'damage occurs exclusively within the authoritative active window');
  if(['sword','hammer','spear','daggers','scythe'].includes(weapon.category))await a.screenshot({path:`${output}/combat-${weapon.category}.png`});
  await until(()=>pa.attack===null,`recovery ${weapon.category}`);
 }
 console.log('PASS browser arsenal: all10categories equipped via inventory and landed real mouse attacks.');
 const parryTarget=app.world.enemies.get('sentinel-2')!;pa.invulnerableUntil=0;pa.stamina=100;
 await a.mouse.click(1100,682,{button:'right'});await until(()=>pa.parryUntil>app.world.now,'mouse parry');
 const beforeParry=pa.hp;app.world.damagePlayer(pa,20,parryTarget);assert.equal(pa.hp,beforeParry,'perfect parry preserved health');
 await a.screenshot({path:`${output}/perfect-parry.png`});await a.waitForTimeout(350);
 pa.stamina=100;const skillBefore=pa.cooldowns.skill;await a.keyboard.press('KeyQ');await until(()=>pa.cooldowns.skill>skillBefore,'weapon skill');
 await a.waitForTimeout(200);await a.screenshot({path:`${output}/weapon-skill.png`});await until(()=>pa.attack===null,'skill recovery');
 await a.keyboard.press('ShiftLeft');await until(()=>pa.dashUntil>app.world.now,'weapon dash');await a.screenshot({path:`${output}/dash.png`});await a.waitForTimeout(300);
 app.world.teleport(pa,'village',790);await a.waitForTimeout(350);
 await a.keyboard.press('KeyI');await a.locator('[data-item-id="sword_vale"]').click();
 await a.screenshot({path:`${output}/inventory-beta.png`});
 await a.locator('[data-item-id="hammer_vale"]').hover();await a.screenshot({path:`${output}/tooltip.png`});
 await a.keyboard.press('Tab');
 await a.locator('#menu-toggle').click();await a.locator('[data-tab="settings"]').click();
 assert.equal(await a.locator('[data-tab="settings"]').getAttribute('aria-selected'),'true');
 await a.locator('[data-settings-category=accessibility]').click();await a.locator('#setting-screenShake').fill('0');await a.locator('#setting-screenShake').dispatchEvent('input');
 await a.waitForTimeout(300);await a.screenshot({path:`${output}/settings.png`});await a.keyboard.press('Escape');
 const settings=await a.evaluate(()=>JSON.parse(localStorage.getItem('narulem:preferences:v4')||'{}'));
 assert.equal(settings.screenShake,0,'preferences persisted');
 const desktopSamples:unknown[]=[];
 for(let i=0;i<20;i++){desktopSamples.push(await a.evaluate(()=>Reflect.get(window,'__NARULEM_METRICS__')));await a.waitForTimeout(150);}
 for(const [region,x] of [['forest',850],['ruins',900],['cave',145],['arena',850]] as const){
  app.world.teleport(pa,region,x);pa.invulnerableUntil=app.world.now+10000;
  if(region==='arena')app.world.enemies.get('guardian')!.hp=375;
  await a.waitForTimeout(600);
  if(region==='arena'){await a.screenshot({path:`${output}/boss-intro.png`});await a.waitForTimeout(2100);}
  await a.screenshot({path:`${output}/${region}.png`});
 }
 app.world.teleport(pa,'village',790);
 console.log('PASS browser rendering: floresta, ruínas, caverna/altar e arena/fase3.');
 const tokenId=pa.id;await a.reload();await a.locator('#continue-button').click();await a.locator('#hud').waitFor({state:'visible'});
 await until(()=>app.world.players.has(tokenId),'same player reconnected');
 assert.equal(app.world.players.get(tokenId)?.quest.status,'ACTIVE');
 assert.equal(app.world.players.get(tokenId)?.equippedWeapon,'shovel_vale','equipped weapon survives reconnect');
 console.log('PASS browser desktop: 2 sessões, movimento, salto, dash, diálogo, quest, inventário, chat, menu, reconexão.');

 const mobile=await browser.newContext({viewport:{width:844,height:390},isMobile:true,hasTouch:true,deviceScaleFactor:1});
 const touch=await mobile.newPage();await login(touch,'Toque');
 await touch.locator('#joystick').waitFor({state:'visible'});
 const pm=[...app.world.players.values()].find(p=>p.name==='Toque')!;
 const stick=await touch.locator('#joystick').boundingBox();assert(stick);
 const cdp=await mobile.newCDPSession(touch);
 const x=stick.x+stick.width/2,y=stick.y+stick.height/2;
 const oldX=pm.x;
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});
 await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:x+32,y}]});
 await touch.waitForTimeout(400);await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 await until(()=>pm.x>oldX+25,'touch joystick movement');
 await touch.locator('#touch-controls [data-action="jump"]').tap();await until(()=>pm.y<520,'touch jump');
 await touch.waitForTimeout(1000);await touch.screenshot({path:`${output}/mobile-landscape.png`});
 for(const button of await touch.locator('#touch-controls button').all()){
  const box=await button.boundingBox();assert(box&&box.width>=44&&box.height>=44&&box.x>=0&&box.y>=0&&box.x+box.width<=846&&box.y+box.height<=392,'touch targets inside viewport');
 }
 await touch.setViewportSize({width:390,height:844});await touch.waitForTimeout(500);await touch.screenshot({path:`${output}/mobile-portrait.png`});
 await touch.locator('#inventory-toggle').tap();await touch.locator('#inventory-modal').waitFor({state:'visible'});await touch.screenshot({path:`${output}/mobile-inventory.png`});
 const mobileSamples:unknown[]=[];for(let i=0;i<10;i++){mobileSamples.push(await touch.evaluate(()=>Reflect.get(window,'__NARULEM_METRICS__')));await touch.waitForTimeout(150);}
 const overflow=await touch.evaluate(()=>document.documentElement.scrollWidth>innerWidth);assert.equal(overflow,false,'no horizontal overflow on mobile');
 console.log('PASS browser mobile: joystick real, pulo touch, 6 botões, alvos44px, layouts paisagem/retrato.');
 const images=await a.evaluate(async()=>{const images=[...document.images];await Promise.all(images.map(img=>img.decode().catch(()=>{})));return images.filter(img=>!img.naturalWidth).map(img=>img.src);});assert.deepEqual(images,[],'loaded item/font UI assets');
 writeFileSync(`${output}/performance.json`,JSON.stringify({capturedAt:new Date().toISOString(),environment:'Windows Chromium headless, Canvas, audio off;2 desktop sessions plus touch emulation; not a physical device benchmark',drawCalls:'Not exposed by Canvas; displayObjects is the scene object count, not draw calls',desktopSamples,mobileSamples},null,2));
 await desktop.close();await second.close();await mobile.close();
 const previousDev=process.env.NARULEM_DEV;process.env.NARULEM_DEV='1';
 const lab=await createGameServer({port:0,host:'127.0.0.1',dbPath:':memory:',dev:true});
 try{
  const page=await browser.newPage({viewport:{width:1440,height:900}});watch(page);await page.goto(`http://127.0.0.1:${lab.port}/?renderer=canvas&audio=off`);await page.locator('#play-button').click();await page.locator('#player-name').fill('Arsenal');await page.locator('#login-button').click();await page.locator('#hud').waitFor({state:'visible'});
  assert.equal([...lab.gateway.connections][0]?.dev,true,'server advertises authorized local DEV');
  await page.locator('#dev-panel summary').click();assert.equal(await page.locator('#lab-weapon option').count(),30);
  await page.locator('#lab-weapon').selectOption('greatsword_ancient');await page.locator('#lab-equip').click();
  await until(()=>[...lab.world.players.values()][0]?.equippedWeapon==='greatsword_ancient','authorized local lab equips');
  await page.locator('#debug-toggle').check();await page.locator('[data-dev="teleport"][data-region="ruins"]').click();await page.waitForTimeout(600);await page.screenshot({path:`${output}/weapon-lab.png`});await page.close();
 }finally{await lab.close();if(previousDev===undefined)delete process.env.NARULEM_DEV;else process.env.NARULEM_DEV=previousDev;}
 assert.deepEqual(issues,[],'lab console and asset requests');console.log('PASS local Weapon Lab:30options, actual server equip, debug and teleport; DEV production guard separately validated.');
 assert.deepEqual(issues,[],'browser console errors');console.log('PASS no JavaScript/console errors. Screenshots: test-results/');
}finally{await browser.close();await app.close();}
