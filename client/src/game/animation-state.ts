import { ANIMATIONS, STANCE_ANIMATIONS, type AnimationName } from '../../../shared/animation-data.js';
import type { Body } from '../../../shared/types.js';
import type { AttackMotion, AttackState, WeaponCategory } from '../../../shared/weapon-types.js';

export type AnimationCue='interact'|'pickup'|'mine'|'dig'|'gather'|'jump'|'consume'|'open'|'activate';
interface CueState {name:AnimationCue;startedAt:number;until:number}
export interface AnimationMemory {
 animation:AnimationName;animationAt:number;idleSince:number;wasGrounded:boolean;wasMoving:boolean;
 wasDashing:boolean;recentRunAt:number;landUntil:number;stopUntil:number;dashEndUntil:number;jumpStartUntil:number;
 cue:CueState|null;lastAttackId:number;lastWeapon:string|null; startUntil:number;turnUntil:number;lastFacing:number;lastVy:number;hardLanding:boolean;
}
export interface AnimationInput {
 time:number;serverNow:number;body:Body;hp:number;dashUntil:number;parryUntil:number;
 attack:AttackState|null;motion?:AttackMotion;animationKey?:AnimationName;hurtKind?:'hurt'|'hurtHeavy'|'knockback';category:WeaponCategory|null;weaponId:string|null;
 hitUntil?:number;perfectUntil?:number;preview?:{name:AnimationName;startedAt:number}|null;
}
export interface AnimationResult {memory:AnimationMemory;animation:AnimationName;frame:number;elapsed:number;idleElapsed:number}

const CUE_DURATION:Record<AnimationCue,number>={interact:440,pickup:390,mine:570,dig:610,gather:500,jump:69,consume:615,open:533,activate:571};
const CUE_PRIORITY:Record<AnimationCue,number>={interact:2,pickup:1,mine:4,dig:4,gather:3,jump:5,consume:4,open:3,activate:2};
export function createAnimationMemory(time=0,grounded=true):AnimationMemory {
 return {animation:'idle',animationAt:time,idleSince:time,wasGrounded:grounded,wasMoving:false,wasDashing:false,recentRunAt:-Infinity,landUntil:0,stopUntil:0,dashEndUntil:0,jumpStartUntil:0,cue:null,lastAttackId:-1,lastWeapon:null,startUntil:0,turnUntil:0,lastFacing:1,lastVy:0,hardLanding:false};
}
export function queueAnimationCue(memory:AnimationMemory,name:AnimationCue,time:number):AnimationMemory {
 if(memory.cue&&memory.cue.until>time&&CUE_PRIORITY[memory.cue.name]>CUE_PRIORITY[name])return memory;
 return {...memory,idleSince:time,cue:{name,startedAt:time,until:time+CUE_DURATION[name]}};
}

/** Long idle is visual only. Any movement or accepted action restarts its 32-second cycle. */
export function idleAnimation(idleMs:number,category:WeaponCategory|null):AnimationName {
 const ms=Math.max(0,idleMs)%32000,cycle=Math.floor(Math.max(0,idleMs)/32000);
 if(cycle>0&&ms>=4000&&ms<18000){const variants=['idleShift','idleLook','idleAdjust','idleShoulder'] as const;return variants[(Math.floor((ms-4000)/3500)+Math.imul(cycle,17))%variants.length];}
 if(ms<4000)return category?STANCE_ANIMATIONS[category]:'idle';
 if(ms<8000)return 'idleShift';
 if(ms<12000)return 'idleLook';
 if(ms<18000)return 'idleAdjust';
 if(ms<25000)return 'idleRest';
 if(ms<28500)return Math.floor(Math.max(0,idleMs)/32000)%2?'idleShoulder':'idleLook';
 if(ms<30500)return 'idleShift';
 return category?STANCE_ANIMATIONS[category]:'idle';
}
export function attackAnimation(motion:AttackMotion|undefined,comboIndex:number):AnimationName {
 if(motion==='thrust')return 'attackThrust';if(motion==='slam')return 'attackSlam';
 if(motion==='sweep'||motion==='hook')return 'attackSweep';if(motion==='double')return 'attackDouble';
 return (['attack1','attack2','attack3']as const)[comboIndex%3];
}
export function attackFrame(elapsed:number,attack:Pick<AttackState,'startup'|'active'|'recovery'>):number {
 const e=Math.max(0,elapsed),startup=Math.max(1,attack.startup),active=Math.max(1,attack.active),recovery=Math.max(1,attack.recovery);
 if(e<startup)return Math.min(2,Math.floor(e/startup*3));
 if(e<startup+active)return 3+Math.min(2,Math.floor((e-startup)/active*3));
 return 6+Math.min(1,Math.floor((e-startup-active)/recovery*2));
}

/** Pure, deterministic presentation state. Never mutates Body, AttackState or a network snapshot. */
export function advancePlayerAnimation(previous:AnimationMemory,input:AnimationInput):AnimationResult {
 const {time,serverNow,body,attack}=input,memory={...previous};
 const speed=Math.abs(body.vx),moving=speed>9,dashing=input.dashUntil>serverNow;
 const attackAlive=!!attack&&serverNow>=attack.startedAt&&serverNow<attack.startedAt+attack.startup+attack.active+attack.recovery;
 const acceptedAction=attackAlive||dashing||input.parryUntil>serverNow||time<(input.hitUntil||0)||time<(input.perfectUntil||0);
 if(speed>170)memory.recentRunAt=time;
 if(body.grounded&&!previous.wasGrounded){memory.hardLanding=previous.lastVy>650;memory.landUntil=time+(memory.hardLanding?290:180);}
 if(moving&&!previous.wasMoving)memory.startUntil=time+110;
 if(body.facing!==previous.lastFacing&&body.grounded)memory.turnUntil=time+135;
 memory.lastFacing=body.facing;memory.lastVy=body.vy;
 if(!body.grounded&&previous.wasGrounded&&body.vy<0)memory.jumpStartUntil=time+69;
 if(previous.wasDashing&&!dashing)memory.dashEndUntil=time+155;
 if(previous.wasMoving&&!moving&&time-memory.recentRunAt<300)memory.stopUntil=time+180;
 if(moving||!body.grounded||acceptedAction||input.weaponId!==previous.lastWeapon)memory.idleSince=time;
 memory.lastWeapon=input.weaponId;memory.wasGrounded=body.grounded;memory.wasMoving=moving;memory.wasDashing=dashing;
 if(memory.cue&&memory.cue.until<=time)memory.cue=null;
 let animation:AnimationName,frame:number|undefined,forcedStart:number|undefined;
 if(input.hp<=0)animation='death';
 else if(time<(input.hitUntil||0))animation=input.hurtKind||'hurt';
 else if(time<(input.perfectUntil||0))animation='perfect';
 else if(input.parryUntil>serverNow)animation='parry';
 else if(dashing)animation='dash';
 else if(attackAlive&&attack){animation=input.animationKey||attackAnimation(input.motion,attack.comboIndex);frame=attackFrame(serverNow-attack.startedAt,attack);if(attack.id!==previous.lastAttackId)forcedStart=time;memory.lastAttackId=attack.id;}
 else if(!body.grounded){animation=time<memory.jumpStartUntil?'jumpStart':Math.abs(body.vy)<80?'apex':body.vy<0?'jump':'fall';}
 else if(time<memory.landUntil)animation=memory.hardLanding?'hardLand':'land';
 else if(time<memory.dashEndUntil)animation='dashEnd';
 else if(time<memory.stopUntil)animation='stop';
 else if(memory.cue&&speed<60){
  animation=memory.cue.name==='jump'?'jumpStart':memory.cue.name;
  if(animation==='mine'&&input.category==='shovel')animation='dig';
  forcedStart=memory.cue.startedAt;memory.idleSince=time;
 }
 else if(time<memory.turnUntil)animation='turn';
 else if(moving)animation=time<memory.startUntil?(speed<160?'startWalk':'startRun'):speed<160?'walk':'run';
 else if(input.preview){animation=input.preview.name;forcedStart=input.preview.startedAt;}
 else animation=idleAnimation(time-memory.idleSince,input.category);
 if(memory.animation!==animation||forcedStart!==undefined){memory.animation=animation;memory.animationAt=forcedStart??time;}
 const definition=ANIMATIONS[animation],elapsed=Math.max(0,time-memory.animationAt),elapsedFrames=Math.floor(elapsed*definition.fps/1000);
 frame??=definition.loop?elapsedFrames%definition.frames:Math.min(definition.frames-1,elapsedFrames);
 // Frame seven contains a blink; hold a neutral face in two out of three breathing cycles.
 if((animation==='idle'||animation.startsWith('stance'))&&frame===7&&Math.floor(elapsedFrames/8)%3!==2)frame=0;
 return {memory,animation,frame,elapsed,idleElapsed:Math.max(0,time-memory.idleSince)};
}

export interface WeaponMotionSample {angle:number;extension:number;phase:'startup'|'active'|'recovery';energy:number}
const clamp=(x:number)=>Math.max(0,Math.min(1,x));
const smooth=(x:number)=>x*x*(3-2*x);
const out=(x:number)=>1-Math.pow(1-x,3);

/** Continuous grip-compatible attack curves; hit windows still come exclusively from the server. */
export function weaponMotion(motion:AttackMotion,elapsed:number,timing:Pick<AttackState,'startup'|'active'|'recovery'>,arcDegrees:number,facing:number):WeaponMotionSample {
 const wind=clamp(elapsed/Math.max(1,timing.startup));
 const active=clamp((elapsed-timing.startup)/Math.max(1,timing.active));
 const recovery=clamp((elapsed-timing.startup-timing.active)/Math.max(1,timing.recovery));
 const phase=elapsed<timing.startup?'startup':elapsed<timing.startup+timing.active?'active':'recovery';
 const arc=Math.min(250,Math.max(40,arcDegrees))*Math.PI/180;
 const reverse=motion==='slash-back'||motion==='heavy-rise';
 const direction=reverse?-1:1;
 let start=-direction*arc*.66,end=direction*arc*.58,extension=0;
 if(motion==='slam'){start=-2.15;end=.08;}
 if(motion==='sweep'){start=-2.35;end=1.75;}
 if(motion==='hook'){start=-2.7;end=1.6;}
 if(motion==='heavy-rise'){start=1.68;end=-1.72;}
 let angle=phase==='startup'?-.2+(start+.2)*smooth(wind):phase==='active'?start+(end-start)*out(active):end+(-.65-end)*smooth(recovery);
 if(motion==='thrust'){
  angle=phase==='startup'?-.13*Math.sin(wind*Math.PI):phase==='active'?-.035*Math.sin(active*Math.PI):-.15*smooth(recovery);
  extension=phase==='startup'?-5*smooth(wind):phase==='active'?14*Math.sin(active*Math.PI*.7):11*(1-smooth(recovery));
 }
 if(motion==='double'){
  angle=phase==='startup'?-1.25*smooth(wind):phase==='active'?Math.sin(active*Math.PI*4-Math.PI/2)*1.22:.7*(1-smooth(recovery))-.65*smooth(recovery);
 }
 if(motion==='slam'&&phase==='active')extension=6*Math.sin(active*Math.PI);
 return {angle:angle*facing,extension,phase,energy:phase==='active'?Math.sin(active*Math.PI):0};
}
