import Phaser from 'phaser';
import './style.css';
import './atlas.css';
import './presentation.css';
import { BootFlow } from './boot-flow.js';
import { WorldScene } from './game/WorldScene.js';
import { GameUI } from './ui.js';
import { Connection, savedProfile } from './network.js';
import { GameInput } from './input.js';
import { MovementPrediction } from './prediction.js';
import { GameAudio } from './audio.js';
import { CONFIG } from '../../shared/config.js';
import type { Action, WorldSnapshot } from '../../shared/types.js';
import { loadSettings, saveSettings } from './settings.js';

const network=new Connection();
const sound=new GameAudio();
const prediction=new MovementPrediction();
const scene=new WorldScene();
const preferences=loadSettings({renderer:new URLSearchParams(location.search).get('renderer')==='canvas'?'canvas':undefined});sound.configure(preferences);scene.configure(preferences);
const options=new URLSearchParams(location.search);
const canvasRenderer=options.get('renderer')==='canvas';
const audioAvailable=options.get('audio')!=='off';
let frameCap=preferences.fpsLimit;
const boot=new BootFlow();
let world:WorldSnapshot|null=null;
const act=(action:Action)=>{
 if(!network.playerId)return;
 if(audioAvailable)sound.unlock();
 // Send the current aim before the action so attacks follow this frame's pointer.
 network.send({type:'input',input:input.sample()});
 network.send({type:'action',action});
};
const ui=new GameUI({
 login:name=>{if(!boot.connect())return;if(audioAvailable)sound.unlock();prediction.clear();network.connect(name);},
 action:act,chat:text=>network.send({type:'chat',text}),
 settings:enabled=>{sound.enabled=enabled;network.send({type:'settings',sound:enabled});},
 equip:itemId=>{sound.ui();network.send({type:'equip',itemId});},
 preferences:value=>{const settings=saveSettings(value);sound.configure(settings);scene.configure(settings);applyDisplay(settings);},
 cancelConnection:()=>{network.close();prediction.clear();world=null;scene.clearWorld();boot.showMenu();},
 uiSound:()=>{if(audioAvailable)sound.ui();},lab:command=>scene.labCommand(command),
 previewAnimation:name=>scene.previewAnimation(name),
 dev:command=>network.send(command),debug:enabled=>{scene.debug=enabled;},
 logout:()=>{network.close();prediction.clear();world=null;network.playerId='';scene.clearWorld();boot.showMenu();ui.showMainMenu(savedProfile());}
});
let bootFailed=false;let lastLoadProgress=performance.now();
const failBoot=(message:string)=>{if(boot.ready||bootFailed)return;bootFailed=true;boot.fail(message);ui.showBootError(message);};
window.setInterval(()=>{if(!boot.ready&&performance.now()-lastLoadProgress>30000)failBoot('O carregamento parou de responder. Recarregue ou experimente o modo compatível.');},1000);
const progress=()=>{if(bootFailed)return;ui.setBootProgress(boot.progress,'Preparando os caminhos');if(boot.ready&&boot.showMenu())ui.showMainMenu(savedProfile());};
scene.onAssetProgress=value=>{lastLoadProgress=performance.now();boot.assetProgress(value);progress();};
scene.onAssetError=key=>failBoot(`Não foi possível carregar ${key}. Recarregue para tentar novamente.`);
scene.onReady=()=>{
 const draw=game.loop.callback;let nextFrame=0,accumulated=0;game.loop.callback=(time,delta)=>{accumulated+=delta;if(time+1<nextFrame)return;nextFrame=Math.max(nextFrame+1000/frameCap,time+1000/frameCap-2);draw(time,accumulated);accumulated=0;};
 boot.sceneReady();ui.setGraphicsRenderer(game.renderer.type===Phaser.CANVAS?'canvas':'webgl');progress();};
scene.onPose=(player,animation,frame)=>{if(audioAvailable)sound.pose(player,animation,frame);};
scene.onLab=info=>ui.updateLab(info);
scene.onPreviewSettings=settings=>applyDisplay(settings);
void Promise.all([document.fonts.load('16px Cinzel'),document.fonts.load('16px "Alegreya Sans"')]).then(()=>{boot.fontsReady();progress();}).catch(()=>{boot.fontsReady();progress();});
const game=new Phaser.Game({
 type:canvasRenderer?Phaser.CANVAS:Phaser.AUTO,parent:'game',backgroundColor:'#14262d',pixelArt:true,roundPixels:true,
 scale:{mode:Phaser.Scale.NONE,width:Math.round(innerWidth*preferences.renderScale),height:Math.round(innerHeight*preferences.renderScale)},
 scene:[scene],render:{antialias:false,pixelArt:true,maxTextures:8,maxLights:8},audio:{noAudio:true},
 banner:false,fps:{target:60,smoothStep:true}
});
function applyDisplay(settings:typeof preferences){
 game.scale.resize(Math.round(innerWidth*settings.renderScale),Math.round(innerHeight*settings.renderScale));
 game.canvas.style.width=`${innerWidth}px`;game.canvas.style.height=`${innerHeight}px`;
 // A frame deadline around Phaser's callback retains elapsed time across skipped frames.
 frameCap=settings.fpsLimit;
}
game.events.once('ready',()=>applyDisplay(preferences));
window.addEventListener('resize',()=>applyDisplay(loadSettings()));
const input=new GameInput({
 action:act,blocked:()=>!network.playerId||ui.isTyping(),
 map:()=>ui.toggleMap(),inventory:()=>ui.toggleInventory(),menu:()=>ui.toggleMenu(),chat:()=>ui.focusChat(),
 aim:(x,y)=>scene.getAim(x,y)
});
network.onStatus=text=>ui.setConnection(text==='Conectado'?'':text);
network.onStage=(stage,text)=>{if(stage==='error')boot.fail(text||'Falha de conexão');if(stage==='syncing')boot.authenticated();ui.setConnectionStage(stage,text);};
network.onClose=()=>{input.clear();prediction.clear();world=null;scene.clearWorld();};
network.onMessage=message=>{
 if(message.type==='welcome')ui.welcome(message.playerId,message.dev);
 else if(message.type==='snapshot'){
  world=message.world;
  const player=world.players.find(p=>p.id===network.playerId);
  if(player){prediction.reconcile(player);sound.enabled=player.settings.sound;}
  scene.setWorld(world,network.playerId);
  ui.update(world,network.playerId,network.ping);
  if(player&&boot.enterWorld()){ui.setSavedProfile(savedProfile());ui.worldReady();}
 } else if(message.type==='events'){
  scene.playEvents(message.events);
  ui.message(message);
  const me=world?.players.find(p=>p.id===network.playerId);
  for(const event of message.events)if(event.region===me?.region)sound.play(event);
 } else ui.message(message);
};
window.setInterval(()=>{
 if(!network.playerId)return;
 const state=input.sample();network.send({type:'input',input:state});prediction.push(state);
 scene.setPrediction(prediction.body);
 if(audioAvailable)sound.update(world?.players.find(player=>player.id===network.playerId)||null,world||undefined);
},1000/CONFIG.tickRate);
window.setInterval(()=>{
 const fps=scene.renderFps;ui.setStats(fps);
 const memory=(performance as Performance&{memory?:{usedJSHeapSize:number}}).memory;
 Object.defineProperty(window,'__NARULEM_METRICS__',{value:Object.freeze({fps,...scene.metrics(),heapMB:memory?Math.round(memory.usedJSHeapSize/1048576):null}),configurable:true});
},500);
window.addEventListener('beforeunload',()=>network.close());
