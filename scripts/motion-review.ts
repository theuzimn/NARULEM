import { writeFileSync, mkdirSync } from 'node:fs';
import { canvas } from './art/pixels.js';
import { drawHero } from './art/hero.js';
import { drawWeapon } from './art/weapons.js';
import { WEAPON_LIST } from '../shared/weapons.js';
import { characterPose, WEAPON_GRIPS, STANCE_ANIMATIONS } from '../shared/animation-data.js';
import type { AnimationName } from '../shared/animation-data.js';
import type { WeaponCategory } from '../shared/weapon-types.js';
const directory='test-results/beta4/motion';mkdirSync(directory,{recursive:true});
for(const category of Object.keys(WEAPON_GRIPS) as WeaponCategory[]){
 const weapon=WEAPON_LIST.find(w=>w.category===category)!,image=canvas(96,96);drawWeapon(image.p,category,'vale');
 for(const animation of [STANCE_ANIMATIONS[category],...weapon.combo.map(a=>a.animationKey)] as AnimationName[]){
  const sheet=canvas(1600,300);sheet.p.rect(0,0,1600,300,'#20383f');
  for(let f=0;f<8;f++){
   const ctx=sheet.p.context;ctx.save();ctx.translate(f*200+68,112);drawHero(sheet.p,animation,f,category);const pose=characterPose(animation,f,category);
   ctx.translate(pose.handR[0]+2,pose.handR[1]);ctx.rotate(pose.weaponAngle);ctx.scale(weapon.scale,weapon.scale);ctx.drawImage(image.c,-weapon.pivot.x,-weapon.pivot.y);ctx.restore();
   if(category==='daggers'){ctx.save();ctx.translate(f*200+68+pose.handL[0],112+pose.handL[1]);ctx.rotate(pose.weaponAngle+.8);ctx.drawImage(image.c,-weapon.pivot.x,-weapon.pivot.y);ctx.restore();}
   ctx.fillStyle='#dac99d';ctx.font='11px sans-serif';ctx.fillText(`${category} / ${animation} / ${f+1}`,f*200+7,291);
  }
  writeFileSync(`${directory}/${category}-${animation}.png`,sheet.c.toBuffer('image/png'));
 }
}
console.log('Weapon/body review strips generated for every weapon family.');
