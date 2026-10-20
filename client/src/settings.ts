export type GraphicsPreset='low'|'medium'|'high'|'ultra'|'custom';
export type PresetName=Exclude<GraphicsPreset,'custom'>;
export interface GraphicsOptions {
 renderScale:number;fpsLimit:30|60|120;particleCount:number;
 vfxQuality:'low'|'medium'|'high'|'auto';environmentAnimation:boolean;foliageAnimation:boolean;
 dynamicLighting:boolean;normalLighting:boolean;lightShafts:'off'|'low'|'high';
 weatherQuality:'off'|'low'|'medium'|'high'|'ultra';backgroundQuality:'low'|'medium'|'high';
 parallax:boolean;foreground:boolean;waterEffects:boolean;ambientParticles:boolean;shadowQuality:'off'|'low'|'high';uiEffects:boolean;
}
export interface ClientSettings extends GraphicsOptions {
 masterVolume:number;musicVolume:number;sfxVolume:number;screenShake:number;flashIntensity:number;uiScale:number;
 graphicsPreset:GraphicsPreset;touchOpacity:number;showQuestTracker:boolean;showChat:boolean;highContrast:boolean;
}
/** Preset quality can alter shading/particles/resolution, never scene composition. */
export const GRAPHICS_PRESETS:Record<PresetName,Readonly<GraphicsOptions>>={
 low:{renderScale:.75,fpsLimit:60,particleCount:36,vfxQuality:'low',environmentAnimation:true,foliageAnimation:false,dynamicLighting:false,normalLighting:false,lightShafts:'off',weatherQuality:'low',backgroundQuality:'low',parallax:true,foreground:true,waterEffects:false,ambientParticles:false,shadowQuality:'low',uiEffects:false},
 medium:{renderScale:1,fpsLimit:60,particleCount:72,vfxQuality:'medium',environmentAnimation:true,foliageAnimation:true,dynamicLighting:true,normalLighting:false,lightShafts:'low',weatherQuality:'medium',backgroundQuality:'medium',parallax:true,foreground:true,waterEffects:true,ambientParticles:true,shadowQuality:'low',uiEffects:true},
 high:{renderScale:1,fpsLimit:60,particleCount:128,vfxQuality:'high',environmentAnimation:true,foliageAnimation:true,dynamicLighting:true,normalLighting:true,lightShafts:'high',weatherQuality:'high',backgroundQuality:'high',parallax:true,foreground:true,waterEffects:true,ambientParticles:true,shadowQuality:'high',uiEffects:true},
 ultra:{renderScale:1.25,fpsLimit:60,particleCount:208,vfxQuality:'high',environmentAnimation:true,foliageAnimation:true,dynamicLighting:true,normalLighting:true,lightShafts:'high',weatherQuality:'ultra',backgroundQuality:'high',parallax:true,foreground:true,waterEffects:true,ambientParticles:true,shadowQuality:'high',uiEffects:true}
};
export const DEFAULT_SETTINGS:ClientSettings={...GRAPHICS_PRESETS.medium,graphicsPreset:'medium',masterVolume:.65,musicVolume:.22,sfxVolume:.7,screenShake:.6,flashIntensity:.55,uiScale:1,touchOpacity:.82,showQuestTracker:true,showChat:true,highContrast:false};
export const SETTINGS_KEY='narulem:preferences:v4';
const LEGACY_SETTINGS_KEY='narulem:preferences:v2';
const GRAPHICS_KEYS=Object.keys(GRAPHICS_PRESETS.medium) as (keyof GraphicsOptions)[];
function bounded(input:unknown,fallback:number,min=0,max=1):number{return typeof input==='number'&&Number.isFinite(input)?Math.max(min,Math.min(max,input)):fallback;}
function choice<T extends string>(input:unknown,values:readonly T[],fallback:T):T{return typeof input==='string'&&values.includes(input as T)?input as T:fallback;}
function boolean(input:unknown,fallback:boolean):boolean{return typeof input==='boolean'?input:fallback;}

export function normalizeSettings(value:Partial<ClientSettings>|null|undefined):ClientSettings {
 const v=value&&typeof value==='object'?value:{},d=DEFAULT_SETTINGS;
 return {
  masterVolume:bounded(v.masterVolume,d.masterVolume),musicVolume:bounded(v.musicVolume,d.musicVolume),sfxVolume:bounded(v.sfxVolume,d.sfxVolume),screenShake:bounded(v.screenShake,d.screenShake),flashIntensity:bounded(v.flashIntensity,d.flashIntensity),uiScale:bounded(v.uiScale,1,.85,1.3),
  graphicsPreset:choice(v.graphicsPreset,['low','medium','high','ultra','custom'],'medium'),renderScale:bounded(v.renderScale,1,.5,1.5),fpsLimit:v.fpsLimit===30||v.fpsLimit===120?v.fpsLimit:60,particleCount:Math.round(bounded(v.particleCount,d.particleCount,24,256)),
  vfxQuality:choice(v.vfxQuality,['low','medium','high','auto'],'medium'),environmentAnimation:boolean(v.environmentAnimation,true),foliageAnimation:boolean(v.foliageAnimation,true),dynamicLighting:boolean(v.dynamicLighting,true),normalLighting:boolean(v.normalLighting,false),lightShafts:choice(v.lightShafts,['off','low','high'],'low'),weatherQuality:choice(v.weatherQuality,['off','low','medium','high','ultra'],'medium'),backgroundQuality:choice(v.backgroundQuality,['low','medium','high'],'medium'),parallax:boolean(v.parallax,true),foreground:boolean(v.foreground,false),waterEffects:boolean(v.waterEffects,true),ambientParticles:boolean(v.ambientParticles,true),shadowQuality:choice(v.shadowQuality,['off','low','high'],'low'),uiEffects:boolean(v.uiEffects,true),
  touchOpacity:bounded(v.touchOpacity,.82,.35,1),showQuestTracker:boolean(v.showQuestTracker,true),showChat:boolean(v.showChat,true),highContrast:boolean(v.highContrast,false)
 };
}
export function applyGraphicsPreset(current:ClientSettings,preset:PresetName):ClientSettings{return normalizeSettings({...current,...GRAPHICS_PRESETS[preset],graphicsPreset:preset});}
/** An explicit graphics adjustment always retains the user's value and marks the preset custom. */
export function patchGraphicsSettings(current:ClientSettings,patch:Partial<GraphicsOptions>):ClientSettings {
 const allowed:Partial<GraphicsOptions>={};for(const key of GRAPHICS_KEYS)if(Object.hasOwn(patch,key))Object.assign(allowed,{[key]:patch[key]});
 return normalizeSettings({...current,...allowed,graphicsPreset:'custom'});
}
export interface GraphicsCapabilities {renderer?:'webgl'|'canvas';memoryGB?:number;cores?:number;touch?:boolean;viewportPixels?:number}
export function detectGraphicsCapabilities(renderer?:'webgl'|'canvas'):GraphicsCapabilities {
 if(typeof navigator==='undefined')return {renderer};
 const nav=navigator as Navigator&{deviceMemory?:number};
 return {renderer,memoryGB:nav.deviceMemory,cores:nav.hardwareConcurrency,touch:nav.maxTouchPoints>0,viewportPixels:typeof innerWidth==='number'?innerWidth*innerHeight:undefined};
}
export function recommendGraphics(capabilities:GraphicsCapabilities=detectGraphicsCapabilities()):{preset:PresetName;reason:string} {
 const c=capabilities;
 if((c.memoryGB!==undefined&&c.memoryGB<=2)||(c.cores!==undefined&&c.cores<=2))return {preset:'low',reason:'Memória ou paralelismo limitados: menos camadas e partículas, com animação completa.'};
 if(c.renderer==='canvas'||c.touch||(c.memoryGB!==undefined&&c.memoryGB<=4))return {preset:'medium',reason:'Perfil equilibrado para toque, Canvas ou memória moderada. Iluminação por normais exige WebGL.'};
 return {preset:'high',reason:'Perfil de desktop sugerido. Ultra está disponível para comparação; a escolha permanece sua.'};
}
export function loadSettings(capabilities?:GraphicsCapabilities):ClientSettings {
 try {
  const saved=localStorage.getItem(SETTINGS_KEY);if(saved){
   const normalized=normalizeSettings(JSON.parse(saved) as Partial<ClientSettings>);
   // Presets define rendering cost, not a different layout. Refresh saved built-in
   // presets when their composition policy changes; custom overrides stay intact.
   return normalized.graphicsPreset==='custom'?normalized:saveSettings(applyGraphicsPreset(normalized,normalized.graphicsPreset));
  }
  const legacy=localStorage.getItem(LEGACY_SETTINGS_KEY);
  if(legacy){const prior=JSON.parse(legacy) as Partial<ClientSettings>,preset=prior.vfxQuality==='low'?'low':prior.vfxQuality==='high'?'high':'medium';return saveSettings(normalizeSettings({...applyGraphicsPreset(DEFAULT_SETTINGS,preset),...prior,graphicsPreset:preset}));}
  return saveSettings(applyGraphicsPreset(DEFAULT_SETTINGS,recommendGraphics(capabilities).preset));
 }catch{return {...DEFAULT_SETTINGS};}
}
export function saveSettings(value:ClientSettings):ClientSettings {const normalized=normalizeSettings(value);try{localStorage.setItem(SETTINGS_KEY,JSON.stringify(normalized));}catch{/* Preferences still apply for this session when storage is disabled. */}return normalized;}
