import {afterEach,describe,expect,it,vi} from 'vitest';
import {GRAPHICS_PRESETS,DEFAULT_SETTINGS,SETTINGS_KEY,applyGraphicsPreset,loadSettings,patchGraphicsSettings} from '../client/src/settings.js';
import {persistentSceneryVisible} from '../client/src/game/graphics-budget.js';

afterEach(()=>vi.unstubAllGlobals());

describe('graphics presets preserve world layout',()=>{
 it('all built-in presets preserve the same parallax and foreground composition',()=>{
  const presets=Object.values(GRAPHICS_PRESETS);
  expect(presets.map(p=>p.parallax)).toEqual([true,true,true,true]);
  expect(presets.map(p=>p.foreground)).toEqual([true,true,true,true]);
  expect(new Set(presets.map(p=>p.renderScale)).size).toBeGreaterThan(1);
 });
 it('background quality no longer removes permanent mountain, tree or ground imagery',()=>{
  const depths=[-27,-25,-24,-23,-22,-10,-8,0,7,23,24,26];
  for(const preset of Object.values(GRAPHICS_PRESETS)){
   const visible=depths.map(depth=>persistentSceneryVisible(depth,preset.foreground));
   expect(visible).toEqual(depths.map(()=>true));
  }
 });
 it('explicit custom foreground toggles remain available without deleting sky/backdrop',()=>{
  const custom=patchGraphicsSettings(DEFAULT_SETTINGS,{foreground:false,parallax:false});
  expect(custom.graphicsPreset).toBe('custom');
  expect(custom.parallax).toBe(false);
  expect(persistentSceneryVisible(-25,custom.foreground)).toBe(true);
  expect(persistentSceneryVisible(24,custom.foreground)).toBe(false);
  expect(persistentSceneryVisible(24,custom.foreground,true)).toBe(true);
 });
 it('old saved low preset picks up stable scene composition without losing volumes',()=>{
  const storage=new Map<string,string>();
  const legacy={...DEFAULT_SETTINGS,graphicsPreset:'low' as const,parallax:false,foreground:false,masterVolume:.42};
  storage.set(SETTINGS_KEY,JSON.stringify(legacy));
  vi.stubGlobal('localStorage',{
   getItem:(key:string)=>storage.get(key)??null,
   setItem:(key:string,value:string)=>{storage.set(key,value);},
  });
  const loaded=loadSettings();
  expect(loaded.graphicsPreset).toBe('low');
  expect(loaded.masterVolume).toBe(.42);
  expect(loaded.parallax).toBe(true);
  expect(loaded.foreground).toBe(true);
  expect(loaded.renderScale).toBe(GRAPHICS_PRESETS.low.renderScale);
  expect(JSON.parse(storage.get(SETTINGS_KEY)!).parallax).toBe(true);
 });
 it('switching quality changes effects and resolution but preserves geometry controls',()=>{
  const low=applyGraphicsPreset(DEFAULT_SETTINGS,'low');
  const ultra=applyGraphicsPreset(low,'ultra');
  expect(low.parallax).toBe(ultra.parallax);
  expect(low.foreground).toBe(ultra.foreground);
  expect(low.particleCount).toBeLessThan(ultra.particleCount);
  expect(low.renderScale).toBeLessThan(ultra.renderScale);
 });
});
