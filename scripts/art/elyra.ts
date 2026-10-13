import { Pixels, seeded, type Point } from './pixels.js';
import type { EnemyAnimationName } from '../../shared/animation-data.js';

/** Elyra's mineral-white trunks, honey resin and fan leaves are original Narulem motifs. */
export const ELYRA_SIZES = { 'elyra-tree':[300,460], 'elyra-fern':[100,64], 'elyra-arch':[220,280], 'elyra-totem':[80,140], 'elyra-flower':[56,64], 'elyra-hollow':[220,220], 'elyra-pool':[220,48], 'elyra-tile':[128,128] } as const;
export type ElyraProp = keyof typeof ELYRA_SIZES;
const ink='#17353b', bark='#687d73', light='#c0c6a4', green='#427f71', leaf='#74a583', amber='#e7b974';
export function drawElyra(p:Pixels,key:ElyraProp){
 const r=seeded(24671);
 if(key==='elyra-tree'){
  p.poly([[105,459],[131,420],[141,333],[127,248],[148,169],[165,146],[181,153],[166,252],[177,337],[166,423],[198,459]],ink);
  p.poly([[116,454],[142,417],[151,330],[139,248],[158,178],[173,154],[165,233],[158,267],[169,337],[155,422],[181,454]],bark);
  p.poly([[142,418],[152,320],[146,248],[162,183],[167,179],[153,248],[160,330],[150,415]],light);
  p.line(160,317,162,405,'#94a88d',4);p.line(157,339,152,400,'#465e57',3);
  for(const side of [-1,1]){
   p.poly([[153,294],[153+side*57,233],[153+side*80,144],[153+side*71,166],[153+side*41,233],[155,267]],bark);
   p.line(153+side*11,269,153+side*45,227,light,3);
   p.line(153+side*45,227,153+side*66,177,'#97a58a',3);
  }
  const crowns:Point[]=[[145,40],[72,77],[227,87],[42,134],[126,117],[188,146],[257,149],[91,188],[207,207]];
  for(const [x,y]of crowns){p.line(154,204,x,y+10,'#415b52',6);p.line(154,200,x,y+10,'#93a288',2);}
  for(const [x,y]of crowns){
   const shape=(rx:number,ry:number,dx=0,dy=0):Point[]=>Array.from({length:24},(_,i)=>{const a=i*Math.PI/12,edge=.85+r()*.22;return [x+dx+Math.cos(a)*rx*edge,y+dy+Math.sin(a)*ry*edge];});
   p.poly(shape(48,33),ink);p.poly(shape(45,30,-1,-3),'#285b59');p.poly(shape(40,23,-4,-8),green);p.poly(shape(31,15,-7,-14),leaf);
   for(let j=0;j<11;j++){const xx=x-36+j*7,yy=y+Math.sin(j*.9)*18;p.poly([[xx,yy],[xx+7,yy-5],[xx+13,yy-2],[xx+6,yy+5]],j%3?green:leaf);}
  }
  for(let i=0;i<450;i++){const [x,y]=crowns[i%crowns.length];const dx=(r()-.5)*70,dy=(r()-.5)*35;p.rect(x+dx,y+dy,3+r()*6,2,dy<-2?(i%7?leaf:'#b3c49a'):(i%4?green:'#315f59'));}
  for(let i=0;i<14;i++){const x=40+i*16,y=145+(i*43)%80,len=20+(i*23)%100;p.line(x,y,x-6,y+len,'#517c62',1);for(let j=12;j<len;j+=12)p.poly([[x-4,y+j],[x-12,y+j-4],[x-6,y+j+7]],'#80a280');if(i%3===0)p.ellipse(x-6,y+len,3,5,amber);}
  for(let i=0;i<35;i++){const x=143+r()*22,y=225+r()*190;p.rect(x,y,1+r()*3,3+r()*8,i%3?'#83977e':'#cfceb0');}
  for(const [x,y]of [[138,381],[162,277],[146,424]]){p.poly([[x,y],[x+7,y+5],[x+4,y+17],[x-3,y+10]],'#997452');p.line(x+1,y+3,x+2,y+11,amber,2);}
  for(let i=0;i<12;i++)p.line(121+i*5,458,117+i*6,448-r()*13,i%3?green:leaf,2);
 }
 if(key==='elyra-fern'){
  for(let i=0;i<9;i++){const end:Point=[6+i*11,12+Math.abs(i-4)*7];p.line(50,63,...end,'#3f6c59',2);for(let k=2;k<8;k++){const t=k/8,x=50+(end[0]-50)*t,y=63+(end[1]-63)*t;p.poly([[x,y],[x-13*(1-t),y-7],[x-3,y+3]],i%2?green:leaf);p.poly([[x,y],[x+11*(1-t),y-6],[x+2,y+5]],i%3?'#598c6e':'#9db888');}}
  p.poly([[47,58],[46,25],[50,13],[55,26],[53,58]],'#596f52');p.line(50,25,50,47,amber,2);
 }
 if(key==='elyra-arch'){
  for(const x of [16,163]){p.poly([[x,279],[x+5,52],[x+39,44],[x+43,279]],ink);p.rect(x+8,58,28,218,bark);p.rect(x+9,62,6,210,light);for(let y=65;y<275;y+=24){p.rect(x+8,y,28,2,'#405c56');p.rect(x+18,y-2,16,1,'#a4b295');}p.rect(x-1,267,46,9,'#9eae92');}
  p.poly([[19,72],[39,30],[77,7],[124,3],[172,29],[203,72],[171,79],[151,50],[120,29],[83,33],[53,56],[50,79]],ink);
  p.poly([[24,65],[45,35],[81,12],[121,9],[166,33],[195,66],[176,71],[155,46],[123,23],[81,27],[50,51],[45,72]],'#8d9f8a');
  p.line(44,34,79,13,light,4);p.line(84,13,119,10,light,4);p.line(123,13,163,34,light,3);
  for(const [x,y]of [[46,32],[79,13],[126,13],[165,34]])p.line(x,y,x+3,y+18,'#526e63',2);
  p.outline([[109,38],[118,49],[109,61],[101,49]],amber,2);p.rect(107,44,3,9,'#ffe1a3');
  for(let i=0;i<32;i++){const x=i%2?29:177,y=90+i*5;p.rect(x+(i*7)%12,y,9,3,green);if(i%4===0)p.line(x,y,x-7,y+17,leaf,1);}
  p.line(42,72,81,110,'#678b6d',3);p.line(81,110,162,71,'#678b6d',3);
 }
 if(key==='elyra-totem'){
  p.poly([[10,138],[17,115],[22,38],[16,25],[28,8],[42,3],[59,18],[57,40],[65,117],[71,138]],ink);
  p.poly([[18,133],[25,111],[28,40],[22,25],[32,14],[42,10],[52,22],[50,39],[57,114],[64,133]],bark);
  p.poly([[28,44],[34,37],[35,116],[27,125]],light);p.rect(41,45,9,67,'#3a5e55');
  p.outline([[39,28],[50,42],[40,58],[31,43]],amber,3);p.line(40,32,40,52,'#fff0b9',2);
  for(let y=67;y<109;y+=11){p.line(38,y,45,y-4,'#b7c995',2);p.line(45,y-4,48,y+2,'#b7c995',1);}
  p.ellipse(39,133,27,4,green);for(const [x,y]of [[18,95],[54,71],[25,121]]){p.poly([[x,y],[x-8,y-7],[x-5,y+5]],leaf);p.rect(x,y,3,5,amber);}
 }
 if(key==='elyra-flower'){
  p.line(29,63,27,23,'#719b74',3);p.line(29,52,12,44,'#548a6b',3);p.line(29,46,42,36,'#548a6b',3);
  for(let i=0;i<6;i++){const a=i*Math.PI/3,x=27+Math.cos(a)*12,y=23+Math.sin(a)*10;p.poly([[27,23],[x-6,y-6],[x,y-10],[x+6,y-3],[x+4,y+5]],i%2?'#bfd6b0':'#89bca6');p.line(27,23,x,y,'#e4e9c6',1);}
  p.ellipse(27,23,6,5,'#be9058');p.rect(25,20,4,4,'#ffe2a2');p.poly([[17,61],[11,49],[24,53],[29,62]],leaf);
 }
 if(key==='elyra-hollow'){
  p.poly([[5,217],[28,185],[31,73],[56,28],[112,5],[168,36],[194,105],[191,180],[216,217]],ink);
  p.poly([[17,211],[42,176],[43,75],[63,38],[114,16],[158,45],[181,107],[177,180],[203,211]],bark);
  p.poly([[56,214],[60,118],[72,95],[119,88],[154,117],[157,215]],'#122e35');p.poly([[66,206],[71,123],[82,108],[118,100],[144,123],[147,207]],'#1c4545');
  for(let i=0;i<12;i++){const x=47+i*11;p.line(x,52+Math.abs(6-i)*4,x-4,83,'#b4bc99',2);}
  p.line(51,104,44,187,light,4);p.line(166,87,173,177,'#46675e',5);p.line(167,94,166,166,'#9dac8b',2);
  for(let i=0;i<10;i++){const x=15+i*21;p.poly([[x,216],[x+8,196-i%3*5],[x+17,216]],green);}
  p.rect(99,184,24,12,'#b79b68');p.rect(103,182,16,3,'#e3cb93');p.outline([[111,161],[120,171],[111,181],[102,171]],amber,2);
 }
 if(key==='elyra-pool'){
  p.ellipse(110,26,109,21,'#254948');p.ellipse(110,24,100,16,'#4a8581');p.ellipse(110,22,85,12,'#83b4a1');
  for(let i=0;i<26;i++){const x=24+r()*170,y=14+r()*20;p.rect(x,y,6+r()*18,1,i%2?'#afd1b5':'#558f85');}
  p.ellipse(63,17,10,3,green);p.rect(61,14,3,3,amber);p.ellipse(166,28,12,3,green);
 }
 if(key==='elyra-tile'){
  p.rect(0,0,128,128,'#253e3c');p.rect(0,0,128,7,'#789775');p.rect(0,7,128,7,'#486e57');p.rect(0,14,128,9,'#374f42');
  for(let i=0;i<95;i++){const x=r()*128,y=20+r()*108;p.rect(x,y,3+r()*8,2+r()*4,i%4?'#395148':'#58634d');}
  for(let i=0;i<32;i++){const x=i*4;p.rect(x,0,2,3+i%4,i%3?'#a0b484':'#536f56');}
  for(let i=0;i<5;i++){const x=15+i*25;p.line(x,14,x-3,37+i%3*6,'#61704f',2);p.line(x-3,27,x+8,34,'#586b4c',1);}
 }
}

export function drawElyraEnemy(p:Pixels,kind:'thornling'|'elderbloom',state:EnemyAnimationName,f:number){
 const big=kind==='elderbloom',scale=big?2.4:1;
 // Draw at native integer coordinates: polygons are rasterised by Pixels, never scaled bitmap art.
 const q=new Pixels(p.context);const cx=big?96:32,ground=big?237:78;
 const c=Math.sin(f*Math.PI/4),attack=state==='attack',tele=state==='telegraph';
 const collapsed=state==='death'?f/7:0,bob=state==='walk'?-Math.abs(c)*2:Math.round(c);
 const y=ground-49*scale+bob+collapsed*(big?76:25);
 const points=(a:Point[]):Point[]=>a.map(([x,dy])=>[cx+x*scale,y+dy*scale]);
 const poly=(a:Point[],color:string)=>q.poly(points(a),color);
 const line=(a:Point,b:Point,color:string,w=1)=>q.line(...points([a])[0],...points([b])[0],color,w*scale);
 const stride=state==='walk'?c*6:0;
 for(const side of [-1,1]){const step=stride*side;line([side*8,29],[side*11+step,44],ink,7);line([side*11+step,44],[side*16+step,49],bark,4);line([side*6,28],[side*11+step,44],'#a7b18d',2);}
 poly([[-12,1],[0,-5],[13,2],[17,24],[9,36],[-7,37],[-16,25]],ink);
 poly([[-10,3],[1,-1],[11,4],[13,23],[7,32],[-6,32],[-12,22]],'#637b5c');
 poly([[-9,5],[-3,2],[-4,26],[-8,29],[-12,20]],'#acb58b');
 for(let i=0;i<3;i++)line([i*5-5,6],[i*4-4,27],'#3b5c4a',1);
 for(const side of [-1,1]){const lift=tele?-22:attack?10:0,reach=attack?6:0;
  line([side*12,5],[side*20,17+lift*.4],ink,7);line([side*20,17+lift*.4],[side*(24+reach),26+lift],bark,5);
  line([side*13,5],[side*19,17+lift*.4],light,2);poly([[side*20,15+lift*.4],[side*28,6+lift*.4],[side*25,22+lift*.4]],'#537753');
  for(let j=0;j<3;j++)line([side*(23+reach),26+lift],[side*(24+reach)+j*3-3,32+lift],'#cfbe87',1);
 }
 poly([[-15,-8],[-7,-20],[6,-23],[17,-11],[11,6],[-9,7]],ink);
 poly([[-12,-8],[-6,-16],[5,-19],[13,-10],[8,2],[-7,3]],'#8a9c74');
 poly([[-11,-8],[-5,-15],[-2,-16],[-3,0],[-7,0]],light);
 line([-8,-6],[10,-7],'#264b45',3);line([-6,-7],[-2,-7],amber,1);line([5,-8],[10,-8],amber,1);
 const petals=big?11:5;
 for(let i=0;i<petals;i++){const a=Math.PI+i*Math.PI/(petals-1),x=Math.cos(a)*(big?23:18),yy=-15+Math.sin(a)*18;poly([[x*.6,-12],[x-4,yy-8],[x+3,yy-10],[x+7,yy],[x*.7,-6]],i%3?green:leaf);if(big)line([x,yy-5],[x*.75,-12],amber,1);}
 for(let i=0;i<(big?22:8);i++){const xx=-9+(i*7)%20,yy=4+(i*11)%24;line([xx,yy],[xx+1,yy+3],i%3?'#829570':'#bac29b',.5);}
 if(big){for(const side of [-1,1]){poly([[side*11,1],[side*20,-2],[side*22,5],[side*15,10]],'#658467');for(let j=0;j<4;j++)line([side*(14+j),2],[side*(15+j),5],'#c5c89b',.5);}
  for(const [xx,yy]of [[-13,-22],[9,-27],[18,-18]]){poly([[xx-2,yy],[xx,yy-3],[xx+3,yy],[xx+1,yy+3]],'#dec18a');line([xx,yy],[xx+1,yy+1],'#fff0bd',1);}
 }
 if(big){poly([[-6,8],[0,3],[8,10],[6,23],[-3,27],[-9,18]],'#345449');line([0,8],[0,22],amber,2);line([-5,15],[5,15],'#ffe2aa',1);}
 if(state==='stagger'||state==='hurt')line([-6,-4],[5,-1],'#d8c893',1);
}
