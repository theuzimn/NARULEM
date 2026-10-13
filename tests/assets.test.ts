import { describe,it,expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { ANIMATIONS,ENEMY_ANIMATIONS,ENEMY_FRAMES } from '../shared/animation-data.js';
import { ITEMS } from '../shared/items.js';
import { WEAPON_LIST } from '../shared/weapons.js';
function png(path:string){const bytes=readFileSync(`client/public${path}`);expect(bytes.subarray(1,4).toString()).toBe('PNG');return {width:bytes.readUInt32BE(16),height:bytes.readUInt32BE(20),hash:createHash('sha256').update(bytes).digest('hex')};}
describe('shipped art matches runtime animation and inventory contracts',()=>{
 it('contains every player and enemy animation without an out-of-sheet frame',()=>{
  const hero=png('/assets/characters/player.png');expect(hero.width).toBe(64*8);expect(hero.height).toBeGreaterThanOrEqual((Math.max(...Object.values(ANIMATIONS).map(a=>a.row))+1)*80);
  for(const [kind,size]of Object.entries(ENEMY_FRAMES)){const sheet=png(`/assets/enemies/${kind}.png`);expect(sheet.width).toBe(size.width*8);expect(sheet.height).toBeGreaterThanOrEqual((Math.max(...Object.values(ENEMY_ANIMATIONS).map(a=>a.row))+1)*size.height);}
 });
 it('ships distinct weapon sprites and a real32px PNG for every item',()=>{
  expect(new Set(WEAPON_LIST.map(w=>{const image=png(w.sprite);expect(image.width).toBe(96);expect(image.height).toBe(96);return image.hash;})).size).toBe(30);
  for(const item of Object.values(ITEMS)){const icon=png(item.icon);expect(icon.width).toBe(32);expect(icon.height).toBe(32);}
 });
 it('ships the selected typefaces alongside their redistribution licenses',()=>{
  for(const font of ['Cinzel','AlegreyaSans'])expect(readFileSync(`client/public/assets/fonts/${font}-OFL.txt`,'utf8')).toContain('SIL Open Font License');
  for(const name of ['Cinzel-Variable','AlegreyaSans-Regular','AlegreyaSans-Medium'])expect(readFileSync(`client/public/assets/fonts/${name}.ttf`).length).toBeGreaterThan(20000);
 });
});
