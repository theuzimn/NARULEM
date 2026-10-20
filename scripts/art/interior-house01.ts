import {mkdirSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {canvas,Pixels,seeded} from './pixels.js';

// Original, isolated production recipe. Never calls the legacy asset exporter.
const output='client/public/art-review/interior-house01/assets';
mkdirSync(output,{recursive:true});
const ink='#292d2c',wood='#725039',edge='#c49a64',shade='#453a30';
function beam(p:Pixels,x:number,y:number,w:number,h:number){
 p.rect(x,y,w,h,ink);p.rect(x+2,y+2,w-4,h-4,wood);
 p.rect(x+2,y+2,w-4,2,edge);p.rect(x+3,y+h-5,w-6,2,shade);
 if(w>h){p.line(x+8,y+5,x+w-9,y+5,'#946747',1);for(let xx=x+12;xx<x+w-10;xx+=31)p.rect(xx,y+h-4,2,2,'#d5b383');}
 else{p.rect(x+4,y+5,2,h-10,'#987249');for(let yy=y+12;yy<y+h-5;yy+=34)p.rect(x+w-5,yy,2,2,'#d5b383');}
}
function windowFrame(p:Pixels,x:number,y:number,w:number,h:number){
 p.rect(x-4,y-4,w+8,h+9,shade);p.rect(x,y,w,h,'#729d9b');
 p.rect(x+2,y+3,w-4,h-7,'#93b8af');p.rect(x+3,y+3,w-6,12,'#abc8b9');
 // Distant original silhouettes contained in the window, no world/parallax use.
 for(let i=0;i<5;i++){const xx=x+5+i*(w-10)/5;p.poly([[xx,y+h-5],[xx+5,y+18+i%3*4],[xx+11,y+h-5]],'#517c77');}
 p.rect(x+w/2-2,y,4,h,'#ceb68a');p.rect(x,y+h*.55,w,3,'#ceb68a');
 p.rect(x-3,y-3,w+6,3,'#b7986b');p.rect(x-3,y,3,h,'#e0c69b');
 p.rect(x+w,y,3,h,wood);p.rect(x-7,y+h,w+14,5,'#d4b487');p.rect(x-5,y+h+5,w+10,3,shade);
}
function room(p:Pixels){
 const r=seeded(12611);
 p.poly([[18,34],[462,34],[462,247],[454,257],[23,257],[18,250]],ink);
 p.rect(26,43,428,159,'#a28c6b');p.rect(28,48,424,146,'#b29b78');
 p.rect(28,48,424,19,'#9a7e5e');p.rect(28,177,424,22,'#947856');
 for(let i=0;i<190;i++){const x=30+Math.floor(r()*417),y=68+Math.floor(r()*113);p.rect(x,y,2+i%4,1,i%3?'#a38c69':'#bea684');}
 // Low stone footing and a complete plank floor.
 p.context.save();p.context.beginPath();p.context.rect(26,179,428,67);p.context.clip();
 for(let y=179;y<200;y+=9)for(let x=29-(y%2)*12;x<451;x+=25){p.rect(x,y,23,8,'#756e58');p.rect(x+1,y,21,2,'#b5a17b');}
 p.rect(26,199,428,47,shade);
 for(let row=0;row<6;row++){
  const y=199+row*8;p.rect(27,y,426,7,row%2?'#8c6b48':'#997750');p.rect(28,y,424,1,'#c49d66');
  for(let x=27+(row%3)*24;x<448;x+=73){p.rect(x,y,1,7,'#4c3b30');p.rect(x+6,y+4,41,1,'#a48054');p.rect(x+53,y+2,2,1,'#4d4233');}
 }
 p.context.restore();
 // Woven runner lies on the floor, not a raised gameplay obstacle.
 p.poly([[138,220],[289,220],[303,239],[128,239]],'#423e36');
 p.poly([[140,222],[287,222],[296,236],[134,236]],'#536f65');
 p.line(141,223,286,223,'#c2ad7b',1);p.line(136,234,293,234,'#c2ad7b',1);
 for(let x=148;x<285;x+=15){p.poly([[x,225],[x+4,228],[x,231],[x-4,228]],'#8c9b77');p.rect(x+7,227,2,2,'#c7ba8a');}
 for(let x=135;x<299;x+=4)p.rect(x,237,1,3,'#b9a27a');
 p.rect(43,221,64,4,'#574936');for(let x=46;x<105;x+=4)p.rect(x,222,2,2,'#bda179');
 beam(p,20,33,440,13);beam(p,22,45,13,198);beam(p,445,45,13,198);
 beam(p,30,191,420,8);beam(p,19,246,442,11);
 p.poly([[35,45],[84,45],[35,86]],shade);p.line(37,80,76,47,'#b28a59',3);
 p.poly([[394,45],[445,45],[445,87]],shade);p.line(402,47,442,80,'#b28a59',3);
 beam(p,306,45,8,151);
 windowFrame(p,217,75,64,67);
 // Linen curtains, shelf still life, botanical print and hanging herbs.
 for(const [x,flip]of [[204,1],[284,-1]]){p.poly([[x,70],[x+flip*12,70],[x+flip*7,137],[x+flip*2,143]],'#526f61');p.line(x+flip*3,74,x+flip*2,134,'#91a384',2);p.rect(x-2,122,12,3,'#c2a36d');}
 p.line(198,69,298,69,'#473b30',3);p.rect(197,67,4,5,'#c09c63');p.rect(295,67,4,5,'#c09c63');
 beam(p,123,144,79,6);p.poly([[128,150],[136,150],[128,160]],shade);p.poly([[188,150],[196,150],[196,160]],shade);
 for(let i=0;i<6;i++){p.rect(129+i*5,126+i%3*2,4,18-i%3*2,['#64796a','#9b5944','#b19364'][i%3]);p.rect(130+i*5,130+i%3*2,2,1,'#dbc39a');}
 p.ellipse(177,138,9,6,'#7d5641');p.rect(172,129,10,8,'#aa7c52');p.rect(171,129,12,2,'#d0a571');p.rect(174,125,6,4,'#504c39');
 p.line(176,126,172,115,'#4b6550',2);p.line(176,126,183,116,'#687d55',2);
 p.rect(135,79,39,49,shade);p.rect(138,82,33,43,'#d0ba8e');p.rect(140,84,29,39,'#c4ad83');
 p.line(153,116,153,91,'#62725a',1);
 for(let i=0;i<5;i++){const y=94+i*4;p.line(153,y,147-(i%2),y-3,'#77815d',2);p.line(153,y+1,160,y-2,'#53694e',2);}
 p.rect(147,119,13,1,'#9c8662');
 p.line(329,56,372,56,'#544333',2);
 for(let i=0;i<4;i++){const x=332+i*11;p.line(x,56,x-2,73,'#bca373');for(let j=0;j<5;j++)p.line(x-2,67+j*3,x+(j%2?-7:3),71+j*3,['#687653','#7e855c','#5a6b51'][i%3],3);}
}
function exterior(p:Pixels){
 const r=seeded(485);
 p.rect(0,0,480,272,'#233c3e');p.rect(0,140,480,132,'#344e46');
 for(let i=0;i<15;i++){const x=i*37-10;p.poly([[x-20,218],[x+5,73+i%3*12],[x+31,218]],'#29423d');p.rect(x+4,183,4,57,'#3c5142');}
 p.rect(66,234,352,11,'#273b34');p.rect(85,109,310,129,shade);
 p.rect(94,113,292,117,'#b39b77');p.rect(95,209,290,23,'#82765c');
 for(let i=0;i<90;i++)p.rect(99+r()*279,121+r()*83,3,1,'#a18c69');
 p.poly([[56,115],[158,34],[320,34],[427,115]],'#222f30');p.poly([[65,109],[162,40],[317,40],[418,109]],'#4f6865');
 for(let y=44;y<108;y+=7){const inset=(108-y)*1.42;p.line(70+inset,y,414-inset,y,'#789082',2);for(let x=76+inset;x<407-inset;x+=19)p.rect(x+(y%2?5:0),y+1,1,5,'#344c4b');}
 beam(p,60,109,365,9);beam(p,90,118,10,116);beam(p,379,118,10,116);beam(p,189,118,7,116);beam(p,282,118,7,116);
 windowFrame(p,118,139,44,45);windowFrame(p,308,139,44,45);
 beam(p,82,232,317,7);
 p.poly([[208,239],[270,239],[292,271],[187,271]],'#67766a');
 for(let y=242;y<272;y+=8)for(let x=205-(y-242)*.5;x<273+(y-242)*.4;x+=19){p.rect(x,y,17,6,'#88917a');p.rect(x+2,y,13,1,'#acac89');}
 for(let i=0;i<45;i++){const x=r()*480;if(x>183&&x<299)continue;const y=237+r()*29;p.line(x,y,x-2,y-4-r()*7,i%2?'#708158':'#4c694c',2);}
 // A small carved lintel and warm light under the eaves.
 p.rect(217,117,46,12,'#6d523b');p.rect(220,119,40,2,'#bb9664');p.poly([[234,126],[240,120],[246,126]],'#d6b47c');
}
function door(p:Pixels,open:boolean){
 p.poly([[5,105],[5,21],[12,7],[52,7],[59,21],[59,105]],ink);
 p.poly([[10,102],[10,23],[16,12],[48,12],[54,23],[54,102]],open?'#3b5b59':'#88613e');
 if(open){p.rect(13,32,37,67,'#62827a');p.rect(16,37,31,58,'#91a692');p.poly([[12,101],[12,23],[18,13],[26,22],[26,95]],'#725039');p.line(24,27,24,92,edge,2);p.rect(21,60,3,4,'#d6b578');}
 else{
  for(let x=14;x<53;x+=8){p.rect(x,23,2,77,'#594330');p.rect(x+2,24,1,75,'#b48b54');}
  p.rect(14,33,36,5,'#4a4233');p.rect(14,79,36,5,'#4a4233');
  for(const x of [17,47])for(const y of [35,81])p.rect(x,y,2,2,'#bdad86');
  p.rect(43,56,5,11,'#3a3d31');p.ellipse(45,60,4,4,'#c3a46b');p.ellipse(45,60,2,2,'#574d37');
 }
 p.line(9,100,9,24,'#b29162',2);p.line(10,23,16,11,'#cdb184',2);
 p.line(16,11,48,11,'#cfb083',2);p.rect(6,100,53,5,'#b6a281');p.rect(5,104,55,2,'#6c6c55');
}
function table(p:Pixels){
 p.ellipse(55,67,46,4,'#4a3e31');
 for(const x of [16,82]){p.poly([[x,31],[x+10,31],[x+8,67],[x+2,67]],shade);p.rect(x+3,37,3,27,'#9f7247');}
 p.rect(23,54,62,5,'#725039');p.rect(24,54,60,1,'#bd915b');
 p.poly([[4,24],[90,24],[106,34],[101,40],[9,40],[2,34]],'#302f29');
 p.poly([[7,25],[88,25],[102,33],[9,33]],'#b98c58');
 p.rect(8,34,94,4,'#88603c');p.rect(11,34,88,1,'#d8b279');
 p.line(15,27,91,27,'#d0a16a',1);p.line(22,30,94,30,'#785639',1);
 // Folded linen, ceramic bowl and a small loaf are part of this prop.
 p.poly([[41,26],[62,26],[70,34],[49,34]],'#b8b391');p.rect(49,34,21,8,'#858d76');p.rect(50,35,2,6,'#d5c8a0');
 p.ellipse(24,26,10,3,'#564334');p.ellipse(24,24,8,4,'#b88c52');p.line(21,23,24,25,'#e0b978',1);
 p.ellipse(73,24,9,4,'#535e51');p.rect(66,22,14,3,'#9ba18a');p.ellipse(73,21,8,3,'#c8bf97');p.ellipse(73,21,5,1,'#645a42');
}
function chair(p:Pixels){
 p.ellipse(19,52,17,2,'#4a3e31');beam(p,7,3,25,6);
 for(const x of [7,28]){p.rect(x,8,4,44,shade);p.rect(x,8,1,41,edge);}
 for(const y of [15,24]){p.rect(10,y,20,4,wood);p.rect(11,y,18,1,'#c59a65');}
 p.poly([[4,33],[28,33],[34,38],[9,40],[3,38]],'#c19660');p.rect(7,40,27,4,wood);
 p.rect(8,43,4,11,shade);p.rect(29,42,4,12,shade);p.rect(10,44,1,9,edge);
}
function bed(p:Pixels){
 p.ellipse(54,62,49,3,'#4a3e31');
 beam(p,4,8,8,54);beam(p,93,25,8,38);
 p.rect(11,45,83,13,wood);p.rect(12,54,81,3,shade);p.rect(13,47,78,2,edge);
 p.poly([[12,22],[78,22],[96,38],[93,48],[12,47]],'#d2c6a0');
 p.poly([[35,25],[78,25],[94,39],[90,48],[34,46]],'#496e67');
 p.poly([[34,28],[80,28],[93,40],[91,44],[35,42]],'#678a78');
 p.rect(35,43,57,8,'#43655e');p.rect(37,45,53,2,'#c0b788');
 for(let x=40;x<88;x+=9)p.rect(x,48,2,4,'#c8b98b');
 p.poly([[15,24],[30,24],[40,32],[37,38],[17,35]],'#eee0b8');p.line(19,27,28,27,'#fff0cc',1);
 p.rect(8,10,4,3,'#d4b17b');p.rect(97,27,3,3,'#d4b17b');
}
function cupboard(p:Pixels){
 p.ellipse(38,94,33,3,'#4a3e31');p.rect(8,9,62,83,ink);p.rect(12,13,54,73,wood);
 beam(p,5,5,67,9);p.rect(15,17,23,49,'#9a714a');p.rect(41,17,21,49,'#8b6541');
 for(const x of [18,44]){p.rect(x,20,15,41,'#654d36');p.rect(x+2,22,11,37,'#8a6542');p.rect(x+2,23,2,35,'#b28b58');}
 p.rect(36,34,2,12,'#d7b878');p.rect(42,34,2,12,'#d7b878');
 p.rect(15,69,47,14,'#5b4633');p.rect(17,71,43,10,'#a0784b');p.rect(35,75,7,2,'#d7b878');
 p.rect(10,88,8,8,shade);p.rect(60,88,8,8,shade);p.rect(11,89,2,5,'#a88453');
}
function lamp(p:Pixels){
 p.rect(13,4,7,7,'#38423a');p.line(16,9,16,18,'#b5a778',2);
 p.poly([[6,24],[10,18],[24,18],[28,24],[25,42],[9,42]],'#303a31');
 p.rect(11,24,12,15,'#d8944f');p.rect(14,25,6,14,'#f1c77c');p.rect(16,28,2,9,'#fff0bc');
 p.line(10,24,10,40,'#9b8b5c',2);p.line(24,24,24,40,'#9b8b5c',2);
 p.rect(7,22,20,3,'#9b8b5c');p.rect(7,41,20,3,'#95855b');p.rect(10,44,14,2,'#484c37');
}
function proxy(p:Pixels,frame:number){
 const step=frame===1?3:frame===2?-3:0;
 // Neutral adult scale marker, not a candidate for the hero's design.
 p.poly([[9,45],[23,45],[22+step,64],[24+step,80],[18+step,80],[15,57],[12-step,80],[6-step,80],[9,61]],'#354a48');
 p.line(11,51,9-step,76,'#597168',2);p.line(19,50,20+step,74,'#273d3b',2);
 p.rect(5-step,79,8,4,'#283331');p.rect(18+step,79,9,4,'#283331');
 p.poly([[8,20],[23,20],[25,33],[22,46],[10,47],[7,33]],'#52756a');
 p.poly([[9,21],[15,23],[16,42],[10,43],[8,32]],'#87a08b');
 p.poly([[8,22],[5,23],[3,39],[7+step,52],[11+step,50],[8,37]],'#42665d');
 p.poly([[23,22],[27,25],[29,39],[25-step,50],[22-step,48],[25,37]],'#36584f');
 p.rect(7+step,49,4,5,'#c4a37c');p.rect(22-step,47,4,5,'#ae8d68');
 p.rect(11,5,10,11,'#ba9970');p.rect(11,4,10,3,'#5b4938');p.rect(9,7,3,8,'#5b4938');
 p.rect(19,10,2,2,'#323b34');p.rect(14,16,5,4,'#b2936d');
 p.rect(11,20,10,3,'#c4ad7e');p.rect(9,44,14,4,'#644c36');p.rect(16,45,3,2,'#bd9b62');
}
const recipes=[
 {key:'room',w:480,h:272,frames:2,draw:(p:Pixels,f:number)=>f?exterior(p):room(p)},
 {key:'door',w:64,h:106,frames:2,draw:(p:Pixels,f:number)=>door(p,f===1)},
 {key:'table',w:110,h:72,frames:1,draw:table},
 {key:'chair',w:38,h:56,frames:1,draw:chair},
 {key:'bed',w:106,h:68,frames:1,draw:bed},
 {key:'cupboard',w:78,h:100,frames:1,draw:cupboard},
 {key:'lamp',w:34,h:50,frames:1,draw:lamp},
 {key:'proxy',w:32,h:84,frames:3,draw:proxy},
];
const sprites=recipes.map(({key,w,h,frames,draw})=>{
 const art=canvas(w*frames,h);
 for(let f=0;f<frames;f++){art.p.context.save();art.p.context.translate(f*w,0);art.p.context.beginPath();art.p.context.rect(0,0,w,h);art.p.context.clip();draw(art.p,f);art.p.context.restore();}
 const bytes=art.c.toBuffer('image/png');writeFileSync(`${output}/${key}.png`,bytes);
 return {key,width:w,height:h,frames,pivot:key==='room'?[0,0]:[w/2,h],sha256:createHash('sha256').update(bytes).digest('hex'),bytes:bytes.length};
});
writeFileSync(`${output}/manifest.json`,JSON.stringify({id:'INTERIOR_HOUSE01',original:true,sceneSize:[480,272],sampling:'nearest',alpha:'binary',sprites},null,2)+'\n');
console.log(`INTERIOR HOUSE01: ${sprites.length} original sprite types; ${sprites.reduce((n,s)=>n+s.bytes,0)} PNG bytes; no legacy exports.`);
