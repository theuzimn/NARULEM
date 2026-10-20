import { Pixels, seeded } from './pixels.js';
export const ENVIRONMENT_SIZES={tree:[216,300],pine:[160,320],house:[288,236],bush:[88,46],lantern:[40,110],rock:[72,54],ore:[72,58],fire:[30,42],barrel:[40,50],crate:[46,46],well:[96,114],flowers:[48,35],mushrooms:[46,35],log:[104,45],crystal:[64,80],statue:[116,172],rack:[112,97],grass:[96,24],'forest-roots':[128,44],'forest-ferns':[96,58],'forest-moss-stone':[78,40],'forest-litter':[112,16]} as const;
export type EnvironmentKey=keyof typeof ENVIRONMENT_SIZES;
export function drawEnvironment(p:Pixels,key:EnvironmentKey){
 if(key==='tree')tree(p);if(key==='pine')pine(p);if(key==='house')house(p);if(key==='bush')bush(p);if(key==='lantern')lantern(p);if(key==='rock'||key==='ore')rock(p,key==='ore');if(key==='fire')fire(p);if(key==='barrel')barrel(p);if(key==='crate')crate(p);if(key==='well')well(p);if(key==='flowers')flowers(p);if(key==='mushrooms')mushrooms(p);if(key==='log')log(p);if(key==='crystal')crystal(p);if(key==='statue')statue(p);if(key==='rack')rack(p);if(key==='grass')grass(p);
 if(key==='forest-roots')forestRoots(p);if(key==='forest-ferns')forestFerns(p);if(key==='forest-moss-stone')forestMossStone(p);if(key==='forest-litter')forestLitter(p);
}
// Original forest ground kit. Integer raster strokes, opaque colors / transparent
// negative space; bottom-center pivots. No baked background or filtered edges.
function forestRoots(p:Pixels){
 p.poly([[3,39],[18,35],[44,34],[54,29],[77,30],[91,35],[119,37],[125,41],[111,43],[15,43]],'#283e36');
 p.poly([[51,2],[71,1],[74,18],[85,27],[104,31],[118,38],[99,39],[76,32],[67,28],[63,38],[49,41],[31,40],[46,32],[50,20]],'#314137');
 p.poly([[54,3],[63,4],[61,19],[53,31],[40,36],[27,38],[15,39],[30,34],[45,27],[52,18]],'#756648');
 p.poly([[65,4],[70,2],[69,19],[78,28],[102,34],[108,37],[95,36],[73,31],[62,24]],'#5c573d');
 p.poly([[56,22],[65,20],[63,33],[55,39],[47,40],[52,33]],'#8a7850');
 p.line(55,8,54,23,'#a18c5b',2);p.line(53,25,45,31,'#a18c5b',2);
 p.line(44,32,28,37,'#938457',2);p.line(70,23,79,29,'#938457',2);
 p.line(81,31,99,35,'#8a7850',2);p.line(58,28,56,35,'#b29b69',2);
 p.line(66,12,65,21,'#3d4938',2);p.line(74,30,92,37,'#354435',2);
 const r=seeded(574);
 for(let i=0;i<23;i++){const x=8+Math.floor(r()*110),y=38+Math.floor(r()*5);p.rect(x,y,3+i%4,1+i%2,i%3?'#516b45':'#7e8f59');}
 for(const x of [21,37,89,113]){p.line(x,40,x-3,33,'#597448',2);p.line(x+1,40,x+4,35,'#84935e',1);}
}
function forestFerns(p:Pixels){
 // Separated pinnate fronds, deliberately darker than the actor and flowers.
 p.poly([[9,54],[25,50],[44,51],[62,49],[84,53],[92,57],[5,57]],'#294536');
 const fronds:[number,number,number,number][]=[[43,56,8,28],[43,56,19,13],[43,56,38,3],[43,56,62,9],[43,56,84,26],[66,56,82,39],[27,56,9,43]];
 for(const [bx,by,tx,ty] of fronds){
  p.line(bx,by,tx,ty,'#365b40',3);p.line(bx,by,tx,ty,'#7e9259',1);
  const dx=tx-bx,dy=ty-by,length=Math.hypot(dx,dy),nx=-dy/length,ny=dx/length;
  for(let i=2;i<=7;i++){
   const t=i/9,x=bx+dx*t,y=by+dy*t,leaf=9*(1-t)+2;
   for(const side of [-1,1]){
    const ex=x+nx*leaf*side+dx/length*4,ey=y+ny*leaf*side+dy/length*4;
    p.poly([[x,y+2],[x+nx*leaf*.5*side,y+ny*leaf*.5*side],[ex,ey],[x+dx/length*5,y+dy/length*5]],side<0?'#4b7048':'#63824f');
    p.line(x,y,ex,ey,side<0?'#688653':'#869b62',1);
   }
  }
  p.line(tx-dx/length*5,ty-dy/length*5,tx,ty,'#9aa76b',2);
 }
 p.rect(36,55,19,3,'#46623e');
}
function forestMossStone(p:Pixels){
 p.poly([[4,34],[11,20],[27,8],[48,7],[62,18],[70,30],[75,36],[65,39],[12,39]],'#283e3c');
 p.poly([[10,32],[15,22],[28,12],[46,10],[56,19],[40,25],[28,33]],'#71847a');
 p.poly([[30,33],[41,24],[57,19],[65,29],[67,35],[42,37]],'#435c5b');
 p.poly([[13,23],[27,10],[46,8],[57,17],[48,21],[38,18],[32,24],[21,23],[17,29]],'#456946');
 p.poly([[19,20],[29,11],[44,10],[49,14],[39,15],[36,19],[26,18],[25,23]],'#739052');
 p.rect(27,11,10,2,'#9aa875');p.rect(40,13,7,2,'#9aa875');
 p.line(34,27,29,32,'#a2ab8c',2);p.line(51,25,56,31,'#314b4c',2);
 p.rect(55,31,9,2,'#60786a');p.rect(16,33,12,2,'#8c9980');
 p.poly([[8,34],[18,32],[24,35],[39,35],[43,38],[13,39]],'#4b6a44');
 for(const [x,y]of [[14,21],[22,25],[39,20],[48,22],[56,18],[62,33]]){
  p.rect(x,y,3,2,'#82975b');p.rect(x+1,y+2,2,3,'#567547');
 }
 p.line(7,37,4,29,'#59794a',2);p.line(70,37,74,31,'#748b55',2);
}
function forestLitter(p:Pixels){
 const r=seeded(806);
 for(let i=0;i<34;i++){
  const x=5+Math.floor(r()*99),y=3+Math.floor(r()*10);
  const colors=['#4f6546','#6f7650','#91825b','#536e46'];
  p.poly([[x-3,y],[x,y-2],[x+4,y],[x+1,y+2]],colors[i%4]);
  if(i%3===0)p.rect(x,y,3,1,'#a19164');
 }
 p.line(19,11,40,8,'#3b4d38',2);p.line(20,10,39,7,'#82734e',1);
 p.line(75,10,86,12,'#80754f',2);
}
function tree(p:Pixels){
 const r=seeded(784);p.poly([[85,299],[97,256],[95,203],[91,152],[101,102],[115,113],[123,203],[119,255],[133,298]],'#1b3436');
 p.poly([[96,290],[103,248],[101,185],[105,130],[115,151],[115,208],[111,257],[121,294]],'#675d40');p.line(107,160,108,282,'#9c8756',4);p.line(117,168,117,242,'#3e4739',5);p.line(101,189,103,258,'#c0a16a',2);
 p.poly([[104,228],[69,187],[54,143],[64,148],[84,187],[108,208]],'#584f37');p.line(66,157,82,187,'#8b7b4f',3);
 p.poly([[115,191],[146,158],[160,127],[161,150],[142,180],[116,216]],'#4d4d36');p.line(142,169,157,147,'#8b7b50',3);
 const clumps:[number,number,number,number][]=[[105,43,38,29],[63,66,40,28],[143,76,43,34],[43,107,34,34],[95,102,55,47],[172,118,33,28],[58,147,39,30],[115,149,44,34],[153,147,29,24]];
 for(const [x,y,rx,ry]of clumps){p.ellipse(x,y,rx+3,ry+2,'#1c413c');p.ellipse(x,y-2,rx,ry,'#335e49');p.ellipse(x-4,y-10,rx-4,ry-7,'#50774f');p.ellipse(x-8,y-15,rx-11,ry-13,'#72915e');}
 for(let i=0;i<500;i++){const [x,y,rx,ry]=clumps[i%clumps.length];const dx=(r()-.5)*rx*1.85,dy=(r()-.5)*ry*1.8;if(dx*dx/(rx*rx)+dy*dy/(ry*ry)>.85)continue;const xx=Math.round(x+dx),yy=Math.round(y+dy);const c=dy<0?(i%3?'#7e9d63':'#9aac73'):(i%3?'#355a42':'#638651');p.rect(xx,yy,3+i%4,2,c);}
 // Leaf veins and asymmetric chipped silhouettes prevent a repeating stamp appearance.
 for(let i=0;i<27;i++){const x=40+r()*130,y=53+r()*110;p.line(x,y,x+6,y-2,'#93a871',1);}
 p.poly([[76,299],[98,286],[104,277],[108,294],[135,299]],'#3e5140');p.line(104,272,83,296,'#94855a',3);p.line(113,282,132,297,'#756c48',3);
 for(let i=0;i<11;i++){const x=86+i*4;p.line(x,298,x-3,287-r()*8,i%2?'#8b9b65':'#57784c',2);}
}
function pine(p:Pixels){
 const r=seeded(231);p.poly([[69,319],[72,158],[86,158],[88,319]],'#304936');p.rect(77,200,4,116,'#9b895e');p.rect(84,205,3,110,'#4a5639');
 for(let l=0;l<7;l++){const y=8+l*32,w=25+l*17;const x=80;
  p.poly([[x,y],[x-w*.24,y+29],[x-w*.16,y+27],[x-w*.5,y+65],[x-8,y+59],[x+2,y+63],[x+w*.5,y+64],[x+w*.2,y+27],[x+w*.26,y+30]],'#254b3e');
  p.poly([[x,y+2],[x-w*.2,y+31],[x-w*.11,y+28],[x-w*.43,y+60],[x-7,y+55],[x+1,y+58],[x-2,y+32]],'#4d7350');
  for(let i=0;i<36;i++){const xx=x+(r()-.5)*w*.7,yy=y+27+r()*30;p.rect(xx,yy,3+r()*5,2,i%3?'#466c4c':'#7c935e');}
 }
}
function house(p:Pixels){
 p.rect(25,91,237,139,'#1c3037');p.rect(30,96,226,127,'#7b6850');
 for(let row=0;row<12;row++){const y=98+row*10;p.rect(33,y,221,2,row%2?'#b39870':'#9d8461');p.rect(33,y+8,220,2,'#534b3b');for(let j=0;j<3;j++){const x=43+j*77+(row%3)*5;p.rect(x,y+4,23,1,'#65523c');p.rect(x+8,y+6,19,1,'#9e8158');}}
 p.rect(34,99,11,127,'#37473f');p.rect(34,100,3,125,'#a18e64');p.rect(135,80,12,146,'#3e453c');p.rect(137,93,3,130,'#9e875c');p.rect(245,99,11,127,'#34453c');p.rect(247,102,3,120,'#9a8259');
 p.line(44,166,132,212,'#39473d',8);p.line(47,168,130,211,'#9a8258',2);p.line(147,210,244,158,'#39473d',8);p.line(150,207,240,160,'#968057',2);
 p.poly([[4,100],[62,25],[215,25],[286,100]],'#18313b');p.poly([[12,94],[65,30],[211,30],[278,94]],'#466a70');
 for(let row=0;row<8;row++){const y=33+row*8,left=62-row*6,right=216+row*7;p.rect(left,y,right-left,2,'#718a87');p.rect(left+2,y+5,right-left-2,2,'#294c58');for(let x=left+8+(row%2)*8;x<right-2;x+=18){p.rect(x,y,2,6,'#2c505b');p.rect(x+2,y+3,11,1,'#5d8080');}}
 p.rect(7,96,276,5,'#b3a780');p.rect(13,101,264,4,'#384940');p.rect(20,105,249,3,'#8f835e');
 p.rect(189,6,25,29,'#536b6b');for(let y=8;y<35;y+=8){p.rect(189,y,25,2,'#a1a48b');p.rect(y%3?199:205,y+2,2,6,'#334c55');}p.rect(185,2,33,5,'#b5b39a');p.rect(184,7,34,3,'#344c52');
 // Window leadwork and shutters have individual hinges, crossbars and warm inner light.
 p.rect(61,121,50,52,'#283d3c');p.rect(65,125,42,43,'#be965c');p.rect(69,128,34,35,'#e8bd72');p.rect(72,129,13,17,'#f9d991');p.rect(86,128,4,38,'#4e4a37');p.rect(66,145,41,4,'#56503b');p.rect(63,168,46,3,'#b5a875');p.rect(56,172,60,5,'#c8b785');
 p.rect(48,122,11,47,'#4c674f');p.rect(113,122,11,47,'#4c674f');p.rect(50,125,2,40,'#8c9463');p.rect(117,125,2,40,'#8c9463');for(const x of [49,115]){p.rect(x,130,8,3,'#253e37');p.rect(x,156,8,3,'#253e37');p.point(x+4,131,'#c0af7e');}
 p.poly([[170,226],[170,140],[177,128],[194,123],[212,127],[220,139],[220,226]],'#273b37');p.poly([[175,224],[175,141],[181,132],[195,128],[211,134],[215,143],[215,224]],'#7a583b');
 for(let x=177;x<215;x+=8){p.rect(x,144,2,80,'#3c3e2e');p.rect(x+2,145,1,75,'#ae8150');}p.rect(176,162,38,4,'#423f2e');p.rect(177,197,38,4,'#45412f');p.rect(204,180,5,3,'#e4c687');p.rect(205,183,2,5,'#ccb079');p.rect(180,137,28,14,'#b99a60');p.rect(191,134,3,21,'#514831');
 p.rect(20,224,247,7,'#8b9680');p.rect(20,225,246,2,'#b4b697');for(let x=24;x<266;x+=28){p.rect(x,227,2,6,'#4d625a');}p.rect(165,229,64,7,'#a2a88b');p.rect(158,234,80,2,'#51695d');
 p.rect(70,183,39,14,'#5a4836');p.rect(69,181,41,3,'#ac9669');p.rect(73,185,2,11,'#997d52');p.rect(104,185,2,11,'#997d52');
 for(let i=0;i<9;i++){const x=73+i*4;p.line(x,184,x-1,174-i%3*4,'#5b7d4c',2);p.rect(x-2,173-i%3*4,5,3,i%2?'#bd9477':'#c7c29a');}
}
function bush(p:Pixels){const r=seeded(3);for(const [x,y,rx,ry]of [[21,28,17,15],[42,20,23,18],[67,29,18,14]]){p.ellipse(x,y,rx,ry,'#284d3a');p.ellipse(x-2,y-4,rx-3,ry-5,'#5e8050');}for(let i=0;i<55;i++){const x=13+r()*61,y=12+r()*25;p.rect(x,y,3+i%3,2,i%2?'#89a066':'#476f43');}for(let i=0;i<9;i++)p.rect(17+i*7,20+(i*7)%17,2,2,'#b8aa73');}
function lantern(p:Pixels){p.rect(13,10,7,100,'#2a423c');p.rect(15,12,2,95,'#929575');p.rect(17,16,19,4,'#78846c');p.rect(30,18,3,12,'#b2a67c');p.rect(24,31,15,23,'#1c343a');p.rect(26,33,11,17,'#d59f59');p.rect(28,34,7,15,'#f1c775');p.rect(30,34,3,16,'#fff0b0');p.rect(22,28,17,4,'#b8a674');p.rect(23,54,17,3,'#a6956b');p.rect(25,36,2,15,'#806e48');p.rect(35,34,2,17,'#806e48');p.rect(11,106,11,4,'#445b4a');p.rect(12,5,9,5,'#c1b587');}
function rock(p:Pixels,ore=false){
 p.poly([[3,48],[6,30],[20,11],[39,4],[59,15],[69,38],[66,50],[34,54],[8,53]],'#213941');p.poly([[7,46],[10,31],[23,14],[40,8],[56,18],[65,38],[62,48],[32,50],[11,49]],'#5d7476');p.poly([[12,31],[24,15],[39,9],[47,20],[33,30]],'#9aa694');p.poly([[34,32],[48,20],[57,21],[64,38],[61,46],[34,47]],'#435f68');p.line(23,18,16,27,'#c0bea0',2);p.line(37,32,46,40,'#2d4852',2);p.line(16,43,28,43,'#a4ac91',2);p.rect(10,47,12,3,'#6c825f');p.rect(17,45,11,2,'#829168');
 if(ore)for(const [x,y]of [[18,26],[35,16],[44,33],[29,39]]){p.poly([[x,y],[x+6,y-4],[x+10,y+4],[x+7,y+10],[x,y+8]],'#443e40');p.poly([[x+1,y],[x+6,y-2],[x+8,y+4],[x+5,y+8],[x+1,y+6]],'#c49b6c');p.line(x+2,y,x+6,y-1,'#f5db9f',2);p.rect(x+2,y+2,2,4,'#e1bb81');}
}
function fire(p:Pixels){p.line(4,38,26,32,'#9b7046',5);p.line(5,32,27,39,'#574b37',5);p.poly([[5,31],[4,21],[10,11],[11,3],[17,11],[17,18],[24,14],[27,26],[23,35],[11,36]],'#aa5f40');p.poly([[8,29],[12,17],[14,11],[17,23],[22,21],[23,30],[19,34],[12,34]],'#e8a458');p.poly([[12,30],[15,23],[19,28],[18,34],[14,34]],'#ffe3a0');p.rect(7,17,2,4,'#e9a560');}
function barrel(p:Pixels){p.poly([[6,5],[33,5],[38,13],[37,43],[32,49],[7,49],[2,41],[2,15]],'#263830');p.poly([[8,7],[31,7],[35,15],[34,41],[30,46],[9,46],[5,39],[5,16]],'#916b43');for(let x=8;x<34;x+=6){p.line(x,9,x-1,44,'#563f2f',1);p.line(x+2,11,x+1,43,'#bd8d56',2);}p.ellipse(20,7,13,5,'#bc9560');p.ellipse(20,7,10,3,'#6f5137');p.rect(4,16,32,5,'#56695f');p.rect(5,16,30,1,'#aab096');p.rect(4,35,31,5,'#4c625c');p.rect(5,35,29,1,'#a4ac8c');for(const x of [8,29])for(const y of [18,37])p.point(x,y,'#d2c79a');}
function crate(p:Pixels){p.rect(1,1,44,44,'#27382f');p.rect(3,3,40,39,'#866841');for(let x=5;x<41;x+=8){p.rect(x,5,2,36,'#4e442e');p.rect(x+2,6,2,33,'#ac8550');}p.rect(2,2,42,5,'#c09b63');p.rect(2,38,42,5,'#a28555');p.rect(2,4,5,38,'#ae8a56');p.rect(38,4,5,38,'#947548');p.line(8,8,38,37,'#4b412b',9);p.line(8,7,37,36,'#b59560',6);p.line(9,7,38,36,'#d0ad72',1);for(const [x,y]of [[5,5],[40,5],[5,40],[40,40],[10,10],[34,33]])p.rect(x,y,2,2,'#38473c');}
function well(p:Pixels){p.rect(19,23,6,74,'#785d3e');p.rect(21,25,2,67,'#b99b67');p.rect(72,23,6,74,'#745b3b');p.rect(74,26,2,68,'#ac925f');p.line(22,53,74,53,'#7b7251',5);p.rect(42,48,12,10,'#413e2d');p.rect(44,49,3,8,'#c0a271');p.line(49,55,49,88,'#c6ac7c');p.poly([[8,29],[28,5],[69,5],[91,29]],'#263e40');p.poly([[14,26],[30,9],[68,9],[85,26]],'#607a70');for(let y=12;y<27;y+=5)p.line(30-(y-12),y,69+(y-12),y,'#a1aa81',1);p.rect(9,28,82,4,'#b5a477');p.ellipse(48,87,41,17,'#203639');p.ellipse(48,87,36,13,'#7e8d7c');p.ellipse(48,85,25,8,'#283f43');p.rect(11,89,75,21,'#63796d');for(let row=0;row<3;row++)for(let x=12+(row%2)*9;x<85;x+=19){p.rect(x,89+row*7,17,6,row%2?'#8f9b83':'#788c76');p.rect(x,89+row*7,17,1,'#b7b99a');}p.rect(12,110,73,4,'#415e51');}
function flowers(p:Pixels){for(let i=0;i<8;i++){const x=5+i*5,y=8+(i*7)%16;p.line(x,34,x+1,y+2,'#628557',1);p.line(x,28,x-3,23,'#7b965f',1);p.rect(x-2,y,6,2,i%3?'#d4c493':'#bc8e81');p.rect(x,y-2,2,6,i%3?'#e7d8a5':'#dfaf9b');p.point(x,y,'#90724d');}}
function mushrooms(p:Pixels){for(const [x,y,s]of [[13,18,1],[31,24,.7],[24,8,.8]]){p.rect(x-1,y+5,4,23-y,'#ceb99c');p.rect(x+2,y+6,2,20-y,'#8e866d');p.poly([[x-10*s,y+6],[x-8*s,y],[x-3*s,y-5],[x+4*s,y-5],[x+11*s,y+6]],'#583f39');p.poly([[x-9*s,y+4],[x-6*s,y],[x-2*s,y-4],[x+4*s,y-3],[x+8*s,y+4]],'#b87960');p.rect(x-6*s,y,3,2,'#e2c1a1');p.rect(x+3*s,y+2,3,2,'#d6b992');p.line(x-9*s,y+6,x+9*s,y+6,'#ead2ad',1);}}
function log(p:Pixels){p.poly([[8,14],[87,8],[101,17],[101,36],[86,44],[7,40],[1,28]],'#263a32');p.poly([[10,16],[88,11],[96,18],[96,33],[87,40],[10,37],[5,28]],'#6a5438');p.line(14,19,89,14,'#a48450',3);p.line(14,31,89,35,'#473e2d',4);p.line(12,27,87,24,'#856a40',2);p.ellipse(90,26,11,15,'#bd995f');p.ellipse(90,26,8,11,'#715439');p.ellipse(90,26,5,8,'#d1ae75');p.ellipse(90,26,2,4,'#6d5035');p.rect(20,12,13,4,'#587a49');p.rect(25,9,8,4,'#78945a');p.rect(49,10,17,4,'#62804c');}
function crystal(p:Pixels){p.poly([[12,78],[7,36],[19,13],[28,35],[29,77]],'#2e4359');p.poly([[15,74],[12,37],[19,19],[23,37],[24,75]],'#76a7b1');p.line(19,22,18,70,'#d4e3c7',2);p.poly([[25,79],[23,18],[36,1],[47,20],[40,79]],'#243e54');p.poly([[29,74],[28,19],[36,6],[38,25],[35,74]],'#b3d3c7');p.poly([[39,22],[43,22],[37,73],[36,75]],'#578da3');p.poly([[39,78],[42,41],[55,24],[61,42],[54,78]],'#35566c');p.poly([[44,75],[46,42],[54,29],[55,44],[50,76]],'#9ebfb9');p.rect(30,22,2,21,'#eff0cf');p.rect(45,58,3,8,'#dce6c8');}
function statue(p:Pixels){
 p.rect(10,152,96,20,'#354e52');p.rect(6,148,105,8,'#a6ae97');p.rect(17,140,81,9,'#637e73');p.rect(20,137,75,5,'#c0c1a3');p.rect(40,100,12,36,'#778e80');p.rect(65,103,13,34,'#667e75');p.rect(34,131,22,7,'#9ea98b');p.rect(62,132,22,6,'#96a389');
 p.poly([[40,46],[67,40],[78,68],[73,111],[52,120],[34,107],[29,74]],'#3b5659');p.poly([[43,49],[66,46],[72,69],[68,108],[53,114],[40,105],[35,76]],'#8ca38e');p.line(44,58,46,102,'#c1c3a0',5);p.line(62,53,62,94,'#586f65',3);p.poly([[30,54],[42,55],[40,83],[23,94],[18,88],[25,74]],'#829985');p.poly([[67,47],[83,57],[95,78],[88,85],[74,66]],'#a0ad91');
 p.poly([[42,15],[65,9],[75,25],[70,46],[55,52],[40,40]],'#334d53');p.poly([[45,17],[63,14],[69,26],[66,42],[55,47],[44,37]],'#a9b399');p.rect(45,29,22,6,'#566f69');p.rect(48,29,16,2,'#d8cf9d');p.line(53,16,53,24,'#d3cfac',3);p.poly([[47,15],[40,3],[44,0],[55,13]],'#8da086');p.poly([[62,13],[71,3],[77,4],[71,18]],'#8da086');
 p.line(91,71,91,141,'#688278',5);p.line(91,68,91,48,'#839a86',5);p.rect(88,65,7,5,'#c6c09b');p.rect(87,57,7,6,'#263f48');p.line(50,77,56,83,'#364f51',2);p.line(56,83,54,106,'#364f51',2);for(const [x,y]of [[32,101],[68,43],[16,143]]){p.rect(x,y,17,4,'#68894f');p.rect(x+3,y-3,7,3,'#9ba36e');p.rect(x+14,y+3,4,8,'#5f814b');}
}
function rack(p:Pixels){p.rect(11,5,8,91,'#4c4938');p.rect(14,7,2,87,'#9b8659');p.rect(93,5,8,91,'#4c4938');p.rect(96,7,2,87,'#9b8659');p.rect(8,21,96,9,'#b19460');p.rect(9,24,94,3,'#755c3f');p.rect(12,70,88,8,'#9a8154');p.line(19,86,90,32,'#655a3c',5);for(let i=0;i<4;i++){const x=28+i*18;p.rect(x,17,3,57,'#bdc8b8');p.rect(x+1,18,1,46,'#e5e3bd');p.rect(x-5,66,14,3,'#ceb17a');p.rect(x,70,3,16,'#71513a');p.rect(x-1,83,5,3,'#9f875e');}p.rect(32,29,58,3,'#64573d');p.rect(12,94,9,3,'#334b40');p.rect(91,94,11,3,'#334b40');}
function grass(p:Pixels){const r=seeded(878);for(let i=0;i<30;i++){const x=r()*93,h=3+r()*17;p.line(x,23,x-3,23-h,i%3?'#5d8153':'#9caa70',1);p.line(x,23,x+4,23-h*.7,'#779459',1);}p.rect(4,22,87,2,'#547347');}

export function drawUi(p:Pixels,key:string){
 if(['leather','parchment','metal'].includes(key)){
  const palette=key==='leather'?['#2c3534','#303a37','#27312f','#35403b']:key==='parchment'?['#d4c69e','#cdbd94','#dacaA7','#c9b991']:['#58655d','#627066','#4e5b55','#798073'];
  p.rect(0,0,32,32,palette[0]);const r=seeded(key.length*23);for(let i=0;i<190;i++)p.rect(r()*32,r()*32,1+(i%3===0?1:0),1,palette[1+i%3]);return;
 }
 if(key==='slot'||key==='slot-selected'){
  p.rect(0,0,40,40,'#162b30');p.rect(2,2,36,36,'#756e54');p.rect(3,3,34,34,'#c2b185');p.rect(4,4,32,32,'#3b514a');p.rect(6,6,28,28,'#243d3d');p.line(6,34,34,34,'#637263',1);p.line(34,6,34,34,'#687667',1);for(const [x,y]of [[2,2],[36,2],[2,36],[36,36]]){p.rect(x,y,2,2,'#dfcda0');}
  if(key==='slot-selected'){p.rect(1,1,38,2,'#e4d3a3');p.rect(1,37,38,2,'#e4d3a3');p.rect(1,1,2,38,'#e4d3a3');p.rect(37,1,2,38,'#e4d3a3');p.poly([[16,2],[24,2],[20,7]],'#f5dda1');}return;
 }
 if(key==='emblem'){
  p.poly([[31,1],[58,16],[62,39],[47,58],[18,62],[3,41],[5,18]],'#263b3b');p.outline([[31,3],[55,17],[59,38],[45,55],[19,59],[6,40],[8,20]],'#a79162',2);p.poly([[30,9],[46,29],[40,50],[31,58],[20,43],[17,30]],'#bac398');p.poly([[30,13],[33,34],[30,53],[22,40],[21,30]],'#e0d5a1');p.poly([[34,16],[42,29],[37,46],[34,38]],'#6c9a83');p.poly([[30,23],[39,34],[30,44],[23,34]],'#335b56');p.line(30,26,30,42,'#e9d9a1',2);p.line(25,34,35,34,'#e9d9a1',2);return;
 }
}
