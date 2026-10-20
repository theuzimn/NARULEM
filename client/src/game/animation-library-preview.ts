import Phaser from 'phaser';
import { ANIMATIONS, characterPose } from '../../../shared/animation-data.js';
import type { AnimationLibraryEntry, AnimationStatus } from '../animation-library.js';
import type { AnimationLabOptions } from '../presentation-types.js';
import { readFoundationManifest, type FoundationAnimation, type FoundationManifest } from './foundation-preview.js';
import { FOUNDATION_TEXTURE, loadFoundationTextures } from './art.js';

type Point=[number,number];
const JOINTS=['pelvis','chest','head','shoulderL','elbowL','handL','hipL','kneeL','footL','shoulderR','elbowR','handR','hipR','kneeR','footR'] as const;
type Joint=typeof JOINTS[number];
type Joints=Record<Joint,Point>;
export interface LibraryManifest {frameWidth:64;frameHeight:80;columns:number;pivot:Point;id:string;fps:number;frames:number;loop:boolean;status:AnimationStatus;joints:Joints[];baseline:FoundationAnimation|null;textureKey:string;startFrame:number}
export const libraryTexture=(id:string)=>`animation-library-${id}`;
const manifestKey=(id:string)=>`${libraryTexture(id)}-manifest`;
const record=(value:unknown):value is Record<string,unknown>=>typeof value==='object'&&value!==null;
const point=(value:unknown):value is Point=>Array.isArray(value)&&value.length===2&&value.every(n=>typeof n==='number'&&Number.isFinite(n));

export function clearLibraryAsset(scene:Phaser.Scene,id:string){if(scene.textures.exists(libraryTexture(id)))scene.textures.remove(libraryTexture(id));scene.cache.json.remove(manifestKey(id));}
export function loadLibraryAsset(scene:Phaser.Scene,entry:AnimationLibraryEntry):Promise<LibraryManifest>{
 if(!entry.asset)return Promise.reject(new Error('PLANNED · animação ainda sem export.'));
 if(entry.asset.manifest==='/assets/characters/foundation01/manifest.json'){
  return loadFoundationTextures(scene).then(()=>{
   const foundation=readFoundationManifest(scene),sequence=foundation.animations[entry.assetAnimation as FoundationAnimation];
   if(!sequence||sequence.frames!==entry.frames||sequence.fps!==entry.fps||sequence.loop!==entry.loop)throw new Error('Referência Foundation incompatível com o catálogo.');
   return {frameWidth:64,frameHeight:80,columns:foundation.columns,pivot:foundation.pivot,id:entry.id,fps:sequence.fps,frames:sequence.frames,loop:sequence.loop,status:entry.status,joints:sequence.joints,baseline:null,textureKey:FOUNDATION_TEXTURE,startFrame:sequence.startFrame};
  });
 }
 const texture=libraryTexture(entry.id),key=manifestKey(entry.id),asset=entry.asset;
 const loaded=scene.textures.exists(texture)&&scene.cache.json.exists(key)?Promise.resolve():new Promise<void>((resolve,reject)=>{
  const failures:string[]=[];
  const onError=(file:{key:string})=>{if(file.key===texture||file.key===key)failures.push(file.key);};
  scene.load.on('loaderror',onError);scene.load.once('complete',()=>{
   scene.load.off('loaderror',onError);
   if(failures.length){reject(new Error('O atlas ou manifesto desta animação não pôde ser carregado.'));return;}
   resolve();
  });
  if(!scene.textures.exists(texture))scene.load.spritesheet(texture,asset.texture,{frameWidth:64,frameHeight:80},{responseType:'blob',timeout:15000});
  if(!scene.cache.json.exists(key))scene.load.json(key,asset.manifest,undefined,{responseType:'text',timeout:15000});
  scene.load.start();
 });
 return loaded.then(()=>{
  const value:unknown=scene.cache.json.get(key),source=scene.textures.get(texture).source[0];
  if(!record(value)||value.id!==entry.id||value.frameWidth!==64||value.frameHeight!==80||value.columns!==entry.frames||value.frames!==entry.frames||value.fps!==entry.fps||value.loop!==entry.loop||value.status!==entry.status||!point(value.pivot)||!Array.isArray(value.joints)||value.joints.length!==entry.frames||!value.joints.every(frame=>record(frame)&&JOINTS.every(joint=>point(frame[joint])))||!(value.baseline===null||['idle','walk','run'].includes(value.baseline as string))||source.width!==entry.frames*64||source.height!==80)throw new Error('Export incompatível com o catálogo: quadros, atlas ou juntas inválidos.');
  scene.textures.get(texture).setFilter(Phaser.Textures.FilterMode.NEAREST);
  return {...value,textureKey:texture,startFrame:0} as unknown as LibraryManifest;
 });
}
const LINKS:readonly (readonly [Joint,Joint])[]=[['pelvis','chest'],['chest','head'],['chest','shoulderL'],['shoulderL','elbowL'],['elbowL','handL'],['chest','shoulderR'],['shoulderR','elbowR'],['elbowR','handR'],['pelvis','hipL'],['hipL','kneeL'],['kneeL','footL'],['pelvis','hipR'],['hipR','kneeR'],['kneeR','footR']];

/** Three original bodies at the same scale, with phase-matched historical references. */
export class AnimationLibraryPreview {
 readonly container:Phaser.GameObjects.Container;
 private candidate:Phaser.GameObjects.Image;
 private beta:Phaser.GameObjects.Image;
 private foundation:Phaser.GameObjects.Image|null;
 private guides:Phaser.GameObjects.Graphics;
 private ground:Phaser.GameObjects.Graphics;
 private labels:Phaser.GameObjects.Text[];
 constructor(scene:Phaser.Scene,readonly manifest:LibraryManifest,private baseline:FoundationManifest|null){
  this.container=scene.add.container(0,0).setDepth(25);
  this.ground=scene.add.graphics();this.guides=scene.add.graphics();
  this.beta=scene.add.image(-96,0,'player',0).setOrigin(.5,76/80);
  this.foundation=baseline?scene.add.image(0,0,FOUNDATION_TEXTURE,0).setOrigin(baseline.pivot[0]/64,baseline.pivot[1]/80):null;
  this.candidate=scene.add.image(96,0,manifest.textureKey,manifest.startFrame).setOrigin(manifest.pivot[0]/64,manifest.pivot[1]/80);
  this.labels=['BETA 0.4','FOUNDATION 01',manifest.id.replace('ART_','')].map(label=>scene.add.text(0,-94,label,{fontFamily:'Arial, sans-serif',fontSize:'7px',color:'#e4e7cf',backgroundColor:'#112931',padding:{x:3,y:3}}).setOrigin(.5));
  this.container.add([this.ground,this.beta,...(this.foundation?[this.foundation]:[]),this.candidate,...this.labels,this.guides]);
 }
 update(x:number,y:number,options:AnimationLabOptions,frame:number){
  this.container.setPosition(x,y).setVisible(true);
  const name=this.manifest.baseline,compare=options.compare&&!!name&&!!this.baseline&&!!this.foundation;
  const offset=compare?96:0;
  this.candidate.setPosition(offset,0).setFrame(this.manifest.startFrame+frame).setFlipX(options.direction<0);
  this.beta.setVisible(compare);this.foundation?.setVisible(compare);
  this.labels[0].setPosition(-96,-94).setVisible(compare);this.labels[1].setPosition(0,-94).setVisible(compare);this.labels[2].setPosition(offset,-94);
  this.ground.clear().fillStyle(0x152c34,.97).fillRoundedRect(compare?-144:-64,-107,compare?288:128,123,3).lineStyle(1,0x648078,.8).strokeRoundedRect(compare?-144:-64,-107,compare?288:128,123,3).lineStyle(1,0x91a899,.7).lineBetween(compare?-132:-52,0,compare?132:52,0);this.guides.clear();
  if(options.pivots||options.grips)this.drawRig(this.manifest.joints[frame],offset,this.manifest.pivot,options,0xf0cb7c);
  if(compare&&name&&this.baseline&&this.foundation){
   const phase=frame/this.manifest.frames,beta=ANIMATIONS[name],betaFrame=Math.min(beta.frames-1,Math.floor(phase*beta.frames)),foundation=this.baseline.animations[name],foundationFrame=Math.min(foundation.frames-1,Math.floor(phase*foundation.frames));
   this.beta.setFrame(beta.row*8+betaFrame).setFlipX(options.direction<0);this.foundation.setFrame(foundation.startFrame+foundationFrame).setFlipX(options.direction<0);
   if(options.pivots||options.grips){
    this.drawRig(foundation.joints[foundationFrame],0,this.baseline.pivot,options,0x9dd4a8);
    const pose=characterPose(name,betaFrame);
    this.drawRig({pelvis:pose.pelvis,chest:pose.body,head:pose.head,shoulderL:pose.shoulderL,elbowL:pose.armL,handL:pose.handL,hipL:pose.pelvis,kneeL:pose.kneeL,footL:pose.footL,shoulderR:pose.shoulderR,elbowR:pose.armR,handR:pose.handR,hipR:pose.pelvis,kneeR:pose.kneeR,footR:pose.footR},-96,[32,76],options,0x9bcac4);
   }
  }
 }
 /** Assigned image frame, converted from the manifest's atlas range to a local index. */
 spriteFrame():number|undefined {
  const atlasFrame=Number(this.candidate.frame.name),local=atlasFrame-this.manifest.startFrame;
  return this.candidate.texture.key===this.manifest.textureKey&&Number.isInteger(atlasFrame)&&local>=0&&local<this.manifest.frames?local:undefined;
 }
 private drawRig(joints:Joints,x:number,pivot:Point,options:AnimationLabOptions,color:number){
  const g=this.guides,p=(name:Joint):Point=>[x+(joints[name][0]-pivot[0])*options.direction,joints[name][1]-pivot[1]];
  if(options.pivots){
   for(const [a,b]of LINKS){const start=p(a),end=p(b);g.lineStyle(.6,color,.6).lineBetween(...start,...end);}
   for(const name of JOINTS){const at=p(name);g.fillStyle(color,.95).fillCircle(...at,1);}
   g.lineStyle(1,0xff9e80).lineBetween(x-3,0,x+3,0).lineBetween(x,-3,x,3);
  }
  if(options.grips)for(const [index,name]of (['handL','handR'] as const).entries()){const at=p(name);g.lineStyle(.8,index?0xffc27b:0x8cd7f0,.9).strokeCircle(...at,2.5);}
 }
 destroy(){this.container.destroy(true);}
}

/** A catalog card is deliberately not a sprite preview. */
export class LibraryPlaceholder {
 readonly container:Phaser.GameObjects.Container;
 private label:Phaser.GameObjects.Text;
 constructor(scene:Phaser.Scene){
  const panel=scene.add.graphics().fillStyle(0x152c34,.97).fillRoundedRect(-100,-107,200,123,3).lineStyle(1,0x648078,.8).strokeRoundedRect(-100,-107,200,123,3);
  this.label=scene.add.text(0,-55,'',{fontFamily:'Arial, sans-serif',fontSize:'10px',align:'center',color:'#d6c59b',lineSpacing:7,wordWrap:{width:180}}).setOrigin(.5);
  this.container=scene.add.container(0,0,[panel,this.label]).setDepth(25);
 }
 update(x:number,y:number,status:string){this.container.setPosition(x,y).setVisible(true);this.label.setText(status);}
 destroy(){this.container.destroy(true);}
}
