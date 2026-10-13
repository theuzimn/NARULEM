import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {writeFileSync} from 'node:fs';
import {createGameServer} from '../server/src/index.js';
const app=await createGameServer({port:0,host:'127.0.0.1',dbPath:':memory:',dev:false});
const browser=await chromium.launch({headless:true,args:['--disable-gpu']});
const url=`http://127.0.0.1:${app.port}/?renderer=canvas&audio=off`,errors:string[]=[];
try{
 const page=await browser.newPage({viewport:{width:960,height:700}});page.on('pageerror',e=>errors.push(e.message));
 await page.route('**/assets/characters/player.png',route=>route.abort());
 await page.goto(url);await page.locator('#renderer-fallback').waitFor({state:'visible'});
 assert.match(await page.locator('#connection-detail').innerText(),/carregar/);assert.match(await page.locator('#renderer-fallback').getAttribute('href')||'',/renderer=canvas/);
 assert.equal(await page.locator('#play-button').isVisible(),false);assert.equal(await page.locator('#hud').isVisible(),false);
 await page.screenshot({path:'test-results/beta4/asset-failure.png'});await page.close();
 const retry=await browser.newPage({viewport:{width:960,height:700}});retry.on('pageerror',e=>errors.push(e.message));let rejected=false;
 await retry.routeWebSocket('**/ws',socket=>{if(rejected){socket.connectToServer();return;}socket.onMessage(()=>{rejected=true;socket.send(JSON.stringify({type:'error',text:'Credencial recusada pelo servidor de teste.'}));});});
 await retry.goto(url);await retry.locator('#play-button').click();await retry.locator('#player-name').fill('Retry4');await retry.locator('#login-button').click();
 await retry.locator('#connection-retry').waitFor({state:'visible'});assert.match(await retry.locator('#connection-detail').innerText(),/Credencial recusada/);
 assert.equal(await retry.locator('#hud').isVisible(),false);await retry.screenshot({path:'test-results/beta4/connection-failure.png'});
 await retry.locator('#connection-retry').click();await retry.locator('#hud').waitFor({state:'visible'});assert.equal([...app.world.players.values()][0]?.name,'Retry4');await retry.close();
 const stalled=await browser.newPage({viewport:{width:960,height:700}});stalled.on('pageerror',e=>errors.push(e.message));
 await stalled.routeWebSocket('**/ws',socket=>{socket.onMessage(raw=>{if(JSON.parse(String(raw)).type==='login')socket.send(JSON.stringify({type:'welcome',playerId:'fixture',token:'isolated-timeout-fixture-credential',dev:false}));});});
 await stalled.goto(url);await stalled.locator('#play-button').click();await stalled.locator('#player-name').fill('Timeout4');await stalled.locator('#login-button').click();
 await stalled.locator('#connection-detail').filter({hasText:'Sincronizando'}).waitFor();assert.equal(await stalled.locator('#hud').isVisible(),false);
 await stalled.locator('#connection-retry').waitFor({state:'visible',timeout:22000});assert.match(await stalled.locator('#connection-detail').innerText(),/demorou demais/);
 await stalled.locator('#connection-back').click();await stalled.locator('#play-button').waitFor({state:'visible'});await stalled.close();
 assert.deepEqual(errors,[]);writeFileSync('test-results/beta4/recovery-results.json',JSON.stringify({date:new Date().toISOString(),checks:['failed asset cannot expose menu/world; reload and Canvas escape','authentication rejection and real-server retry','welcome without snapshot keeps HUD hidden, expires after 18s, returns to menu'],errors},null,2));
 console.log('PASS asset failure, rejection/retry, first-snapshot deadline and recovery; no JavaScript errors.');
}finally{await browser.close();await app.close();}
