import { COMBAT_ANIMATIONS, characterPose } from '../../../shared/animation-data.js';
import type { ClientSettings } from '../settings.js';
import type { AnimationLabOptions } from '../presentation-types.js';
import Phaser from 'phaser';
import { CONFIG } from '../../../shared/config.js';
import { ANIMATIONS, ENEMY_ANIMATIONS, ENEMY_FRAMES, type AnimationName } from '../../../shared/animation-data.js';
import { getWeapon } from '../../../shared/weapons.js';
import { REGIONS } from '../../../shared/world.js';
import type { Body, EnemyState, PlayerState } from '../../../shared/types.js';
import { LABEL_STYLE } from './landscape.js';
import { WeaponVisual } from './weapon-visual.js';
import { advancePlayerAnimation, createAnimationMemory, queueAnimationCue, type AnimationCue } from './animation-state.js';

type ActorState=PlayerState|EnemyState;
const NAMES:Record<string,string>={slime:'Slime de orvalho',wolf:'Lobo do bosque',sentinel:'Sentinela das Ruínas',guardian:'GUARDIÃO DO VALE',thornling:'Espinheiro errante',mistwolf:'Lobo da névoa',elderbloom:'ANCIÃO FLORESCENTE'};
const PLAYER_COLORS=[0xffffff,0xe4e6ff,0xffe3c8,0xccf2dd,0xf5dbe9];
export class Actor {
 readonly container:Phaser.GameObjects.Container;
 readonly image:Phaser.GameObjects.Image;
 readonly bars:Phaser.GameObjects.Graphics;
 readonly isEnemy:boolean;
 readonly scale=1;
 readonly weapon:WeaponVisual|null;
 state:ActorState;
 animation='idle';
 frame=0;
 review:{options:AnimationLabOptions;frame:number}|null=null;
 private shadowQuality:ClientSettings['shadowQuality']='low';
 private flashIntensity=.55;
 private hurtKind:'hurt'|'hurtHeavy'|'knockback'='hurt';
 private guides:Phaser.GameObjects.Graphics;
 private gripCover:Phaser.GameObjects.Graphics;
 private shadow:Phaser.GameObjects.Ellipse;
 private contactShadow:Phaser.GameObjects.Ellipse;
 private name:Phaser.GameObjects.Text;
 private warning:Phaser.GameObjects.Text;
 private graphics:Phaser.GameObjects.Graphics;
 private staggerStars:Phaser.GameObjects.Graphics;
 private animationAt=0;
 private telegraphStart=0;
 private hitUntil=0;
 private perfectUntil=0;
 private phaseUntil=0;
 private playerAnimation=createAnimationMemory();
 private previewState:{name:AnimationName;startedAt:number}|null=null;
 private shadowWidth:number;
 private wasTelegraph=false;
 private lastFacing=1;
 private turnUntil=0;
 private top:number;
 constructor(private scene:Phaser.Scene,state:ActorState,readonly local:boolean){
  this.state=state;this.isEnemy='kind'in state;
  const key='kind'in state?state.kind:'player';
  this.top='kind'in state?ENEMY_FRAMES[state.kind].height:80;
  this.container=scene.add.container(state.x,state.y).setDepth(local?17:14);
  this.shadowWidth=['guardian','elderbloom'].includes(key)?114:['wolf','mistwolf'].includes(key)?64:36;
  this.shadow=scene.add.ellipse(0,-1,this.shadowWidth,8,0x101f29,.27);
  this.contactShadow=scene.add.ellipse(0,-1,this.shadowWidth*.6,4,0x111f26,.34);
  this.playerAnimation=createAnimationMemory(scene.time.now,state.grounded);
  this.image=scene.add.image(0,0,key,0).setOrigin(.5,1);
  this.bars=scene.add.graphics();this.graphics=scene.add.graphics();this.staggerStars=scene.add.graphics();
  this.name=scene.add.text(0,-this.top-15,'kind'in state?NAMES[state.kind]:state.name,{...LABEL_STYLE,fontSize:'11px',color:local?'#f0e4c2':this.isEnemy?'#c4c8be':'#add9d0'}).setOrigin(.5);
  this.warning=scene.add.text(0,-this.top-40,'',{...LABEL_STYLE,fontSize:'12px',color:'#ffe1a0',fontStyle:'bold',backgroundColor:'#493f3c',padding:{x:6,y:4}}).setOrigin(.5).setVisible(false);
  this.weapon=this.isEnemy?null:new WeaponVisual(scene);
  this.container.add([this.graphics,this.shadow,this.contactShadow]);
  if(this.weapon)this.container.add([this.weapon.back,this.weapon.trail]);
  this.container.add(this.image);
  if(this.weapon)this.container.add(this.weapon.front);
  this.gripCover=scene.add.graphics();this.container.add(this.gripCover);
  this.guides=scene.add.graphics();this.container.add([this.bars,this.staggerStars,this.name,this.warning,this.guides]);
 }
 setState(state:ActorState){if(Math.hypot(this.container.x-state.x,this.container.y-state.y)>270)this.container.setPosition(state.x,state.y);this.state=state;}
 configure(settings:ClientSettings){this.shadowQuality=settings.shadowQuality;this.flashIntensity=settings.flashIntensity;}
 hit(now:number,amount=0){this.hurtKind=amount>=28?'knockback':amount>=16?'hurtHeavy':'hurt';this.hitUntil=now+(amount>=16?280:190);}
 attack(_now:number){/* AttackState carries the authoritative animation clock. */}
 perfect(now:number){this.perfectUntil=now+280;}
 phase(now:number){this.phaseUntil=now+900;}
 cue(action:AnimationCue|'loot',now:number){if(!this.isEnemy)this.playerAnimation=queueAnimationCue(this.playerAnimation,action==='loot'?'pickup':action,now);}
 preview(name:AnimationName|null,now:number){if(!this.isEnemy)this.previewState=name?{name,startedAt:now}:null;}
 update(time:number,serverNow:number,delta:number,prediction:Body|null,debug:boolean){
  const entity=this.state,target=this.local&&prediction?prediction:entity,camera=this.scene.cameras.main;
  if(target.x<camera.worldView.left-260||target.x>camera.worldView.right+260){this.container.setVisible(false);return;}
  this.container.setVisible(true);
  const blend=this.local?1:1-Math.exp(-Math.min(delta,100)/57);
  this.container.x=Math.round(Phaser.Math.Linear(this.container.x,target.x,blend));this.container.y=Math.round(Phaser.Math.Linear(this.container.y,target.y,blend));
  const moving=Math.abs(target.vx)>9;
  let animation:string,frame:number|undefined;
  const attack='attack'in entity?entity.attack:null;
  if(this.isEnemy){
   const enemy=entity as EnemyState;
   if(target.facing!==this.lastFacing)this.turnUntil=time+120;
   animation=entity.hp<=0?'death':time<this.phaseUntil?'phase':time<this.hitUntil?'hurt':enemy.state==='telegraph'?'telegraph':enemy.state==='attack'?'attack':enemy.state==='stagger'?'stagger':time<this.turnUntil?'turn':moving?'walk':'idle';
  }else{
   const p=entity as PlayerState;
   const weapon=getWeapon(p.equippedWeapon),attackingWeapon=attack?getWeapon(attack.weaponId):null;
   const motion=attack&&attackingWeapon?(attack.skill?attackingWeapon.skill:attackingWeapon.combo[attack.comboIndex%attackingWeapon.combo.length]).motion:undefined;
   if(moving||attack&&attack.id!==this.playerAnimation.lastAttackId||p.dashUntil>serverNow||p.parryUntil>serverNow)this.previewState=null;
   const animationKey=attack&&attackingWeapon?(attack.skill?attackingWeapon.skill:attackingWeapon.combo[attack.comboIndex%attackingWeapon.combo.length]).animationKey:undefined;
   const result=advancePlayerAnimation(this.playerAnimation,{time,serverNow,body:target,hp:p.hp,dashUntil:p.dashUntil,parryUntil:p.parryUntil,attack,motion,animationKey,hurtKind:this.hurtKind,category:weapon?.category||null,weaponId:p.equippedWeapon,hitUntil:this.hitUntil,perfectUntil:this.perfectUntil,preview:this.previewState});
   this.playerAnimation=result.memory;animation=result.animation;frame=result.frame;this.animationAt=result.memory.animationAt;
  }
  if(this.review){animation=this.review.options.animation||'idle';frame=this.review.frame;}
  if(this.animation!==animation){this.animation=animation;if(this.isEnemy)this.animationAt=time;}
  this.lastFacing=target.facing;
  const definition=this.isEnemy?ENEMY_ANIMATIONS[animation as keyof typeof ENEMY_ANIMATIONS]:ANIMATIONS[animation as keyof typeof ANIMATIONS];
  const elapsedFrames=Math.floor(Math.max(0,time-this.animationAt)*definition.fps/1000);
  frame??=definition.loop?elapsedFrames%definition.frames:Math.min(definition.frames-1,elapsedFrames);
  this.frame=frame;
  if(!this.isEnemy){const weapon=getWeapon((entity as PlayerState).equippedWeapon),combatRow=COMBAT_ANIMATIONS[animation as keyof typeof COMBAT_ANIMATIONS],key=combatRow!==undefined&&weapon?`player-combat-${weapon.category}`:'player',normal=this.review?.options.normals?'-normal':'';this.image.setTexture(key+normal,(combatRow!==undefined&&weapon?combatRow:definition.row)*8+frame);}
  else this.image.setFrame(definition.row*8+frame);
  this.image.setFlipX(target.facing<0);
  const tint='color'in entity?PLAYER_COLORS[entity.color%PLAYER_COLORS.length]:0xffffff;
  if(this.flashIntensity>0&&time<this.hitUntil&&Math.floor(time/45)%2&&time%90<90*this.flashIntensity)this.image.setTintFill(0xffe9c0);else this.image.setTint(tint);
  this.image.setAlpha(entity.hp<=0?Phaser.Math.Clamp(1-(time-this.animationAt-700)/900,0,1):'invulnerableUntil'in entity&&entity.invulnerableUntil>serverNow?.65+Math.sin(time*.045)*.2:1);
  this.weapon?.update(entity as PlayerState,serverNow,entity.hp>0,animation,frame,!!this.review);
  this.gripCover.clear();
  if(this.weapon?.front.visible&&!this.review?.options.normals){const a=this.weapon.anchors;for(const [i,hand]of [a.primary,...(a.twoHanded?[a.secondary]:[])].entries()){this.gripCover.fillStyle(i?0x8c7150:0xb79366).fillRect(Math.round(hand.x)-1,Math.round(hand.y)-2,3,4);this.gripCover.fillStyle(0xe3c59a).fillRect(Math.round(hand.x),Math.round(hand.y)-1,2,1);}}
  const region=REGIONS[entity.region];
  let surfaceY=region.groundY;
  if(!target.grounded)for(const platform of region.platforms)if(target.x>=platform.x-5&&target.x<=platform.x+platform.w+5&&platform.y>=target.y-3)surfaceY=Math.min(surfaceY,platform.y);
  const altitude=target.grounded?0:Math.max(0,surfaceY-target.y),shadowVisible=altitude<160&&entity.hp>0;
  const shadowScale=target.grounded?1:Phaser.Math.Clamp(1-altitude/260,.45,1);
  this.shadow.setPosition(0,target.grounded?-1:altitude).setScale(shadowScale,shadowScale).setAlpha(target.grounded?.27:.21*(1-altitude/175)).setVisible(shadowVisible);
  this.contactShadow.setPosition(0,-1).setVisible(target.grounded&&entity.hp>0);
  this.name.setVisible(entity.hp>0&&(!this.isEnemy||('kind'in entity&&!['guardian','elderbloom'].includes(entity.kind))));
  this.name.setY(!this.isEnemy&&REGIONS[entity.region].npcs.some(npc=>Math.abs(npc.x-target.x)<55)?-145:-this.top-15);
  this.drawBars(entity,debug||!!this.review?.options.hitboxes,serverNow);this.drawStatus(entity,time,serverNow);
  this.shadow.setVisible(this.shadowQuality!=='off'&&shadowVisible);this.contactShadow.setVisible(this.shadowQuality==='high'&&target.grounded&&entity.hp>0);
  this.guides.clear();
  if(this.review){const {options}=this.review,g=this.guides,anchors=this.weapon?.anchors,pose=characterPose(animation,frame,getWeapon((entity as PlayerState).equippedWeapon)?.category);this.name.setVisible(false);this.bars.setVisible(options.hitboxes);this.weapon?.trail.setVisible(options.trails);
   if(options.hurtboxes)g.lineStyle(1,0x80e5b4,.8).strokeRect(-CONFIG.player.width/2,-CONFIG.player.height,CONFIG.player.width,CONFIG.player.height);
   if(options.pivots){for(const point of [pose.pelvis,pose.body,pose.head,pose.shoulderL,pose.shoulderR,pose.armL,pose.armR,pose.kneeL,pose.kneeR])g.fillStyle(0xe3c36d,.9).fillCircle((point[0]-32)*entity.facing,point[1]-80,1.5);}
   if(anchors&&options.grips){for(const [i,point]of [anchors.primary,anchors.secondary].entries())g.lineStyle(1,i?0x8ac9e9:0xffc88b).strokeCircle(point.x,point.y,3);}
   if(anchors&&options.tips){g.lineStyle(1,0xe7ae83,.7).lineBetween(anchors.primary.x,anchors.primary.y,anchors.tip.x,anchors.tip.y);g.fillStyle(0xffd38d).fillCircle(anchors.tip.x,anchors.tip.y,2);}
  }else{this.bars.setVisible(true);this.weapon?.trail.setVisible(true);}
 }
 private drawBars(entity:ActorState,debug:boolean,serverNow:number){
  const g=this.bars;g.clear();if(entity.hp<=0)return;
  const boss='kind'in entity&&['guardian','elderbloom'].includes(entity.kind);
  if((entity.hp<entity.maxHp||!this.isEnemy)&&!boss){const w=this.isEnemy?44:40,y=-this.top-6;g.fillStyle(0x172d35,.95).fillRect(-w/2-1,y-1,w+2,5);g.fillStyle(this.isEnemy?0xc28977:0x98b88b).fillRect(-w/2,y,w*(entity.hp/entity.maxHp),3);}
  if(this.local)g.lineStyle(1,0x9cc9b2,.65).strokeEllipse(0,0,36,8);
  if(debug){
   const w=this.isEnemy?('kind'in entity&&['guardian','elderbloom'].includes(entity.kind)?130:40):CONFIG.player.width;
   const h=this.isEnemy?this.top*.8:CONFIG.player.height;
   g.lineStyle(1,0x7cff90,.8).strokeRect(-w/2,-h,w,h);
   if('attack'in entity&&entity.attack){const a=entity.attack,weapon=getWeapon(a.weaponId);if(weapon){const move=a.skill?weapon.skill:weapon.combo[a.comboIndex%weapon.combo.length];const angle=Math.atan2(a.aimY,a.aimX),active=serverNow>=a.startedAt+a.startup&&serverNow<a.startedAt+a.startup+a.active;g.lineStyle(1,active?0xff875f:0xe4d476,.7);g.beginPath();if(move.motion==='thrust'){const sideX=-a.aimY*25,sideY=a.aimX*25;g.moveTo(sideX,-28+sideY);g.lineTo(sideX+a.aimX*move.range,-28+sideY+a.aimY*move.range);g.lineTo(-sideX+a.aimX*move.range,-28-sideY+a.aimY*move.range);g.lineTo(-sideX,-28-sideY);}else{g.moveTo(0,-28);g.arc(0,-28,move.range,angle-move.arc*Math.PI/360,angle+move.arc*Math.PI/360);}g.closePath();g.strokePath();}}
   this.name.setText(`${entity.id} · ${this.animation}${this.weapon?' / '+this.weapon.phase:''}`);
  }else this.name.setText('kind'in entity?NAMES[entity.kind]:entity.name);
 }
 private drawStatus(entity:ActorState,time:number,serverNow:number){
  const g=this.graphics,stars=this.staggerStars;g.clear();stars.clear();this.warning.setVisible(false);if(entity.hp<=0)return;
  if('parryUntil'in entity&&entity.parryUntil>serverNow){const perfect=serverNow-entity.parryStarted<CONFIG.parry.perfectWindow;g.lineStyle(perfect?3:2,perfect?0xffe2a0:0xafd9d0,.8);g.beginPath();const a=entity.facing>0?-1.2:Math.PI-1.2;g.arc(entity.facing*15,-43,34,a,a+2.4);g.strokePath();}
  if(!('kind'in entity))return;
  if(entity.state==='telegraph'){
   if(!this.wasTelegraph)this.telegraphStart=serverNow;
   const progress=Phaser.Math.Clamp(1-(entity.telegraphUntil-serverNow)/Math.max(1,entity.telegraphUntil-this.telegraphStart),0,1),boss=['guardian','elderbloom'].includes(entity.kind),danger=boss&&(entity.attackKind==='charge'||entity.attackKind==='slam'),color=danger?0xe9a085:0xedc889;
   let width:number=CONFIG.enemies[entity.kind].range,left=entity.facing>0?-25:-width+25;
   if(entity.attackKind==='slam'){left=-260;width=520;}else if(entity.attackKind==='charge'){width=boss?440:180;left=entity.facing>0?0:-width;}else if(entity.attackKind==='wave'){left=-360;width=720;}
   g.fillStyle(color,.08+progress*.13).fillRect(left,-5,width,8);g.lineStyle(1,color,.65).strokeRect(left,-5,width,8);g.fillStyle(color,.6).fillRect(left,2,width*progress,2);
   for(let x=left+8;x<left+width-5;x+=22)g.fillStyle(color,.4).fillTriangle(x,-5,x+5,-10,x+10,-5);
   if(boss){
    this.warning.setVisible(true).setText(entity.attackKind==='slam'?'SALTE · IMPACTO NO CHÃO':entity.attackKind==='charge'?'DASH · INVESTIDA':entity.attackKind==='wave'?'ONDAS · PARRY OU PULO':entity.attackKind==='combo'?'COMBO · PREPARE O PARRY':'GOLPE · PARRY OU AFASTE-SE');
    // Text.setColor rerasterizes even when unchanged; keep the telegraph texture between frames.
    const warningColor=danger?'#ffc1a4':'#ffe0a0';if(this.warning.style.color!==warningColor)this.warning.setColor(warningColor);
   }
   this.wasTelegraph=true;
  }else this.wasTelegraph=false;
  if(entity.state==='stagger')for(let i=0;i<3;i++){const angle=time*.006+i*Math.PI*2/3;stars.fillStyle(0xc9e8cd).fillRect(Math.cos(angle)*16,-this.top+8+Math.sin(angle)*4,3,3);}
 }
 destroy(){this.container.destroy(true);}
}
