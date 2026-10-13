import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import { createGameServer } from '../server/src/index.js';
const app=await createGameServer({port:0,host:'127.0.0.1',dbPath:':memory:',dev:false});
const browser=await chromium.launch({headless:true,args:['--disable-gpu','--mute-audio']});
try{
 const page=await browser.newPage({viewport:{width:900,height:650}}),errors:string[]=[];page.on('pageerror',error=>errors.push(error.message));
 const cdp=await page.context().newCDPSession(page);await cdp.send('WebAudio.enable');let contexts=0,oscillators=0;
 cdp.on('WebAudio.contextCreated',()=>contexts++);cdp.on('WebAudio.audioNodeCreated',event=>{if(event.node.nodeType.includes('Oscillator'))oscillators++;});
 await page.goto(`http://127.0.0.1:${app.port}/?renderer=canvas`);await page.locator('#play-button').click();await page.locator('#player-name').fill('SomTeste');await page.locator('#login-button').click();await page.locator('#hud').waitFor({state:'visible'});
 await page.keyboard.press('Space');await page.waitForTimeout(400);await page.mouse.click(760,490);await page.waitForTimeout(2200);
 assert(contexts>0,'AudioContext created after real login gesture');assert(oscillators>0,'original music/effects created oscillator nodes');assert.deepEqual(errors,[]);
 console.log(`PASS WebAudio runtime: ${contexts} context(s), ${oscillators} oscillator nodes; browser output muted. Physical audition not performed.`);
}finally{await browser.close();await app.close();}


