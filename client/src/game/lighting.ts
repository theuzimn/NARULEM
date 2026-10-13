import Phaser from 'phaser';
import type {EnvironmentState,GameEvent,RegionId} from '../../../shared/types.js';
import {DEFAULT_SETTINGS,type ClientSettings} from '../settings.js';
import {deriveGraphicsBudget} from './graphics-budget.js';
import {sampleWind} from './wind.js';

type LitObject=Phaser.GameObjects.Image|Phaser.GameObjects.Sprite;
export interface WorldLightSource {x:number;y:number;warm:boolean}
interface Pulse {x:number;y:number;born:number;duration:number;color:number;strength:number}
/** Bounded native Light2D pool plus Canvas-safe glow/cone presentation. No offscreen buffers per frame. */
export class WorldLighting {
 private settings:ClientSettings={...DEFAULT_SETTINGS};
 private registered=new Set<LitObject>();
 private normalApplied=new Set<LitObject>();
 private pool:Phaser.GameObjects.Light[]=[];
 private pulses:Pulse[]=[];
 private glow:Phaser.GameObjects.Graphics;
 private shafts:Phaser.GameObjects.Graphics;
 private now=0;
 private activeLights=0;
 private activeShafts=0;
 previewAngle:number|null=null;
 readonly webgl:boolean;
 constructor(private scene:Phaser.Scene,private region:RegionId){
  this.webgl=scene.game.renderer.type===Phaser.WEBGL;
  this.glow=scene.add.graphics().setDepth(10);this.shafts=scene.add.graphics().setDepth(9);
  this.configure(this.settings);
 }
 configure(settings:ClientSettings){
  this.settings={...settings};const target=this.webgl&&settings.dynamicLighting?deriveGraphicsBudget(settings).lights:0;
  if(target){this.scene.lights.enable().setAmbientColor(this.region==='cave'?0x617781:0x99aba5);}
  while(this.pool.length<target)this.pool.push(this.scene.lights.addLight(0,0,1,0xffffff,0));
  while(this.pool.length>target)this.scene.lights.removeLight(this.pool.pop()!);
  for(const object of this.registered)this.applyPipeline(object);
  if(!settings.dynamicLighting)this.pulses=[];
 }
 /** Register once per creation; texture changes are checked during update for combat-atlas swaps. */
 register(object:LitObject){this.registered.add(object);this.applyPipeline(object);}
 unregister(object:LitObject){if(this.normalApplied.delete(object)&&object.active)object.resetPipeline();this.registered.delete(object);}
 private applyPipeline(object:LitObject){
  const use=this.webgl&&this.settings.dynamicLighting&&this.settings.normalLighting&&object.texture.dataSource.length>0;
  if(use&&!this.normalApplied.has(object)){object.setPipeline('Light2D');this.normalApplied.add(object);}
  else if(!use&&this.normalApplied.delete(object))object.resetPipeline();
 }
 pulse(event:GameEvent,now=this.now){
  if(event.region!==this.region||!this.settings.dynamicLighting||this.settings.flashIntensity===0)return;
  const kind=event.type;
  if(!['attack','hit','perfect','parry','phase','bossIntro','mine','activate'].includes(kind))return;
  const strong=kind==='perfect'||kind==='phase'||kind==='bossIntro';
  this.pulses.push({x:event.x,y:event.y-30,born:now,duration:strong?320:150,color:kind==='perfect'?0x92eee0:kind==='phase'?0xe88d68:0xf2d4a0,strength:(strong?1.6:.8)*this.settings.flashIntensity});
  if(this.pulses.length>4)this.pulses.shift();
 }
 update(now:number,playerX:number,playerY:number,sources:readonly WorldLightSource[],environment?:EnvironmentState,phase=1){
  this.now=now;this.activeLights=0;this.activeShafts=0;this.glow.clear();this.shafts.clear();
  for(const object of this.registered){if(!object.active){this.registered.delete(object);this.normalApplied.delete(object);}else this.applyPipeline(object);}
  this.pulses=this.pulses.filter(p=>now-p.born<p.duration);
  const camera=this.scene.cameras.main,view=camera.worldView,wind=sampleWind(environment,now),budget=deriveGraphicsBudget(this.settings);
  const nearby=sources.filter(p=>p.x>view.x-220&&p.x<view.right+220&&p.y>view.y-180&&p.y<view.bottom+180).sort((a,b)=>Math.abs(a.x-playerX)-Math.abs(b.x-playerX));
  const lit:{x:number;y:number;radius:number;color:number;intensity:number}[]=[];
  if(this.settings.dynamicLighting){
   lit.push({x:playerX+(this.previewAngle===null?-150:Math.cos(this.previewAngle*Math.PI/180)*150),y:playerY-45+(this.previewAngle===null?-195:Math.sin(this.previewAngle*Math.PI/180)*150),radius:680,color:this.region==='arena'&&phase===3?0xefae99:0xd9ead8,intensity:this.previewAngle===null?.35:.9});
   // Reserve a pool entry for contact flashes so many lanterns cannot starve combat feedback.
   const recent=this.pulses.at(-1);
   if(recent)lit.push({x:recent.x,y:recent.y,radius:180,color:recent.color,intensity:recent.strength*Math.max(0,1-(now-recent.born)/recent.duration)});
   for(const light of nearby.slice(0,Math.max(0,budget.lights-lit.length))){
    const flicker=this.settings.environmentAnimation?Math.sin(now*.006+light.x)*.08:0;
    lit.push({x:light.x,y:light.y,radius:light.warm?178:145,color:light.warm?0xffca83:0x98ded5,intensity:.48+flicker});
   }
   for(const light of lit.slice(1)){
    const alpha=Math.min(.09,light.intensity*.035);
    this.glow.fillStyle(light.color,alpha*.45).fillCircle(light.x,light.y,light.radius*.33);
    this.glow.fillStyle(light.color,alpha).fillCircle(light.x,light.y,light.radius*.14);
   }
  }
  for(let i=0;i<this.pool.length;i++){
   const light=lit[i],item=this.pool[i];
   if(light){item.setPosition(light.x,light.y).setRadius(light.radius).setColor(light.color).setIntensity(light.intensity);this.activeLights++;}
   else item.setIntensity(0).setRadius(1);
  }
  if(this.region==='elyra'&&budget.shafts>0){
   const weather=environment?.kind,cloud=weather==='rain'?.28:weather==='mist'?.58:1;
   for(let i=0;i<budget.shafts;i++){
    const x=140+i*(3600/budget.shafts),length=370+(i%3)*64;
    if(x<view.x-240||x>view.right+280)continue;
    const movement=this.settings.environmentAnimation?wind.x*24+Math.sin(now*.00043+i)*12:0;
    const alpha=(.018+(this.settings.environmentAnimation?wind.gust*.012:.006))*cloud;
    // Separated canopy openings, five fading cone segments: no ray tracing or fullscreen bloom.
    for(let band=0;band<5;band++){
     const top=-60+band*length/5,bottom=top+length/5,lean=130+movement;
     const leftTop=x-(top+60)/length*lean,rightTop=leftTop+24+(top+60)*.12;
     const leftBottom=x-(bottom+60)/length*lean,rightBottom=leftBottom+24+(bottom+60)*.12;
     this.shafts.fillStyle(0xe6dda7,alpha*(1-band*.15));
     this.shafts.fillPoints([{x:leftTop,y:top},{x:rightTop,y:top},{x:rightBottom,y:bottom},{x:leftBottom,y:bottom}],true);
    }
    this.activeShafts++;
   }
  }
 }
 get metrics(){return {lights:this.activeLights,shafts:this.activeShafts,normalObjects:this.normalApplied.size,normalLightingActive:this.webgl&&this.settings.dynamicLighting&&this.settings.normalLighting,normalFallback:!this.webgl?'Canvas: albedo e halos estilizados; Light2D indisponível.':!this.settings.normalLighting?'Normais desativadas nas opções.':!this.settings.dynamicLighting?'Ative iluminação dinâmica para usar normais.':null};}
 destroy(){for(const object of this.normalApplied)if(object.active)object.resetPipeline();for(const light of this.pool)this.scene.lights.removeLight(light);this.pool=[];this.registered.clear();this.normalApplied.clear();this.glow.destroy();this.shafts.destroy();}
}
