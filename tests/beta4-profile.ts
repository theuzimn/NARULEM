import {chromium} from 'playwright';
import {writeFileSync} from 'node:fs';
import {createGameServer} from '../server/src/index.js';
const app=await createGameServer({port:0,host:'127.0.0.1',dbPath:':memory:',dev:false});
const browser=await chromium.launch({headless:true,args:['--disable-gpu']});const results:unknown[]=[];
try{
 const p=await browser.newPage({viewport:{width:1440,height:900}});await p.goto(`http://127.0.0.1:${app.port}/?renderer=canvas&audio=off`);await p.locator('#play-button').click();await p.locator('#player-name').fill('Profile4');await p.locator('#login-button').click();await p.locator('#hud').waitFor({state:'visible'});app.world.teleport([...app.world.players.values()][0],'forest',790);
 for(const e of app.world.enemies.values()){e.state='stagger';e.staggerUntil=app.world.now+180000;}
 for(const option of ['baseline','foliageAnimation','dynamicLighting','environmentAnimation','backgroundQuality']){
  await p.locator('#menu-toggle').click();await p.locator('[data-tab="settings"]').click();await p.locator('#graphics-preset').selectOption('medium');
  if(option==='backgroundQuality')await p.locator('#setting-backgroundQuality').selectOption('low');else if(option!=='baseline')await p.locator(`#setting-${option}`).uncheck();await p.keyboard.press('Escape');await p.waitForTimeout(2500);
  const samples:number[]=[];for(let i=0;i<8;i++){samples.push(await p.evaluate(()=>Reflect.get(window,'__NARULEM_METRICS__').fps));await p.waitForTimeout(300);}samples.sort((a,b)=>a-b);const result={option,median:samples[4],min:samples[0],max:samples.at(-1)};results.push(result);console.log(result);
 }
 writeFileSync('test-results/beta4/canvas-profile.json',JSON.stringify({date:new Date().toISOString(),method:'Medium in forest, change one setting at a time, 1440x900 headless CPU Canvas',results},null,2));
}finally{await browser.close();await app.close();}
