import { chromium, type Page } from 'playwright';
import { writeFileSync } from 'node:fs';
import { cpus, totalmem } from 'node:os';
import { createGameServer } from '../server/src/index.js';
const app=await createGameServer({port:0,host:'127.0.0.1',dbPath:':memory:',dev:false});
const browser=await chromium.launch({headless:true,args:['--disable-gpu']});
const results:unknown[]=[],errors:string[]=[];
async function sample(page:Page,preset:string,scene:string){
 await page.waitForTimeout(2200);const samples:Record<string,number>[]=[];
 for(let i=0;i<16;i++){samples.push(await page.evaluate(()=>Reflect.get(window,'__NARULEM_METRICS__')));await page.waitForTimeout(240);}
 const values=samples.map(s=>s.fps).sort((a,b)=>a-b),last=samples.at(-1)!;
 const result={preset,scene,fpsMin:values[0],fpsMedian:values[8],fpsMax:values.at(-1),textureMB:last.textureMB,heapMB:last.heapMB,displayObjects:last.displayObjects,particles:Math.max(...samples.map(s=>s.particles+s.weatherParticles)),normalObjects:last.normalObjects,shafts:last.shafts,renderScale:last.renderScale,drawCalls:null};results.push(result);console.log(JSON.stringify(result));
}
try{
 const p=await browser.newPage({viewport:{width:1440,height:900}});p.on('pageerror',e=>errors.push(e.message));await p.goto(`http://127.0.0.1:${app.port}/?renderer=canvas&audio=off`);await p.locator('#play-button').click();await p.locator('#player-name').fill('Benchmark4');await p.locator('#login-button').click();await p.locator('#hud').waitFor({state:'visible'});const me=[...app.world.players.values()][0];
 for(const enemy of app.world.enemies.values()){enemy.state='stagger';enemy.staggerUntil=app.world.now+600000;}
 for(const preset of ['low','medium','high','ultra']){
  await p.locator('#menu-toggle').click();await p.locator('[data-tab="settings"]').click();await p.locator('#graphics-preset').selectOption(preset);await p.keyboard.press('Escape');
  for(const region of ['village','forest','elyra','arena'] as const){app.world.teleport(me,region,region==='elyra'?1560:790);if(region==='elyra')app.world.environment.force('elyra','rain',app.world.now);if(region==='arena'){const boss=app.world.enemies.get('guardian')!;boss.hp=350;boss.phase=3;}await sample(p,preset,region);}
 }
 await p.locator('#menu-toggle').click();await p.locator('#graphics-preset').selectOption('low');await p.locator('#setting-fpsLimit').selectOption('30');await p.keyboard.press('Escape');app.world.teleport(me,'village',790);await sample(p,'custom-low-cap30','village');
 writeFileSync('test-results/beta4/performance.json',JSON.stringify({date:new Date().toISOString(),cpu:cpus()[0].model,logicalCores:cpus().length,ramGB:Math.round(totalmem()/2**30),renderer:'Canvas, Chromium headless --disable-gpu, audio off',viewport:{width:1440,height:900},method:'2200 ms warm-up per scenario; 16 readings 240 ms apart. FPS counts completed scene updates per real second. App/browser background processes were not closed. No physical GPU/mobile measurement. Texture MB counts base RGBA texels, not driver allocation.',errors,results},null,2));
}finally{await browser.close();await app.close();}
