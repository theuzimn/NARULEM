import Phaser from 'phaser';
import { getWeapon } from '../../../shared/weapons.js';
import type { PlayerState } from '../../../shared/types.js';
import { handAttachment, characterPose, WEAPON_GRIPS } from '../../../shared/animation-data.js';

/** Same authored wrist/shaft pose as the body atlas. Trails sample the real rendered tip. */
export class WeaponVisual {
 readonly front:Phaser.GameObjects.Image;readonly back:Phaser.GameObjects.Image;readonly trail:Phaser.GameObjects.Graphics;
 private points:{x:number;y:number}[]=[];private attackId=-1;phase='idle';
 anchors={primary:{x:0,y:0},secondary:{x:0,y:0},tip:{x:0,y:0},twoHanded:false};
 constructor(scene:Phaser.Scene){this.back=scene.add.image(0,0,'weapon-sword').setVisible(false);this.front=scene.add.image(0,0,'weapon-sword').setVisible(false);this.trail=scene.add.graphics();}
 update(player:PlayerState,now:number,visible:boolean,animation:string,frame:number,preview=false){
  const weapon=getWeapon(player.equippedWeapon),attack=player.attack;this.trail.clear();
  if(!weapon||!visible||['consume','open','activate','interact','pickup','gather'].includes(animation)){this.front.setVisible(false);this.back.setVisible(false);this.points=[];return;}
  const facing=player.facing,dual=weapon.category==='daggers',pose=characterPose(animation,frame,weapon.category);
  const grip=handAttachment(animation,frame,false,weapon.category),rear=handAttachment(animation,frame,true,weapon.category);
  const angle=(facing===1?0:Math.PI)+pose.weaponAngle*facing,handX=facing*grip.x,handY=grip.y;
  this.front.setVisible(true).setTexture(`weapon-${weapon.id}`).setOrigin(weapon.pivot.x/96,weapon.pivot.y/96).setScale(weapon.scale,facing*weapon.scale).setPosition(handX,handY).setRotation(angle);
  this.back.setVisible(dual).setTexture(`weapon-${weapon.id}`).setOrigin(weapon.pivot.x/96,weapon.pivot.y/96).setScale(weapon.scale,facing*weapon.scale).setPosition(facing*rear.x,rear.y).setRotation(angle+facing*.8);
  const length=WEAPON_GRIPS[weapon.category].tip*weapon.scale;
  this.anchors={primary:{x:handX,y:handY},secondary:{x:facing*rear.x,y:rear.y},tip:{x:handX+Math.cos(angle)*length,y:handY+Math.sin(angle)*length},twoHanded:pose.twoHanded};
  this.phase='idle';const elapsed=attack?now-attack.startedAt:Infinity;
  if(preview&&animation.startsWith('attack'))this.phase=frame<3?'startup':frame<6?'active':'recovery';
  else if(attack&&elapsed>=0&&elapsed<attack.startup+attack.active+attack.recovery){this.phase=elapsed<attack.startup?'startup':elapsed<attack.startup+attack.active?'active':'recovery';if(attack.id!==this.attackId){this.points=[];this.attackId=attack.id;}}
  if(this.phase==='active'){
   const point=this.anchors.tip,last=this.points.at(-1);if(!last||Math.hypot(point.x-last.x,point.y-last.y)>1)this.points.push({...point});if(this.points.length>7)this.points.shift();
   this.points.forEach((p,i)=>{if(i)this.trail.lineStyle(i===this.points.length-1?3:2,weapon.tint,i/this.points.length*.65).lineBetween(this.points[i-1].x,this.points[i-1].y,p.x,p.y);});
  }else this.points=[];
 }
}
