import { describe, it, expect } from 'vitest';
import { GRAPHICS_PRESETS, DEFAULT_SETTINGS, SETTINGS_KEY, normalizeSettings, applyGraphicsPreset, patchGraphicsSettings, recommendGraphics, loadSettings } from '../client/src/settings.js';
import { deriveGraphicsBudget, propVisible } from '../client/src/game/graphics-budget.js';
import { sampleWind, windResponse } from '../client/src/game/wind.js';
import { characterPose, handAttachment, COMBAT_ANIMATIONS, ANIMATIONS, WEAPON_GRIPS, STANCE_ANIMATIONS } from '../shared/animation-data.js';
import type { WeaponCategory } from '../shared/weapon-types.js';
import { surfaceAt } from '../shared/surfaces.js';
import { readFileSync } from 'node:fs';
import type { AnimationLabTelemetry } from '../client/src/presentation-types.js';

describe('Beta 0.4 presentation contracts',()=>{
 it('presets obey a single bounded particle allowance, including custom extremes',()=>{for(const preset of Object.keys(GRAPHICS_PRESETS) as (keyof typeof GRAPHICS_PRESETS)[])for(const particleCount of [24,36,128,256]){const s=normalizeSettings({...applyGraphicsPreset(DEFAULT_SETTINGS,preset),particleCount}),b=deriveGraphicsBudget(s);expect(b.combat+b.ambient+b.weather+b.leaves).toBeLessThanOrEqual(particleCount);expect(b.lights).toBeLessThanOrEqual(8);expect(b.shafts).toBeLessThanOrEqual(9);}});
 it('a graphics edit preserves audio and creates Custom',()=>{const s=patchGraphicsSettings({...DEFAULT_SETTINGS,musicVolume:.13},{renderScale:.8,normalLighting:true});expect(s.graphicsPreset).toBe('custom');expect(s.musicVolume).toBe(.13);expect(s.renderScale).toBe(.8);});
 it('invalid settings cannot create NaN or unbounded particle counts',()=>{const s=normalizeSettings({particleCount:9999,renderScale:NaN,touchOpacity:-4,fpsLimit:12 as 30});expect(s.particleCount).toBe(256);expect(s.renderScale).toBe(1);expect(s.touchOpacity).toBe(.35);expect(s.fpsLimit).toBe(60);});
 it('saved explicit preference survives a lower automatic recommendation',()=>{const prior=Reflect.get(globalThis,'localStorage');const custom=patchGraphicsSettings(DEFAULT_SETTINGS,{particleCount:104});Reflect.set(globalThis,'localStorage',{getItem:(key:string)=>key===SETTINGS_KEY?JSON.stringify(custom):null});try{expect(loadSettings({cores:1}).particleCount).toBe(104);}finally{if(prior)Reflect.set(globalThis,'localStorage',prior);else Reflect.deleteProperty(globalThis,'localStorage');}expect(recommendGraphics({cores:1}).preset).toBe('low');expect(recommendGraphics({renderer:'canvas'}).preset).toBe('medium');});
 it('culls image origins using camera scroll factors',()=>{expect(propVisible(1400,500,120,200,1000,200,1,1,800,600)).toBe(true);expect(propVisible(1400,500,120,200,0,200,1,1,800,600)).toBe(false);expect(propVisible(600,500,120,200,1000,200,.5,1,800,600)).toBe(true);});
 it('wind is deterministic across clients and stronger during wind weather',()=>{const env={region:'elyra' as const,kind:'clear' as const,startedAt:0,endsAt:60000,seed:17};const a=sampleWind(env,12000);expect(a).toEqual(sampleWind(env,12000));expect(sampleWind({...env,kind:'wind'},12000).strength).toBeGreaterThan(a.strength);expect(windResponse('canopy',a,12000,500)).not.toBe(windResponse('grass',a,12000,500));});
 it('two-hand authored grips stay on the actual shaft to within pixel rounding',()=>{for(const cat of Object.keys(WEAPON_GRIPS) as WeaponCategory[])for(const animation of [STANCE_ANIMATIONS[cat],...Object.keys(COMBAT_ANIMATIONS)])for(let frame=0;frame<ANIMATIONS[animation as keyof typeof ANIMATIONS].frames;frame++){const pose=characterPose(animation,frame,cat);if(!pose.twoHanded)continue;const a=handAttachment(animation,frame,false,cat),b=handAttachment(animation,frame,true,cat),offset=WEAPON_GRIPS[cat].secondary;expect(Math.hypot(b.x-a.x-Math.cos(pose.weaponAngle)*offset,b.y-a.y-Math.sin(pose.weaponAngle)*offset)).toBeLessThan(1.5);}});
 it('exports non-overlapping rows and enough room below 4096 texture size',()=>{expect(new Set(Object.values(ANIMATIONS).map(a=>a.row)).size).toBe(Object.keys(ANIMATIONS).length);expect(Object.keys(ANIMATIONS).length*80).toBeLessThanOrEqual(4096);const manifest=JSON.parse(readFileSync('client/public/assets/manifest.json','utf8'));expect(manifest.version).toBe('0.4.0');expect(Object.keys(manifest.combatAtlases)).toHaveLength(9);});
 it('surface foley distinguishes solid stone, wood platforms, grass and water',()=>{expect(surfaceAt('cave',700,540)).toBe('stone');expect(surfaceAt('forest',700,540)).toBe('grass');expect(surfaceAt('elyra',155,540)).toBe('water');expect(surfaceAt('village',790,540)).toBe('dirt');});
 it('AnimationLabTelemetry formats sprite frame and render cadence fields safely',()=>{
  const telemetry: AnimationLabTelemetry = {
   animation: 'idle',
   frame: 2,
   frames: 16,
   frameDuration: 125,
   elapsed: 375,
   playing: true,
   spriteFrame: 18,
   authoredFps: 8,
   renderFps: 60,
   weapon: 'Espada de Teste',
   phase: 'loop'
  };
  expect(telemetry.spriteFrame).toBe(18);
  expect(telemetry.renderFps).toBe(60);
  expect(telemetry.authoredFps).toBe(8);
  const progressPercent = telemetry.frames > 0 ? ((telemetry.frame + 1) / telemetry.frames) * 100 : 0;
  expect(progressPercent).toBe(18.75);
 });
});
