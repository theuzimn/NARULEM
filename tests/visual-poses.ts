import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { mkdirSync, writeFileSync } from 'node:fs';
import { createGameServer } from '../server/src/index.js';

// An isolated local DEV server provides visual previews; no saved player data is used.
const previous=process.env.NARULEM_DEV;process.env.NARULEM_DEV='1';
const app=await createGameServer({port:0,host:'127.0.0.1',dbPath:':memory:',dev:true});
const browser=await chromium.launch({headless:true,args:['--disable-gpu']});
const dir='test-results/beta3';mkdirSync(dir,{recursive:true});
const issues:string[]=[];
try{
 const p=await browser.newPage({viewport:{width:1440,height:900}});
 p.on('pageerror',e=>issues.push(e.message));p.on('console',m=>{if(m.type()==='error')issues.push(m.text());});
 p.on('response',r=>{if(r.status()>=400)issues.push(`${r.status()} ${r.url()}`);});
 await p.goto(`http://127.0.0.1:${app.port}/?renderer=canvas&audio=off`);
 await p.locator('#play-button').click();await p.locator('#player-name').fill('Viajante');await p.locator('#login-button').click();await p.locator('#hud').waitFor({state:'visible'});
 const me=[...app.world.players.values()][0];
 app.world.teleport(me,'elyra',1560);app.world.environment.force('elyra','clear',app.world.now);
 for(const e of app.world.enemies.values()){e.staggerUntil=app.world.now+120000;e.state='stagger';}
 await p.waitForTimeout(2600);
 for(const [weapon,animation]of [['pickaxe_vale','mine'],['shovel_vale','dig'],['spear_vale','stanceSpear'],['daggers_vale','stanceDaggers'],['sword_vale','dash']] as const){
  await p.locator('#dev-panel summary').click();await p.locator('#lab-weapon').selectOption(weapon);await p.locator('#lab-equip').click();
  const deadline=Date.now()+4000;while(me.equippedWeapon!==weapon){assert(Date.now()<deadline,'DEV equip');await p.waitForTimeout(40);}
  await p.locator('#lab-animation').selectOption(animation);await p.locator('#dev-panel summary').click();await p.waitForTimeout(animation.startsWith('stance')?250:120);
  await p.screenshot({path:`${dir}/preview-${animation}.png`});
 }
 await p.locator('#dev-panel summary').click();await p.locator('#lab-weapon').selectOption('hammer_ancient');await p.locator('#lab-equip').click();await p.locator('#dev-panel summary').click();
 await p.waitForTimeout(350);await p.mouse.click(1160,666);
 const deadline=Date.now()+4000;while(!me.attack){assert(Date.now()<deadline,'real attack starts');await p.waitForTimeout(15);}
 await p.waitForTimeout(me.attack.startup+40);await p.screenshot({path:`${dir}/hammer-follow-through.png`});
 if(process.argv.includes('--profile')){
  app.world.environment.force('elyra','rain',app.world.now);await p.waitForTimeout(4000);
  const cdp=await p.context().newCDPSession(p);await cdp.send('Profiler.enable');await cdp.send('Profiler.start');await p.waitForTimeout(6000);
  const {profile}=await cdp.send('Profiler.stop');const counts=new Map<number,number>();for(const id of profile.samples||[])counts.set(id,(counts.get(id)||0)+1);
  const top=profile.nodes.map(n=>({name:n.callFrame.functionName,url:n.callFrame.url,line:n.callFrame.lineNumber,samples:counts.get(n.id)||0})).sort((a,b)=>b.samples-a.samples).slice(0,25);
  writeFileSync('test-results/elyra-cpu-profile.json',JSON.stringify({date:new Date().toISOString(),metrics:await p.evaluate(()=>Reflect.get(window,'__NARULEM_METRICS__')),top},null,2));console.log(top.slice(0,12));
 }
 assert.deepEqual(issues,[]);writeFileSync(`${dir}/visual-poses-results.json`,JSON.stringify({date:new Date().toISOString(),checks:['tool and stance previews without an obscuring DEV panel','dash pose','real hammer attack follow-through'],issues},null,2));
 console.log('PASS isolated visual poses and hammer attack; no browser or asset errors.');
}finally{await browser.close();await app.close();if(previous===undefined)delete process.env.NARULEM_DEV;else process.env.NARULEM_DEV=previous;}
