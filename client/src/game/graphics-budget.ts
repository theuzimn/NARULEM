import type {ClientSettings} from '../settings.js';
export interface GraphicsBudget {combat:number;weather:number;ambient:number;leaves:number;shafts:number;lights:number;mistBands:number;environmentStep:number}
/** One bounded decoration allowance; Low never removes readable combat contacts. */
export function deriveGraphicsBudget(settings:ClientSettings):GraphicsBudget {
 const total=settings.particleCount,combat=Math.max(16,Math.round(total*.5));
 const weatherCap={off:0,low:12,medium:28,high:48,ultra:80}[settings.weatherQuality];
 const weather=Math.min(weatherCap,Math.floor(total*.3),total-combat);
 const ambient=settings.ambientParticles?Math.min(Math.floor(total*.12),total-combat-weather):0;
 const leaves=settings.environmentAnimation&&settings.foliageAnimation?Math.max(0,total-combat-weather-ambient):0;
 return {combat,weather,ambient,leaves,shafts:settings.lightShafts==='off'?0:settings.lightShafts==='low'?3:settings.graphicsPreset==='ultra'?9:6,lights:settings.dynamicLighting?(settings.graphicsPreset==='ultra'?8:5):0,mistBands:settings.weatherQuality==='off'?0:settings.weatherQuality==='low'?2:settings.weatherQuality==='ultra'?7:4,environmentStep:settings.backgroundQuality==='low'?100:settings.backgroundQuality==='medium'?66:40};
}
export interface RectBounds {x:number;y:number;width:number;height:number}
export function intersectsView(bounds:RectBounds,view:RectBounds,padding=96):boolean{return bounds.x+bounds.width>=view.x-padding&&bounds.x<=view.x+view.width+padding&&bounds.y+bounds.height>=view.y-padding&&bounds.y<=view.y+view.height+padding;}
/**
 * Permanent scenery is the same world at every graphics tier.
 * Only a user's explicit foreground override can hide near-camera occluders.
 * Background quality controls processing budget, never geography or silhouettes.
 */
export function persistentSceneryVisible(depth:number,foreground:boolean,isSecretVeil=false):boolean {
 return depth<24||foreground||isSecretVeil;
}
/** Phaser Canvas does not implicitly cull every Image. Handle parallax in screen coordinates. */
export function propVisible(x:number,y:number,width:number,height:number,scrollX:number,scrollY:number,scrollFactorX:number,scrollFactorY:number,viewportWidth:number,viewportHeight:number,padding=96):boolean {
 return intersectsView({x:x-scrollX*scrollFactorX-width*.5,y:y-scrollY*scrollFactorY-height,width,height},{x:0,y:0,width:viewportWidth,height:viewportHeight},padding);
}
