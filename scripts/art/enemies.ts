import { Pixels, type Point } from './pixels.js';
import { drawElyraEnemy } from './elyra.js';
import type { EnemyAnimationName } from '../../shared/animation-data.js';
type Kind='slime'|'wolf'|'sentinel'|'guardian'|'thornling'|'mistwolf'|'elderbloom';
const ink='#172b36',stone='#637e82',light='#a6b6a6',shade='#354f60',gold='#eac786';
function joint(p:Pixels,a:Point,b:Point,c:Point,w:number,base:string,hi:string){p.line(...a,...b,ink,w+4);p.line(...b,...c,ink,w+4);p.line(...a,...b,base,w);p.line(...b,...c,base,w);p.line(a[0]-w*.2,a[1],b[0]-w*.2,b[1],hi,Math.max(2,w*.25));p.line(b[0]-w*.2,b[1],c[0]-w*.2,c[1],hi,Math.max(2,w*.25));}
export function drawEnemy(p:Pixels,kind:Kind,state:EnemyAnimationName,f:number){
 if(kind==='slime')slime(p,state,f);if(kind==='wolf')wolf(p,state,f);if(kind==='sentinel')sentinel(p,state,f);if(kind==='guardian')guardian(p,state,f);
 if(kind==='thornling'||kind==='elderbloom')drawElyraEnemy(p,kind,state,f);
 if(kind==='mistwolf'){wolf(p,state,f);mistwolfCrest(p,state,f);}
}
function slime(p:Pixels,state:EnemyAnimationName,f:number){
 const cycle=Math.sin(f*Math.PI/4),bounce=state==='walk'?Math.max(0,cycle)*7:0,dy=state==='telegraph'?5:state==='attack'?-8:state==='hurt'?4:0;
 let rx=25+Math.round(cycle*2),ry=15+Math.round(-cycle*2)-dy*.3;
 if(state==='death'){rx=26+f;ry=Math.max(2,15-f*2);}
 const y=45-ry-bounce;
 p.ellipse(32,y,rx+2,ry+2,ink);p.ellipse(32,y,rx,ry,'#397769');p.ellipse(31,y-3,rx-3,ry-4,'#69ad8b');p.ellipse(28,y-6,rx-8,ry-8,'#acd7aa');
 p.rect(12,y+9,8,3,'#275a55');p.rect(25,y+12,17,2,'#255a59');p.rect(46,y+6,8,3,'#275a55');
 p.rect(18,y-7,7,2,'#d3e6b9');p.rect(17,y-5,3,3,'#d3e6b9');p.rect(20,y-10,9,2,'#9ccb9b');p.rect(46,y+1,3,4,'#8dc79f');
 if(state!=='death'||f<5){
  const ey=y-1;p.rect(23,ey,5,state==='hurt'?2:7,ink);p.rect(39,ey-1,5,state==='hurt'?2:7,ink);p.rect(24,ey,2,2,'#f8ebc5');p.rect(40,ey-1,2,2,'#f8ebc5');p.rect(30,ey+8,8,1,'#2f6154');p.point(30,ey+7,'#2f6154');p.point(37,ey+7,'#2f6154');p.rect(19,ey+6,3,2,'#a3ba85');p.rect(45,ey+5,3,2,'#a3ba85');
 }
 p.poly([[27,y-ry],[22,y-ry-8],[29,y-ry-6],[33,y-ry-1]],'#648d53');p.poly([[31,y-ry],[35,y-ry-9],[39,y-ry-7],[35,y-ry+1]],'#96b273');
 if(state==='stagger')p.rect(32,y-10,2,2,'#f1d892');
}
function wolf(p:Pixels,state:EnemyAnimationName,f:number){
 const cycle=Math.sin(f*Math.PI/4),moving=state==='walk'||state==='attack',stride=moving?cycle*12:0;
 let y=25+(moving?Math.round(Math.abs(cycle)*-3):Math.round(cycle)),headY=y-6;
 if(state==='telegraph'){y+=6;headY+=4;}if(state==='attack')headY+=3;if(state==='hurt'){y+=3-f%3;headY-=3-f%2;}
 if(state==='death'){y+=Math.min(f*3,18);headY+=Math.min(f*5,30);}
 const legs:[[number,number],[number,number],[number,number]][]=[[[28,y+11],[23+stride*.4,47],[21+stride,59]],[[51,y+12],[56-stride*.4,47],[62-stride,59]],[[38,y+12],[38-stride*.4,47],[36-stride,59]],[[68,y+7],[70+stride*.4,47],[71+stride,59]]];
 for(let i=0;i<legs.length;i++){joint(p,...legs[i],4,i<2?'#405563':'#7c9197',i<2?'#5d737c':'#bcc4b9');const foot=legs[i][2];p.rect(foot[0]-2,foot[1],8,3,ink);p.rect(foot[0],foot[1],5,1,'#a7b4af');}
 p.poly([[28,y+3],[12,y],[7,y-7],[4,y-7],[5,y+4],[14,y+13],[29,y+13]],ink);p.poly([[27,y+4],[13,y+3],[8,y-2],[10,y+7],[22,y+12]],'#708791');p.line(13,y+6,24,y+8,'#b0b9af',2);
 p.poly([[23,y-4],[47,y-7],[65,y-3],[74,y+2],[69,y+17],[54,y+21],[34,y+19],[21,y+11]],ink);
 p.poly([[26,y-3],[48,y-5],[66,y],[72,y+7],[65,y+15],[49,y+16],[31,y+13],[24,y+9]],'#6c8390');p.poly([[29,y-3],[50,y-5],[66,y],[65,y+5],[39,y+5],[27,y+7]],'#99aab0');p.line(32,y-2,49,y-3,'#c0c5b7',2);p.rect(39,y+6,17,4,'#8299a1');
 p.poly([[59,headY+2],[64,headY-7],[75,headY-11],[83,headY-2],[84,headY+5],[94,headY+12],[91,headY+20],[77,headY+23],[66,headY+17]],ink);
 p.poly([[63,headY+1],[69,headY-5],[77,headY-7],[82,headY],[80,headY+8],[91,headY+13],[88,headY+17],[76,headY+19],[68,headY+13]],'#899ea7');
 p.poly([[64,headY-2],[61,headY-18],[66,headY-16],[72,headY-6]],ink);p.poly([[66,headY-3],[65,headY-13],[70,headY-6]],'#b5bfb8');p.poly([[76,headY-8],[77,headY-21],[82,headY-19],[83,headY-2]],ink);p.poly([[79,headY-7],[79,headY-16],[81,headY-12]],'#b0bdb7');
 p.poly([[72,headY+13],[79,headY+14],[84,headY+11],[91,headY+15],[86,headY+19],[77,headY+19]],'#d5d2b9');p.rect(88,headY+12,6,4,'#182c38');p.rect(78,headY+5,5,3,'#293c43');p.rect(80,headY+5,2,2,'#f2d193');p.line(69,headY-1,74,headY+3,'#cad0bd',2);
 for(let i=0;i<5;i++)p.line(65+i*2,headY+13+i,62+i*3,headY+20+i,'#bbc6bb',1);
 if(state==='attack'||state==='telegraph'){p.rect(83,headY+19,8,3,ink);p.rect(85,headY+19,2,3,'#ede7c9');}
}
function sentinel(p:Pixels,state:EnemyAnimationName,f:number){
 const cycle=Math.sin(f*Math.PI/4),walk=state==='walk',stride=walk?cycle*8:0;
 const drop=state==='death'?f*4:state==='stagger'?3:0,bob=walk?Math.round(Math.abs(cycle)*-2):Math.round(cycle);
 const x=36+(state==='hurt'?-3:0),y=38+drop+bob;
 let rightHand:Point=[63,y+32],rightElbow:Point=[60,y+15];
 if(state==='telegraph'){rightHand=[61,19-Math.min(f,5)];rightElbow=[62,33];}
 if(state==='attack'){rightHand=f<3?[67,18+f*4]:[65,68];rightElbow=[61,43];}
 joint(p,[x-7,y+43],[x-11+stride*.4,86],[x-14+stride,105],11,stone,light);joint(p,[x+9,y+43],[x+13-stride*.4,86],[x+15-stride,105],12,stone,light);
 p.rect(x-23+stride,104,22,6,shade);p.rect(x+7-stride,104,23,6,shade);p.rect(x-22+stride,104,20,2,light);p.rect(x+8-stride,104,21,2,light);
 p.poly([[x-17,y-3],[x+14,y-5],[x+21,y+16],[x+16,y+42],[x+6,y+48],[x-14,y+43],[x-21,y+14]],ink);
 p.poly([[x-14,y],[x+12,y-1],[x+16,y+16],[x+12,y+39],[x-10,y+39],[x-16,y+15]],stone);p.rect(x-12,y+1,7,31,light);p.rect(x-9,y+3,3,22,'#ced0b2');p.rect(x+4,y+4,10,15,'#486878');p.rect(x+4,y+22,9,13,'#465d68');
 p.line(x-14,y+30,x+13,y+28,ink,2);p.line(x-2,y+1,x-3,y+16,shade,2);p.line(x-3,y+16,x+2,y+21,shade,2);
 p.rect(x-4,y+5,5,15,gold);p.rect(x-8,y+10,13,3,gold);p.rect(x-2,y+7,2,10,'#fff0bb');p.rect(x-7,y+12,11,1,'#f9e4aa');
 joint(p,[x-18,y+5],[x-23,y+22],[x-20,y+38],10,'#4f6d78','#91a59a');joint(p,[x+17,y+3],rightElbow,rightHand,10,'#617f8a','#a5b6a7');
 p.poly([[x-25,y-3],[x-13,y-5],[x-11,y+8],[x-28,y+12]],'#7f9896');p.line(x-24,y-2,x-14,y-3,'#ccd0ad',2);
 p.poly([[x+11,y-5],[x+24,y-1],[x+28,y+12],[x+13,y+10]],'#91a6a0');p.line(x+13,y-4,x+24,y,'#d6d4af',2);
 const hy=y-28;p.poly([[x-15,hy+5],[x-8,hy-4],[x+12,hy-2],[x+19,hy+9],[x+14,hy+24],[x-10,hy+25],[x-16,hy+16]],ink);
 p.poly([[x-12,hy+5],[x-6,hy-1],[x+10,hy+1],[x+15,hy+10],[x+11,hy+21],[x-8,hy+22],[x-13,hy+15]],'#8fa59c');p.rect(x-13,hy+8,29,4,'#bcc5ae');p.rect(x-10,hy+13,23,6,'#293f4c');p.rect(x-6,hy+14,18,2,'#efdb99');p.rect(x+4,hy+13,6,1,'#fff1bb');p.rect(x-7,hy-1,5,7,'#bac5af');
 p.poly([[x-13,hy+2],[x-17,hy-7],[x-12,hy-6],[x-8,hy+1]],'#8f9b80');p.rect(x-15,hy-7,4,3,'#b6c297');
 // A clearly visible stone cleaver travels with the attacking arm.
 p.line(rightHand[0],rightHand[1]-6,rightHand[0],rightHand[1]+15,'#73533d',4);p.rect(rightHand[0]-7,rightHand[1]-10,16,4,'#c4a66d');
 p.poly([[rightHand[0]-3,rightHand[1]-11],[rightHand[0]-3,rightHand[1]-43],[rightHand[0]+3,rightHand[1]-49],[rightHand[0]+7,rightHand[1]-42],[rightHand[0]+5,rightHand[1]-11]],'#304956');p.poly([[rightHand[0]-1,rightHand[1]-12],[rightHand[0]-1,rightHand[1]-40],[rightHand[0]+3,rightHand[1]-45],[rightHand[0]+4,rightHand[1]-12]],'#b7c7bb');p.rect(rightHand[0]+1,rightHand[1]-33,2,13,'#f2dfad');
}
function guardian(p:Pixels,state:EnemyAnimationName,f:number){
 const cycle=Math.sin(f*Math.PI/4),walking=state==='walk',stride=walking?cycle*12:0;
 const collapse=state==='death'?Math.min(1,f/7):0;
 const x=96+(state==='stagger'?Math.round(cycle*3):state==='hurt'?[-5,-4,-2,0][f%4]:0),y=71+(walking?Math.round(Math.abs(cycle)*-3):Math.round(cycle))+Math.round(collapse*47);
 const rune=state==='phase'?'#fff3c5':state==='stagger'?'#d1eee0':'#eaca84';
 const handL:Point=[32+Math.round(collapse*9),y+100],elbowL:Point=[31,y+57];
 let handR:Point=[159,y+103],elbowR:Point=[163,y+58];
 if(state==='telegraph'){handR=[158,48-f*3];elbowR=[168,72-f*2];}
 if(state==='attack'){handR=f<3?[162,32+f*9]:[167,207];elbowR=f<3?[170,61]:[164,141];}
 // Root-shaped legs and asymmetric hewn boots ground the enormous body.
 joint(p,[x-25,y+105],[x-37+stride*.4,194],[x-43+stride,224],25,'#526d69','#a2ad88');joint(p,[x+23,y+105],[x+32-stride*.4,193],[x+37-stride,224],28,'#647c70','#bac09b');
 p.poly([[x-61+stride,216],[x-28+stride,214],[x-19+stride,237],[x-69+stride,237]],ink);p.poly([[x-59+stride,218],[x-29+stride,218],[x-23+stride,233],[x-65+stride,233]],'#637b69');p.line(x-59+stride,219,x-32+stride,219,'#b2bc94',3);
 p.poly([[x+19-stride,215],[x+48-stride,216],[x+64-stride,235],[x+13-stride,237]],ink);p.poly([[x+23-stride,219],[x+47-stride,219],[x+57-stride,232],[x+19-stride,233]],'#728873');p.line(x+24-stride,219,x+44-stride,219,'#c2c49c',3);
 // Rear armature, cape of intertwined roots, and individually cut chest plates.
 p.poly([[x-49,y+10],[x+42,y+4],[x+55,y+100],[x+31,y+136],[x-28,y+137],[x-60,y+100]],ink);
 p.poly([[x-38,y+16],[x+37,y+8],[x+49,y+99],[x+29,y+124],[x-25,y+124],[x-47,y+96]],'#354f4e');
 for(let i=0;i<6;i++)p.line(x-37+i*13,y+25,x-36+i*13,y+126,i%2?'#486756':'#6f805b',3);
 p.poly([[x-35,y],[x+27,y-2],[x+42,y+25],[x+34,y+91],[x+17,y+110],[x-28,y+104],[x-42,y+69]],'#263b42');
 p.poly([[x-32,y+3],[x+26,y+2],[x+36,y+28],[x+29,y+88],[x+14,y+102],[x-24,y+98],[x-37,y+68]],'#748c7e');
 p.poly([[x-29,y+6],[x-12,y+4],[x-11,y+85],[x-24,y+93],[x-32,y+65]],'#b1b899');p.line(x-26,y+13,x-26,y+54,'#d1ceaa',3);
 p.poly([[x-4,y+7],[x+22,y+5],[x+31,y+29],[x+4,y+38],[x-7,y+28]],'#829c8c');p.poly([[x+6,y+43],[x+29,y+34],[x+24,y+84],[x+5,y+92]],'#456968');
 p.line(x-33,y+66,x-6,y+73,'#2e4f50',3);p.line(x-6,y+73,x+1,y+98,'#2e4f50',3);p.line(x+16,y+11,x+11,y+27,'#536f68',2);
 joint(p,[x-40,y+8],elbowL,handL,26,'#658171','#abb796');joint(p,[x+40,y+5],elbowR,handR,30,'#7c917d','#bec39c');
 p.poly([[x-64,y-7],[x-32,y-13],[x-25,y+12],[x-41,y+31],[x-71,y+22]],ink);p.poly([[x-62,y-4],[x-35,y-9],[x-29,y+12],[x-43,y+26],[x-66,y+20]],'#8ba28a');p.poly([[x-60,y-2],[x-36,y-6],[x-31,y+7],[x-47,y+8]],'#bac2a0');
 p.poly([[x+24,y-14],[x+56,y-9],[x+73,y+17],[x+62,y+31],[x+34,y+23]],ink);p.poly([[x+28,y-10],[x+54,y-5],[x+67,y+16],[x+59,y+26],[x+37,y+20]],'#9da98c');p.line(x+32,y-7,x+52,y-3,'#d6d1a9',3);
 for(const hand of [handL,handR]){p.poly([[hand[0]-17,hand[1]-15],[hand[0]+16,hand[1]-16],[hand[0]+19,hand[1]+9],[hand[0]+8,hand[1]+18],[hand[0]-18,hand[1]+12]],ink);p.rect(hand[0]-13,hand[1]-12,26,22,'#8fa387');p.rect(hand[0]-12,hand[1]-11,8,17,'#c2c6a0');for(let i=0;i<4;i++)p.rect(hand[0]-12+i*7,hand[1]+10,5,7,'#69856f');p.line(hand[0]-7,hand[1]-9,hand[0]-6,hand[1]+5,'#577565',2);}
 const hy=y-44;
 p.poly([[x-28,hy+3],[x-15,hy-10],[x+17,hy-9],[x+32,hy+6],[x+27,hy+37],[x+13,hy+49],[x-17,hy+46],[x-31,hy+29]],ink);
 p.poly([[x-24,hy+5],[x-13,hy-6],[x+15,hy-5],[x+27,hy+8],[x+22,hy+35],[x+11,hy+43],[x-14,hy+41],[x-26,hy+27]],'#9fae91');
 p.poly([[x-23,hy+5],[x-13,hy-4],[x-4,hy-4],[x-5,hy+11],[x-21,hy+19]],'#c4c8a3');p.poly([[x+1,hy-3],[x+14,hy-3],[x+25,hy+10],[x+23,hy+20],[x+3,hy+13]],'#829c85');
 p.poly([[x-25,hy+19],[x+25,hy+18],[x+20,hy+30],[x-20,hy+32]],'#243f46');p.rect(x-17,hy+22,34,4,rune);p.rect(x-10,hy+21,24,1,'#fff3c5');p.poly([[x-16,hy+34],[x+18,hy+33],[x+12,hy+40],[x-11,hy+39]],'#637f74');
 p.poly([[x-25,hy+9],[x-42,hy-12],[x-37,hy-24],[x-29,hy-16],[x-17,hy+2]],ink);p.poly([[x-25,hy+4],[x-37,hy-12],[x-35,hy-18],[x-28,hy-12],[x-21,hy+1]],'#9eae88');p.line(x-34,hy-13,x-24,hy-1,'#c6cba0',2);
 p.poly([[x+22,hy+4],[x+37,hy-19],[x+49,hy-25],[x+46,hy-10],[x+32,hy+10]],ink);p.poly([[x+27,hy+3],[x+40,hy-15],[x+45,hy-18],[x+42,hy-9],[x+31,hy+6]],'#a5b28d');
 // The split diamond sigil is a Narulem motif repeated in the arena architecture.
 const runeShape:Point[]=[[x,y+18],[x+15,y+36],[x,y+58],[x-14,y+36]];p.poly(runeShape,'#2e4f4f');p.outline(runeShape,rune,3);p.line(x,y+20,x,y+56,rune,3);p.line(x-8,y+36,x+9,y+36,'#fff0b6',2);p.rect(x-2,y+29,4,12,'#ffe6a1');
 const mosses:[[number,number],[number,number],[number,number]]=[[x-58,y-5],[x+43,y-12],[x-29,hy-5]];for(const [mx,my]of mosses){p.rect(mx,my,15,4,'#668d61');p.rect(mx+3,my-3,8,3,'#97a972');p.rect(mx+12,my+2,4,7,'#56784f');p.point(mx+6,my-2,'#c5c186');}
 if(state==='phase')for(let i=0;i<7;i++){const yy=y+8+i*12;p.rect(x+20+Math.round(Math.sin(i+f)*5),yy,2,5,'#ffdfa0');}
}

function mistwolfCrest(p:Pixels,state:EnemyAnimationName,f:number){
 const cycle=Math.sin(f*Math.PI/4),moving=state==='walk'||state==='attack';
 const y=25+(moving?Math.round(Math.abs(cycle)*-3):Math.round(cycle))+(state==='telegraph'?6:state==='death'?Math.min(f*3,18):0);
 p.poly([[23,y-3],[37,y-13],[51,y-11],[64,y-3],[48,y+1]],'#355d5e');
 p.poly([[27,y-4],[39,y-10],[48,y-9],[59,y-4],[47,y-2]],'#b5cfc1');
 for(let i=0;i<7;i++){p.line(30+i*4,y-4,28+i*4,y-12+i%3,'#9bbdad',2);p.rect(30+i*4,y+2+i%2,2,2,'#e3c484');}
 p.line(74,y-14,68,y-24,'#aaad8c',2);p.line(68,y-24,63,y-26,'#d5cf9d',1);
 p.line(79,y-15,85,y-25,'#a6b495',2);p.line(85,y-25,91,y-24,'#dfd3a3',1);
 p.line(15,y+5,7,y-1,'#b6cabc',3);p.rect(82,y-1,3,2,'#d6ecd4');
}
