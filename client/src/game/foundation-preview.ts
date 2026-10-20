import Phaser from 'phaser';
import { ANIMATIONS, characterPose } from '../../../shared/animation-data.js';
import type { AnimationLabOptions } from '../presentation-types.js';
import { FOUNDATION_MANIFEST, FOUNDATION_TEXTURE } from './art.js';

export const FOUNDATION_ANIMATIONS=['idle','walk','run'] as const;
export type FoundationAnimation=typeof FOUNDATION_ANIMATIONS[number];
type Point=[number,number];
const JOINTS=['pelvis','chest','head','shoulderL','elbowL','handL','hipL','kneeL','footL','shoulderR','elbowR','handR','hipR','kneeR','footR'] as const;
type Joint=typeof JOINTS[number];
type Joints=Record<Joint,Point>;
interface FoundationSequence {row:number;startFrame:number;frames:number;fps:number;loop:boolean;joints:Joints[]}
export interface FoundationManifest {frameWidth:number;frameHeight:number;columns:number;pivot:Point;animations:Record<FoundationAnimation,FoundationSequence>}
export const isFoundationAnimation=(value:unknown):value is FoundationAnimation=>FOUNDATION_ANIMATIONS.includes(value as FoundationAnimation);
const isRecord=(value:unknown):value is Record<string,unknown>=>typeof value==='object'&&value!==null;
const isPoint=(value:unknown):value is Point=>Array.isArray(value)&&value.length===2&&value.every(n=>typeof n==='number'&&Number.isFinite(n));

/** Reject mismatched exports instead of showing old-rig guides over the Blender body. */
export function readFoundationManifest(scene:Phaser.Scene):FoundationManifest {
 const value:unknown=scene.cache.json.get(FOUNDATION_MANIFEST);
 if(!isRecord(value)||value.frameWidth!==64||value.frameHeight!==80||value.columns!==16||!isPoint(value.pivot)||!isRecord(value.animations))throw new Error('Geometria inválida no manifesto Foundation 01.');
 for(const [row,name]of FOUNDATION_ANIMATIONS.entries()){
  const sequence=value.animations[name];
  if(!isRecord(sequence)||sequence.row!==row||sequence.startFrame!==row*16||sequence.frames!==16||typeof sequence.fps!=='number'||sequence.fps<=0||!Number.isFinite(sequence.fps)||sequence.loop!==true||!Array.isArray(sequence.joints)||sequence.joints.length!==16||!sequence.joints.every(frame=>isRecord(frame)&&JOINTS.every(joint=>isPoint(frame[joint]))))throw new Error(`Quadros ou juntas inválidos na faixa ${name} de Foundation 01.`);
 }
 const source=scene.textures.get(FOUNDATION_TEXTURE).source[0];
 if(source.width!==1024||source.height!==240)throw new Error('O atlas Foundation 01 precisa medir 1024 × 240 px.');
 return value as unknown as FoundationManifest;
}

const LINKS:readonly (readonly [Joint,Joint])[]=[['pelvis','chest'],['chest','head'],['chest','shoulderL'],['shoulderL','elbowL'],['elbowL','handL'],['chest','shoulderR'],['shoulderR','elbowR'],['elbowR','handR'],['pelvis','hipL'],['hipL','kneeL'],['kneeL','footL'],['pelvis','hipR'],['hipR','kneeR'],['kneeR','footR']];

/** Art-only pair. No Actor, equipment, simulation state, Light2D or player tint. */
export class FoundationPreview {
 readonly container:Phaser.GameObjects.Container;
 private candidate:Phaser.GameObjects.Image;
 private baseline:Phaser.GameObjects.Image;
 private guides:Phaser.GameObjects.Graphics;
 private ground:Phaser.GameObjects.Graphics;
 private labels:Phaser.GameObjects.Text[];
 constructor(scene:Phaser.Scene,readonly manifest:FoundationManifest){
  this.container=scene.add.container(0,0).setDepth(25);
  this.ground=scene.add.graphics();this.guides=scene.add.graphics();
  this.baseline=scene.add.image(-48,0,'player',0).setOrigin(.5,76/80);
  this.candidate=scene.add.image(48,0,FOUNDATION_TEXTURE,0).setOrigin(manifest.pivot[0]/64,manifest.pivot[1]/80);
  this.labels=['BETA 0.4','FOUNDATION 01'].map(label=>scene.add.text(0,-93,label,{fontFamily:'Arial, sans-serif',fontSize:'7px',color:'#e4e7cf',backgroundColor:'#112931',padding:{x:4,y:3}}).setOrigin(.5));
  this.container.add([this.ground,this.baseline,this.candidate,...this.labels,this.guides]);
 }
 update(x:number,y:number,options:AnimationLabOptions,animation:FoundationAnimation,frame:number):number {
  this.container.setPosition(x,y).setVisible(true);
  const sequence=this.manifest.animations[animation],beta=ANIMATIONS[animation],betaFrame=Math.floor(frame/sequence.frames*beta.frames);
  const left=options.compare?-48:0,right=options.compare?48:0;
  this.baseline.setPosition(left,0).setVisible(options.compare).setFrame(beta.row*8+betaFrame).setFlipX(options.direction<0);
  this.candidate.setPosition(right,0).setFrame(sequence.startFrame+frame).setFlipX(options.direction<0);
  this.labels[0].setPosition(left,-93).setVisible(options.compare);this.labels[1].setPosition(right,-93);
  this.ground.clear().lineStyle(1,0x91a899,.7).lineBetween(options.compare?-84:-36,0,options.compare?84:36,0);
  this.guides.clear();
  if(options.pivots||options.grips){
   this.drawRig(sequence.joints[frame],right,this.manifest.pivot,options,true);
   if(options.compare){
    const pose=characterPose(animation,betaFrame);
    const joints:Joints={pelvis:pose.pelvis,chest:pose.body,head:pose.head,shoulderL:pose.shoulderL,elbowL:pose.armL,handL:pose.handL,hipL:pose.pelvis,kneeL:pose.kneeL,footL:pose.footL,shoulderR:pose.shoulderR,elbowR:pose.armR,handR:pose.handR,hipR:pose.pelvis,kneeR:pose.kneeR,footR:pose.footR};
    this.drawRig(joints,left,[32,76],options,false);
   }
  }
  return betaFrame;
 }
 /** Read back the assigned atlas frame; never use the requested playback frame. */
 spriteFrame(animation:FoundationAnimation):number|undefined {
  const sequence=this.manifest.animations[animation],atlasFrame=Number(this.candidate.frame.name);
  const local=atlasFrame-sequence.startFrame;
  return this.candidate.texture.key===FOUNDATION_TEXTURE&&Number.isInteger(atlasFrame)&&local>=0&&local<sequence.frames?local:undefined;
 }
 private drawRig(joints:Joints,x:number,pivot:Point,options:AnimationLabOptions,blender:boolean){
  const g=this.guides,point=(key:Joint):Point=>[x+(joints[key][0]-pivot[0])*options.direction,joints[key][1]-pivot[1]];
  if(options.pivots){
   for(const [a,b]of LINKS){const p=point(a),q=point(b);g.lineStyle(.6,0xd8d997,.55).lineBetween(p[0],p[1],q[0],q[1]);}
   for(const name of JOINTS){const p=point(name);g.fillStyle(blender?0xf0cb7c:0x9bcac4,.95).fillCircle(p[0],p[1],1);}
   g.lineStyle(1,0xff9e80).lineBetween(x-3,0,x+3,0).lineBetween(x,-3,x,3);
  }
  if(options.grips)for(const [index,key]of (['handL','handR'] as const).entries()){const p=point(key);g.lineStyle(.8,index?0xffc27b:0x8cd7f0,.9).strokeCircle(p[0],p[1],2.5);}
 }
 setVisible(value:boolean){this.container.setVisible(value);}
 destroy(){this.container.destroy(true);}
}
