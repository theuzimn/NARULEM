import { drawHero } from './hero.js';
import type { WeaponCategory } from '../../shared/weapon-types.js';
import { Pixels, type Point } from './pixels.js';
import { characterPose, type AnimationName } from '../../shared/animation-data.js';

const C={ink:'#17242e',deep:'#243944',cloth:'#2f6572',clothLight:'#578e93',clothBright:'#aac0b0',leather:'#81513b',leatherLight:'#c58d57',leatherDark:'#4d382e',skin:'#dca17b',skinLight:'#f3cba1',skinShade:'#ad7057',hair:'#302b2e',hairMid:'#5a4035',hairLight:'#98704b',steel:'#c5cbbb',gold:'#dfbd7b'};
type Role='player'|'guard'|'smith'|'traveler'|'warden';
function limb(p:Pixels,from:Point,joint:Point,to:Point,width:number,color:string,light:string){p.line(...from,...joint,C.ink,width+3);p.line(...joint,...to,C.ink,width+2);p.line(...from,...joint,color,width);p.line(...joint,...to,color,width-1);p.line(from[0]-2,from[1],joint[0]-2,joint[1],light,2);}

/** Poses are joint driven, while outlines, shading and costume details are hand placed pixels. */
export function drawPerson(p:Pixels,state:AnimationName,frame:number,role:Role='player',category?:WeaponCategory){
 if(role==='player'){drawHero(p,state,frame,category);return;}
 const pose=characterPose(state,frame);
 const [bx,by]=pose.body,[headX,headY]=pose.head;
 const {kneeL,kneeR,footL,footR,armL,handL,armR,handR}=pose;
 const cloth=role==='guard'?'#647e88':role==='smith'?'#927052':role==='traveler'?'#666379':role==='warden'?'#607d59':C.cloth;
 const light=role==='guard'?'#a5b5b0':role==='smith'?'#c39b70':role==='traveler'?'#9291a3':role==='warden'?'#aeb386':C.clothLight;
 const hipY=by+23;
 // Far arm and two independently articulated legs sit behind the layered tunic.
 limb(p,[bx-9,by+2],armL,handL,6,C.leatherDark,C.leather);
 limb(p,[bx-6,hipY],kneeL,footL,8,'#304450','#536572');limb(p,[bx+6,hipY],kneeR,footR,8,'#405665','#6f8186');
 for(const foot of [footL,footR]){p.rect(foot[0]-5,foot[1]-10,9,10,C.leatherDark);p.rect(foot[0]-4,foot[1]-10,8,3,C.leather);p.rect(foot[0]-5,foot[1]-1,14,3,C.ink);p.rect(foot[0]-4,foot[1]-3,12,3,C.leather);p.rect(foot[0]-3,foot[1]-3,6,1,C.leatherLight);p.rect(foot[0]-4,foot[1]-9,8,1,C.gold);p.rect(foot[0]-4,foot[1]-13,7,2,'#b5b6a1');p.rect(foot[0]-4,foot[1]-11,7,1,'#e1d5ae');p.line(foot[0]-1,foot[1]-7,foot[0]+2,foot[1]-6,C.leatherLight);p.rect(foot[0]+4,foot[1]-2,3,1,'#d8b275');}
 const drag=pose.cloth,cloak:Point[]=[[bx-12,by-3],[bx+3,by],[bx+5,hipY+2],[bx-3+drag*.25,hipY+7],[bx-8+drag,hipY+10],[bx-9+drag,hipY+3],[bx-18+drag,hipY+7],[bx-14,by+13]];
 p.poly(cloak,C.ink);p.poly(cloak.map(([x,y])=>[x+1,y-1] as Point),role==='warden'?'#416349':'#294b5c');p.line(bx-12,by+5,bx-15+drag,hipY+3,'#638b8d',3);p.line(bx-9,by+9,bx-8+drag,hipY+5,'#3e6975',3);
 p.line(bx-16+drag,hipY+5,bx-10+drag,hipY+2,'#c2a875',1);p.line(bx-7+drag,hipY+8,bx-2+drag*.25,hipY+5,'#a88d65',1);
 // Rolled field-map and a flask make the traveler identifiable even without a weapon.
 if(String(role)==='player'){p.rect(bx-14,by+12,7,15,C.leatherDark);p.rect(bx-14,by+12,5,12,'#bdab7d');p.rect(bx-12,by+13,2,10,'#e6d5a5');p.rect(bx-15,by+16,8,3,C.leather);p.rect(bx-15,by+17,7,1,C.gold);p.rect(bx-11,hipY+3,6,9,C.ink);p.rect(bx-10,hipY+3,4,7,'#698d80');p.rect(bx-9,hipY+1,2,3,'#bcab75');p.point(bx-9,hipY+5,'#c5d3b3');}
 p.poly([[bx-9,by],[bx+9,by-1],[bx+13,by+11],[bx+10,hipY],[bx-8,hipY+2],[bx-11,by+9]],C.ink);
 p.poly([[bx-8,by+1],[bx+8,by],[bx+10,by+12],[bx+8,hipY-1],[bx-7,hipY],[bx-9,by+9]],cloth);
 p.rect(bx-7,by+4,5,15,light);p.rect(bx-5,by+5,2,12,C.clothBright);p.rect(bx+6,by+7,3,12,'#24434e');
 p.line(bx-2,by+13,bx+4,by+17,'#8ca99f');p.line(bx-5,by+19,bx+1,by+18,'#749997');p.rect(bx-9,by+19,2,4,'#254956');p.rect(bx+5,by+19,3,3,'#799e99');
 p.line(bx+5,by,bx-4,hipY-2,C.leatherDark,5);p.line(bx+5,by,bx-4,hipY-2,C.leatherLight,2);
 p.rect(bx-10,hipY-3,20,5,C.leatherDark);p.rect(bx-9,hipY-2,18,2,C.leather);p.rect(bx+1,hipY-3,5,5,C.gold);p.rect(bx+2,hipY-2,3,2,C.leatherDark);
 p.rect(bx-9,hipY+1,6,7,C.leather);p.rect(bx-8,hipY+1,4,2,C.leatherLight);p.point(bx-6,hipY+4,C.gold);
 if(String(role)==='player'){p.poly([[bx+1,hipY],[bx+8,hipY],[bx+9,hipY+11],[bx+4,hipY+9],[bx+2,hipY+12]],'#9a664c');p.line(bx+4,hipY+2,bx+5,hipY+9,'#d5a36b');p.rect(bx+9,hipY-1,4,6,'#46382f');p.rect(bx+10,hipY,2,3,'#bf9463');}
 limb(p,[bx+9,by+3],armR,handR,7,cloth,light);p.rect(handR[0]-3,handR[1]-2,7,6,C.leatherDark);p.rect(handR[0]-2,handR[1]-3,6,4,C.leather);p.rect(handR[0]+2,handR[1]-2,3,3,C.skinLight);p.rect(handR[0]-3,handR[1]-5,7,2,C.gold);
 // Face: warm skin planes, eye whites, dark pupils, brow, nose and cheek remain visible at 1x.
 p.rect(headX-5,headY+11,10,10,C.skinShade);p.rect(headX-4,headY+13,8,8,C.skin);
 p.poly([[headX-11,headY-3],[headX+6,headY-5],[headX+12,headY+3],[headX+13,headY+10],[headX+9,headY+17],[headX-4,headY+17],[headX-11,headY+9]],C.ink);
 p.poly([[headX-7,headY-1],[headX+6,headY-2],[headX+10,headY+4],[headX+11,headY+11],[headX+6,headY+15],[headX-3,headY+14],[headX-7,headY+8]],C.skin);
 p.rect(headX+1,headY+2,8,9,C.skinLight);p.rect(headX+10,headY+6,3,4,C.skinLight);p.rect(headX+3,headY+13,6,2,C.skinShade);p.rect(headX+7,headY+14,3,1,C.leatherDark);
 if(pose.blink){p.line(headX-2,headY+6,headX+2,headY+6,'#755344');p.line(headX+6,headY+6,headX+10,headY+6,'#624537');}
 else{p.rect(headX-2,headY+4,4,3,'#f2e3ba');p.rect(headX+6,headY+4,4,3,'#fff1d0');p.rect(headX+Math.sign(pose.look),headY+4,2,3,'#355951');p.rect(headX+8+Math.sign(pose.look),headY+4,2,3,'#355951');p.point(headX+8+Math.sign(pose.look),headY+4,'#182e33');p.point(headX+8+Math.sign(pose.look),headY+5,'#c1d1ad');}
 p.line(headX-2,headY+2,headX+2,headY+1,C.hairMid);p.line(headX+6,headY+1,headX+10,headY+2,C.hairMid);p.point(headX+6,headY+10,'#ba795d');p.point(headX+8,headY+10,'#ba795d');
 p.rect(headX-10,headY+6,4,6,C.skinShade);p.rect(headX-9,headY+7,3,3,C.skinLight);
 const hairDrag=pose.hair;
 p.poly([[headX-12,headY+4],[headX-15+hairDrag,headY-2],[headX-10,headY-3],[headX-11+hairDrag,headY-9],[headX-5,headY-7],[headX+1+hairDrag,headY-12],[headX+3,headY-8],[headX+10,headY-6],[headX+12,headY],[headX+6,headY-1],[headX+2,headY+3],[headX-2,headY],[headX-5,headY+6],[headX-8,headY+10],[headX-12,headY+7]],C.hair);
 p.poly([[headX-10,headY-3],[headX-3,headY-7],[headX+5,headY-7],[headX+9,headY-3],[headX+2,headY-3],[headX-3,headY+1],[headX-5,headY-2]],C.hairMid);
 p.line(headX-7,headY-4,headX-2,headY-6,C.hairLight,1);p.line(headX+1,headY-6,headX+5,headY-5,C.hairLight,1);p.line(headX-8,headY+1,headX-7,headY+5,'#6c4c37',2);
 p.point(headX-7,headY+11,'#dfc587');p.point(headX-7,headY+12,'#87633f');
 p.poly([[bx-10,by-3],[bx+8,by-4],[bx+10,by],[bx+2,by+4],[bx-10,by+1]],'#cfad70');p.line(bx-8,by-2,bx+6,by-2,'#f1d89d',2);p.poly([[bx-9,by],[bx-7,by+3],[bx-13+drag,by+13],[bx-16+drag,by+10],[bx-13+drag,by+7]],'#a98051');p.line(bx-13+drag,by+8,bx-14+drag,by+11,'#e0bd7b');
 if(String(role)==='player'){p.poly([[bx-8,by+2],[bx-5,by-1],[bx-2,by+2],[bx-5,by+5]],'#2c4e52');p.rect(bx-6,by+1,3,3,'#b2cbb5');p.point(bx-5,by+1,'#e7e6bd');p.rect(bx+6,by+1,8,3,'#84725a');p.rect(bx+7,by+1,6,1,'#d2ba86');p.rect(bx+8,by+4,6,3,'#424b49');p.point(bx+11,by+5,'#b8c2ae');}
 if(role==='guard'){
  p.poly([[headX-12,headY],[headX-10,headY-9],[headX+6,headY-11],[headX+12,headY-3],[headX+13,headY+1]],'#526c77');p.rect(headX-10,headY-7,19,3,'#91a59d');p.rect(headX-12,headY,26,3,'#c2cbb6');p.rect(headX-3,headY-13,5,13,'#a9b7a5');p.rect(headX-1,headY-12,2,12,'#e0d5aa');
  p.rect(bx+7,by+2,9,5,'#aebcac');p.rect(bx-11,by+2,8,5,'#8a9e94');p.rect(56,17,3,60,'#77543d');p.poly([[54,17],[57,7],[61,17],[58,26]],'#d3dccc');p.line(57,13,57,25,'#f6e7b9');
 }
 if(role==='smith'){
  p.rect(bx-5,by+7,15,21,'#654434');p.rect(bx-3,by+8,10,17,'#937052');p.rect(bx-2,by+15,7,5,'#513d30');p.rect(headX-5,headY+13,14,4,'#75523b');p.rect(headX-6,headY+10,4,5,'#8f6545');p.rect(headX-11,headY-3,22,3,'#ac9264');p.rect(headX-8,headY-5,17,3,'#dac18a');
 }
 if(role==='traveler'){
  p.poly([[headX-13,headY+3],[headX-9,headY-10],[headX+3,headY-14],[headX+13,headY-3],[headX+14,headY+7],[headX+8,headY+1],[headX-3,headY-3],[headX-7,headY+9]],'#55546d');p.line(headX-8,headY-7,headX+2,headY-11,'#9c96a6',2);p.rect(56,27,2,50,'#a09174');p.poly([[54,27],[55,20],[59,17],[62,20],[61,26]],'#bdcaab');
 }
 if(role==='warden'){
  p.poly([[headX-12,headY-3],[headX-9,headY-10],[headX+6,headY-10],[headX+11,headY-5],[headX+9,headY],[headX+1,headY-3],[headX-7,headY+3],[headX-8,headY+14],[headX-12,headY+23],[headX-15,headY+21],[headX-12,headY+9]],'#a2aaa0');p.line(headX-9,headY-7,headX+4,headY-8,'#d7d6bb',2);p.line(headX-12,headY+6,headX-13,headY+18,'#d4cfad',2);p.rect(headX-8,headY-3,16,2,'#536c4e');p.rect(headX,headY-5,4,5,'#c3a765');p.point(headX+1,headY-4,'#f3d99a');
  p.poly([[bx-12,by+6],[bx-7,by+4],[bx-9,hipY+10],[bx-18,hipY+7]],'#75915e');p.line(bx-11,by+12,bx-14,hipY+5,'#b6b47b');p.rect(56,30,3,46,'#786044');p.line(57,31,57,74,'#bf9d63');p.poly([[52,28],[52,19],[58,12],[63,20],[62,28],[58,31]],'#374e47');p.poly([[55,25],[55,20],[58,16],[60,21],[59,26]],'#e3c181');p.point(58,19,'#fff0bc');
 }
}
