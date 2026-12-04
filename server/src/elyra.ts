import { CONFIG } from '../../shared/config.js';
import { ELYRA_POINTS } from '../../shared/world.js';
import type { ElyraQuestState, EnvironmentKind, GameEvent, PlayerState, ServerMessage } from '../../shared/types.js';
import { addItem } from './inventory.js';
import type { PlayerRepository } from './repository.js';

export function newElyraQuest():ElyraQuestState{return {status:'NOT_STARTED',totems:[],eliteDefeated:false,flowerCollected:false};}
export function updateElyraQuest(player:PlayerState):void {
 const quest=player.elyraQuest;
 if(quest.status==='ACTIVE'&&quest.totems.length>=CONFIG.elyra.requiredTotems&&quest.eliteDefeated&&quest.flowerCollected)quest.status='OBJECTIVE_COMPLETE';
}
interface ElyraContext {
 now:()=>number;
 weather:()=>EnvironmentKind;
 send:(id:string,message:ServerMessage)=>void;
 event:(event:Omit<GameEvent,'id'>)=>void;
 log:(text:string)=>void;
}
export class ElyraService {
 private gatherAt=new Map<string,number>();
 constructor(private repository:PlayerRepository,private context:ElyraContext){}
 warden(player:PlayerState,greeting=''):void {
  const quest=player.elyraQuest;
  let text:string;
  if(quest.status==='NOT_STARTED'){
   quest.status='ACTIVE';
   text='As raízes perderam a memória do céu. Toque os três totens — um está na rota das copas — e liberte o Ancião Florescente. Colha a Flor de Névoa perto da nascente quando chover ou a neblina chegar. Depois volte a mim. Há uma velha trilha que termina em Aural.';
  }else if(quest.status==='OBJECTIVE_COMPLETE'){
   quest.status='COMPLETED';
   this.repository.grantReward(player,'elyra:quest',[{itemId:'amberwood',quantity:5},{itemId:'mistpetal',quantity:3},{itemId:'elderseed',quantity:1}],CONFIG.elyra.rewardCoins);
   text=`O bosque voltou a recordar. Receba ${CONFIG.elyra.rewardCoins} moedas e materiais de Elyra. As raízes mais altas ainda guardam um segredo para quem escuta o primeiro orvalho.`;
   this.context.log(`quest Elyra completada: ${player.name}`);
  }else if(quest.status==='COMPLETED'){
   text='O arco da nascente leva de volta às ruínas. Na copa mais alta, o orvalho nunca termina. Trate os galhos caídos como presentes; não fira árvores vivas.';
  }else text=`Memória das Raízes: totens ${quest.totems.length}/3 · Ancião ${quest.eliteDefeated?'liberto':'a libertar'} · Flor ${quest.flowerCollected?'colhida':'aguarda chuva ou neblina'}. A copa tem um caminho que o chão não revela.`;
  this.repository.save(player);
  this.context.send(player.id,{type:'dialogue',title:'Flora • Memória das Raízes',text:greeting+text});
 }
 interact(player:PlayerState):boolean {
  if(player.region!=='elyra')return false;
  const near=(point:{x:number;y:number})=>Math.hypot(player.x-point.x,player.y-point.y)<=CONFIG.interactionRange;
  const totem=ELYRA_POINTS.totems.find(near);
  if(totem){
   if(player.elyraQuest.status==='NOT_STARTED'){this.notice(player,'O entalhe das raízes pulsa. Flora, na entrada do bosque, talvez entenda essa memória.');return true;}
   if(!player.elyraQuest.totems.includes(totem.id)){
    player.elyraQuest.totems.push(totem.id);updateElyraQuest(player);this.repository.save(player);
    this.context.event({type:'interact',region:'elyra',x:totem.x,y:totem.y,actorId:player.id,targetId:totem.id,text:'MEMÓRIA DESPERTA'});
   }
   this.notice(player,`${totem.name}: a raiz recorda seu toque. ${player.elyraQuest.totems.length}/3 memórias.`);return true;
  }
  if(near(ELYRA_POINTS.secret)){
   if(!player.elyraSecretFound){
    player.elyraSecretFound=true;
    this.repository.grantReward(player,'elyra:secret',[{itemId:'dew_amulet',quantity:1},{itemId:'elderseed',quantity:2}]);
    this.context.event({type:'secret',region:'elyra',x:player.x,y:player.y,actorId:player.id,targetId:ELYRA_POINTS.secret.id,text:'AMULETO DO PRIMEIRO ORVALHO'});
   }
   this.context.send(player.id,{type:'dialogue',title:'Ninho do Primeiro Orvalho',text:'“Quando o céu se afastou, guardamos uma gota.” O pequeno amuleto conserva a manhã que ninguém mais lembra. Recompensas sem espaço ficam guardadas para entrega automática.'});return true;
  }
  const wood=ELYRA_POINTS.amberwood.find(near);
  if(wood){
   this.gather(player,wood,'amberwood',2);return true;
  }
  if(near(ELYRA_POINTS.flower)){
   const weather=this.context.weather();
   if(weather!=='rain'&&weather!=='mist'){this.notice(player,'A Flor de Névoa está fechada. Ela abre quando chove ou a neblina cobre o bosque.');return true;}
   if(this.gather(player,ELYRA_POINTS.flower,'mistpetal',1)&&player.elyraQuest.status==='ACTIVE'){
    player.elyraQuest.flowerCollected=true;updateElyraQuest(player);this.repository.save(player);
   }
   return true;
  }
  if(near(ELYRA_POINTS.ruinedArch)){
   this.context.send(player.id,{type:'dialogue',title:'Arco das Raízes',text:'“Elyra é uma porta, não uma fronteira.” Um traço antigo aponta para o leste: Aural. Acima, pontes de raízes entrelaçam as copas.'});return true;
  }
  return false;
 }
 eliteDefeated(player:PlayerState):void {
  if(player.elyraQuest.status!=='ACTIVE'||player.elyraQuest.eliteDefeated)return;
  player.elyraQuest.eliteDefeated=true;updateElyraQuest(player);this.repository.save(player);
  this.notice(player,'O Ancião Florescente foi libertado. A memória das raízes está mais próxima.');
 }
 private gather(player:PlayerState,point:{id:string;x:number;y:number;name:string},itemId:'amberwood'|'mistpetal',quantity:number):boolean {
  const key=`${player.id}:${point.id}`,now=this.context.now();
  if((this.gatherAt.get(key)??0)>now){this.notice(player,'Este ponto precisa de um pouco de tempo para se renovar.');return false;}
  if(!addItem(player.inventory,itemId,quantity)){this.notice(player,'Inventário cheio. O recurso continua aqui, aguardando espaço.');return false;}
  this.gatherAt.set(key,now+CONFIG.elyra.gatherCooldown);
  this.context.event({type:'gather',region:'elyra',x:point.x,y:point.y,actorId:player.id,targetId:point.id,text:`+${quantity} ${point.name}`,weaponId:player.equippedWeapon??undefined});
  this.repository.save(player);return true;
 }
 private notice(player:PlayerState,text:string):void{this.context.send(player.id,{type:'notice',text});}
}
