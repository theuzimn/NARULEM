import assert from 'node:assert/strict';
import {mkdirSync,writeFileSync,readFileSync} from 'node:fs';
import {createCanvas,loadImage} from '@napi-rs/canvas';
import {resolve} from 'node:path';
import {chromium} from 'playwright';
import {createServer as createViteServer} from 'vite';
import {createGameServer} from '../server/src/index.js';

// Bounded visual fixture: disposable SQLite, no real save, no camera overrides.
// The response-only hook reads the existing scene; it is never shipped to runtime.
const phase=process.argv[2];
assert(phase==='before'||phase==='after','Use before or after');
const output='test-results/scenery-forest01';
mkdirSync(output,{recursive:true});
process.env.NARULEM_DEV='1';
const app=await createGameServer({port:0,host:'127.0.0.1',dbPath:':memory:',dev:true});
const vite=await createViteServer({configFile:false,root:resolve('client'),server:{host:'127.0.0.1',port:0,proxy:{'/ws':{
 target:`ws://127.0.0.1:${app.port}`,ws:true,
 configure(proxy){proxy.on('proxyReqWs',(outgoing,request)=>outgoing.setHeader('x-narulem-client-address',request.socket.remoteAddress??'unknown'));}
}}}});
const browser=await chromium.launch({headless:true,args:['--disable-gpu']});
const errors:string[]=[],samples:unknown[]=[];
const assets:unknown[]=[];
try{
 if(phase==='after'){
  for(const [key,width,height] of [['forest-roots',128,44],['forest-ferns',96,58],['forest-moss-stone',78,40],['forest-litter',112,16]] as const){
   const bytes=readFileSync(`client/public/assets/environment/${key}.png`);
   const image=await loadImage(bytes),canvas=createCanvas(width,height),context=canvas.getContext('2d');
   assert.equal(image.width,width);assert.equal(image.height,height);
   context.drawImage(image,0,0);
   const pixels=context.getImageData(0,0,width,height).data;
   let transparent=0,opaque=0;
   for(let i=3;i<pixels.length;i+=4){assert(pixels[i]===0||pixels[i]===255,`${key}: nonbinary alpha`);if(pixels[i]===0)transparent++;else opaque++;}
   assert(transparent>0&&opaque>0);
   assets.push({key,width,height,bytes:bytes.length,transparent,opaque,rgbaBytes:width*height*4});
  }
 }
 await vite.listen();
 const address=vite.httpServer!.address();assert(address&&typeof address==='object');
 for(const [name,width,height] of [['desktop',1440,900],['mobile',390,844]] as const){
  const context=await browser.newContext({viewport:{width,height},deviceScaleFactor:1,isMobile:name==='mobile',hasTouch:name==='mobile'});
  const page=await context.newPage();
  page.on('pageerror',error=>errors.push(error.message));
  page.on('console',message=>{if(message.type()==='error')errors.push(message.text());});
  await page.route('**/src/main.ts',async route=>{
   const response=await route.fetch();
   await route.fulfill({response,body:await response.text()+`
window.__FOREST_QA__=()=>{
 const camera=scene.cameras.main,scale=scene.settings.renderScale;
 const project=(x,y,sx=1,sy=sx)=>{
  const point=camera.matrix.transformPoint(x-camera.scrollX*sx,y-camera.scrollY*sy);
  return {x:point.x/scale,y:point.y/scale};
 };
 return {
  metrics:window.__NARULEM_METRICS__,
  player:scene.world.players.filter(p=>p.id===scene.playerId).map(p=>({x:p.x,y:p.y,region:p.region}))[0],
  camera:{zoom:camera.zoom,cssZoom:camera.zoom/scale,scrollX:camera.scrollX,scrollY:camera.scrollY,
   width:camera.width,height:camera.height,worldView:{x:camera.worldView.x,y:camera.worldView.y,width:camera.worldView.width,height:camera.worldView.height}},
  ground:project(790,540),
  mountains:scene.landscape.objects.filter(o=>o.depth>=-25&&o.depth<=-23).map(o=>({
   depth:o.depth,scrollFactor:o.scrollFactorX,visible:o.visible,
   commands:o.commandBuffer,
   probes:[[0,0],[100,100],[1000,300]].map(([x,y])=>project(x,y,o.scrollFactorX,o.scrollFactorY))
  })),
  trees:scene.landscape.props.filter(p=>['tree','pine'].includes(p.image.texture.key)).map(p=>({
   key:p.image.texture.key,depth:p.image.depth,x:p.x,y:p.image.y,scaleX:p.sx,scaleY:p.sy,
   scrollFactor:p.xFactor,baseScreen:project(p.x,p.image.y,p.xFactor,p.yFactor)
  })),
  additions:scene.landscape.props.filter(p=>p.image.texture.key.startsWith('forest-')).map(p=>({
   key:p.image.texture.key,x:p.x,y:p.image.y,scaleX:p.sx,scaleY:p.sy,depth:p.image.depth
  })),
  overflow:document.documentElement.scrollWidth>innerWidth
 };
};
`});
  });
  await page.goto(`http://127.0.0.1:${address.port}/?renderer=canvas&audio=off`);
  await page.locator('#play-button').click();
  await page.locator('#player-name').fill(`Forest${name}`);
  await page.locator('#login-button').click();
  await page.locator('#hud').waitFor({state:'visible'});
  const player=[...app.world.players.values()].find(p=>p.name===`Forest${name}`)!;assert(player);
  for(const enemy of app.world.enemies.values()){enemy.state='stagger';enemy.staggerUntil=app.world.now+600000;}
  app.world.environment.force('forest','clear',app.world.now);
  app.world.teleport(player,'forest',790);
  player.invulnerableUntil=app.world.now+600000;
  await page.waitForFunction(()=>Reflect.get(window,'__NARULEM_METRICS__')?.region==='forest');
  for(const preset of ['low','high']){
   await page.locator('#menu-toggle').click();
   await page.locator('[data-tab="settings"]').click();
   await page.locator('[data-settings-category="graphics"]').click();
   await page.locator('#graphics-preset').selectOption(preset);
   await page.keyboard.press('Escape');
   await page.waitForFunction(expected=>Reflect.get(window,'__NARULEM_METRICS__')?.preset===expected,preset);
   await page.waitForTimeout(2500);
   const data=await page.evaluate(()=>Reflect.get(window,'__FOREST_QA__')());
   assert.equal(data.player.region,'forest');assert.equal(data.player.x,790);assert.equal(data.player.y,540);
   assert.equal(data.overflow,false);
   await page.screenshot({path:`${output}/${phase}-${name}-${preset}.png`});
   samples.push({name,preset,viewport:{width,height},...data});
   console.log(`${phase} ${name} ${preset}: ${JSON.stringify({camera:data.camera,ground:data.ground,mountains:data.mountains.map((m:{probes:unknown})=>m.probes),additions:data.additions.length})}`);
  }
  await context.close();
 }
 assert.deepEqual(errors,[]);
 writeFileSync(`${output}/${phase}.json`,JSON.stringify({phase,renderer:'Canvas',date:new Date().toISOString(),errors,assets,samples},null,2));
}finally{
 await browser.close();await vite.close();await app.close();
}
