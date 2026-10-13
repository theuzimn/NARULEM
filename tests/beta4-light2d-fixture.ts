import {chromium} from 'playwright';
import {resolve} from 'node:path';
import {writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {createGameServer} from '../server/src/index.js';
const app=await createGameServer({port:0,host:'127.0.0.1',dbPath:':memory:',dev:false});
const browser=await chromium.launch({headless:true,args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const errors:string[]=[];
try{
 const p=await browser.newPage({viewport:{width:400,height:300}});p.on('pageerror',e=>errors.push(e.message));
 await p.route('**/light-fixture',r=>r.fulfill({contentType:'text/html',body:'<!doctype html><html><body style="margin:0;background:#182b32"><div id="fixture"></div></body></html>'}));
 await p.goto(`http://127.0.0.1:${app.port}/light-fixture`);await p.addScriptTag({path:resolve('node_modules/phaser/dist/phaser.min.js')});
 await p.evaluate(`(()=>{new Phaser.Game({type:Phaser.WEBGL,width:400,height:300,parent:'fixture',backgroundColor:'#182b32',banner:false,audio:{noAudio:true},render:{pixelArt:true,maxTextures:4,maxLights:2},scene:{preload(){this.load.spritesheet({key:'hero',url:'/assets/characters/player.png',normalMap:'/assets/characters/player-normal.png',frameConfig:{frameWidth:64,frameHeight:80}});this.load.image('stone',['/assets/environment/rock.png','/assets/environment/normals/rock.png']);},create(){this.lights.enable().setAmbientColor(0x444444);this.add.image(135,220,'hero',0).setOrigin(.5,1).setScale(2).setPipeline('Light2D');this.add.image(280,225,'stone').setOrigin(.5,1).setPipeline('Light2D');window.fixtureLight=this.lights.addLight(50,70,440,0xffffff,1.8);window.fixtureReady=this.textures.get('hero').dataSource.length>0&&this.textures.get('stone').dataSource.length>0;}}});})()`);
 await p.waitForFunction('window.fixtureReady === true',null,{timeout:90000});await p.waitForTimeout(600);
 const left=await p.locator('canvas').screenshot();await p.screenshot({path:'test-results/beta4/light-fixture-left.png'});
 await p.evaluate('window.fixtureLight.setPosition(360,240)');await p.waitForTimeout(600);const right=await p.locator('canvas').screenshot();await p.screenshot({path:'test-results/beta4/light-fixture-right.png'});assert.notEqual(left.compare(right),0,'normal-lit pixels respond to moving the light');
 assert.deepEqual(errors,[]);writeFileSync('test-results/beta4/light-fixture-results.json',JSON.stringify({date:new Date().toISOString(),passed:true,scope:'Isolated native Phaser Light2D with shipped hero and rock albedo/normal pairs; software SwiftShader, not whole-world or physical GPU validation.',errors},null,2));console.log('PASS isolated shipped hero/stone normal pairs react to native Light2D.');
}catch(error){writeFileSync('test-results/beta4/light-fixture-results.json',JSON.stringify({date:new Date().toISOString(),passed:false,error:String(error),errors},null,2));throw error;}finally{await browser.close();await app.close();}
