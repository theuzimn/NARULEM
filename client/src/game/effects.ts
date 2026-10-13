import { deriveGraphicsBudget } from './graphics-budget.js';
import { SURFACE_FEEDBACK, surfaceAt } from '../../../shared/surfaces.js';
import Phaser from 'phaser';
import type { GameEvent } from '../../../shared/types.js';
import { getWeapon } from '../../../shared/weapons.js';
import { DEFAULT_SETTINGS, type ClientSettings } from '../settings.js';

interface Particle { x:number;y:number;vx:number;vy:number;life:number;max:number;size:number;color:number }
interface Ring { x:number;y:number;life:number;max:number;color:number;radius:number;slash:boolean;facing:number }
interface FloatLabel { text:Phaser.GameObjects.Text;life:number;max:number;y:number }

/** Bounded reusable pools, all advanced by the scene's single frame update. */
export class Effects {
  private graphics:Phaser.GameObjects.Graphics;
  private particles:Particle[]=Array.from({length:256},()=>({x:0,y:0,vx:0,vy:0,life:0,max:1,size:2,color:0xffffff}));
  private rings:Ring[]=Array.from({length:20},()=>({x:0,y:0,life:0,max:1,color:0xffffff,radius:1,slash:false,facing:1}));
  private labels:FloatLabel[]=[];
  private settings:ClientSettings={...DEFAULT_SETTINGS};
  private ghosts:{image:Phaser.GameObjects.Image;life:number}[]=[];
  private budget=100;
  private impacts:{x:number;y:number;life:number;color:number;heavy:boolean}[]=Array.from({length:8},()=>({x:0,y:0,life:0,color:0xffffff,heavy:false}));
  constructor(private scene:Phaser.Scene) {
    this.graphics=scene.add.graphics().setDepth(40);
    for(let i=0;i<6;i++)this.ghosts.push({image:scene.add.image(0,0,'player').setOrigin(.5,1).setDepth(13).setVisible(false),life:0});
    for(let i=0;i<18;i++)this.labels.push({text:scene.add.text(0,0,'',{fontFamily:'"Alegreya Sans",sans-serif',fontStyle:'bold',fontSize:'17px',color:'#f4dfa8',stroke:'#22323c',strokeThickness:4}).setOrigin(.5).setDepth(43).setVisible(false),life:0,max:1,y:0});
  }
  configure(settings:ClientSettings){this.settings=settings;const quality=settings.vfxQuality==='low'?.7:settings.vfxQuality==='medium'?.85:1;this.budget=Math.floor(deriveGraphicsBudget(settings).combat*quality);for(let i=this.budget;i<this.particles.length;i++)this.particles[i].life=0;}
  adapt(fps:number){if(this.settings.vfxQuality==='auto')this.budget=Math.round(deriveGraphicsBudget(this.settings).combat*(fps<35?.6:fps<48?.8:1));}
  get count(){return this.particles.filter(p=>p.life>0).length+this.rings.filter(r=>r.life>0).length+this.ghosts.filter(g=>g.life>0).length;}
  ghost(x:number,y:number,frame:number,facing:number){const ghost=this.ghosts.find(g=>g.life<=0);if(!ghost)return;ghost.life=170;ghost.image.setPosition(x,y).setFrame(frame).setFlipX(facing<0).setTint(0x9bcece).setAlpha(.28).setVisible(true);}
  burst(x:number,y:number,color:number,count=12,power=110) {
    let remaining=Math.max(1,Math.round(count*this.budget/100));
    let used=0;
    for(const p of this.particles) {
      if(++used>this.budget)break;
      if(p.life>0)continue;
      p.x=x;p.y=y;p.vx=(Math.random()-.5)*power*2;p.vy=-Math.random()*power-15;p.life=250+Math.random()*330;p.max=p.life;p.size=Math.random()>.7?4:2;p.color=color;
      if(--remaining<=0)break;
    }
  }
  circle(x:number,y:number,color:number,radius:number,slash=false,facing=1) {
    const ring=this.rings.find(r=>r.life<=0)||this.rings[0];
    Object.assign(ring,{x,y,color,radius,slash,facing,life:slash?160:380,max:slash?160:380});
  }
  label(x:number,y:number,value:string,color='#f1d69a',size=17) {
    const l=this.labels.find(label=>label.life<=0)||this.labels[0];
    l.life=850;l.max=850;l.y=y;l.text.setText(value).setPosition(x,y).setColor(color).setFontSize(size).setAlpha(1).setVisible(true);
  }
  event(event:GameEvent,facing:number,local:boolean):number {
    const {x,y,type}=event;
    if(type==='attack'){
      if(event.text==='slam'){
        this.circle(x,y-2,0xecaf82,260);this.burst(x,y-4,0xecaf82,32,220);
      }else if(event.text==='wave'){
        this.circle(x,y-20,0xedc991,110);this.burst(x,y-20,0xf0d69b,20,150);
      }else if(event.text==='charge'){
        this.burst(x,y-20,0xeab087,20,150);
      }else if(!event.weaponId)this.burst(x+facing*30,y-26,0xd8d9ad,4,65);
    }
    if(type==='hit'){
      const category=event.weaponId?getWeapon(event.weaponId)?.category:null;
      const color=category==='katana'?0xd8e7bc:category==='scythe'?0xc3acd2:category==='hammer'?0xe9b278:0xedc495;
      this.burst(x,y-23,color,10,120);
      const mark=this.impacts.find(i=>i.life<=0);if(mark)Object.assign(mark,{x,y:y-23,life:110,color,heavy:['hammer','greatsword','pickaxe'].includes(category||'')});
      if(event.amount)this.label(x,y-51,String(event.amount),local?'#f1a894':'#f4dfad');
      const heavy=event.weaponId&&['hammer','greatsword'].includes(getWeapon(event.weaponId)?.category||'');
      if(local){this.shake(heavy?110:65,heavy?.004:.0018);return heavy?55:25;}
    }
    if(type==='parry'&&!event.text){this.circle(x+facing*8,y-22,0xafd9d0,30);return 0;}
    if(type==='parry'||type==='perfect'){
      const perfect=type==='perfect';
      this.circle(x,y-21,perfect?0xffe5a6:0xa9d9d2,perfect?99:61);
      this.burst(x,y-23,perfect?0xffe5a6:0xa9d9d2,perfect?30:18,190);
      this.label(x,y-71,perfect?'PERFECT':'PARRY',perfect?'#ffe3a5':'#bce0d6',12);
      if(local){this.shake(perfect?110:70,perfect?.004:.002);if(perfect&&this.settings.flashIntensity>0)this.scene.cameras.main.flash(65,180,215,204,false,(_camera:Phaser.Cameras.Scene2D.Camera,progress:number)=>{this.scene.cameras.main.flashEffect.alpha=(1-progress)*this.settings.flashIntensity*.28;});return perfect?65:38;}
    }
    if(type==='dash')this.burst(x,y-13,0x90c8bb,9,85);
    if(type==='jump'||type==='land')this.burst(x,y-2,SURFACE_FEEDBACK[surfaceAt(event.region,event.x,event.y)].color,type==='land'?10:5,45);
    if(type==='gather'){this.burst(x,y-15,0xc5d6a3,8,50);}
    if(type==='discovery'){this.circle(x,y-25,0xe8d69b,70);}
    if(type==='mine'){this.burst(x,y-14,0xe0c69d,18,140);this.circle(x,y-13,0xd9c7a1,31);}
    if(type==='loot'){
      this.burst(x,y-17,0xa8cfa4,8,45);
      if(event.text)this.label(x,y-46,event.text,'#b7d4ae',11);
    }
    if(type==='death'){this.burst(x,y-20,0x90ada8,25,145);this.circle(x,y-20,0x98b5ab,50);}
    if(type==='secret'){this.burst(x,y-35,0xffe4a5,35,170);this.circle(x,y-28,0xffe2a6,135);}
    if(type==='phase'||type==='bossIntro'){this.burst(x,y-80,0xf8ba80,35,220);this.circle(x,y-60,0xeabc81,180);if(local)this.shake(180,.005);}
    if(type==='victory'){this.burst(x,y-100,0xffdea0,70,230);this.circle(x,y-90,0xffe9b6,230);this.label(x,y-210,'VALE LIBERTO','#ffe5b0',22);if(local)this.shake(200,.004);}
    return 0;
  }
  private shake(duration:number,intensity:number){if(this.settings.screenShake)this.scene.cameras.main.shake(duration,intensity*this.settings.screenShake);}
  trail(x:number,y:number,facing:number) {
    const p=this.particles.slice(0,this.budget).find(p=>p.life<=0);if(!p)return;
    Object.assign(p,{x:x-facing*12,y:y-8-Math.random()*27,vx:-facing*70,vy:0,life:150,max:150,size:5,color:0x8ec2b4});
  }
  update(delta:number) {
    const dt=Math.min(delta,45)/1000,g=this.graphics;g.clear();
    for(const impact of this.impacts){if(impact.life<=0)continue;impact.life-=delta;const a=Math.max(0,impact.life/110)*this.settings.flashIntensity,r=impact.heavy?24:15;g.fillStyle(impact.color,a);g.fillTriangle(impact.x-r,impact.y-4,impact.x+r,impact.y+4,impact.x,impact.y+1);g.fillTriangle(impact.x-3,impact.y-r*.65,impact.x+3,impact.y+r*.65,impact.x,impact.y);g.fillStyle(0xfff2ce,a).fillRect(impact.x-2,impact.y-2,4,4);}
    for(const ghost of this.ghosts){if(ghost.life<=0)continue;ghost.life-=delta;ghost.image.setAlpha(Math.max(0,ghost.life/170)*.28).setVisible(ghost.life>0);}
    for(const p of this.particles){if(p.life<=0)continue;p.life-=delta;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=180*dt;g.fillStyle(p.color,Math.max(0,p.life/p.max)).fillRect(Math.round(p.x),Math.round(p.y),p.size,p.size);}
    for(const r of this.rings){
      if(r.life<=0)continue;r.life-=delta;const alpha=Math.max(0,r.life/r.max),progress=1-alpha;
      g.lineStyle(r.slash?7*alpha+1:2,r.color,alpha*.9);
      if(r.slash){
        g.beginPath();const angle=r.facing>0?-.9:Math.PI-.9;g.arc(r.x,r.y,r.radius*(.8+progress*.2),angle,angle+1.9);g.strokePath();
        g.lineStyle(2,0xfff7d2,alpha);g.beginPath();g.arc(r.x,r.y,r.radius*.78,angle+.2,angle+1.7);g.strokePath();
      } else {g.strokeCircle(r.x,r.y,r.radius*(.25+progress*.75));g.lineStyle(1,r.color,alpha*.4).strokeCircle(r.x,r.y,r.radius*(.18+progress*.6));}
    }
    for(const l of this.labels){if(l.life<=0)continue;l.life-=delta;l.y-=delta*.045;l.text.setY(l.y).setAlpha(Math.min(1,l.life/220));if(l.life<=0)l.text.setVisible(false);}
  }
  reset() {for(const impact of this.impacts)impact.life=0;for(const p of this.particles)p.life=0;for(const r of this.rings)r.life=0;for(const ghost of this.ghosts){ghost.life=0;ghost.image.setVisible(false);}for(const l of this.labels){l.life=0;l.text.setVisible(false);}this.graphics.clear();}
  destroy() {this.graphics.destroy();for(const l of this.labels)l.text.destroy();for(const g of this.ghosts)g.image.destroy();}
}
