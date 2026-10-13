import { deriveGraphicsBudget } from './graphics-budget.js';
import { sampleWind } from './wind.js';
import Phaser from 'phaser';
import type { EnvironmentState } from '../../../shared/types.js';
import type { ClientSettings } from '../settings.js';

/** Server chooses weather; these bounded, deterministic particles only present it. */
export class Atmosphere {
 private graphics:Phaser.GameObjects.Graphics;
 private amount=0;
 private kind='clear';
 private budget=44;
 private count=0;private mistBands=4;private animated=true;
 constructor(private scene:Phaser.Scene){this.graphics=scene.add.graphics().setDepth(31);}
 configure(settings:ClientSettings){const budget=deriveGraphicsBudget(settings);this.budget=budget.weather;this.mistBands=budget.mistBands;this.animated=settings.environmentAnimation;}
 get particles(){return this.count;}
 update(environment:EnvironmentState|undefined,now:number,delta:number){
  const g=this.graphics;g.clear();this.count=0;
  if(!environment||!this.budget)return;
  const wind=sampleWind(environment,now);if(!this.animated)now=0;
  const wanted=environment.kind;
  if(this.kind!==wanted){this.amount=Math.max(0,this.amount-delta/650);if(this.amount===0)this.kind=wanted;}
  else this.amount=Math.min(1,this.amount+delta/1800);
  if(this.kind==='clear')return;
  const camera=this.scene.cameras.main,view=camera.worldView,w=view.width,h=view.height;
  const seed=environment.seed%1009,t=now*.001,alpha=this.amount;
  if(this.kind==='mist'){
   for(let i=0;i<this.mistBands;i++){
    const drift=Math.sin(t*.08+i+seed)*w*.12,y=view.y+h*(.27+i*.12);
    g.fillStyle(0xa5c6b7,.016*alpha).fillRect(view.x-100+drift,y,w+200,35+i*6);
    g.fillStyle(0xc5d5b5,.012*alpha).fillEllipse(view.centerX+drift,y+15,w*.85,60);
   }
   this.count=this.mistBands;return;
  }
  const rain=this.kind==='rain',number=Math.round(this.budget*(rain?1:.5));
  for(let i=0;i<number;i++){
   const speed=rain?390+i%7*21:40+i%5*7;
   const x=view.x+((i*97.31+seed+t*(rain?-65*wind.x:95*wind.x))%(w+80)+(w+80))%(w+80)-40;
   const y=view.y+((i*61.77+seed+t*speed)%(h+50));
   if(rain){g.lineStyle(1,0xa9c3ba,.24*alpha).lineBetween(Math.round(x),Math.round(y),Math.round(x-3),Math.round(y+11));}
   else {const yy=Math.round(y+Math.sin(t*2+i)*9);g.fillStyle(i%3?0x9eae77:0xd6b278,.54*alpha).fillRect(Math.round(x),yy,i%2?4:2,2);}
  }
  if(rain){
   g.fillStyle(0x274f57,.08*alpha).fillRect(view.x,view.y,w,h);
   const floor=540;
   for(let i=0;i<8;i++){const x=view.x+(i*197+seed)%w,pulse=(t*3+i*.23)%1;g.lineStyle(1,0xbad0b5,(1-pulse)*.22*alpha).strokeEllipse(x,floor+1,3+pulse*13,2+pulse*3);}
  }
  this.count=number;
 }
 destroy(){this.graphics.destroy();}
}
