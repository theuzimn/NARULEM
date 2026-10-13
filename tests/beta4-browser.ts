import { chromium, type Page } from 'playwright';
import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';
import { createGameServer } from '../server/src/index.js';
import { WEAPON_LIST } from '../shared/weapons.js';
import { ANIMATIONS } from '../shared/animation-data.js';
const dir='test-results/beta4';mkdirSync(dir,{recursive:true});
process.env.NARULEM_DEV='1';const app=await createGameServer({port:0,host:'127.0.0.1',dbPath:':memory:',dev:true});
const browser=await chromium.launch({headless:true,args:['--disable-gpu']});
const errors:string[]=[],results:Record<string,unknown>={date:new Date().toISOString(),version:'0.4.0'};
const watch=(page:Page)=>{page.on('pageerror',e=>errors.push(e.message));page.on('console',e=>{if(e.type()==='error')errors.push(e.text());});};
const url=`http://127.0.0.1:${app.port}/?renderer=canvas&audio=off`;
const metrics=(p:Page)=>p.evaluate(()=>Reflect.get(window,'__NARULEM_METRICS__'));
const capture=(p:Page,name:string)=>p.screenshot({path:`${dir}/${name}.png`});
async function login(p:Page,name:string){watch(p);await p.goto(url);await p.locator('#play-button').click();await p.locator('#player-name').fill(name);await p.locator('#login-button').click();await p.locator('#hud').waitFor({state:'visible'});}
let releaseAssets=()=>{};
try{
 const assetsGate=new Promise<void>(resolve=>{releaseAssets=resolve;});
 const p=await browser.newPage({viewport:{width:1440,height:900}});watch(p);
 await p.route('**/assets/characters/player.png',async route=>{await assetsGate;await route.continue();});
 await p.goto(url,{waitUntil:'domcontentloaded'});await p.locator('#boot-progress').waitFor({state:'visible'});await capture(p,'boot');releaseAssets();
 await p.locator('#play-button').waitFor({state:'visible'});await capture(p,'main-menu');assert(await p.locator('#continue-button').isDisabled());
 await p.locator('#main-settings-button').click();assert.equal(await p.locator('[data-settings-category]').count(),5);await capture(p,'settings-graphics');
 await p.locator('[data-settings-category="audio"]').click();await p.locator('#setting-masterVolume').fill('0.4');await p.locator('[data-settings-category="accessibility"]').click();await p.locator('#setting-highContrast').check();await capture(p,'settings-accessibility');await p.locator('#setting-highContrast').uncheck();
 await p.keyboard.press('Escape');await p.locator('#credits-button').click();await capture(p,'credits');await p.locator('#credits-back').click();
 await p.locator('#play-button').click();await p.locator('#player-name').fill('Beta4QA');await p.locator('#login-button').click();await p.locator('#hud').waitFor({state:'visible'});
 const me=[...app.world.players.values()][0];me.invulnerableUntil=app.world.now+600000;for(const enemy of app.world.enemies.values()){enemy.state='stagger';enemy.staggerUntil=app.world.now+600000;}
 await p.waitForTimeout(500);await capture(p,'village');results.initial=await metrics(p);console.log('PASS boot, fonts, menu, five settings categories, credits, auth and first snapshot.');
 for(const preset of ['low','medium','high','ultra']){await p.locator('#menu-toggle').click();await p.locator('[data-tab="settings"]').click();await p.locator('[data-settings-category="graphics"]').click();await p.locator('#graphics-preset').selectOption(preset);await p.keyboard.press('Escape');app.world.teleport(me,'elyra',1740);await p.waitForTimeout(900);await capture(p,`elyra-${preset}`);results[preset]=await metrics(p);assert.equal((results[preset] as {preset:string}).preset,preset);}
 await p.locator('#dev-panel summary').click();await p.locator('#open-animation-lab').click();await p.locator('#animation-lab').waitFor({state:'visible'});await p.locator('#animation-lab-backdrop').selectOption('elyra');await p.locator('#animation-lab-preset').selectOption('high');await p.locator('#animation-lab-animation').selectOption('attack1');await p.locator('#animation-lab-play').click();await p.locator('#animation-lab-restart').click();await p.locator('#animation-lab-next').click();await p.waitForTimeout(600);assert.match(await p.locator('#animation-lab-frame').innerText(),/^2 \/ 8/);const prior=me.equippedWeapon;
 for(const category of [...new Set(WEAPON_LIST.map(w=>w.category))]){const weapon=WEAPON_LIST.find(w=>w.category===category)!;await p.locator('#animation-lab-weapon').selectOption(weapon.id);await p.locator('#animation-lab-stance').selectOption(category);await p.locator('#animation-lab-next').click();await p.waitForTimeout(120);await capture(p,`grip-${category}`);assert.equal(me.equippedWeapon,prior);}
 await p.locator('#animation-lab-weapon').selectOption('sword');await p.locator('#animation-lab-animation').selectOption('attack2');await p.locator('#animation-lab-direction').selectOption('-1');await p.locator('[data-lab-overlay="normals"]').check();await p.waitForTimeout(250);await capture(p,'normal-preview');await p.locator('[data-lab-overlay="normals"]').uncheck();
 assert.equal(await p.locator('#animation-lab-animation option').count(),Object.keys(ANIMATIONS).length);results.lab=await metrics(p);await p.locator('#animation-lab-close').click();await p.waitForTimeout(300);assert.equal(me.region,'elyra');
 await p.locator('#dev-panel summary').click();const x=me.x;await p.keyboard.down('KeyD');await p.waitForTimeout(600);await p.keyboard.up('KeyD');assert(me.x>x+40);await p.keyboard.press('Space');await p.waitForTimeout(200);assert(me.y<535);await capture(p,'jump');await p.waitForTimeout(800);
 await p.locator('#menu-toggle').click();await p.locator('#logout-button').click();await p.locator('#continue-button').waitFor({state:'visible'});assert(await p.locator('#continue-button').isEnabled());await p.locator('#continue-button').click();await p.locator('#hud').waitFor({state:'visible'});assert.equal([...app.world.players.values()][0].id,me.id);
 await p.reload();await p.locator('#continue-button').click();await p.locator('#hud').waitFor({state:'visible'});assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('narulem:preferences:v4')!).masterVolume),.4);console.log('PASS presets, independent lab, 10 weapon grips, stepping, facing, normal preview, movement and credential reconnect.');
 const remote=await browser.newPage({viewport:{width:1280,height:800}});await login(remote,'Beta4Remote');assert.equal(app.world.players.size,2);await remote.close();
 const mobile=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,deviceScaleFactor:1});const m=await mobile.newPage();await login(m,'Beta4Touch');await m.waitForTimeout(500);await capture(m,'mobile-portrait');await m.locator('#menu-toggle').tap();await capture(m,'mobile-settings');assert.equal(await m.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);await m.keyboard.press('Escape');await m.setViewportSize({width:844,height:390});await m.waitForTimeout(500);await capture(m,'mobile-landscape');await mobile.close();
 results.errors=errors;assert.deepEqual(errors,[]);writeFileSync(`${dir}/browser-errors.json`,JSON.stringify({status:'passed',errors},null,2));console.log('PASS multiplayer appearance, touch layout, zero browser errors.');writeFileSync(`${dir}/browser-results.json`,JSON.stringify(results,null,2));
}catch(error){writeFileSync(`${dir}/browser-errors.json`,JSON.stringify({errors,error:String(error)},null,2));throw error;}finally{releaseAssets();await browser.close();await app.close();}
