import { Pixels, type Point } from './pixels.js';
import { characterPose, type AnimationName } from '../../shared/animation-data.js';
import type { WeaponCategory } from '../../shared/weapon-types.js';
const ink='#142731',pants='#35505a',skin='#ddb18a';
function limb(p:Pixels,a:Point,b:Point,c:Point,color:string,highlight:string,width=5){p.line(...a,...b,ink,width+2);p.line(...b,...c,ink,width+2);p.line(...a,...b,color,width);p.line(...b,...c,color,width);p.line(a[0]-1,a[1],b[0]-1,b[1],highlight,1);}
function glove(p:Pixels,hand:Point){const [x,y]=hand;p.rect(x-3,y-3,7,7,ink);p.rect(x-2,y-2,5,5,'#805b42');p.rect(x+1,y-1,3,3,skin);p.rect(x-3,y-4,5,2,'#bba570');}
/** 78 px tall articulated traveler: separate neck, ribcage, waist, pelvis and jointed limbs. */
export function drawHero(p:Pixels,state:AnimationName,frame:number,category?:WeaponCategory){
 const pose=characterPose(state,frame,category),{body:chest,pelvis:hip,shoulderL:sl,shoulderR:sr,head,footL,footR,kneeL,kneeR}=pose;
 const [x,y]=chest,hx=head[0],hy=head[1]+2,[px,py]=hip,d=pose.cloth;
 // Far arm and leg have lower values, while both silhouettes remain distinct.
 limb(p,sl,pose.armL,pose.handL,'#35545a','#617b76',5);glove(p,pose.handL);
 limb(p,[px-5,py],kneeL,[footL[0],footL[1]-6],pants,'#557177',6);
 limb(p,[px+5,py],kneeR,[footR[0],footR[1]-6],'#49616a','#7b8f8c',6);
 for(const [index,f] of [footL,footR].entries()){
  p.rect(f[0]-4,f[1]-10,8,10,ink);p.rect(f[0]-3,f[1]-9,6,8,index?'#946b4b':'#6c503e');
  p.rect(f[0]-4,f[1]-1,12,3,ink);p.rect(f[0]-3,f[1]-2,10,3,'#a07851');p.rect(f[0]-3,f[1]-8,7,2,'#bca374');p.rect(f[0]+1,f[1]-2,5,1,'#d1b17b');
 }
 // Short split cape stops above the knees; the trousers are visible below it.
 p.poly([[sl[0]-2,sl[1]-1],[x+2,y+3],[px+2,py+5],[px-9+d*.5,py+8],[px-15+d*.7,py+5],[sl[0]-4,y+9]],ink);
 p.poly([[sl[0]-1,sl[1]+1],[x,y+5],[px-1,py+4],[px-9+d*.5,py+6],[px-12+d*.7,py+3]],'#285361');
 p.line(sl[0]-1,sl[1]+5,px-10+d*.6,py+3,'#547e80',2);
 // A narrow neck keeps the face separate from scarf and shoulders.
 p.rect(hx-3,hy+7,6,9,ink);p.rect(hx-2,hy+8,4,7,'#b58264');
 p.poly([[sl[0]-1,sl[1]],[sr[0]+1,sr[1]],[x+8,y+9],[px+7,py-3],[px+8,py+3],[px-8,py+3],[px-7,py-3],[x-8,y+8]],ink);
 p.poly([[sl[0]+1,sl[1]+1],[sr[0]-1,sr[1]+1],[x+6,y+9],[px+5,py-2],[px+6,py+1],[px-6,py+1],[px-5,py-3],[x-6,y+7]],'#36727b');
 p.poly([[sl[0]+2,sl[1]+2],[x-2,y+2],[px-1,py-5],[px-5,py-4],[x-6,y+7]],'#5a9293');
 p.line(x-4,y+5,px-3,py-6,'#91b2a4',1);p.line(sr[0]-1,sr[1]+4,px+5,py-4,'#244851',2);
 p.line(sr[0]-3,sr[1]+1,px-4,py-3,'#443b32',4);p.line(sr[0]-3,sr[1]+1,px-4,py-3,'#ab8657',2);
 p.rect(px-8,py-3,16,4,'#4c3c2e');p.rect(px-7,py-2,14,1,'#92714b');p.rect(px+1,py-3,4,4,'#d7b877');p.rect(px+2,py-2,2,2,'#564b36');
 p.rect(px-9,py,5,6,ink);p.rect(px-8,py,4,4,'#a58654');p.point(px-6,py+2,'#e0c790');
 // Close arm follows the same shoulder/elbow/wrist data as the weapon anchors.
 limb(p,sr,pose.armR,pose.handR,'#3e7880','#7da49b',5);glove(p,pose.handR);
 // Eighteen-pixel face, small jaw and a readable three-quarter profile.
 p.poly([[hx-8,hy-7],[hx+5,hy-8],[hx+9,hy-2],[hx+9,hy+5],[hx+4,hy+9],[hx-4,hy+8],[hx-8,hy+2]],ink);
 p.poly([[hx-5,hy-5],[hx+5,hy-5],[hx+7,hy-1],[hx+7,hy+5],[hx+3,hy+7],[hx-3,hy+6],[hx-5,hy+1]],skin);
 p.rect(hx+1,hy-3,5,6,'#f1cba0');p.rect(hx+7,hy+1,2,3,'#f1cba0');p.rect(hx-7,hy+1,3,4,'#c18b6c');p.point(hx-6,hy+2,'#edd2a2');
 if(pose.blink){p.line(hx-2,hy,hx,hy,'#6a5146');p.line(hx+4,hy,hx+6,hy,'#6a5146');}
 else{p.rect(hx-2,hy-1,3,2,'#f1e4ba');p.rect(hx+4,hy-1,3,2,'#fff0c9');p.point(hx-1+Math.sign(pose.look),hy,'#264943');p.rect(hx+5+Math.sign(pose.look),hy-1,1,2,'#264943');}
 p.line(hx+3,hy+5,hx+5,hy+5,'#94634c');p.point(hx+3,hy+3,'#bb8665');
 const hd=pose.hair*.5;
 p.poly([[hx-8,hy+3],[hx-10+hd,hy-4],[hx-7,hy-6],[hx-8+hd,hy-10],[hx-3,hy-9],[hx+1+hd,hy-12],[hx+3,hy-9],[hx+7,hy-8],[hx+9,hy-4],[hx+4,hy-5],[hx+1,hy-2],[hx-2,hy-4],[hx-5,hy+3]],'#302f31');
 p.poly([[hx-7,hy-5],[hx-3,hy-8],[hx+3,hy-8],[hx+6,hy-6],[hx+1,hy-5],[hx-2,hy-2]],'#70513c');p.line(hx-5,hy-6,hx-1,hy-8,'#a98052',1);p.point(hx+3,hy-7,'#b28a59');
 p.poly([[sl[0]+1,sl[1]-2],[sr[0]-1,sr[1]-2],[sr[0],sr[1]+1],[x+1,y+3],[sl[0],sl[1]+1]],'#b69f6b');p.line(sl[0]+2,sl[1]-1,sr[0]-2,sr[1]-1,'#ecd39a',2);
 p.poly([[sl[0]+1,sl[1]],[sl[0]+3,sl[1]+3],[x-10+d,y+12],[x-13+d,y+10]],'#a88e5a');p.line(x-11+d,y+8,x-12+d,y+10,'#dcc28a');
 // Round glass flask makes consumption readable; no independent weapon is drawn for this action.
 if(state==='consume'){const [gx,gy]=pose.handR;p.rect(gx-2,gy-8,5,8,ink);p.rect(gx-1,gy-6,3,5,'#b37d74');p.rect(gx,gy-8,2,2,'#dbbc7b');p.point(gx,gy-5,'#f2d2b6');}
}
