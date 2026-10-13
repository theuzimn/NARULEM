import { chromium, type Page } from 'playwright';
import { writeFileSync } from 'node:fs';
import { createGameServer } from '../server/src/index.js';
import WebSocket from 'ws';

const app=await createGameServer({port:0,host:'127.0.0.1',dbPath:':memory:',dev:false});
const browser=await chromium.launch({headless:true,args:['--disable-gpu']});
const url=`http://127.0.0.1:${app.port}/?renderer=canvas&audio=off`,peers:WebSocket[]=[],results:unknown[]=[];
async function login(page:Page,name:string){await page.goto(url);await page.locator('#play-button').click();await page.locator('#player-name').fill(name);await page.locator('#login-button').click();await page.locator('#hud').waitFor({state:'visible'});await page.waitForTimeout(3000);}
async function sample(page:Page,label:string,combat=false){
 await page.waitForTimeout(2500);const samples:Record<string,number>[]=[];
 for(let i=0;i<30;i++){
  if(combat&&i%5===0)await page.mouse.click(1060,680);if(combat&&i===15)await page.keyboard.press('KeyQ');
  samples.push(await page.evaluate(()=>Reflect.get(window,'__NARULEM_METRICS__')) as Record<string,number>);await page.waitForTimeout(160);
 }
 const fps=samples.map(s=>s.fps).sort((a,b)=>a-b);
 const result={label,viewport:page.viewportSize(),samples:samples.length,fpsMin:fps[0],fpsMedian:fps[Math.floor(fps.length/2)],fpsMax:fps.at(-1),maxActors:Math.max(...samples.map(s=>s.actors)),maxParticles:Math.max(...samples.map(s=>s.particles)),maxWeatherParticles:Math.max(...samples.map(s=>s.weatherParticles||0)),maxDisplayObjects:Math.max(...samples.map(s=>s.displayObjects)),heapMB:Math.max(...samples.map(s=>s.heapMB||0)),drawCalls:null};
 results.push(result);console.log(result);
}
try{
 const desktop=await browser.newPage({viewport:{width:1440,height:900}});await login(desktop,'Perfil');
 const player=[...app.world.players.values()][0];
 await sample(desktop,'Vila, uma sessão, Canvas');
 for(let i=0;i<7;i++){
  const socket=new WebSocket(`ws://127.0.0.1:${app.port}/ws`);peers.push(socket);await new Promise<void>(resolve=>socket.once('open',resolve));socket.send(JSON.stringify({type:'login',name:`Grupo${i}`}));await new Promise<void>(resolve=>socket.on('message',raw=>{if(JSON.parse(raw.toString()).type==='welcome')resolve();}));
 }
 let index=0;for(const p of app.world.players.values()){p.x=590+index++*60;}
 await sample(desktop,'Vila, oito jogadores em snapshots');
 app.world.teleport(player,'forest',850);player.invulnerableUntil=app.world.now+20000;await sample(desktop,'Bosque, grupo de inimigos e combate',true);
 app.world.teleport(player,'arena',980);player.invulnerableUntil=app.world.now+30000;app.world.enemies.get('guardian')!.hp=350;await sample(desktop,'Boss fase3, ataques e efeitos',true);
 app.world.teleport(player,'elyra',2450);player.invulnerableUntil=app.world.now+30000;app.world.environment.force('elyra','rain',app.world.now);await sample(desktop,'Elyra, chuva e combate',true);
 for(const socket of peers)socket.close();await desktop.close();
 const mobile=await browser.newContext({viewport:{width:844,height:390},isMobile:true,hasTouch:true,deviceScaleFactor:1});const touch=await mobile.newPage();await login(touch,'PerfilTouch');
 await sample(touch,'Touch emulado, paisagem');await touch.setViewportSize({width:390,height:844});await sample(touch,'Touch emulado, retrato');
 const mobilePlayer=[...app.world.players.values()].find(p=>p.name==='PerfilTouch')!;app.world.teleport(mobilePlayer,'elyra',2450);mobilePlayer.invulnerableUntil=app.world.now+30000;await touch.setViewportSize({width:844,height:390});await sample(touch,'Elyra, chuva, touch paisagem');
 writeFileSync('test-results/performance-beta-0.4.json',JSON.stringify({date:new Date().toISOString(),environment:'Windows, Chromium headless, CPU Canvas, GPU disabled, audio disabled. Warm-up2500ms +30 samples160ms. Physical mobile/WebGL unmeasured.',limitations:'JS heap excludes decoded PNG and Canvas texture memory. draw calls unavailable; display objects are not draw calls.',results},null,2));
}finally{for(const socket of peers)socket.close();await browser.close();await app.close();}
