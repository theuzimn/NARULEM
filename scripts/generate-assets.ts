import { normalMap } from './art/normals.js';
import { COMBAT_ANIMATIONS, WEAPON_GRIPS, characterPose } from '../shared/animation-data.js';
import { ENVIRONMENT_NORMAL_KEYS } from '../client/src/game/normal-assets.js';
import type { WeaponCategory } from '../shared/weapon-types.js';
import { mkdirSync, writeFileSync } from 'node:fs';
import { canvas, Pixels } from './art/pixels.js';
import { drawPerson } from './art/characters.js';
import { drawEnemy } from './art/enemies.js';
import { drawWeapon, drawItem } from './art/weapons.js';
import { drawEnvironment, drawUi, ENVIRONMENT_SIZES } from './art/environment.js';
import { ANIMATIONS, ENEMY_ANIMATIONS, ENEMY_FRAMES } from '../shared/animation-data.js';
import { WEAPONS } from '../shared/weapons.js';
import { drawElyra, ELYRA_SIZES } from './art/elyra.js';
import { ITEMS } from '../shared/items.js';

const root='client/public/assets';
mkdirSync('test-results',{recursive:true});
for(const folder of ['characters','enemies','weapons','icons','environment','environment/normals','ui'])mkdirSync(`${root}/${folder}`,{recursive:true});
const save=(path:string,c:ReturnType<typeof canvas>['c'])=>writeFileSync(`${root}/${path}.png`,c.toBuffer('image/png'));
const hero=canvas(64*8,80*Object.keys(ANIMATIONS).length);
for(const [state,definition]of Object.entries(ANIMATIONS))for(let frame=0;frame<8;frame++){
 const ctx=hero.p.context;ctx.save();ctx.translate(frame*64,definition.row*80);ctx.beginPath();ctx.rect(0,0,64,80);ctx.clip();drawPerson(new Pixels(ctx),state as keyof typeof ANIMATIONS,Math.min(frame,definition.frames-1));ctx.restore();
}
save('characters/player',hero.c);save('characters/player-normal',normalMap(hero.c));
for(const category of Object.keys(WEAPON_GRIPS) as WeaponCategory[]){
 const sheet=canvas(512,80*Object.keys(COMBAT_ANIMATIONS).length);
 for(const [name,row]of Object.entries(COMBAT_ANIMATIONS))for(let f=0;f<8;f++){const ctx=sheet.p.context;ctx.save();ctx.translate(f*64,row*80);ctx.beginPath();ctx.rect(0,0,64,80);ctx.clip();drawPerson(new Pixels(ctx),name as keyof typeof ANIMATIONS,Math.min(f,ANIMATIONS[name as keyof typeof ANIMATIONS].frames-1),'player',category);ctx.restore();}
 save(`characters/player-combat-${category}`,sheet.c);save(`characters/player-combat-${category}-normal`,normalMap(sheet.c));
}
mkdirSync('test-results/beta4/motion',{recursive:true});
for(const [name,d]of Object.entries(ANIMATIONS)){
 const strip=canvas(128*8,190);strip.p.rect(0,0,strip.c.width,190,'#20383f');
 for(let f=0;f<d.frames;f++){strip.p.context.drawImage(hero.c,f*64,d.row*80,64,80,f*128,14,128,160);strip.p.context.fillStyle='#ded3ad';strip.p.context.font='11px sans-serif';strip.p.context.fillText(`${name} ${f+1}`,f*128+7,185);}
 writeFileSync(`test-results/beta4/motion/${name}.png`,strip.c.toBuffer('image/png'));
}
writeFileSync('test-results/beta4/rig-poses.json',JSON.stringify(Object.fromEntries(Object.keys(ANIMATIONS).map(name=>[name,Array.from({length:8},(_,f)=>characterPose(name,f))])),null,2));
const portrait=canvas(64,80);portrait.p.context.drawImage(hero.c,0,0,64,80,0,0,64,80);save('ui/portrait',portrait.c);
for(const role of ['guard','smith','traveler','warden']as const){const sheet=canvas(64*8,80);for(let frame=0;frame<8;frame++){const ctx=sheet.p.context;ctx.save();ctx.translate(frame*64,0);drawPerson(new Pixels(ctx),'idle',frame,role);ctx.restore();}save(`characters/${role}`,sheet.c);}
for(const [kind,geometry]of Object.entries(ENEMY_FRAMES)){
 const sheet=canvas(geometry.width*8,geometry.height*9);
 for(const [state,definition]of Object.entries(ENEMY_ANIMATIONS))for(let frame=0;frame<8;frame++){const ctx=sheet.p.context;ctx.save();ctx.translate(frame*geometry.width,definition.row*geometry.height);ctx.beginPath();ctx.rect(0,0,geometry.width,geometry.height);ctx.clip();drawEnemy(new Pixels(ctx),kind as keyof typeof ENEMY_FRAMES,state as keyof typeof ENEMY_ANIMATIONS,Math.min(frame,definition.frames-1));ctx.restore();}
 save(`enemies/${kind}`,sheet.c);
}
for(const weapon of Object.values(WEAPONS)){
 const art=canvas(96,96);drawWeapon(art.p,weapon.category,weapon.id.endsWith('_ancient')?'ancient':weapon.id.endsWith('_lunar')?'lunar':'vale');save(`weapons/${weapon.id}`,art.c);save(`weapons/${weapon.id}-normal`,normalMap(art.c));
 const rotated=canvas(144,144);rotated.p.context.translate(72,72);rotated.p.context.rotate(-Math.PI/4);rotated.p.context.drawImage(art.c,-48,-58);
 const rgba=rotated.p.context.getImageData(0,0,144,144).data;let left=144,top=144,right=0,bottom=0;
 for(let y=0;y<144;y++)for(let x=0;x<144;x++)if(rgba[(y*144+x)*4+3]){left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y);}
 const w=right-left+1,h=bottom-top+1,scale=28/Math.max(w,h),icon=canvas(32,32);icon.p.context.drawImage(rotated.c,left,top,w,h,Math.round((32-w*scale)/2),Math.round((32-h*scale)/2),Math.round(w*scale),Math.round(h*scale));save(`icons/${weapon.id}`,icon.c);
}
for(const item of Object.values(ITEMS)){if(item.type==='weapon')continue;const icon=canvas(32,32);drawItem(icon.p,item.id);save(`icons/${item.id}`,icon.c);}
for(const [key,[w,h]]of Object.entries(ENVIRONMENT_SIZES)){const art=canvas(w,h);drawEnvironment(art.p,key as keyof typeof ENVIRONMENT_SIZES);save(`environment/${key}`,art.c);if((ENVIRONMENT_NORMAL_KEYS as readonly string[]).includes(key))save(`environment/normals/${key}`,normalMap(art.c));}
for(const key of ['leather','parchment','metal','slot','slot-selected','emblem']){const size=key==='emblem'?64:key.startsWith('slot')?40:32;const art=canvas(size,size);drawUi(art.p,key);save(`ui/${key}`,art.c);}
for(const [key,[w,h]]of Object.entries(ELYRA_SIZES)){const art=canvas(w,h);drawElyra(art.p,key as keyof typeof ELYRA_SIZES);save(`environment/${key}`,art.c);if((ENVIRONMENT_NORMAL_KEYS as readonly string[]).includes(key))save(`environment/normals/${key}`,normalMap(art.c));}
const previewHeight=Math.max(850,Object.keys(ANIMATIONS).length*46);
const preview=canvas(1040,previewHeight);preview.p.rect(0,0,1040,previewHeight,'#21383e');
for(const [state,d]of Object.entries(ANIMATIONS)){const row=d.row;preview.p.context.fillStyle='#d5c8a4';preview.p.context.font='12px sans-serif';preview.p.context.fillText(state,10,30+row*46);for(let f=0;f<8;f++)preview.p.context.drawImage(hero.c,f*64,row*80,64,80,110+f*64,row*46,37,46);}
let wi=0;for(const weapon of Object.values(WEAPONS)){if(weapon.id==='sword')continue;const art=canvas(96,96);drawWeapon(art.p,weapon.category,weapon.id.endsWith('_ancient')?'ancient':weapon.id.endsWith('_lunar')?'lunar':'vale');preview.p.context.drawImage(art.c,650+(wi%3)*120,Math.floor(wi/3)*68,88,88);wi++;}
writeFileSync('test-results/asset-contact-sheet.png',preview.c.toBuffer('image/png'));
writeFileSync(`${root}/manifest.json`,JSON.stringify({version:'0.4.0',combatAtlases:COMBAT_ANIMATIONS,grips:WEAPON_GRIPS,normals:'Stylized 2.5D silhouette/height field; not rendered from Blender',provenance:'Original deterministic pixel art. scripts/art contains the editable source.',filter:'nearest',player:{width:64,height:80,columns:8,animations:ANIMATIONS},enemies:ENEMY_FRAMES,weapon:{width:96,height:96,pivot:{x:24,y:72}},weapons:Object.keys(WEAPONS)},null,2));
console.log(`Generated Beta0.4: ${Object.keys(ANIMATIONS).length} player animations, ${Object.keys(ENEMY_FRAMES).length} creatures, ${Object.keys(ITEMS).length} icons and Elyra biome art.`);
