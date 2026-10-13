import type { WeaponCategory, WeaponId } from './weapon-types.js';

/** Checked-in sheet geometry. Eight columns per sheet; frame indices are row * 8 + frame. */
export const SHEET_COLUMNS = 8;
export const PLAYER_FRAME = { width: 64, height: 80 } as const;
export const ANIMATIONS = {
 idle:{row:0,frames:8,fps:6,loop:true},walk:{row:1,frames:8,fps:11,loop:true},
 run:{row:2,frames:8,fps:14,loop:true},jump:{row:3,frames:4,fps:16,loop:false},
 fall:{row:4,frames:4,fps:10,loop:true},land:{row:5,frames:4,fps:18,loop:false},
 dash:{row:6,frames:6,fps:30,loop:false},hurt:{row:7,frames:4,fps:17,loop:false},
 death:{row:8,frames:8,fps:11,loop:false},parry:{row:9,frames:6,fps:24,loop:false},
 perfect:{row:10,frames:6,fps:22,loop:false},attack1:{row:11,frames:8,fps:24,loop:false},
 attack2:{row:12,frames:8,fps:24,loop:false},attack3:{row:13,frames:8,fps:21,loop:false},
 attackThrust:{row:14,frames:8,fps:24,loop:false},attackSlam:{row:15,frames:8,fps:20,loop:false},
 attackSweep:{row:16,frames:8,fps:24,loop:false},attackDouble:{row:17,frames:8,fps:28,loop:false},
 idleShift:{row:18,frames:8,fps:5,loop:true},idleLook:{row:19,frames:8,fps:4,loop:true},
 idleAdjust:{row:20,frames:8,fps:5,loop:true},idleRest:{row:21,frames:8,fps:4,loop:true},
 stop:{row:22,frames:6,fps:32,loop:false},jumpStart:{row:23,frames:4,fps:58,loop:false},
 dashEnd:{row:24,frames:6,fps:38,loop:false},interact:{row:25,frames:8,fps:17,loop:false},
 pickup:{row:26,frames:8,fps:19,loop:false},mine:{row:27,frames:8,fps:14,loop:false},
 dig:{row:28,frames:8,fps:13,loop:false},gather:{row:29,frames:8,fps:16,loop:false},
 stanceShortSword:{row:30,frames:8,fps:6,loop:true},stanceSword:{row:31,frames:8,fps:6,loop:true},
 stanceGreatsword:{row:32,frames:8,fps:5,loop:true},stanceKatana:{row:33,frames:8,fps:6,loop:true},
 stanceScythe:{row:34,frames:8,fps:5,loop:true},stanceHammer:{row:35,frames:8,fps:5,loop:true},
 stanceSpear:{row:36,frames:8,fps:6,loop:true},stanceDaggers:{row:37,frames:8,fps:7,loop:true},
 stancePickaxe:{row:38,frames:8,fps:5,loop:true},stanceShovel:{row:39,frames:8,fps:5,loop:true},
 startWalk:{row:40,frames:4,fps:28,loop:false},startRun:{row:41,frames:4,fps:30,loop:false},
 turn:{row:42,frames:6,fps:34,loop:false},apex:{row:43,frames:4,fps:14,loop:true},
 hardLand:{row:44,frames:8,fps:27,loop:false},hurtHeavy:{row:45,frames:6,fps:21,loop:false},
 knockback:{row:46,frames:6,fps:19,loop:false},consume:{row:47,frames:8,fps:13,loop:false},
 open:{row:48,frames:8,fps:15,loop:false},activate:{row:49,frames:8,fps:14,loop:false},
 idleShoulder:{row:50,frames:8,fps:5,loop:true},
} as const;
export type AnimationName = keyof typeof ANIMATIONS;
export interface AnimationPreview {name:AnimationName;frame?:number;paused?:boolean;speed?:number;facing?:-1|1;weaponId?:WeaponId;showGrips?:boolean;normalPreview?:boolean;lightAngle?:number}
export const COMBAT_ANIMATIONS={attack1:0,attack2:1,attack3:2,attackThrust:3,attackSlam:4,attackSweep:5,attackDouble:6,parry:7,perfect:8} as const;
export const ENEMY_FRAMES = {slime:{width:64,height:48},wolf:{width:96,height:64},sentinel:{width:80,height:112},guardian:{width:192,height:240},thornling:{width:64,height:80},mistwolf:{width:96,height:64},elderbloom:{width:192,height:240}} as const;
export const ENEMY_ANIMATIONS = {
 idle:{row:0,frames:8,fps:7,loop:true},walk:{row:1,frames:8,fps:12,loop:true},
 telegraph:{row:2,frames:8,fps:12,loop:false},attack:{row:3,frames:8,fps:19,loop:false},
 stagger:{row:4,frames:6,fps:10,loop:true},hurt:{row:5,frames:4,fps:17,loop:false},
 death:{row:6,frames:8,fps:12,loop:false},phase:{row:7,frames:8,fps:10,loop:false},turn:{row:8,frames:6,fps:14,loop:false},
} as const;
export type EnemyAnimationName = keyof typeof ENEMY_ANIMATIONS;
export const WEAPON_FRAME = {width:96,height:96,pivot:{x:24,y:72}} as const;
export const ATTACK_HANDS:Record<string,[number,number][]>={
 attack1:[[44,34],[40,24],[42,19],[57,30],[59,46],[53,56],[49,53],[48,49]],
 attack2:[[49,49],[45,55],[40,58],[55,49],[58,32],[49,24],[44,37],[48,49]],
 attack3:[[45,49],[39,57],[37,59],[52,44],[55,22],[51,17],[49,38],[48,49]],
 attackThrust:[[37,47],[34,45],[36,44],[52,43],[59,41],[56,42],[50,47],[48,49]],
 attackSlam:[[44,24],[40,15],[38,12],[49,25],[57,46],[52,55],[48,52],[48,49]],
 attackSweep:[[36,35],[31,34],[34,35],[50,36],[59,40],[55,45],[50,48],[48,49]],
 attackDouble:[[40,36],[38,32],[42,34],[57,39],[43,44],[57,40],[47,46],[48,49]],
};

export const STANCE_ANIMATIONS:Record<WeaponCategory,AnimationName>={short_sword:'stanceShortSword',sword:'stanceSword',greatsword:'stanceGreatsword',katana:'stanceKatana',scythe:'stanceScythe',hammer:'stanceHammer',spear:'stanceSpear',daggers:'stanceDaggers',pickaxe:'stancePickaxe',shovel:'stanceShovel'};
export type PosePoint=[number,number];
export interface CharacterPose {
 body:PosePoint;head:PosePoint;kneeL:PosePoint;kneeR:PosePoint;footL:PosePoint;footR:PosePoint;
 armL:PosePoint;handL:PosePoint;armR:PosePoint;handR:PosePoint;cloth:number;hair:number;look:number;blink:boolean;
 pelvis:PosePoint;shoulderL:PosePoint;shoulderR:PosePoint;weaponAngle:number;twoHanded:boolean;torsoTurn:number;
}

export const WEAPON_GRIPS:Record<WeaponCategory,{angle:number;secondary:number;tip:number;twoHanded:boolean}>={
 short_sword:{angle:-.45,secondary:0,tip:45,twoHanded:false},sword:{angle:-.72,secondary:0,tip:65,twoHanded:false},
 greatsword:{angle:-1.85,secondary:-9,tip:70,twoHanded:true},katana:{angle:-.14,secondary:-8,tip:67,twoHanded:true},
 scythe:{angle:-1.12,secondary:19,tip:58,twoHanded:true},hammer:{angle:-1.15,secondary:16,tip:54,twoHanded:true},
 spear:{angle:-.12,secondary:24,tip:70,twoHanded:true},daggers:{angle:-.32,secondary:0,tip:37,twoHanded:false},
 pickaxe:{angle:-1.16,secondary:15,tip:56,twoHanded:true},shovel:{angle:.19,secondary:21,tip:67,twoHanded:true},
};
const idleCategory=(name:string):WeaponCategory|null=>(Object.entries(STANCE_ANIMATIONS).find(([,v])=>v===name)?.[0] as WeaponCategory)||null;
const curve=(values:number[],frame:number)=>values[Math.min(values.length-1,Math.max(0,frame))];
const pair=(points:PosePoint[],frame:number):PosePoint=>[...points[Math.min(points.length-1,frame)]];

/** Original articulated authoring rig. Coordinates, poses and grips are shared by export and runtime. */
export function characterPose(animation:string,frame:number,category?:WeaponCategory|null):CharacterPose {
 const f=Math.max(0,Math.min(7,Math.floor(frame))),c=Math.sin(f*Math.PI/4),cat=category||idleCategory(animation);
 const resting=animation==='idle'||animation.startsWith('idle')||animation.startsWith('stance');
 const breath=resting?curve([0,0,-1,-1,0,0,1,0],f):0;
 const p:CharacterPose={body:[31,31+breath],pelvis:[30,49+breath],head:[33,17+breath],shoulderL:[22,32+breath],shoulderR:[39,33+breath],
  kneeL:[24,62],kneeR:[39,62],footL:[20,76],footR:[43,76],armL:[17,43+breath],handL:[21,50+breath],armR:[44,42+breath],handR:[46,48+breath],
  cloth:Math.round(c*2),hair:Math.round(c),look:0,blink:resting&&f===7,weaponAngle:cat?WEAPON_GRIPS[cat].angle:-.65,twoHanded:false,torsoTurn:0};
 const shift=(x:number,y:number)=>{for(const key of ['body','pelvis','head','shoulderL','shoulderR','armL','armR','handL','handR']as const){p[key][0]+=x;p[key][1]+=y;}};
 const crouch=(amount:number)=>{shift(0,amount);p.kneeL[0]-=amount*.6;p.kneeR[0]+=amount*.6;};
 const stance=animation.startsWith('stance');
 if(stance&&cat){
  const configurations:Record<WeaponCategory,[number,number,number,number,PosePoint,PosePoint]>={
   short_sword:[2,0,18,45,[18,49],[48,43]],sword:[0,1,18,45,[19,47],[45,44]],greatsword:[-2,4,14,47,[29,46],[36,43]],
   katana:[-2,2,20,43,[27,48],[42,48]],scythe:[-1,2,16,47,[22,51],[41,45]],hammer:[-3,5,13,49,[30,47],[35,49]],
   spear:[-4,3,15,47,[46,45],[28,48]],daggers:[3,6,13,51,[16,43],[47,47]],pickaxe:[-1,2,17,46,[27,44],[38,49]],shovel:[-1,3,15,46,[46,48],[29,44]],
  };
  const [x,y,left,right,back,front]=configurations[cat];shift(x,y);p.footL=[left,76];p.footR=[right,76];p.kneeL=[left+6,63+y*.5];p.kneeR=[right-5,63+y*.5];p.handL=[...back];p.handR=[...front];p.handL[1]+=breath;p.handR[1]+=breath;p.torsoTurn=['spear','katana'].includes(cat)?2:-1;p.twoHanded=WEAPON_GRIPS[cat].twoHanded;
 }
 if(['walk','run','startWalk','startRun'].includes(animation)){
  const run=animation==='run'||animation==='startRun',start=animation.startsWith('start'),s=start?curve([.22,.48,.77,1],f):1;
  const stride=(start?Math.sin((f+1)*Math.PI/6):c)*(run?14:10)*s,lift=Math.max(0,-c)*(run?10:5);
  shift(run?5*s:1,-Math.round(Math.abs(c)*(run?2:1)));p.head[0]+=run?2:0;p.body[0]+=run?2:0;
  p.kneeL=[25+stride*.65,61-Math.max(0,c)*(run?9:3)];p.kneeR=[38-stride*.65,61-Math.max(0,-c)*(run?9:3)];
  p.footL=[24+stride,76-lift];p.footR=[39-stride,76-Math.max(0,c)*(run?10:5)];
  p.handL=[19-stride*.72,45+Math.abs(c)*3];p.armL=[20-stride*.3,37];p.handR=[45+stride*.6,45-Math.abs(c)*4];p.armR=[43+stride*.3,37];
  p.cloth=run?-10-Math.round(c*3):-3-Math.round(c*3);p.hair=run?-3:-1;p.look=1;p.weaponAngle=-.4+(run?-.12:.12)*c;
 }
 if(animation==='idleShift'){const q=curve([0,1,3,4,4,3,1,0],f);shift(-q,q*.35);p.kneeL[0]-=q;p.handL=[19-q,49];p.footR[0]-=q*.5;p.cloth+=q;}
 if(animation==='idleLook'){p.look=curve([0,1,2,2,0,-2,-2,0],f);p.head[0]+=p.look;p.head[1]-=f===2||f===3?1:0;p.blink=f===4;}
 if(animation==='idleAdjust'){const q=curve([0,3,7,10,10,7,3,0],f);p.handL=[20+q*1.5,49-q];p.handR=[45-q*.3,47-q*.4];p.head[0]+=q*.15;p.head[1]+=q*.3;p.armL=[17,40];p.weaponAngle=-.7-q*.03;}
 if(animation==='idleShoulder'){const q=curve([0,3,7,10,10,7,3,0],f);p.handL=[20+q*1.6,49-q*1.8];p.armL=[16,38-q*.3];p.shoulderR[1]-=q*.25;p.head[0]-=q*.2;p.head[1]+=q*.08;p.cloth=q*.2;}
 if(animation==='idleRest'){shift(-2,2);p.handL=[24,48];p.armL=[16,40];p.handR=[42,54];p.kneeL=[22,63];p.footL=[25,76];p.head[0]-=1;p.look=-1;p.weaponAngle=.35;}
 if(animation==='jumpStart'){const dip=curve([6,8,4,-1],f);crouch(dip);p.footL=[16,76];p.footR=[48,76];p.handL=[18,54];p.handR=[48,51];p.cloth=4;}
 if(animation==='jump'){shift(2,-3);p.kneeL=[23,57];p.footL=[28,68];p.kneeR=[44,58];p.footR=[43,74];p.handL=[17,32];p.armL=[16,39];p.handR=[47,29];p.armR=[45,37];p.cloth=6;p.hair=-2;p.weaponAngle=-1.15;}
 if(animation==='apex'){shift(2,-1);p.kneeL=[22,59];p.footL=[24,70];p.kneeR=[44,59];p.footR=[47,73];p.handL=[14,37];p.handR=[49,36];p.armL=[16,33];p.armR=[45,31];p.cloth=7;p.hair=-1;p.weaponAngle=-.75;}
 if(animation==='fall'){shift(1,0);p.kneeL=[22,60];p.footL=[20,76];p.kneeR=[43,59];p.footR=[47,73];p.handL=[13,42];p.handR=[51,41];p.armL=[15,35];p.armR=[46,34];p.cloth=8;p.hair=-1;p.weaponAngle=-.4;}
 if(animation==='land'||animation==='hardLand'){const hard=animation==='hardLand',dip=hard?curve([7,13,14,11,8,4,2,0],f):curve([8,10,4,0],f);crouch(dip);p.body[0]+=3;p.head[0]+=dip*.35;p.head[1]+=dip*.15;p.footL=[15,76];p.footR=[49,76];p.handL=[17,52+dip*.8];p.handR=[47,51+dip*.85];p.cloth=-dip*.45;p.weaponAngle=.28;}
 if(animation==='stop'||animation==='turn'){const q=curve([7,9,7,4,2,0],f);shift(-q*.45,q*.45);p.head[0]-=q*.5;p.footL=[12,76];p.footR=[50,76];p.kneeL=[20,65];p.kneeR=[43,61];p.handL=[17-q*.3,43];p.handR=[47,45];p.cloth=-q;p.hair=3;p.torsoTurn=animation==='turn'?curve([-3,-5,-2,3,2,0],f):0;p.weaponAngle=.08;}
 if(animation==='dash'){p.body=[41,40];p.pelvis=[29,53];p.head=[47,28];p.shoulderL=[32,40];p.shoulderR=[45,42];p.kneeL=[19,62];p.footL=[7,73];p.kneeR=[44,65];p.footR=[53,76];p.handL=[9,37];p.armL=[22,38];p.handR=[52,48];p.armR=[49,39];p.cloth=-16;p.hair=-5;p.look=1;p.weaponAngle=2.95;}
 if(animation==='dashEnd'){const q=curve([0,2,4,6,8,10],f);shift(6-q*.6,8-q*.8);p.head[0]+=4-q*.4;p.footL=[12+q*.8,76];p.footR=[51-q*.8,76];p.handL=[15+q*.4,44];p.handR=[50-q*.4,47];p.cloth=-12+q;p.hair=-3+q*.3;p.weaponAngle=1.7-q*.2;}
 if(['hurt','hurtHeavy','knockback'].includes(animation)){const q=curve([7,9,6,4,2,0],f)*(animation==='hurt'? .65:1);shift(-q,q*.3);p.head[0]-=3;p.head[1]-=2;p.handL=[12-q*.2,38];p.handR=[48-q,30];p.armL=[16,35];p.armR=[40,39];p.cloth=q*.6;p.blink=true;p.weaponAngle=-1.25;if(animation==='knockback'){p.kneeR=[39,57];p.footR=[47,66];p.footL=[17,73];}}
 if(animation==='parry'||animation==='perfect'){const q=curve([0,3,5,3,1,0],f);shift(-2,q*.4);p.footL=[15,76];p.footR=[47,76];p.handR=[45+q*.2,31];p.handL=[36,39];p.armL=[25,43];p.armR=[43,42];p.weaponAngle=-1.24;p.twoHanded=!!cat&&WEAPON_GRIPS[cat].twoHanded;if(animation==='perfect'){p.head[0]+=1;p.body[1]-=2;p.weaponAngle=-1.47;p.cloth=-5;}}
 if(animation.startsWith('attack')){
  const heavy=cat==='greatsword'||cat==='hammer',long=cat==='spear'||cat==='scythe',dx=curve(heavy?[-3,-5,-5,5,8,6,3,0]:[-1,-3,-3,4,6,4,2,0],f),dy=curve([1,2,3,-2,4,5,2,0],f);
  shift(dx,dy);p.pelvis[0]-=dx*.3;p.head[0]+=f>2&&f<6?2:-1;p.torsoTurn=curve([-2,-4,-5,4,5,3,1,0],f);p.shoulderL[0]+=p.torsoTurn;p.shoulderR[0]-=p.torsoTurn*.3;
  p.footL=[heavy?12:16,76];p.footR=[heavy?51:49,76];p.kneeL=[21+dx*.4,64+dy*.3];p.kneeR=[43+dx*.5,62+dy*.3];p.cloth=curve([-1,-4,-7,-11,1,7,4,0],f);p.hair=f>2&&f<6?-3:0;
  const hands:Record<string,PosePoint[]>={attack1:[[41,34],[35,26],[36,22],[52,31],[54,46],[49,54],[46,50],[45,46]],attack2:[[45,48],[42,54],[35,55],[50,49],[54,34],[49,25],[46,40],[45,46]],attack3:[[43,47],[36,55],[32,58],[48,44],[53,22],[47,18],[46,37],[45,46]],attackSlam:[[40,28],[37,20],[35,17],[47,29],[52,50],[48,58],[44,53],[43,46]],attackSweep:[[34,34],[29,35],[31,35],[47,36],[55,43],[49,51],[44,49],[43,46]],attackThrust:[[33,45],[29,44],[28,43],[45,42],[52,40],[48,41],[40,45],[43,46]],attackDouble:[[39,36],[35,33],[39,34],[51,39],[40,44],[52,38],[45,46],[43,46]]};
  p.handR=pair(hands[animation]||hands.attack1,f);p.handL=[22-dx*.6,43-dy*.3];p.armL=[17-dx*.3,38];
  const angles:Record<string,number[]>={attack1:[-.4,-1.55,-2.15,-1.15,.3,1.25,.4,-.72],attack2:[.6,1.4,1.9,.7,-.5,-1.4,-.9,-.72],attack3:[.8,1.65,2,1,-.85,-1.8,-1,-.72],attackThrust:[-.18,-.08,0,-.04,-.03,-.08,-.1,-.12],attackSlam:[-1.05,-1.85,-2.25,-1.3,.35,.8,.05,-1.1],attackSweep:[-1.4,-2.5,-2.8,-1,.7,1.5,.2,-1.12],attackDouble:[-.5,-1.3,-1.55,.35,-.95,.5,-.1,-.32]};
  p.weaponAngle=curve(angles[animation]||angles.attack1,f);p.twoHanded=!!cat&&WEAPON_GRIPS[cat].twoHanded;
  if(cat==='katana'){p.torsoTurn+=2;p.head[0]+=1;p.handR[1]-=2;p.weaponAngle*=.8;}
  if(heavy){p.body[1]+=f<3?-2:3;p.pelvis[1]+=2;}
  if(long){p.handR[0]-=5;p.head[0]+=2;}
  if(cat==='daggers'){p.handL=pair([[20,45],[20,42],[26,37],[46,43],[25,41],[47,40],[25,46],[21,47]],f);p.body[1]+=3;p.footL[0]-=2;}
 }
 if(['interact','pickup','gather','mine','dig','consume','open','activate'].includes(animation)){
  p.look=1;
  if(animation==='interact'||animation==='activate'){const q=curve([0,4,10,13,14,10,4,0],f);p.handR=[46+q*.35,48-q];p.handL=animation==='activate'?[21+q,48-q*.7]:[22,49];p.head[0]+=1;p.weaponAngle=.65;}
  if(animation==='pickup'||animation==='gather'||animation==='open'){const q=curve([0,3,8,12,12,8,3,0],f);crouch(q);p.head[0]+=q*.45;p.head[1]+=q*.2;p.body[0]+=q*.15;p.handR=[48,48+q*1.6];p.handL=animation==='open'?[31,49+q*1.5]:[24,56];p.footL=[16,76];p.footR=[48,76];p.cloth=-q*.3;p.weaponAngle=.8;}
  if(animation==='consume'){const q=curve([0,3,7,11,11,8,4,0],f);p.handR=[46-q*.55,48-q*2.2];p.armR=[46,40-q*.35];p.head[0]-=q*.12;p.head[1]-=q*.1;p.blink=f===4;p.weaponAngle=1.4;}
  if(animation==='mine'){p.handR=pair([[39,36],[37,23],[34,18],[45,29],[51,50],[48,58],[43,50],[43,46]],f);p.weaponAngle=curve([-1,-1.8,-2.2,-1.3,.3,.75,-.2,-1],f);shift(f>2&&f<6?4:-2,f<3?-2:4);p.footL=[15,76];p.footR=[49,76];p.twoHanded=true;p.cloth=f<3?-3:5;}
  if(animation==='dig'){const q=curve([0,2,4,8,11,9,4,0],f);crouch(q);p.head[0]+=q*.3;p.handR=pair([[29,44],[33,45],[38,48],[37,56],[30,59],[25,53],[28,47],[29,44]],f);p.weaponAngle=curve([.2,.3,.5,.63,.4,-.1,-.3,.2],f);p.footL=[15,76];p.footR=[49,76];p.twoHanded=true;}
 }
 if(animation==='death'){const q=curve([0,.15,.3,.55,.8,1,1,1],f);p.body=[31+q*11,31+q*33];p.pelvis=[30-q*8,49+q*19];p.head=[33+q*17,17+q*49];p.shoulderL=[23+q*11,33+q*31];p.shoulderR=[39+q*5,33+q*31];p.kneeL=[18,68];p.footL=[9,76];p.kneeR=[32,70];p.footR=[42,77];p.handL=[22,49+q*24];p.handR=[49,47+q*27];p.cloth=6;p.hair=3;p.blink=f>1;p.weaponAngle=.65;}
 // Airborne holds still articulate the trailing foot, wrists, hair and cloth over time.
 if(animation==='jump'){p.footL[1]+=f;p.footR[0]-=f;p.handR[1]+=f;p.handL[0]-=Math.floor(f/2);p.cloth-=f;p.hair+=f*.5;}
 if(animation==='apex'){const drift=curve([0,1,2,1],f);p.head[1]+=drift;p.footL[0]-=drift;p.handR[1]+=drift;p.cloth+=drift;p.hair-=drift;}
 if(animation==='fall'){p.kneeR[1]+=f;p.footR[1]+=Math.floor(f/2);p.handL[1]+=f;p.handR[0]-=Math.floor(f/2);p.cloth+=curve([0,2,0,-1],f);p.hair=curve([-1,-2,-1,0],f);}
 if(animation==='dash'){const drive=curve([0,2,3,2,1,0],f);p.head[0]+=drive;p.body[0]+=drive;p.shoulderR[0]+=drive;p.handR[0]+=drive;p.footL[1]-=drive;p.kneeR[1]-=drive;p.cloth-=drive;p.hair-=drive*.5;}
 if(animation==='death'){p.armL=[(p.shoulderL[0]+p.handL[0])/2-2,(p.shoulderL[1]+p.handL[1])/2+2];p.armR=[(p.shoulderR[0]+p.handR[0])/2+2,(p.shoulderR[1]+p.handR[1])/2];}
 // Secondary hands are solved on the actual shaft, then elbows use a two-segment IK bend.
 const gripCat=animation==='mine'?'pickaxe':animation==='dig'?'shovel':cat;
 if(p.twoHanded&&gripCat){const distance=WEAPON_GRIPS[gripCat].secondary;p.handL=[p.handR[0]+2+Math.cos(p.weaponAngle)*distance,p.handR[1]+Math.sin(p.weaponAngle)*distance];}
 const elbow=(shoulder:PosePoint,hand:PosePoint,sign:number):PosePoint=>{
  const dx=hand[0]-shoulder[0],dy=hand[1]-shoulder[1],distance=Math.max(1,Math.hypot(dx,dy));
  const bend=Math.min(5,Math.sqrt(Math.max(2,11*11-distance*distance/4)));
  return [(shoulder[0]+hand[0])/2-dy/distance*bend*sign,(shoulder[1]+hand[1])/2+dx/distance*bend*sign];
 };
 if(stance||p.twoHanded||animation.startsWith('attack')){p.armL=elbow(p.shoulderL,p.handL,1);p.armR=elbow(p.shoulderR,p.handR,-1);}
 for(const key of ['body','pelvis','head','shoulderL','shoulderR','kneeL','kneeR','footL','footR','armL','armR','handL','handR']as const)p[key]=p[key].map(v=>Math.round(v))as PosePoint;
 return p;
}

/** Primary center includes the glove's two-pixel thumb offset. Facing is applied once by the caller. */
export function handAttachment(animation:string,frame:number,back=false,category?:WeaponCategory|null):{x:number;y:number}{
 const pose=characterPose(animation,frame,category),hand=back?pose.handL:pose.handR;
 return {x:hand[0]-32+(back?0:2),y:hand[1]-80};
}
