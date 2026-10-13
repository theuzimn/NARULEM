import {REGIONS} from './world.js';
import type {RegionId} from './types.js';
export type SurfaceKind='grass'|'dirt'|'stone'|'wood'|'water';
/** Cosmetic materials follow the visible platform and pool placement, not hit authority. */
export function surfaceAt(region:RegionId,x:number,y:number):SurfaceKind{
 const def=REGIONS[region];
 if(def.platforms.some(p=>Math.abs(p.y-y)<5&&x>=p.x&&x<=p.x+p.w))return ['cave','ruins','arena'].includes(region)?'stone':'wood';
 if(region==='elyra'&&y>=535&&([155,854,1553,2252,2951].some(center=>Math.abs(x-center)<82)||Math.abs(x-213)<65))return 'water';
 if(['cave','ruins','arena'].includes(region))return 'stone';
 if(region==='village')return x>250&&x<1120?'dirt':'grass';
 return 'grass';
}
export const SURFACE_FEEDBACK:Record<SurfaceKind,{color:number;frequency:number;duration:number;volume:number}>={
 grass:{color:0x94b380,frequency:1250,duration:.042,volume:.027},
 dirt:{color:0xbaaa84,frequency:480,duration:.035,volume:.037},
 stone:{color:0xabb4aa,frequency:1850,duration:.025,volume:.03},
 wood:{color:0xb79b73,frequency:670,duration:.05,volume:.038},
 water:{color:0xb3d3c5,frequency:2500,duration:.085,volume:.028}
};
