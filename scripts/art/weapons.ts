import { Pixels, type Point } from './pixels.js';
export const CATEGORIES=['short_sword','sword','greatsword','katana','scythe','hammer','spear','daggers','pickaxe','shovel'] as const;
export const TIERS=['vale','lunar','ancient'] as const;
type Category=typeof CATEGORIES[number];
type Tier=typeof TIERS[number];
export function drawWeapon(p:Pixels,category:Category,tier:Tier){
 const palettes={vale:{ink:'#172c38',metal:'#859d9d',edge:'#dce1c6',shadow:'#425f71',gold:'#bca472',gem:'#87ac9b',wood:'#855c3e',woodLight:'#c09160'},lunar:{ink:'#243047',metal:'#8ab6c9',edge:'#e6f6e4',shadow:'#51657e',gold:'#a5bbbd',gem:'#d1f2e3',wood:'#485970',woodLight:'#7d95a3'},ancient:{ink:'#282c3a',metal:'#676b8c',edge:'#d7be98',shadow:'#404159',gold:'#c69f64',gem:'#dc967c',wood:'#635440',woodLight:'#a58a5c'}};
 const c=palettes[tier],ornate=tier==='ancient',moon=tier==='lunar';
 const handleLong=['scythe','spear','pickaxe','shovel','hammer'].includes(category);
 p.rect(handleLong?8:12,69,handleLong?64:22,7,c.ink);p.rect(handleLong?9:13,70,handleLong?62:20,5,c.wood);p.rect(handleLong?10:14,70,handleLong?60:18,1,c.woodLight);
 for(let x=handleLong?11:14;x<33;x+=4){p.line(x,70,x-1,73,c.ink,1);p.point(x+1,71,c.woodLight);}
 p.rect(handleLong?6:10,69,4,7,c.gold);p.rect(handleLong?7:11,70,1,4,c.edge);
 const poly=(points:Point[],fill=c.metal)=>{p.poly(points,c.ink);p.poly(points.map(([x,y])=>[x,y]as Point),fill);p.outline(points,c.ink,1);};
 if(category==='short_sword'||category==='sword'||category==='daggers'){
  const len=category==='sword'?88:category==='short_sword'?74:64;
  const shape:Point[]=moon?[[34,67],[len-12,64],[len,65],[len-8,70],[36,77]]:ornate?[[34,66],[len-18,66],[len-14,62],[len-8,66],[len,69],[len-7,75],[len-20,80],[len-23,76],[35,78]]:[[34,67],[len-10,67],[len,72],[len-10,77],[34,77]];
  poly(shape);p.line(36,68,len-10,moon?65:68,c.edge,2);p.line(36,73,len-5,moon?67:72,c.shadow,2);p.line(38,75,len-13,moon?71:75,c.metal,1);
  if(ornate){p.line(43,69,50,73,c.gold,1);p.line(50,73,56,69,c.gold,1);p.rect(59,70,3,3,c.gem);}
  if(category==='daggers'){p.poly([[35,67],[30,62],[36,62],[42,69]],c.gold);p.poly([[35,77],[29,83],[35,83],[42,75]],c.gold);}
  else{p.rect(31,61,5,22,c.ink);p.rect(32,62,3,20,c.gold);p.rect(31,61,7,3,c.edge);p.rect(31,80,7,3,c.shadow);}
  p.rect(25,70,6,4,c.gold);p.rect(26,71,3,2,c.gem);
 }
 if(category==='greatsword'){
  const shape:Point[]=ornate?[[33,62],[46,59],[46,55],[72,55],[72,60],[87,60],[94,72],[86,85],[70,85],[70,89],[46,89],[46,85],[33,83]]:moon?[[33,64],[62,60],[85,57],[94,66],[84,76],[60,83],[34,81]]:[[33,61],[80,61],[94,72],[80,84],[33,84]];
  poly(shape);p.line(36,63,80,moon?60:63,c.edge,3);p.line(38,81,80,moon?76:82,c.shadow,3);p.line(38,72,85,71,c.shadow,2);p.line(40,70,82,69,c.edge,1);
  p.rect(29,56,6,34,c.ink);p.rect(30,58,4,30,c.gold);p.rect(28,58,10,5,c.gold);p.rect(28,84,10,5,c.gold);p.rect(37,65,6,14,c.gold);p.rect(39,67,2,10,c.gem);
  if(ornate){for(let x=48;x<78;x+=9){p.rect(x,65,3,4,c.gold);p.rect(x+3,68,2,5,c.gold);p.rect(x,76,3,3,c.gold);}}
 }
 if(category==='katana'){
  poly([[32,69],[49,69],[67,66],[82,61],[93,55],[91,62],[83,68],[67,72],[48,76],[32,76]]);p.line(35,69,52,69,c.edge);p.line(52,69,72,64,c.edge);p.line(72,64,91,56,c.edge,2);p.line(38,74,63,71,c.shadow,2);p.line(63,71,84,65,c.shadow,2);
  p.ellipse(31,72,3,11,c.ink);p.ellipse(31,72,2,9,c.gold);p.rect(13,70,16,4,moon?'#98bcb7':ornate?'#b09264':'#76503f');for(let x=14;x<29;x+=4)p.line(x,70,x+2,73,c.ink,1);
  if(ornate){p.rect(46,70,3,2,c.gem);p.rect(54,69,3,2,c.gem);p.poly([[28,81],[22,91],[18,87],[25,80]],c.gold);}
 }
 if(category==='scythe'){
  p.line(25,72,70,67,c.wood,6);p.line(25,70,70,65,c.woodLight,1);
  const shape:Point[]=ornate?[[64,69],[61,49],[65,28],[75,17],[87,15],[95,27],[92,47],[88,33],[82,29],[76,36],[74,52],[71,71]]:moon?[[64,69],[62,47],[68,31],[79,22],[91,20],[96,31],[90,29],[80,34],[73,47],[71,68]]:[[65,69],[62,46],[68,29],[78,22],[91,23],[96,31],[83,30],[76,36],[72,50],[71,69]];
  poly(shape);p.line(66,45,72,32,c.edge,2);p.line(72,32,80,26,c.edge,2);p.line(80,26,90,25,c.edge,2);p.line(69,46,69,64,c.shadow,2);p.rect(62,64,12,5,c.gold);p.rect(64,58,9,4,c.gold);p.rect(66,59,3,2,c.gem);
 }
 if(category==='hammer'){
  const shape:Point[]=ornate?[[65,46],[74,43],[88,46],[88,52],[94,56],[94,88],[87,93],[66,92],[62,85],[62,53]]:moon?[[67,47],[85,46],[93,55],[93,86],[84,92],[67,88],[62,81],[62,57]]:[[64,48],[87,48],[91,52],[91,88],[87,92],[64,92],[61,87],[61,54]];
  poly(shape);p.rect(65,52,8,34,c.edge);p.rect(74,53,12,33,c.metal);p.rect(86,55,4,31,c.shadow);p.rect(65,51,20,3,c.edge);p.rect(65,85,21,4,c.shadow);
  p.rect(77,59,4,22,c.gold);p.rect(71,67,16,4,c.gold);p.rect(77,67,4,4,c.gem);if(ornate){p.rect(68,43,13,4,c.gold);p.rect(68,91,13,4,c.gold);}
 }
 if(category==='spear'){
  p.rect(24,70,45,5,c.wood);p.rect(24,70,45,1,c.woodLight);p.rect(65,67,7,11,c.gold);
  poly(moon?[[70,69],[84,62],[95,62],[88,72],[73,77]]:ornate?[[69,68],[76,61],[87,63],[95,71],[87,80],[76,83],[70,77]]:[[69,69],[79,63],[95,72],[79,80],[69,76]]);
  p.line(72,69,91,71,c.edge,2);p.line(73,74,88,74,c.shadow,2);p.rect(61,70,4,5,c.gem);if(ornate){p.poly([[64,76],[61,89],[55,91],[59,78]],c.gold);}
 }
 if(category==='pickaxe'){
  p.line(24,72,76,63,c.wood,6);p.line(26,70,73,62,c.woodLight,2);
  poly(ornate?[[58,47],[73,41],[85,42],[95,49],[91,54],[80,51],[76,55],[76,70],[80,83],[82,94],[74,90],[68,76],[67,56],[57,55],[48,58]]:[[55,47],[69,42],[80,44],[91,54],[94,65],[85,56],[77,53],[73,58],[75,76],[80,92],[72,88],[67,76],[65,56],[54,52],[44,55]]);
  p.line(57,47,69,44,c.edge,2);p.line(71,45,82,49,c.edge,2);p.line(70,60,74,80,c.edge,2);p.rect(65,58,12,8,c.gold);p.rect(67,59,8,5,c.gem);
 }
 if(category==='shovel'){
  p.rect(29,70,39,5,c.wood);p.rect(28,70,40,1,c.woodLight);p.rect(12,65,12,3,c.gold);p.rect(12,77,12,3,c.gold);p.rect(11,67,3,11,c.gold);
  poly(ornate?[[65,66],[74,60],[82,56],[91,57],[94,62],[95,81],[91,88],[80,89],[72,82],[65,78]]:moon?[[65,67],[80,59],[92,62],[95,73],[89,85],[78,84],[66,77]]:[[65,66],[76,60],[90,60],[94,66],[94,80],[90,86],[76,86],[65,78]]);
  p.line(69,67,78,63,c.edge,2);p.rect(79,63,10,2,c.edge);p.line(69,76,80,82,c.shadow,2);p.rect(80,82,10,2,c.shadow);p.line(70,72,91,72,c.shadow,2);p.rect(64,68,7,9,c.gold);p.rect(65,70,3,4,c.gem);
 }
}

export function drawItem(p:Pixels,id:string){
 const ink='#1b2b38';
 if(id==='amberwood'){p.line(7,27,23,6,ink,12);p.line(7,27,23,6,'#926844',9);p.line(8,24,22,7,'#d6ac6f',3);p.ellipse(15,17,4,7,'#bf8751');p.line(15,12,15,18,'#ffdb84',2);return;}
 if(id==='mistpetal'){for(let i=0;i<5;i++){const a=i*Math.PI*2/5,x=16+Math.cos(a)*8,y=15+Math.sin(a)*8;p.poly([[16,16],[x-5,y-5],[x+2,y-7],[x+6,y+2]],i%2?'#bdd8b8':'#7daf9d');}p.ellipse(16,15,3,3,'#eaca87');p.line(16,19,18,29,'#598b68',2);return;}
 if(id==='elderseed'){p.poly([[16,3],[27,13],[23,25],[14,30],[6,22],[6,12]],ink);p.poly([[16,6],[24,14],[21,24],[14,27],[9,21],[9,13]],'#b1b58a');p.line(16,10,15,24,'#c08f5b',3);p.line(17,11,17,19,'#ffe1a0',1);return;}
 if(id==='dew_amulet'){p.line(8,2,7,14,'#bda877',2);p.line(24,2,25,14,'#bda877',2);p.poly([[7,14],[15,10],[25,14],[24,23],[16,30],[8,23]],ink);p.poly([[10,15],[16,13],[22,16],[21,22],[16,27],[11,22]],'#d1bc84');p.poly([[16,15],[20,21],[16,25],[13,21]],'#89c4b1');p.point(16,19,'#e5f1cf');return;}

 if(id==='potion'){p.rect(12,3,9,4,ink);p.rect(13,3,7,3,'#b89d6f');p.rect(12,7,9,4,'#becaca');p.poly([[11,10],[22,10],[26,19],[25,27],[21,30],[10,30],[6,26],[6,19]],ink);p.poly([[12,11],[21,11],[24,20],[23,26],[20,28],[11,28],[8,25],[8,19]],'#9d6370');p.rect(10,19,12,7,'#c8757a');p.rect(11,14,3,8,'#f3caaa');p.rect(14,25,7,1,'#eca09a');return;}
 if(id==='ring'){p.ellipse(16,19,11,10,ink);p.ellipse(16,19,9,8,'#c7a770');p.ellipse(16,19,6,5,ink);p.poly([[11,10],[15,4],[21,5],[24,11],[17,15]],'#f3db99');p.poly([[13,10],[16,6],[20,7],[21,10],[17,12]],'#bfdac1');return;}
 if(id==='pelt'){p.poly([[8,4],[15,7],[23,3],[23,12],[28,20],[24,29],[18,26],[12,29],[4,24],[8,14]],ink);p.poly([[9,7],[15,10],[21,7],[21,14],[25,20],[23,25],[17,22],[12,26],[7,22],[10,14]],'#8d9d9c');p.line(13,12,17,23,'#c1c6ad',4);p.line(20,13,20,20,'#687d83',3);return;}
 if(id==='gel'){p.poly([[4,25],[6,14],[15,6],[24,11],[28,24],[21,29],[10,29]],ink);p.poly([[7,24],[9,15],[16,9],[23,13],[25,23],[20,27],[11,27]],'#75b99b');p.rect(12,14,7,3,'#d3e4b6');p.rect(11,17,3,4,'#aacfa8');return;}
 if(id==='crest'||id==='guardian_shard'){p.poly([[15,2],[28,8],[26,21],[16,31],[5,22],[3,8]],ink);p.poly([[15,5],[25,10],[23,20],[16,27],[8,20],[6,10]],'#8e9e86');p.poly([[15,8],[21,15],[15,23],[10,15]],'#cfb477');p.line(15,10,15,21,'#f5dda0',2);return;}
 if(id==='fragment'||id==='ancient_bone'){p.poly([[6,8],[11,3],[23,5],[27,16],[22,29],[9,28],[4,21]],ink);p.poly([[8,9],[12,6],[21,7],[24,16],[20,26],[11,25],[7,20]],'#9cac99');p.line(11,10,19,10,'#e1d7a5',2);p.line(14,10,14,21,'#e1d7a5',2);p.line(14,21,19,17,'#dfcea0',2);return;}
 if(id==='ironroot'){p.line(7,29,22,3,ink,9);p.line(7,28,22,4,'#927c51',6);p.line(7,27,22,5,'#c9ac6e',2);p.line(13,18,5,9,'#789071',4);p.line(18,12,27,9,'#8e9b6b',3);return;}
 if(id==='dusk_essence'){p.poly([[16,2],[23,13],[20,15],[27,23],[21,29],[10,29],[5,21],[11,13]],ink);p.poly([[16,6],[20,14],[16,16],[23,23],[19,27],[12,26],[9,21],[13,14]],'#b784a4');p.rect(14,18,5,7,'#e9bfac');return;}
 const c=id==='stone'?['#647983','#a4b2a1','#405c6d']:id==='iron'||id==='vale_iron'?['#85867a','#cfb994','#536772']:id==='grey_steel'?['#7a9399','#d2d8bd','#486271']:id==='lunarite'?['#7eb1bc','#dff0d4','#526985']:id==='noctelium'?['#777496','#beb1c9','#3e415e']:id==='asterite'?['#b89888','#f4dcb3','#776681']:['#90b5a8','#e2e3bd','#5b7c86'];
 const crystal=['lunarite','noctelium','asterite','mistglass'].includes(id);
 p.poly(crystal?[[7,29],[4,14],[14,2],[20,8],[25,6],[29,20],[22,29]]:[[3,25],[5,12],[15,5],[25,9],[29,22],[24,29],[10,30]],ink);
 p.poly(crystal?[[9,27],[7,14],[14,6],[20,12],[24,9],[26,20],[21,27]]:[[6,23],[8,13],[16,8],[23,11],[26,21],[22,26],[11,27]],c[0]);
 p.poly(crystal?[[9,15],[14,7],[16,15],[13,26]]:[[9,14],[16,9],[23,12],[19,17],[8,20]],c[1]);p.poly([[17,17],[24,14],[26,22],[20,26],[15,25]],c[2]);p.rect(11,22,4,2,c[1]);
}
