import { DEFAULT_SETTINGS, type ClientSettings } from '../settings.js';
import { deriveGraphicsBudget, propVisible, persistentSceneryVisible } from './graphics-budget.js';
import { sampleWind, windResponse } from './wind.js';
import Phaser from 'phaser';

import type { RegionDef, RegionId, PlayerState, EnvironmentState } from '../../../shared/types.js';

import { REGIONS, ELYRA_POINTS } from '../../../shared/world.js';



export const LABEL_STYLE:Phaser.Types.GameObjects.Text.TextStyle={fontFamily:'"Alegreya Sans", sans-serif',fontSize:'13px',color:'#d0d4b9',stroke:'#1a3039',strokeThickness:3};

type DisplayObject=Phaser.GameObjects.GameObject;

function random(seed:number) { return ()=>{ seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)/4294967296; }; }



/** Region scenery is built once on transition. Dynamic actors never rebuild the map. */

export class Landscape {

  readonly objects:DisplayObject[]=[];

  readonly prompts:{x:number;y:number;label:Phaser.GameObjects.Text;kind:'portal'|'npc'|'secret'}[]=[];

  readonly lights:{x:number;y:number;warm:boolean}[]=[];

  readonly ambient:Phaser.GameObjects.Graphics;

  readonly phaseVeil:Phaser.GameObjects.Graphics;

  wall?:Phaser.GameObjects.Graphics;

  readonly def:RegionDef;

  private settings:ClientSettings={...DEFAULT_SETTINGS};
  private nextEnvironment=0;
  private motion!:Phaser.GameObjects.Graphics;
  private props:{image:Phaser.GameObjects.Image;x:number;xFactor:number;yFactor:number;sx:number;sy:number;alpha:number}[]=[];
  private rng:()=>number;

  private npcs:Phaser.GameObjects.Image[]=[];

  private cachedTextures:string[]=[];

  private elyraFlower?:Phaser.GameObjects.Image;

  private totemLights=new Map<string,Phaser.GameObjects.Image>();

  private secretVeil?:Phaser.GameObjects.Image;



  constructor(private scene:Phaser.Scene,readonly region:RegionId) {

    this.def=REGIONS[region];this.rng=random(region.split('').reduce((a,c)=>a+c.charCodeAt(0),711));

    this.sky(); this.terrain(); this.scenery(); this.paths();

    this.cacheStaticGeometry();

    this.ambient=this.graphics(42);this.phaseVeil=this.graphics(2);this.motion=this.graphics(8);
    this.props=this.objects.filter((o):o is Phaser.GameObjects.Image=>o instanceof Phaser.GameObjects.Image).map(image=>({image,x:image.x,xFactor:image.scrollFactorX,yFactor:image.scrollFactorY,sx:image.scaleX,sy:image.scaleY,alpha:image.alpha}));

  }

  configure(settings:ClientSettings){this.settings={...settings};this.nextEnvironment=0;for(const prop of this.props){prop.image.setScrollFactor(settings.parallax?prop.xFactor:prop.xFactor===0?0:1,settings.parallax?prop.yFactor:prop.yFactor===0?0:1);}}
  private cacheStaticGeometry(){

    // Rasterize costly static pixel geometry once. Dynamic lighting, secret wall and actors stay live.

    for(const object of [...this.objects]){

      if(!(object instanceof Phaser.GameObjects.Graphics)||object===this.wall||object.commandBuffer.length<400)continue;

      const key=`landscape-${this.region}-${this.cachedTextures.length}`;

      const sky=object.depth===-30;

      object.generateTexture(key,sky?2400:this.def.width,sky?1200:960);

      this.scene.textures.get(key).setFilter(Phaser.Textures.FilterMode.NEAREST);

      const image=this.scene.add.image(0,0,key).setOrigin(0).setDepth(object.depth).setScrollFactor(object.scrollFactorX,object.scrollFactorY);

      this.objects[this.objects.indexOf(object)]=image;this.cachedTextures.push(key);object.destroy();

    }

  }

  private own<T extends DisplayObject>(obj:T):T {this.objects.push(obj);return obj;}

  private graphics(depth:number) { return this.own(this.scene.add.graphics().setDepth(depth)); }

  private image(x:number,y:number,key:string,depth=7,scale=1) {return this.own(this.scene.add.image(x,y,key).setOrigin(.5,1).setScale(scale).setDepth(depth));}

  private text(x:number,y:number,text:string,depth=25,style:Partial<Phaser.Types.GameObjects.Text.TextStyle>={}) {

    return this.own(this.scene.add.text(x,y,text,{...LABEL_STYLE,...style}).setOrigin(.5).setDepth(depth));

  }

  private sky() {

    const {scene,def,region}=this;

    const sky=this.graphics(-30).setScrollFactor(0);

    const top=Phaser.Display.Color.IntegerToColor(def.palette.sky);

    const bottom=Phaser.Display.Color.IntegerToColor(region==='cave'?0x273c46:region==='elyra'?0x6d9986:0x546d66);

    for(let y=0;y<1200;y+=8) {

      const c=Phaser.Display.Color.Interpolate.ColorWithColor(top,bottom,1200,y);

      sky.fillStyle(Phaser.Display.Color.GetColor(c.r,c.g,c.b),1).fillRect(0,y,2400,8);

    }

    if(region==='cave'){

      const cave=this.graphics(-20);

      cave.fillStyle(0x192c38,1);

      for(let i=0;i<30;i++){const x=i*62;const height=70+this.rng()*220;cave.fillTriangle(x,0,x+80,0,x+28,height);}

      cave.fillStyle(0x243a46,.5);

      for(let i=0;i<15;i++){const x=i*130,height=90+this.rng()*200;cave.fillTriangle(x,540,x+120,540,x+58,540-height);}

      return;

    }

    const moon=this.graphics(-27).setScrollFactor(.12);

    moon.fillStyle(0xcbd4af,.025).fillCircle(1120,128,96).fillCircle(1120,128,67);

    moon.fillStyle(0xcbd4af,.15).fillCircle(1120,128,32);

    moon.fillStyle(0xd3d7bb,.64).fillCircle(1120,128,23);

    moon.fillStyle(0x637d79,.35).fillRect(1101,134,10,7).fillRect(1121,117,7,6);

    for(let i=0;i<40;i++)moon.fillStyle(0xc4cdb0,.13+this.rng()*.2).fillRect(this.rng()*2100,40+this.rng()*240,2,2);

    for(let l=0;l<3;l++) {

      const mountain=this.graphics(-25+l).setScrollFactor(.12+l*.1);

      const palette=[0x344d54,0x314e53,0x284a4c];

      mountain.fillStyle(palette[l],.65+l*.1);

      const points:Phaser.Types.Math.Vector2Like[]=[{x:-500,y:600}];

      for(let x=-500;x<2500;x+=90)points.push({x,y:210+l*54+this.rng()*100});

      points.push({x:2600,y:720}); mountain.fillPoints(points,true);

      if(l===0){mountain.lineStyle(3,0x6d8780,.19);mountain.strokePoints(points.slice(1,-1),false);}

    }

    for(let i=0;i<(region==='elyra'?22:25);i++) {

      const x=i*(region==='elyra'?180:100)-100,y=430+(i%4)*12;

      this.image(x,y,region==='elyra'?'elyra-tree':i%3?'pine':'tree',-10,.55+this.rng()*.55).setTint(0x487467).setAlpha(region==='elyra'?.17:.38).setScrollFactor(.52);

    }

    const fog=this.graphics(-8).setScrollFactor(.45);

    for(let i=0;i<10;i++)fog.fillStyle(0xa4b89b,.015).fillRect(-200,380+i*9,2600,12);

    void scene;

  }

  private terrain() {

    const {def,region}=this,g=this.graphics(4);

    g.fillStyle(def.palette.ground,1).fillRect(0,540,def.width,420);

    g.fillStyle(region==='cave'?0x43545a:region==='ruins'||region==='arena'?0x65716a:0x738768).fillRect(0,540,def.width,5);

    g.fillStyle(0x1d3034,.75).fillRect(0,563,def.width,397);

    g.fillStyle(0x53645a,.5).fillRect(0,548,def.width,3);

    // Pebbles, earth strata and hand-spaced grass tufts give the ground a tile-like grain.

    for(let i=0;i<Math.ceil(def.width*.325);i++) {

      const x=Math.floor(this.rng()*def.width/3)*3,y=548+Math.floor(this.rng()*405/3)*3;

      g.fillStyle(i%3?0x546053:0x889078,.13+this.rng()*.2).fillRect(x,y,3+Math.floor(this.rng()*4)*3,2+Math.floor(this.rng()*3)*2);

    }

    for(let i=0;i<Math.ceil(def.width*.12);i++) {

      const x=Math.floor(this.rng()*def.width),h=3+this.rng()*6;

      g.fillStyle(i%3?0x81976d:0x4b7253,.8).fillRect(x,540-h,2,h);

      if(region==='cave')g.fillStyle(0x223641,1).fillRect(x,533,4,7);

    }

    for(const p of def.platforms){

      const stone=region==='elyra'||region==='ruins'||region==='arena'||region==='cave';

      if(stone) {

        g.fillStyle(0x263e46).fillRect(p.x,p.y,p.w,p.h+8);

        g.fillStyle(0x7c8c80).fillRect(p.x,p.y,p.w,4);g.fillStyle(0x536963).fillRect(p.x+2,p.y+4,p.w-4,p.h-3);

        for(let x=p.x+24;x<p.x+p.w;x+=30)g.fillStyle(0x2d464b).fillRect(x,p.y+3,2,p.h-2);

        for(let x=p.x+8;x<p.x+p.w-4;x+=16)g.fillStyle(0x677d5d,.8).fillRect(x,p.y-3,7,3);

        if(region==='ruins'||region==='arena'){

          g.fillStyle(0x53635e).fillRect(p.x+12,p.y+p.h,12,540-p.y-p.h);g.fillRect(p.x+p.w-26,p.y+p.h,12,540-p.y-p.h);

          g.fillStyle(0x87937e,.35).fillRect(p.x+12,p.y+p.h,3,540-p.y-p.h);

        } else {g.fillStyle(0x314b51).fillTriangle(p.x+20,p.y+p.h,p.x+p.w-20,p.y+p.h,p.x+p.w/2,p.y+42);}

      } else {

        g.fillStyle(0x34443c).fillRect(p.x+12,p.y+p.h,7,540-p.y);g.fillRect(p.x+p.w-20,p.y+p.h,7,540-p.y);

        g.fillStyle(0x8e8f68).fillRect(p.x,p.y,p.w,5);g.fillStyle(0x655d45).fillRect(p.x+2,p.y+5,p.w-4,p.h-5);

        for(let x=p.x+8;x<p.x+p.w;x+=17)g.fillStyle(0x35433c).fillRect(x,p.y+6,2,p.h-6);

        g.lineStyle(3,0x526047);g.lineBetween(p.x+17,p.y+20,p.x+p.w-17,537);

        for(let i=0;i<7;i++)g.fillStyle(0x697c53,.9).fillRect(p.x+this.rng()*p.w,p.y-3,9,3);

      }

    }

  }

  private scenery() {

    if(this.region==='village')this.village();

    if(this.region==='forest')this.forest();

    if(this.region==='ruins')this.ruins();

    if(this.region==='arena')this.arena();

    if(this.region==='cave')this.cave();

    if(this.region==='elyra')this.elyra();

    if(this.region!=='cave'&&this.region!=='elyra') {

      for(let i=0;i<24;i++) {

        const x=30+this.rng()*1540;

        if(i%3===0)this.image(x,543,'rock',7,.35+this.rng()*.35).setTint(0x9ca889);

        else this.image(x,542,'bush',6,.65+this.rng()*.6).setAlpha(.85);

      }

    }

  }

  private tree(x:number,y:number,scale=1,front=false) {

    this.image(x,y,this.rng()>.2?'tree':'pine',front?24:0,scale).setTint(front?0x628a70:0x94a88a);

  }

  private lantern(x:number,y=542) {

    this.image(x,y,'lantern',8);this.lights.push({x:x+9,y:y-54,warm:true});

    const glow=this.graphics(6);glow.fillStyle(0xf1ba69,.04).fillCircle(x+9,y-54,42).fillCircle(x+9,y-54,28);glow.fillStyle(0xffcb83,.05).fillCircle(x+9,y-54,16);

  }

  private village() {

    [30,155,319,790,1130,1440,1570].forEach((x,i)=>this.tree(x,543,.88+i%3*.17));

    this.image(596,540,'house',2,1.18);this.image(1180,422,'house',1,.72).setTint(0xb2bba5);

    const g=this.graphics(3);

    // Low dry-stone wall and a cloth-roofed guard station frame the village square.

    for(let i=0;i<17;i++){const x=729+i*17;g.fillStyle(i%2?0x526358:0x697866).fillRect(x,510+(i%3)*3,16,27);g.fillStyle(0x87927a).fillRect(x,508+(i%3)*3,16,3);}

    g.fillStyle(0x576452).fillRect(866,433,8,103).fillRect(975,433,8,103);

    g.fillStyle(0xb3a580).fillRect(861,430,127,7);g.fillStyle(0x283f40).fillRect(858,427,132,4);

    g.fillStyle(0x4d7170).fillTriangle(854,429,921,393,994,429);g.fillStyle(0x789286).fillTriangle(855,429,921,393,921,429);

    g.fillStyle(0xb7ab79).fillRect(914,428,15,38);g.fillStyle(0x6b8880).fillRect(918,434,7,15);g.fillTriangle(914,466,929,466,921,473);

    g.fillStyle(0x866e50).fillRect(674,519,22,20);g.fillStyle(0xac9770).fillRect(673,518,24,3);g.fillStyle(0x414e46).fillRect(675,525,20,2);

    g.fillStyle(0x2e4647).fillRect(630,524,27,13);g.fillStyle(0x819185).fillRect(624,519,38,5);g.fillRect(631,514,24,5);

    this.image(734,540,'fire',8,.8);this.lights.push({x:734,y:525,warm:true});

    [194,450,780,1022,1382].forEach(x=>this.lantern(x));

    this.text(590,441,'OFICINA DO VALE',6,{fontSize:'8px',color:'#e3c791'});

    // Both ends fasten to visible grounded posts; the rope follows a sagging parabola.

    const flags=this.graphics(3);

    for(const x of [740,880]){flags.fillStyle(0x354538).fillRect(x-4,383,8,157);flags.fillStyle(0xab9465).fillRect(x-2,384,2,154);flags.fillStyle(0xd4bb82).fillRect(x-5,379,10,5);}

    const sag=(x:number)=>385+18*(1-((x-810)/70)**2);

    flags.lineStyle(1,0xc7ba92,.85);for(let x=740;x<880;x+=5)flags.lineBetween(x,sag(x),x+5,sag(x+5));

    for(let i=0;i<6;i++){const x=749+i*22,y=sag(x);flags.fillStyle(i%2?0xab8860:0x5e9084);flags.fillTriangle(x,y,x+12,sag(x+12),x+7,y+19);flags.lineStyle(1,0xdfc690,.7).lineBetween(x,y,x+12,sag(x+12));}

    this.image(408,540,'well',6);this.image(530,540,'barrel',7);this.image(686,540,'crate',7);this.image(700,496,'flowers',7);this.image(676,540,'rack',6,.8);

  }

  private forest() {

    for(let i=0;i<17;i++)this.tree(i*108+(i%2?27:0),544,.82+this.rng()*.5);

    for(let i=0;i<8;i++)this.image(i*212+60,542,'bush',7,1.1);

    this.tree(1530,545,1.6,true);this.tree(8,544,1.6,true);

    const g=this.graphics(8);

    for(let i=0;i<12;i++){const x=150+this.rng()*1370;g.fillStyle(0x7a8660).fillRect(x,529,3,11);g.fillStyle(0xb7b48c).fillRect(x-3,529,9,3);g.fillStyle(0x9a6b57).fillRect(x-2,526,7,4);}

    this.lantern(108);

    for(const x of [210,524,942,1330]){this.image(x,541,'mushrooms',8);this.image(x+62,541,'flowers',8);}

    this.image(760,540,'log',7);this.image(1150,540,'log',7).setFlipX(true);

    // Ground kit uses its own deterministic stream: existing trees, platforms,
    // interactives and later scenery keep exactly the same random sequence.
    const detail=random(this.region.split('').reduce((seed,c)=>seed+c.charCodeAt(0),711)+41);
    for(let i=0;i<17;i++){
      const x=i*108+(i%2?27:0);
      this.image(x,544,'forest-roots',5).setTint(0x94a88a).setFlipX(i%2===1);
    }
    for(const x of [8,1530])this.image(x,544,'forest-roots',5,1.5).setTint(0x628a70);
    for(let i=0;i<20;i++){
      const x=55+i*83+Math.floor(detail()*31);
      // Leave portal approaches and the harvestable ore's outline open.
      if(x<130||x>this.def.width-100||Math.abs(x-870)<67)continue;
      this.image(x,544,'forest-litter',5).setFlipX(i%2===0);
      // Uniform nearest-neighbor scaling only; never squash a sprite's aspect.
      if(i%3!==1)this.image(x+14,542,'forest-ferns',3,i%2?.75:1).setFlipX(i%2===1);
      if(i%3===1)this.image(x-16,543,'forest-moss-stone',6,i%2?.75:1).setFlipX(i%2===0);
    }

  }

  private pillar(g:Phaser.GameObjects.Graphics,x:number,y:number,h:number) {

    g.fillStyle(0x243b43).fillRect(x-20,y-h,42,h);

    g.fillStyle(0x647675).fillRect(x-16,y-h,32,h);g.fillStyle(0x8a9386).fillRect(x-16,y-h,7,h);

    g.fillStyle(0x435b60).fillRect(x+8,y-h,7,h);

    g.fillStyle(0x95a08e).fillRect(x-24,y-h,48,9);g.fillStyle(0x3c565b).fillRect(x-21,y-h+9,42,5);

    g.fillStyle(0x728573).fillRect(x-23,y-12,47,12);

    for(let i=25;i<h;i+=30)g.fillStyle(0x364f53).fillRect(x-15,y-h+i,30,2);

    g.fillStyle(0x71835f).fillRect(x-20,y-h-4,13,4).fillRect(x-25,y-h+1,7,10);

  }

  private ruins() {

    const g=this.graphics(-1);

    [250,580,1110,1470].forEach((x,i)=>this.pillar(g,x,540,150+(i%3)*55));

    g.fillStyle(0x667775).fillRect(229,321,370,13);g.fillStyle(0x8d9987).fillRect(224,316,380,6);

    g.fillStyle(0x30464d).fillRect(619,403,290,126);g.fillStyle(0x4b6162).fillRect(625,399,278,7);

    for(let x=627;x<900;x+=26){g.fillStyle(0x72827a,.35).fillRect(x,414,22,13);g.fillRect(x+10,447,22,13);}

    for(let i=0;i<10;i++){const x=170+i*140;this.image(x,544,'rock',5,.7+this.rng()*.5);}

    this.tree(74,544,1.1);this.tree(1560,544,1.2);

    this.lantern(172);this.lantern(697);this.lantern(1173);

    this.text(781,357,'◇',4,{fontSize:'27px',color:'#aecab4'});

    g.lineStyle(2,0x90b19c,.45);g.strokeRect(766,338,30,34);

    this.image(328,540,'statue',3);this.image(1225,540,'statue',3).setFlipX(true);this.image(692,540,'flowers',7);

  }

  private arena() {

    const g=this.graphics(-1);

    this.pillar(g,234,540,245);this.pillar(g,1366,540,245);

    this.pillar(g,496,540,153);this.pillar(g,1104,540,153);

    g.lineStyle(12,0x697777,.6);g.beginPath();g.arc(800,418,290,Math.PI,Math.PI*2);g.strokePath();

    g.lineStyle(3,0xb7b593,.4);g.beginPath();g.arc(800,418,302,Math.PI,Math.PI*2);g.strokePath();

    g.fillStyle(0x839282,.5);for(let i=0;i<10;i++){const a=Math.PI+i*Math.PI/9;const x=800+Math.cos(a)*302,y=418+Math.sin(a)*302;g.fillRect(x-3,y-3,6,6);}

    const rings=this.graphics(5);rings.lineStyle(2,0xc3b67f,.3);rings.strokeEllipse(800,542,810,40);rings.strokeEllipse(800,542,530,25);

    for(let x=400;x<1230;x+=110){rings.fillStyle(0xb4a97c,.4).fillRect(x,548,5,4);}

    this.lantern(288);this.lantern(1304);

    this.tree(19,540,1.4);this.tree(1580,540,1.3);

    this.image(354,540,'statue',3);this.image(1246,540,'statue',3).setFlipX(true);

  }

  private cave() {

    // Solid ceiling continues above the camera's upper travel limit.

    this.graphics(1).fillStyle(0x293f4c).fillRect(0,-400,1600,400);

    const g=this.graphics(1);

    for(let i=0;i<20;i++){

      const x=i*84,height=22+this.rng()*115;

      g.fillStyle(i%2?0x334b57:0x293f4c);g.fillTriangle(x,0,x+85,0,x+34,height);g.fillStyle(0x506273,.32);g.fillTriangle(x+9,0,x+27,0,x+34,height-7);

    }

    for(let i=0;i<19;i++)this.image(80+i*86,542,'rock',1,.55+this.rng()*.55).setTint(0x8099a5);

    for(const x of [420,654,954,1290]) {

      g.fillStyle(0x467688,.75).fillTriangle(x,540,x+10,500,x+22,540);g.fillStyle(0x8fc0bd,.75).fillTriangle(x+8,539,x+10,501,x+16,537);

      g.fillStyle(0x527788,.75).fillTriangle(x+18,540,x+31,518,x+32,540);

      this.lights.push({x:x+14,y:521,warm:false});

    }

    // The altar is real scenery. A separate foreground wall conceals it until crossed.

    g.fillStyle(0x728c87).fillRect(112,517,66,22);g.fillStyle(0x9bb0a1).fillRect(106,511,78,7);g.fillStyle(0x456369).fillRect(121,526,47,4);

    g.fillStyle(0xc4b885).fillRect(138,493,14,3).fillRect(135,496,3,9).fillRect(152,496,3,9).fillRect(138,505,14,3);

    g.fillStyle(0xe9d9a6).fillRect(138,493,9,2);g.fillStyle(0xc3ccaa,.05).fillCircle(145,504,44);

    this.wall=this.graphics(26);

    this.wall.fillStyle(0x1c303d).fillRect(0,0,321,540);

    this.wall.fillStyle(0x2b414d).fillRect(14,120,300,420);

    for(let i=0;i<50;i++){const x=this.rng()*290,y=this.rng()*500;this.wall.fillStyle(i%2?0x39505b:0x243844,.6).fillRect(x,y,22+this.rng()*60,8+this.rng()*23);}

    this.wall.fillStyle(0x3e545d).fillRect(301,202,18,338);this.wall.fillStyle(0x1c303d).fillRect(317,0,10,540);

    this.wall.fillStyle(0x142833).fillRect(310,471,3,51);this.wall.fillStyle(0x405459,.45).fillRect(305,450,3,49);

    const label=this.text(145,476,'[ E ]',27,{color:'#ead7a1'}).setAlpha(0);

    this.prompts.push({x:145,y:540,label,kind:'secret'});

    this.image(620,540,'rack',7);this.text(620,428,'ARSENAL LUNAR',9,{fontSize:'12px',color:'#bdddd1'});

    const rackLabel=this.text(620,451,'E  EXAMINAR ARMAS',28,{backgroundColor:'#243f46',padding:{x:5,y:4}}).setAlpha(0);this.prompts.push({x:620,y:540,label:rackLabel,kind:'secret'});

    for(const x of [385,795,1050,1360])this.image(x,540,'crystal',3).setAlpha(.9);

  }

  private elyra() {

    const {width}=this.def;

    // A continuous moss tile band anchors the same collision plane used by the server.

    for(let x=0;x<width;x+=128)this.own(this.scene.add.image(x,540,'elyra-tile').setOrigin(0).setDepth(5));

    for(let i=0;i<16;i++){

      const x=100+i*233;

      this.image(x,542,'elyra-tree',i%4===0?-2:0,.88+this.rng()*.24);

      if(i%3===0)this.image(x+55,541,'elyra-pool',6,.85);

      this.image(x+123,542,'elyra-fern',7,.65+this.rng()*.25);

    }

    for(const platform of this.def.platforms){

      const branch=this.graphics(0),middle=platform.x+platform.w/2;

      branch.lineStyle(12,0x405e50).lineBetween(middle,platform.y+25,middle+74,540);

      branch.lineStyle(3,0x9ba98a).lineBetween(middle-3,platform.y+25,middle+71,540);

      branch.lineStyle(3,0x698466).lineBetween(middle+22,platform.y+105,platform.x+8,platform.y+22);

      this.image(platform.x+24,platform.y,'elyra-fern',7,.5);

    }

    const arch=ELYRA_POINTS.ruinedArch;

    this.image(arch.x,arch.y,'elyra-arch',1,1.1);

    this.text(arch.x,arch.y-308,'ARCO DAS RAÍZES',3,{fontSize:'10px',color:'#c6d6af'});

    this.image(ELYRA_POINTS.warden.x-87,540,'elyra-pool',5,.8);

    this.lantern(ELYRA_POINTS.warden.x+92);

    for(const totem of ELYRA_POINTS.totems){

      const view=this.image(totem.x,totem.y,'elyra-totem',7,.72);this.totemLights.set(totem.id,view);

      const label=this.text(totem.x,totem.y-122,'E  OUVIR O TOTEM',28,{fontSize:'11px',backgroundColor:'#233f3d',padding:{x:5,y:4}}).setAlpha(0);

      this.prompts.push({x:totem.x,y:totem.y,label,kind:'secret'});

    }

    const flower=ELYRA_POINTS.flower;

    this.elyraFlower=this.image(flower.x,flower.y,'elyra-flower',8);

    const flowerLabel=this.text(flower.x,flower.y-83,'E  FLOR DE NÉVOA',28,{fontSize:'11px',backgroundColor:'#233f3d',padding:{x:5,y:4}}).setAlpha(0);

    this.prompts.push({x:flower.x,y:flower.y,label:flowerLabel,kind:'secret'});

    for(const wood of ELYRA_POINTS.amberwood){

      this.image(wood.x,wood.y,'log',7).setTint(0xd4b581);

      const label=this.text(wood.x,wood.y-66,'E  RECOLHER RESINA',28,{fontSize:'11px',backgroundColor:'#233f3d',padding:{x:5,y:4}}).setAlpha(0);

      this.prompts.push({x:wood.x,y:wood.y,label,kind:'secret'});

    }

    const secret=ELYRA_POINTS.secret;

    this.image(secret.x,secret.y,'elyra-hollow',1,.76);

    this.secretVeil=this.image(secret.x+12,secret.y,'elyra-fern',24,1.4);

    const secretLabel=this.text(secret.x,secret.y-67,'E  EXAMINAR O NINHO',28,{fontSize:'11px',backgroundColor:'#233f3d',padding:{x:5,y:4}}).setAlpha(0);

    this.prompts.push({x:secret.x,y:secret.y,label:secretLabel,kind:'secret'});

    const shrine=this.graphics(1);

    shrine.lineStyle(4,0x7c9a80,.45).strokeEllipse(ELYRA_POINTS.elite.x,540,320,34);

    this.image(ELYRA_POINTS.elite.x-180,540,'elyra-arch',-1,.7);

    this.image(ELYRA_POINTS.elite.x+180,540,'elyra-arch',-1,.7).setFlipX(true);


  }

  private paths() {

    const g=this.graphics(6);

    for(const p of this.def.portals) {

      const left=p.x<150;

      g.fillStyle(0x3e554e).fillRect(p.x-2,477,5,61);

      g.fillStyle(0xabb08b).fillRect(p.x-22,472,45,16);g.fillStyle(0x445951).fillRect(p.x-20,475,41,10);

      g.fillStyle(0xe0c894);if(left){g.fillTriangle(p.x-14,480,p.x-8,477,p.x-8,483);g.fillRect(p.x-8,479,19,2);}else{g.fillTriangle(p.x+14,480,p.x+8,477,p.x+8,483);g.fillRect(p.x-11,479,19,2);}

      this.text(p.x,458,p.label.toLocaleUpperCase('pt-BR'),9,{fontSize:'9px',color:p.locked?'#c9b680':'#afc6b5'});

      const label=this.text(p.x,504,'E',28,{fontSize:'12px',color:'#f5e4b4',backgroundColor:'#243f46',padding:{x:6,y:3}}).setAlpha(0);

      this.prompts.push({x:p.x,y:p.y,label,kind:'portal'});

    }

    for(const npc of this.def.npcs) {

      this.npcs.push(this.image(npc.x,npc.y,npc.id,12,1).setFrame(0));

      this.text(npc.x,npc.y-94,npc.name,23,{fontSize:'13px',color:npc.id==='traveler'?'#aaaeb0':'#d3c8a3'});

      const label=this.text(npc.x,npc.y-118,'E  CONVERSAR',28,{fontSize:'12px',color:'#f5e4b4',backgroundColor:'#243f46',padding:{x:5,y:3}}).setAlpha(0);

      this.prompts.push({x:npc.x,y:npc.y,label,kind:'npc'});

    }

  }

  update(time:number,playerX:number,playerY:number,phase:number,player?:PlayerState,environment?:EnvironmentState) {

    const settings=this.settings,budget=deriveGraphicsBudget(settings),wind=sampleWind(environment,time),camera=this.scene.cameras.main,view=camera.worldView;
    for(const npc of this.npcs)npc.setFrame(settings.environmentAnimation?Math.floor(time/145)%8:0);
    if(time>=this.nextEnvironment){this.nextEnvironment=time+budget.environmentStep;
     for(const p of this.props){const o=p.image,key=o.texture.key;
      const permitted=persistentSceneryVisible(o.depth,settings.foreground,o===this.secretVeil);
      const visible=permitted&&propVisible(o.x+(o.originX-.5)*o.displayWidth,o.y+(1-o.originY)*o.displayHeight,o.displayWidth,o.displayHeight,view.x,view.y,o.scrollFactorX,o.scrollFactorY,view.width,view.height,160);
      o.setVisible(visible);if(!visible)continue;
      const foliage=/tree|pine|bush|fern|grass|flowers/.test(key),water=key==='elyra-pool',fire=key==='fire';
      const t=settings.environmentAnimation?time:0;
      if(foliage){
       const sway=settings.environmentAnimation&&settings.foliageAnimation?windResponse(key==='grass'?'grass':'canopy',wind,t,p.x):0;
       // Rotating large transparent crowns is costly in software Canvas. Integer wind offsets
       // preserve crisp pixels there; WebGL keeps the full canopy rotation.
       if(this.scene.game.renderer.type===Phaser.CANVAS){o.setRotation(0);o.x=p.x+Math.round(sway*1.5);}
       else{o.x=p.x;o.setRotation(sway*.018);}
      }
      if(water)o.setScale(p.sx*(1+(settings.environmentAnimation&&settings.waterEffects?windResponse('water',wind,t,o.x)*.016:0)),p.sy);
      if(fire)o.setScale(p.sx,p.sy*(1+(settings.environmentAnimation?windResponse('fire',wind,t,o.x)*.09:0)));
      if(o.depth>=24&&foliage)o.setAlpha(Math.abs(playerX-o.x)<o.displayWidth*.5&&playerY>o.y-o.displayHeight?p.alpha*.3:p.alpha);
     }
    }
    this.motion.clear();
    if(settings.foliageAnimation&&settings.environmentAnimation){
     const first=Math.floor(view.left/30)*30,last=Math.min(this.def.width,view.right+30);
     for(let x=Math.max(0,first);x<last;x+=30){const lean=windResponse('grass',wind,time,x)*7;this.motion.lineStyle(1,0x9cae76,.55).lineBetween(x,540,x+lean,532-(x%7));}
     if(this.region==='village')for(const x of [470,1070]){const wave=windResponse('flag',wind,time,x)*8;this.motion.fillStyle(0xb2a66e,.8).fillPoints([{x,y:407},{x:x+19,y:409+wave},{x:x+16,y:436+wave},{x,y:432}],true);}
    }

    for(const p of this.prompts){const near=Math.hypot(p.x-playerX,p.y-playerY)<82;p.label.setAlpha(near?1:0);}

    if(this.wall)this.wall.setAlpha(Phaser.Math.Linear(this.wall.alpha,playerX<310?.06:1,.09));

    if(this.region==='elyra'){

      const bloom=environment?.kind==='rain'||environment?.kind==='mist';

      this.elyraFlower?.setAlpha(bloom?1:.32);

      for(const [id,totem]of this.totemLights)totem.setAlpha(player?.elyraQuest.totems.includes(id)?1:.68);

      this.secretVeil?.setAlpha(playerY<300&&Math.abs(playerX-ELYRA_POINTS.secret.x)<160?.3:1);

    }

    this.ambient.clear();

    for(let i=0;i<budget.ambient+budget.leaves;i++) {

      const t=settings.environmentAnimation?time:0;
      const x=view.x+((i*97.7+t*wind.x*.009)%(view.width+60)+view.width+60)%(view.width+60)-30;

      const y=230+(i*71)%300+Math.sin((settings.environmentAnimation?time:0)*.00045+i)*13;

      const alpha=.14+(Math.sin((settings.environmentAnimation?time:0)*.0012+i)+1)*.12;

      this.ambient.fillStyle(this.region==='cave'?0x99c2c4:0xe2d6a2,alpha).fillRect(x,y,i%3?2:3,2);

    }



    this.phaseVeil.clear();

    if(this.region==='arena'&&phase>=2) {

      this.phaseVeil.fillStyle(phase===3?0xb35248:0xb58c5e,phase===3?.13:.055).fillRect(0,-400,1600,1360);

      this.phaseVeil.lineStyle(phase===3?3:2,phase===3?0xed9878:0xe2c286,.2+Math.sin(time*.003)*.06);

      for(let x=390;x<1300;x+=180){this.phaseVeil.lineBetween(x,539,x+24,523);this.phaseVeil.lineBetween(x+24,523,x+18,509);}

    }

  }

  destroy() { for(const obj of this.objects)obj.destroy();this.objects.length=0;for(const key of this.cachedTextures)this.scene.textures.remove(key);this.cachedTextures=[]; }

}

