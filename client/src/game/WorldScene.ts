import { WorldLighting } from './lighting.js';
import { DEFAULT_LAB_OPTIONS, type AnimationLabCommand, type AnimationLabOptions, type AnimationLabTelemetry } from '../presentation-types.js';
import { applyGraphicsPreset } from '../settings.js';
import type { PlayerState } from '../../../shared/types.js';
import { SURFACE_FEEDBACK, surfaceAt } from '../../../shared/surfaces.js';
import Phaser from 'phaser';
import type { Body, GameEvent, RegionId, WorldSnapshot } from '../../../shared/types.js';
import { REGIONS } from '../../../shared/world.js';
import { createTextures, preloadTextures, loadFoundationTextures, FOUNDATION_MANIFEST, FOUNDATION_TEXTURE } from './art.js';
import { FoundationPreview, isFoundationAnimation, readFoundationManifest, type FoundationManifest } from './foundation-preview.js';
import { loadAnimationCatalog, type AnimationCatalog } from '../animation-library.js';
import { AnimationLibraryPreview, LibraryPlaceholder, clearLibraryAsset, loadLibraryAsset, type LibraryManifest } from './animation-library-preview.js';
import { Landscape, LABEL_STYLE } from './landscape.js';
import { Actor } from './actors.js';
import { advanceLabClock, stepLabClock } from './lab-clock.js';
import { Atmosphere } from './atmosphere.js';
import { ANIMATIONS, COMBAT_ANIMATIONS, type AnimationName } from '../../../shared/animation-data.js';
import { getWeapon } from '../../../shared/weapons.js';
import { Effects } from './effects.js';
import { DEFAULT_SETTINGS, type ClientSettings } from '../settings.js';

interface OreView {image:Phaser.GameObjects.Image;label:Phaser.GameObjects.Text}

/** Phaser only presents server state; this scene contains no gameplay authority. */
export class WorldScene extends Phaser.Scene {
  public debug=false;
  public ready=false;
  public renderFps=0;private renderFrames=0;private renderWindow=0;
  onAssetProgress:(value:number)=>void=()=>{};onAssetError:(key:string)=>void=()=>{};onReady:()=>void=()=>{};
  onPose:(player:PlayerState,animation:string,frame:number)=>void=()=>{};onLab:(info:AnimationLabTelemetry)=>void=()=>{};
  onPreviewSettings:(settings:ClientSettings)=>void=()=>{};
  private lighting!:WorldLighting;
  private lab:AnimationLabOptions={...DEFAULT_LAB_OPTIONS};private labActor:Actor|null=null;private labElapsed=0;private labFrame=0;private labSavedSettings:ClientSettings|null=null;
  private foundation:FoundationPreview|null=null;private foundationManifest:FoundationManifest|null=null;private foundationLoad:Promise<void>|null=null;private foundationError='';
  private library:AnimationLibraryPreview|null=null;private libraryCatalog:AnimationCatalog|null=null;private libraryManifest:LibraryManifest|null=null;private libraryLoad:Promise<void>|null=null;private libraryError='';
  private libraryPlaceholder:LibraryPlaceholder|null=null;
  private world:WorldSnapshot|null=null;
  private playerId='';
  private prediction:Body|null=null;
  private snapshotReceivedAt=0;
  private region:RegionId='village';
  private landscape!:Landscape;
  private effects!:Effects;
  private atmosphere!:Atmosphere;
  private lastMotion=0;
  private lastFootDust=0;
  private actors=new Map<string,Actor>();
  private ores=new Map<string,OreView>();
  private drops=new Map<string,Phaser.GameObjects.Image>();
  private projectiles!:Phaser.GameObjects.Graphics;
  private debugGraphics!:Phaser.GameObjects.Graphics;
  private freezeUntil=0;
  private lastDashParticle=0;
  private pendingEvents:GameEvent[]=[];
  private settings:ClientSettings={...DEFAULT_SETTINGS};
  private bossIntroUntil=0;
  private gate!:Phaser.GameObjects.Graphics;
  private nextAdapt=0;

  constructor(){super({key:'world'});}
  preload(){this.load.on('progress',(value:number)=>{if(!this.ready)this.onAssetProgress(value);});this.load.on('loaderror',(file:{key:string})=>{if(!this.ready)this.onAssetError(file.key);});preloadTextures(this);}
  create() {
    createTextures(this);
    this.landscape=new Landscape(this,'village');this.landscape.configure(this.settings);this.lighting=new WorldLighting(this,'village');this.lighting.configure(this.settings);this.registerLandscape();
    this.effects=new Effects(this);this.atmosphere=new Atmosphere(this);this.atmosphere.configure(this.settings);
    this.effects.configure(this.settings);
    this.gate=this.add.graphics().setDepth(24);
    this.projectiles=this.add.graphics().setDepth(20);
    this.debugGraphics=this.add.graphics().setDepth(44);
    this.cameras.main.setBackgroundColor('#182c35').setRoundPixels(true);
    this.resize();
    this.scale.on(Phaser.Scale.Events.RESIZE,this.resize,this);
    this.ready=true;this.onReady();
    if(this.world)this.applySnapshot();
    if(this.pendingEvents.length){this.playEvents(this.pendingEvents);this.pendingEvents=[];}
    this.events.once(Phaser.Scenes.Events.SHUTDOWN,()=>{
      this.scale.off(Phaser.Scale.Events.RESIZE,this.resize,this);this.ready=false;
      this.lighting.destroy();this.landscape.destroy();this.effects.destroy();this.atmosphere.destroy();for(const actor of this.actors.values())actor.destroy();
      this.actors.clear();this.ores.clear();this.drops.clear();
      this.labActor?.destroy();this.foundation?.destroy();this.library?.destroy();this.libraryPlaceholder?.destroy();this.labActor=null;this.foundation=null;this.library=null;this.libraryPlaceholder=null;
    });
  }
  public setWorld(world:WorldSnapshot,playerId:string) {
    this.world=world;this.playerId=playerId;this.snapshotReceivedAt=performance.now();
    if(this.ready)this.applySnapshot();
  }
  public setPrediction(body:Body|null){this.prediction=body;}
  public configure(settings:ClientSettings){this.settings={...settings};this.effects?.configure(settings);this.atmosphere?.configure(settings);this.landscape?.configure(settings);this.lighting?.configure(settings);for(const actor of this.actors.values())actor.configure(settings);this.labActor?.configure(settings);if(this.ready)this.resize();}
  public clearWorld(){this.world=null;this.playerId='';this.prediction=null;this.labCommand({type:'close'});for(const actor of this.actors.values())actor.destroy();this.actors.clear();this.effects?.reset();for(const view of this.ores.values()){view.image.destroy();view.label.destroy();}this.ores.clear();for(const image of this.drops.values())image.destroy();this.drops.clear();}
  private registerActor(actor:Actor){actor.configure(this.settings);this.lighting.register(actor.image);if(actor.weapon){this.lighting.register(actor.weapon.front);this.lighting.register(actor.weapon.back);}}
  private registerLandscape(){for(const object of this.landscape.objects)if(object instanceof Phaser.GameObjects.Image)this.lighting.register(object);}
  public labCommand(command:AnimationLabCommand){
   if(command.type==='close'){
    if(!this.lab.enabled)return;this.lab.enabled=false;this.labActor?.destroy();this.labActor=null;
    this.foundation?.destroy();this.foundation=null;this.library?.destroy();this.library=null;this.libraryPlaceholder?.destroy();this.libraryPlaceholder=null;
    if(this.labSavedSettings){this.configure(this.labSavedSettings);this.onPreviewSettings(this.labSavedSettings);this.labSavedSettings=null;}
    const region=this.world?.players.find(p=>p.id===this.playerId)?.region||'village';this.changeRegion(region);if(this.world)this.applySnapshot();return;
   }
   if(!this.ready)return;
   if(command.type==='reload-library'){
    if(this.lab.characterSource!=='library'||this.libraryLoad)return;
    const reference=this.libraryCatalog?.entries.find(entry=>entry.id===this.lab.libraryId)?.asset?.manifest==='/assets/characters/foundation01/manifest.json';
    this.library?.destroy();this.library=null;this.libraryManifest=null;this.libraryCatalog=null;this.libraryError='';this.labElapsed=0;this.labFrame=0;
    if(reference){this.foundationManifest=null;if(this.textures.exists(FOUNDATION_TEXTURE))this.textures.remove(FOUNDATION_TEXTURE);this.cache.json.remove(FOUNDATION_MANIFEST);}
    if(this.lab.libraryId)clearLibraryAsset(this,this.lab.libraryId);this.ensureLibrary();return;
   }
   if(command.type==='reload-foundation'){
    if(this.lab.characterSource!=='foundation01'||this.foundationLoad)return;
    this.foundation?.destroy();this.foundation=null;this.foundationManifest=null;this.labElapsed=0;this.labFrame=0;
    if(this.textures.exists(FOUNDATION_TEXTURE))this.textures.remove(FOUNDATION_TEXTURE);
    this.cache.json.remove(FOUNDATION_MANIFEST);this.foundationError='';this.ensureFoundation();return;
   }
   if(command.type==='step'){const next=stepLabClock({elapsed:this.labElapsed,frame:this.labFrame,playing:this.lab.playing},command.delta,this.labDurations(),this.lab.characterSource!=='library'||this.libraryManifest?.loop!==false);this.labElapsed=next.elapsed;this.labFrame=next.frame;this.lab.playing=next.playing;return;}
   if(command.type==='restart'){this.labElapsed=0;this.labFrame=0;return;}
   const wasOpen=this.lab.enabled;this.lab={...this.lab,...command.patch};
   if(command.patch.libraryId!==undefined||command.patch.characterSource){this.library?.destroy();this.library=null;this.libraryManifest=null;this.libraryError='';this.labElapsed=0;this.labFrame=0;}
   if(command.patch.characterSource)this.foundationError='';
   if(this.lab.characterSource==='foundation01'&&!isFoundationAnimation(this.lab.animation))this.lab.animation='idle';
   if(command.patch.animation||command.patch.weaponId||command.patch.stance||command.patch.characterSource){this.labElapsed=0;this.labFrame=0;}
   if(this.lab.enabled&&!wasOpen){this.labSavedSettings={...this.settings};this.labElapsed=0;this.labFrame=0;}
   if(this.lab.enabled&&(!wasOpen||command.patch.backdrop)){
    this.labActor?.destroy();this.labActor=null;this.changeRegion(this.lab.backdrop);
    const source=this.world?.players.find(p=>p.id===this.playerId);if(source){const state={...source,region:this.lab.backdrop,x:this.lab.backdrop==='elyra'?1560:790,y:540,vx:0,vy:0,grounded:true,hp:source.maxHp,attack:null,parryUntil:0,dashUntil:0,invulnerableUntil:0,equippedWeapon:this.lab.weaponId,facing:this.lab.direction};this.labActor=new Actor(this,state,false);this.registerActor(this.labActor);}
   }
   if(this.lab.enabled&&this.lab.characterSource==='foundation01')this.ensureFoundation();
   else{this.foundation?.destroy();this.foundation=null;}
   if(this.lab.enabled&&this.lab.characterSource==='library')this.ensureLibrary();
   else{this.library?.destroy();this.library=null;this.libraryPlaceholder?.destroy();this.libraryPlaceholder=null;}
   if(this.lab.enabled){this.configure(applyGraphicsPreset(this.labSavedSettings||this.settings,this.lab.preset));this.onPreviewSettings(this.settings);this.lighting.previewAngle=this.lab.lightAngle;}
  }
  private ensureLibrary(){
   if(this.library||this.libraryLoad||this.libraryError||!this.lab.libraryId)return;
   const id=this.lab.libraryId;
   this.libraryLoad=(async()=>{
    this.libraryCatalog??=await loadAnimationCatalog();
    const entry=this.libraryCatalog.entries.find(item=>item.id===id);
    if(!entry?.asset)return;
    const manifest=await loadLibraryAsset(this,entry);
    let baseline:FoundationManifest|null=null;
    if(manifest.baseline){
     if(this.foundationLoad)await this.foundationLoad;
     if(!this.foundationManifest){await loadFoundationTextures(this);this.foundationManifest=readFoundationManifest(this);}
     baseline=this.foundationManifest;
    }
    if(this.ready&&this.lab.enabled&&this.lab.characterSource==='library'&&this.lab.libraryId===id){this.libraryManifest=manifest;this.library=new AnimationLibraryPreview(this,manifest,baseline);this.resize();}
   })().catch((error:unknown)=>{if(this.lab.libraryId===id)this.libraryError=error instanceof Error?error.message:'Export indisponível.';}).finally(()=>{
    this.libraryLoad=null;
    if(this.ready&&this.lab.enabled&&this.lab.characterSource==='library'&&this.lab.libraryId!==id)this.ensureLibrary();
   });
  }
  private ensureFoundation(){
   if(this.foundationManifest){if(!this.foundation&&this.lab.enabled&&this.lab.characterSource==='foundation01')this.foundation=new FoundationPreview(this,this.foundationManifest);return;}
   if(this.foundationLoad||this.foundationError)return;
   this.foundationError='';
   this.foundationLoad=loadFoundationTextures(this).then(()=>{
    this.foundationManifest=readFoundationManifest(this);this.foundationError='';
    if(this.ready&&this.lab.enabled&&this.lab.characterSource==='foundation01')this.foundation=new FoundationPreview(this,this.foundationManifest);
   }).catch((error:unknown)=>{this.foundationError=error instanceof Error?error.message:'Não foi possível abrir Foundation 01.';}).finally(()=>{this.foundationLoad=null;});
  }
  private labDurations(){
   const animation=this.lab.animation||'idle';
   if(this.lab.characterSource==='library'){const sequence=this.libraryManifest;return Array.from({length:sequence?.frames||1},()=>1000/(sequence?.fps||1));}
   if(this.lab.characterSource==='foundation01'){
    const sequence=this.foundationManifest?.animations[isFoundationAnimation(animation)?animation:'idle'];
    return Array.from({length:sequence?.frames||16},()=>1000/(sequence?.fps||8));
   }
   const definition=ANIMATIONS[animation],weapon=getWeapon(this.lab.weaponId),attack=weapon?[...weapon.combo,weapon.skill].find(a=>a.animationKey===animation):null;return Array.from({length:definition.frames},(_,f)=>attack?(f<3?attack.startup/3:f<6?attack.active/3:attack.recovery/2):1000/definition.fps);
  }
  private updateLab(delta:number,serverNow:number){
   const actor=this.labActor;if(!actor)return;const animation=this.lab.animation||'idle',durations=this.labDurations();
   if(this.lab.characterSource==='library'){
    actor.container.setVisible(false);
    const entry=this.libraryCatalog?.entries.find(item=>item.id===this.lab.libraryId),manifest=this.libraryManifest;
    if(!this.library||!manifest){
     this.libraryPlaceholder??=new LibraryPlaceholder(this);
     this.libraryPlaceholder.update(actor.state.x,actor.state.y,this.libraryError?'EXPORT INDISPONÍVEL\nUse Recarregar export':this.libraryLoad?'CARREGANDO EXPORT…':entry?`${entry.status}\nSEM EXPORT\n${entry.id}`:'BIBLIOTECA\nSelecione uma animação');
     this.onLab({animation:this.lab.libraryId||'Biblioteca',renderFps:this.renderFps,frame:0,frames:0,frameDuration:0,elapsed:0,playing:this.lab.playing,weapon:entry?.weaponFamily||'Sem arma',phase:this.libraryError?'indisponível':this.libraryLoad?'carregando':entry?.status||'PLANNED',renderer:this.lighting.webgl?'WebGL':'Canvas',normalsAvailable:false,note:this.libraryError?`${this.libraryError} Use Recarregar export.`:this.libraryLoad?'Carregando export e juntas do Blender…':entry?`${entry.status} · ${entry.purpose} ${entry.condition||''} Sem export; nenhum sprite substituto.`:'Selecione uma entrada do catálogo.'});return;
    }
    this.libraryPlaceholder?.container.setVisible(false);
    const clock=advanceLabClock({elapsed:this.labElapsed,frame:this.labFrame,playing:this.lab.playing},delta,this.lab.speed,durations,manifest.loop);
    this.labElapsed=clock.elapsed;this.labFrame=clock.frame;this.lab.playing=clock.playing;
    this.library.update(actor.state.x,actor.state.y,this.lab,this.labFrame);
    this.onLab({animation:manifest.id,frame:this.labFrame,spriteFrame:this.library.spriteFrame(),authoredFps:manifest.fps,renderFps:this.renderFps,frames:manifest.frames,frameDuration:1000/manifest.fps,elapsed:this.labElapsed,playing:this.lab.playing,weapon:entry?.weaponFamily||'Sem arma · revisão do corpo',phase:`${manifest.status} · ${manifest.loop?'loop':'one-shot'}`,renderer:this.lighting.webgl?'WebGL':'Canvas',normalsAvailable:false,note:`Export Blender · albedo neutro e juntas projetadas. ${this.lab.compare&&manifest.baseline?'Beta 0.4 e Foundation 01 alinhadas por fase e escala.':'Sem mistura com o personagem de gameplay.'} ${manifest.loop?'':'One-shot segura o último quadro; use Reiniciar.'} Aprovação estética pendente.`});return;
   }
   const foundationMode=this.lab.characterSource==='foundation01';
   if(foundationMode&&!this.foundation){
    actor.container.setVisible(false);
    this.onLab({animation,frame:this.labFrame,renderFps:this.renderFps,frames:durations.length,frameDuration:durations[this.labFrame],elapsed:this.labElapsed,playing:this.lab.playing,weapon:'Sem arma',phase:this.foundationError?'indisponível':'carregando',renderer:this.lighting.webgl?'WebGL':'Canvas',normalsAvailable:false,note:this.foundationError?`${this.foundationError} Use Recarregar export ou volte à Beta 0.4.`:'Carregando atlas e juntas exportados do Blender…'});return;
   }
   const clock=advanceLabClock({elapsed:this.labElapsed,frame:this.labFrame,playing:this.lab.playing},delta,this.lab.speed,durations,true);
   this.labElapsed=clock.elapsed;this.labFrame=clock.frame;this.lab.playing=clock.playing;
   if(foundationMode&&this.foundation&&isFoundationAnimation(animation)){
    actor.container.setVisible(false);
    const betaFrame=this.foundation.update(actor.state.x,actor.state.y,this.lab,animation,this.labFrame);
    this.onLab({animation,frame:this.labFrame,spriteFrame:this.foundation.spriteFrame(animation),authoredFps:this.foundation.manifest.animations[animation].fps,renderFps:this.renderFps,frames:durations.length,frameDuration:durations[this.labFrame],elapsed:this.labElapsed,playing:this.lab.playing,weapon:'Sem arma · revisão do corpo',phase:'ciclo de locomoção',renderer:this.lighting.webgl?'WebGL':'Canvas',normalsAvailable:false,note:`Foundation 01 · albedo neutro, sem normais. Pivôs projetados do rig Blender.${this.lab.compare?` Beta 0.4: quadro ${betaFrame+1}/8, alinhado por fase.`:''}`});return;
   }
   const state=actor.state as PlayerState,weapon=getWeapon(this.lab.weaponId),attack=weapon?[...weapon.combo,weapon.skill].find(a=>a.animationKey===animation):null;
   state.facing=this.lab.direction;state.equippedWeapon=this.lab.weaponId;
   state.attack=weapon&&attack?{id:-1,weaponId:weapon.id,skill:weapon.skill===attack,comboIndex:Math.max(0,weapon.combo.indexOf(attack)),startedAt:serverNow-this.labElapsed,startup:attack.startup,active:attack.active,recovery:attack.recovery,aimX:state.facing,aimY:0}:null;
   actor.review={options:this.lab,frame:this.labFrame};actor.update(this.time.now,serverNow,delta,null,false);
   const combatRow=COMBAT_ANIMATIONS[animation as keyof typeof COMBAT_ANIMATIONS];
   const texture=(combatRow!==undefined&&weapon?`player-combat-${weapon.category}`:'player')+(this.lab.normals?'-normal':'');
   const atlasFrame=Number(actor.image.frame.name),localFrame=atlasFrame-(combatRow!==undefined&&weapon?combatRow:ANIMATIONS[animation].row)*8;
   const spriteFrame=actor.image.texture.key===texture&&Number.isInteger(atlasFrame)&&localFrame>=0&&localFrame<durations.length?localFrame:undefined;
   this.onLab({animation,frame:this.labFrame,spriteFrame,authoredFps:attack?null:ANIMATIONS[animation].fps,renderFps:this.renderFps,frames:durations.length,frameDuration:durations[this.labFrame],elapsed:this.labElapsed,playing:this.lab.playing,weapon:weapon?.name||'Sem arma',phase:actor.weapon?.phase||'idle',renderer:this.lighting.webgl?'WebGL':'Canvas',normalsAvailable:this.lighting.webgl,note:[attack?'Timing por fase do golpe; a duração do quadro prevalece sobre o FPS base.':'',this.lab.normals?'Mapa normal de autoria 2.5D; as cores representam direções de superfície.':''].filter(Boolean).join(' ')||undefined});
  }
  public previewAnimation(name:string|null){if(name!==null&&!(name in ANIMATIONS))return;this.actors.get(this.playerId)?.preview(name as AnimationName|null,this.time.now);}
  public metrics(){return {loading:this.ready?undefined:{progress:this.load.progress,pending:this.load.list.entries.map(f=>f.key),inflight:this.load.inflight.entries.map(f=>f.key),queued:this.load.queue.entries.map(f=>f.key)},...this.lighting?.metrics,preset:this.settings.graphicsPreset,renderScale:this.settings.renderScale,particleBudget:this.settings.particleCount,lab:this.lab.enabled,labFrame:this.labFrame,labSource:this.lab.characterSource,labComparison:this.lab.compare&&(this.lab.characterSource==='foundation01'||this.lab.characterSource==='library'&&!!this.libraryManifest?.baseline),foundationLoaded:!!this.foundation,libraryLoaded:!!this.library,libraryId:this.lab.libraryId,libraryFrames:this.libraryManifest?.frames||0,librarySpriteCount:this.library?(this.lab.compare&&this.libraryManifest?.baseline?3:1):0,textureMB:this.textureMemory(),region:this.region,actors:this.actors.size,particles:this.effects?.count||0,weatherParticles:this.atmosphere?.particles||0,weather:this.world?.environments.find(e=>e.region===this.region)?.kind||'clear',displayObjects:this.children.length,renderer:this.game.renderer.type===Phaser.CANVAS?'Canvas':'WebGL',drawCalls:null,animation:this.actors.get(this.playerId)?.animation||'idle',weaponPhase:this.actors.get(this.playerId)?.weapon?.phase||'idle'};}
  private textureMemory(){if(!this.ready)return 0;let bytes=0;for(const texture of Object.values(this.textures.list))for(const source of [...texture.source,...texture.dataSource])bytes+=source.width*source.height*4;return Math.round(bytes/1048576*10)/10;}
  /** Screen position is in CSS pixels relative to the canvas. Returns a unit direction. */
  public getAim(pointerX:number,pointerY:number):{aimX:number;aimY:number} {
    const player=this.world?.players.find(p=>p.id===this.playerId);
    if(!this.ready||!player)return {aimX:1,aimY:0};
    const position=this.prediction||player;
    const point=this.cameras.main.getWorldPoint(pointerX*this.settings.renderScale,pointerY*this.settings.renderScale);
    const dx=point.x-position.x,dy=point.y-(position.y-20),distance=Math.hypot(dx,dy);
    return distance<1?{aimX:position.facing,aimY:0}:{aimX:dx/distance,aimY:dy/distance};
  }
  public playEvents(events:GameEvent[]) {
    if(!this.ready){this.pendingEvents.push(...events);this.pendingEvents=this.pendingEvents.slice(-30);return;}
    for(const event of events) {
      if(event.region!==this.region||this.lab.enabled)continue;
      this.lighting.pulse(event,this.time.now);
      const actor=event.actorId?this.actors.get(event.actorId):undefined;
      const target=event.targetId?this.actors.get(event.targetId):undefined;
      const local=event.targetId===this.playerId||event.actorId===this.playerId||event.type==='phase';
      const pause=this.effects.event(event,actor?.state.facing||1,local);
      if(pause)this.freezeUntil=Math.max(this.freezeUntil,this.time.now+pause);
      if(event.type==='jump')actor?.cue('jump',this.time.now);
      if(event.type==='interact')actor?.cue('interact',this.time.now);
      if(event.type==='gather')actor?.cue(getWeapon((actor?.state as import('../../../shared/types.js').PlayerState)?.equippedWeapon)?.category==='shovel'?'dig':'gather',this.time.now);
      if(event.type==='mine')actor?.cue('mine',this.time.now);
      if(event.type==='loot')actor?.cue('pickup',this.time.now);
      if(['consume','open','activate'].includes(event.type))actor?.cue(event.type as 'consume'|'open'|'activate',this.time.now);
      if(event.type==='hit')target?.hit(this.time.now,event.amount);
      if(event.type==='attack')actor?.attack(this.time.now);
      if(event.type==='perfect')actor?.perfect(this.time.now);
      if(event.type==='phase')actor?.phase(this.time.now);
      if(event.type==='bossIntro'){actor?.phase(this.time.now);this.bossIntroUntil=this.time.now+1600;}
    }
  }
  private resize() {
    const {height}=this.scale;
    const foundationZoom=this.lab.characterSource!=='beta4'?Math.min(2.3,Math.max(.3,(this.scale.width/this.settings.renderScale-this.labInspectorWidth()-16)/(this.lab.compare?(this.lab.characterSource==='library'&&this.libraryManifest?.baseline?285:185):92))):2.3;
    const zoom=this.settings.renderScale*(this.lab.enabled?foundationZoom:height/this.settings.renderScale>=1100?2:1);
    const camera=this.cameras.main;
    camera.setZoom(zoom).setBounds(0,-400,REGIONS[this.region].width,1360);
    const x=this.lab.enabled?(this.labActor?.state.x||790):(this.prediction?.x||this.world?.players.find(p=>p.id===this.playerId)?.x||790);
    const labOffset=this.lab.characterSource!=='beta4'?this.labInspectorWidth()*this.settings.renderScale/(2*camera.zoom):camera.width/camera.zoom*.18;
    camera.centerOn(x+(this.lab.enabled?labOffset:0),this.framingY(540));
    camera.setRoundPixels(true);
  }
  private labInspectorWidth(){const width=this.scale.width/this.settings.renderScale;return width<=620?Math.min(300,width*.6)+10:366;}
  private framingY(playerY:number) {
    const camera=this.cameras.main;
    const compact=camera.width/this.settings.renderScale<620||(camera.height/this.settings.renderScale<540&&navigator.maxTouchPoints>0);
    const feetFraction=compact?.65:.78;
    return 540+(camera.height*.5-camera.height*feetFraction)/camera.zoom+Math.min(0,playerY-540)*(compact?.85:.45);
  }
  private changeRegion(region:RegionId) {
    this.region=region;this.prediction=null;
    this.lighting.destroy();this.landscape.destroy();this.landscape=new Landscape(this,region);this.landscape.configure(this.settings);this.lighting=new WorldLighting(this,region);this.lighting.configure(this.settings);this.registerLandscape();
    for(const actor of this.actors.values())actor.destroy();this.actors.clear();
    for(const ore of this.ores.values()){ore.image.destroy();ore.label.destroy();}this.ores.clear();
    for(const drop of this.drops.values())drop.destroy();this.drops.clear();
    this.effects.reset();this.projectiles.clear();this.resize();
    this.cameras.main.fadeIn(280,18,31,37);
  }
  private applySnapshot() {
    if(this.lab.enabled)return;
    const world=this.world!;
    const localPlayer=world.players.find(p=>p.id===this.playerId);
    if(localPlayer&&localPlayer.region!==this.region)this.changeRegion(localPlayer.region);
    const seen=new Set<string>();
    for(const entity of [...world.players,...world.enemies]) {
      if(entity.region!==this.region)continue;
      seen.add(entity.id);
      let actor=this.actors.get(entity.id);
      if(!actor){actor=new Actor(this,entity,entity.id===this.playerId);this.actors.set(entity.id,actor);this.registerActor(actor);}
      actor.setState(entity);
    }
    for(const [id,actor]of this.actors){if(!seen.has(id)){actor.destroy();this.actors.delete(id);}}
    const ores=new Set<string>();
    for(const ore of world.ores){
      if(ore.region!==this.region)continue;ores.add(ore.id);
      let view=this.ores.get(ore.id);
      if(!view){view={image:this.add.image(ore.x,ore.y,ore.kind==='iron'?'ore':'rock').setOrigin(.5,1).setDepth(9).setScale(.88),label:this.add.text(ore.x,ore.y-56,`E  ${ore.kind==='iron'?'MINÉRIO DE FERRO':'PEDRA'}`,{...LABEL_STYLE,fontSize:'9px',color:'#e0c79b',backgroundColor:'#263e43',padding:{x:5,y:3}}).setOrigin(.5).setDepth(23)};this.ores.set(ore.id,view);this.lighting.register(view.image);}
      view.image.setAlpha(ore.availableAt>world.time?.2:1);view.label.setVisible(false);
    }
    for(const [id,view]of this.ores){if(!ores.has(id)){view.image.destroy();view.label.destroy();this.ores.delete(id);}}
    const drops=new Set<string>();
    for(const drop of world.drops){
      if(drop.region!==this.region)continue;drops.add(drop.id);
      let image=this.drops.get(drop.id);
      if(!image){image=this.add.image(drop.x,drop.y-10,this.textures.exists(`icon-${drop.itemId}`)?`icon-${drop.itemId}`:'drop').setOrigin(.5,1).setDepth(19);this.drops.set(drop.id,image);}
      image.setAlpha(drop.ownerId===this.playerId?1:.3);
    }
    for(const [id,image]of this.drops){if(!drops.has(id)){image.destroy();this.drops.delete(id);}}
  }
  update(time:number,delta:number) {
    if(!this.ready)return;
    const realNow=performance.now();this.renderFrames++;if(realNow-this.renderWindow>=1000){this.renderFps=Math.round(this.renderFrames*1000/(realNow-this.renderWindow));this.renderFrames=0;this.renderWindow=realNow;}
    const world=this.world;
    const player=this.lab.enabled?this.labActor?.state as PlayerState|undefined:world?.players.find(p=>p.id===this.playerId);
    const position=(!this.lab.enabled&&this.prediction)||player||{x:790,y:540};
    const serverNow=(world?.time||0)+(performance.now()-this.snapshotReceivedAt);
    const camera=this.cameras.main;
    // Phaser's camera scroll is unscaled; zoom is applied around its midpoint.
    const ahead=time<this.bossIntroUntil?65:player?Phaser.Math.Clamp(player.vx*.16,-44,44):0;
    const labOffset=this.lab.characterSource!=='beta4'?this.labInspectorWidth()*this.settings.renderScale/(2*camera.zoom):camera.width/camera.zoom*.18;
    const desiredX=camera.clampX(position.x+(this.lab.enabled?labOffset:ahead)-camera.width/2);
    if(Math.abs(desiredX-camera.scrollX)>18)camera.scrollX=Phaser.Math.Linear(camera.scrollX,desiredX,1-Math.exp(-delta/150));
    const desiredY=camera.clampY(this.framingY(position.y)-camera.height/2);
    camera.scrollY=Phaser.Math.Linear(camera.scrollY,desiredY,1-Math.exp(-delta/180));
    const phase=world?.enemies.find(e=>e.kind==='guardian')?.phase||1;
    this.gate.clear();
    const boss=world?.enemies.find(e=>e.kind==='guardian');
    const sealed=this.region==='arena'&&boss&&boss.hp>0&&Boolean(world?.bossStartedAt);
    if(sealed){this.gate.fillStyle(0x111d28,.92).fillRect(100,334,12,206);for(let y=348;y<530;y+=18)this.gate.lineStyle(2,phase===3?0xd78771:0xb7cda6,.65).lineBetween(90,y,119,y+12);}
    const environment=this.lab.enabled?{region:this.region,kind:this.lab.weather,seed:17,startedAt:0,endsAt:Infinity}:world?.environments.find(e=>e.region===this.region);
    this.landscape.update(serverNow,position.x,position.y,phase,player,environment);
    if(this.lab.enabled)for(const prompt of this.landscape.prompts)prompt.label.setAlpha(0);
    this.atmosphere.update(environment,serverNow,delta);
    this.lighting.update(time,position.x,position.y,this.landscape.lights,environment,phase);
    if(this.lab.enabled)this.updateLab(delta,serverNow);
    const speed=Math.abs(player?.vx||0);
    if(player?.grounded&&this.lastMotion>180&&speed<40)this.effects.burst(position.x,position.y-2,0xb9ba94,5,32);
    if(player?.grounded&&speed>150&&time-this.lastFootDust>180){this.effects.burst(position.x,position.y-1,SURFACE_FEEDBACK[surfaceAt(player.region,player.x,player.y)].color,2,20);this.lastFootDust=time;}
    this.lastMotion=speed;
    if(!this.lab.enabled&&time>=this.freezeUntil){for(const actor of this.actors.values())actor.update(time,serverNow,delta,actor.local?this.prediction:null,this.debug);}
    const localActor=this.actors.get(this.playerId);if(player&&localActor&&!this.lab.enabled)this.onPose(player,localActor.animation,localActor.frame);
    if(player&&player.dashUntil>serverNow&&time-this.lastDashParticle>35){this.effects.trail(position.x,position.y,player.facing);const actor=this.actors.get(this.playerId);if(actor)this.effects.ghost(position.x,position.y,Number(actor.image.frame.name),player.facing);this.lastDashParticle=time;}
    if(time>this.nextAdapt){this.effects.adapt(this.game.loop.actualFps);this.nextAdapt=time+1000;}
    this.effects.update(delta);
    for(const [id,view]of this.ores){
      const ore=world?.ores.find(o=>o.id===id);if(!ore)continue;
      const near=ore.availableAt<=serverNow&&Math.hypot(ore.x-position.x,ore.y-position.y)<82;
      view.label.setVisible(near);view.image.setVisible(Math.abs(ore.x-position.x)<1000);
    }
    for(const [id,image]of this.drops){const drop=world?.drops.find(d=>d.id===id);if(drop)image.setY(drop.y-8-Math.sin(time*.003+drop.x)*4);}
    this.projectiles.clear();
    for(const projectile of world?.projectiles||[]) {
      if(projectile.region!==this.region)continue;
      const x=projectile.x+projectile.vx*Math.min(100,performance.now()-this.snapshotReceivedAt)/1000;
      const y=projectile.y;
      this.projectiles.fillStyle(projectile.unblockable?0xf2a88b:0xe2c687,.13).fillCircle(x,y,28);
      this.projectiles.fillStyle(projectile.unblockable?0xf2a88b:0xe2c687,.65).fillRect(x-7,y-18,14,31);
      this.projectiles.fillStyle(0xffe8b4,.95).fillRect(x-3,y-13,6,23);
      const dir=projectile.vx>0?1:-1;this.projectiles.fillStyle(0xe2c687,.3).fillRect(x-dir*22,y-8,15,12);
    }
    this.debugGraphics.clear();
    if(this.debug){
      this.debugGraphics.lineStyle(1,0x7ce29c,.8).lineBetween(0,540,REGIONS[this.region].width,540);
      for(const platform of REGIONS[this.region].platforms)this.debugGraphics.strokeRect(platform.x,platform.y,platform.w,platform.h);
    }
  }
}
