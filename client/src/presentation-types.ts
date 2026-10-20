import type { AnimationName } from '../../shared/animation-data.js';
import type { EnvironmentKind, RegionId } from '../../shared/types.js';
import type { WeaponCategory, WeaponId } from '../../shared/weapon-types.js';

export type ConnectionStage = 'connecting'|'authenticating'|'syncing'|'entering'|'error';
export type PresentationStage = 'boot'|'loading'|'menu'|'play'|'credits'|ConnectionStage|'world';
export interface SavedProfile { name:string }
export interface AnimationLabOptions {
  enabled:boolean;
  characterSource:'beta4'|'foundation01'|'library';
  libraryId:string|null;
  compare:boolean;
  animation:AnimationName|null;
  weaponId:WeaponId|null;
  stance:WeaponCategory|null;
  direction:-1|1;
  playing:boolean;
  speed:0.25|0.5|1|2;
  hitboxes:boolean;
  hurtboxes:boolean;
  grips:boolean;
  pivots:boolean;
  tips:boolean;
  trails:boolean;
  normals:boolean;
  lightAngle:number;
  backdrop:RegionId;
  weather:EnvironmentKind;
  preset:'low'|'medium'|'high'|'ultra';
}
export type AnimationLabCommand =
  | { type:'configure'; patch:Partial<AnimationLabOptions> }
  | { type:'step'; delta:-1|1 }
  | { type:'restart' }
  | { type:'reload-foundation' }
  | { type:'reload-library' }
  | { type:'close' };
export interface AnimationLabTelemetry {
  animation:string;
  frame:number;
  frames:number;
  /** Zero-based frame requested by the local preview clock. */
  frameDuration:number;
  elapsed:number;
  playing:boolean;
  /** Zero-based frame actually assigned to the Phaser preview image, if inspected. Not GPU/pixel proof. */
  spriteFrame?:number|null;
  /** Static authored FPS, when meaningful; Beta attacks can use variable per-frame durations. */
  authoredFps?:number|null;
  /** Measured scene render cadence; not animation FPS. */
  renderFps?:number;
  weapon:string;
  phase:string;
  renderer?:string;
  normalsAvailable?:boolean;
  note?:string;
}

export const DEFAULT_LAB_OPTIONS:AnimationLabOptions={
  enabled:false,characterSource:'beta4',libraryId:null,compare:true,animation:'idle',weaponId:'sword',stance:null,direction:1,playing:true,speed:1,
  hitboxes:false,hurtboxes:false,grips:true,pivots:true,tips:true,trails:false,normals:false,
  lightAngle:-35,backdrop:'village',weather:'clear',preset:'high'
};
