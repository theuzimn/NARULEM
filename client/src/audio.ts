import type { GameEvent, PlayerState, RegionId, WorldSnapshot } from '../../shared/types.js';
import {surfaceAt,SURFACE_FEEDBACK} from '../../shared/surfaces.js';
import { getWeapon } from '../../shared/weapons.js';
import { DEFAULT_SETTINGS, type ClientSettings } from './settings.js';

/** Original procedural score and synthesized effects, mixed on independent buses. */
export class GameAudio {
 enabled=true;
 private context:AudioContext|null=null;
 private master:GainNode|null=null;
 private music:GainNode|null=null;
 private sfx:GainNode|null=null;
 private noise:AudioBuffer|null=null;
 private settings:ClientSettings={...DEFAULT_SETTINGS};
 private region:RegionId='village';
 private nextNote=0;
 private beat=0;
 private lastStep=0;
 private poseKey='';
 private stepIndex=0;
 private swings:{event:GameEvent;due:number}[]=[];
 private serverOffset=0;
 private lastWorldTime=0;
 private voices=0;
 private lastEffect=new Map<string,number>();
 configure(settings:ClientSettings){this.settings=settings;this.applyMix();}
 unlock(){
  if(!this.context){
   this.context=new AudioContext();this.master=this.context.createGain();this.music=this.context.createGain();this.sfx=this.context.createGain();
   this.music.connect(this.master);this.sfx.connect(this.master);this.master.connect(this.context.destination);
   this.noise=this.context.createBuffer(1,this.context.sampleRate,this.context.sampleRate);const data=this.noise.getChannelData(0);for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
   this.applyMix();
  }
  void this.context.resume();
 }
 private applyMix(){if(!this.context)return;const t=this.context.currentTime;this.master?.gain.setTargetAtTime(this.enabled?this.settings.masterVolume:0,t,.06);this.music?.gain.setTargetAtTime(this.settings.musicVolume,t,.12);this.sfx?.gain.setTargetAtTime(this.settings.sfxVolume,t,.02);}
 private tone(frequency:number,duration:number,type:OscillatorType,volume=.1,delay=0,music=false,endFrequency?:number){
  const c=this.context;if(!c||this.voices>=24)return;const bus=music?this.music:this.sfx;if(!bus)return;
  this.voices++;const source=c.createOscillator(),gain=c.createGain(),now=c.currentTime+delay;source.type=type;source.frequency.setValueAtTime(frequency,now);if(endFrequency)source.frequency.exponentialRampToValueAtTime(endFrequency,now+duration);
  gain.gain.setValueAtTime(.001,now);gain.gain.exponentialRampToValueAtTime(volume,now+.012);gain.gain.exponentialRampToValueAtTime(.001,now+duration);
  source.connect(gain);gain.connect(bus);source.start(now);source.stop(now+duration+.02);source.onended=()=>{source.disconnect();gain.disconnect();this.voices--;};
 }
 private noiseHit(duration:number,frequency:number,volume:number){
  const c=this.context;if(!c||!this.noise||!this.sfx||this.voices>=24)return;this.voices++;
  const source=c.createBufferSource(),filter=c.createBiquadFilter(),gain=c.createGain(),now=c.currentTime;source.buffer=this.noise;filter.type='bandpass';filter.frequency.value=frequency;filter.Q.value=.7;
  gain.gain.setValueAtTime(volume,now);gain.gain.exponentialRampToValueAtTime(.001,now+duration);source.connect(filter);filter.connect(gain);gain.connect(this.sfx);source.start(now);source.stop(now+duration);source.onended=()=>{source.disconnect();filter.disconnect();gain.disconnect();this.voices--;};
 }
 ui(){if(this.enabled&&this.context)this.tone(620,.055,'sine',.025);}
 pose(player:PlayerState,animation:string,frame:number){
  const key=`${player.id}:${animation}:${frame}`;if(key===this.poseKey)return;this.poseKey=key;
  if(!this.enabled||!this.context||!player.grounded||player.hp<=0||Math.abs(player.vx)<25||!['walk','run'].includes(animation)||![2,6].includes(frame)||performance.now()-this.lastStep<100)return;
  const material=SURFACE_FEEDBACK[surfaceAt(player.region,player.x,player.y)],variation=[.91,1.05,.97,1.12][this.stepIndex++%4];
  this.noiseHit(material.duration,material.frequency*variation,material.volume);if(surfaceAt(player.region,player.x,player.y)==='wood')this.tone(140*variation,.045,'triangle',.018);
  this.lastStep=performance.now();
 }
 update(player:PlayerState|null,world?:WorldSnapshot){
  if(!this.context)return;this.applyMix();if(!this.enabled||!player){this.swings=[];return;}
  if(world&&world.time!==this.lastWorldTime){this.lastWorldTime=world.time;this.serverOffset=world.time-Date.now();}
  const serverNow=Date.now()+this.serverOffset;
  this.swings=this.swings.filter(s=>{
   const actor=world?.players.find(p=>p.id===s.event.actorId);
   if(world&&actor?.attack?.id!==s.event.attackId)return false;
   if(serverNow>=s.due){this.swing(s.event);return false;}return true;
  });
  if(player.region!==this.region){this.region=player.region;this.beat=0;this.nextNote=this.context.currentTime+.3;}
  const now=this.context.currentTime;
  if(now>=this.nextNote&&this.settings.musicVolume>0){
   const melodies:Record<RegionId,number[]>={village:[0,7,12,9,7,4,2,7],forest:[0,7,10,14,12,7,5,3],cave:[0,7,2,10,7,3,2,-5],ruins:[0,7,3,10,2,7,-2,3],arena:[0,0,7,3,0,10,7,-2],elyra:[0,9,7,14,12,4,9,7]};
   const arena=this.region==='arena',base=arena?110:this.region==='village'?196:146.83,note=melodies[this.region][this.beat%8];
   this.tone(base*2**(note/12),arena?.32:1.4,'sine',arena?.035:.025,0,true);
   if(this.beat%4===0){this.tone(base/2,arena?.7:2.7,'triangle',.018,0,true);this.tone(base*1.5,2,'sine',.01,.05,true);}
   this.beat++;this.nextNote=now+(arena?.3:.68);
  }
 }
 private swing(event:GameEvent){
  const weapon=event.weaponId?getWeapon(event.weaponId):null,category=weapon?.category;
  const heavy=['hammer','greatsword','pickaxe'].includes(category||'');
  this.noiseHit(heavy?.18:category==='daggers'?.055:.09,heavy?350:category==='spear'?1200:2200,heavy?.12:.07);
  if(heavy)this.tone(110,.2,'triangle',.065,0,false,55);
  if(category==='daggers'){this.tone(630,.06,'triangle',.025,.055);}
 }
 play(event:GameEvent){
  if(!this.enabled||!this.context)return;const now=performance.now(),last=this.lastEffect.get(event.type)||0;if(now-last<30)return;this.lastEffect.set(event.type,now);
  const weapon=event.weaponId?getWeapon(event.weaponId):null;
  switch(event.type){
   case 'attack':{
    if(weapon&&event.attackId){const move=event.text==='skill'?weapon.skill:weapon.combo[(event.combo||0)%weapon.combo.length];this.swings.push({event,due:(event.time??Date.now()+this.serverOffset)+move.startup});if(this.swings.length>24)this.swings.shift();}
    else this.swing(event);break;
   }
   case 'hit':this.noiseHit(.075,440,.14);this.tone(125,.09,'triangle',.12,0,false,60);break;
   case 'parry':this.tone(740,.19,'triangle',.07);this.tone(1110,.18,'sine',.04,.025);break;
   case 'perfect':for(let i=0;i<3;i++)this.tone([880,1320,1760][i],.28,'sine',.08,i*.025);break;
   case 'dash':this.noiseHit(.15,1700,.06);this.tone(400,.12,'sine',.035,0,false,130);break;
   case 'jump':this.tone(170,.095,'triangle',.035,0,false,320);break;
   case 'land':{const m=SURFACE_FEEDBACK[surfaceAt(event.region,event.x,event.y)];this.noiseHit(m.duration*1.6,m.frequency*.65,m.volume*(event.amount&&event.amount>700?2:1.5));break;}
   case 'mine':this.tone(460,.13,'triangle',.08);this.noiseHit(.05,1800,.06);break;
   case 'equip':this.noiseHit(.05,2400,.05);this.tone(370,.09,'sine',.05);break;
   case 'gather':this.noiseHit(.12,1400,.035);this.tone(830,.17,'sine',.035);break;
   case 'open':this.noiseHit(.14,640,.04);this.tone(180,.15,'triangle',.025);break;
   case 'consume':this.tone(530,.12,'sine',.028);this.tone(760,.13,'sine',.02,.12);break;
   case 'activate':this.tone(310,.32,'sine',.03);this.tone(465,.3,'sine',.025,.06);break;
   case 'interact':this.tone(420,.08,'sine',.022);break;
   case 'discovery':this.tone(392,.65,'sine',.03);this.tone(587,.7,'sine',.025,.15);break;
   case 'loot':this.tone(660,.15,'sine',.05);this.tone(990,.17,'sine',.04,.08);break;
   case 'death':this.tone(180,.45,'triangle',.08,0,false,45);break;
   case 'bossIntro':case 'phase':this.tone(55,1.2,'triangle',.12);this.tone(82,.7,'sine',.07,.1);this.noiseHit(.4,150,.08);break;
   case 'secret':case 'victory':[0,4,7,12].forEach((note,i)=>this.tone(330*2**(note/12),.8,'sine',.07,i*.12));break;
  }
 }
}
