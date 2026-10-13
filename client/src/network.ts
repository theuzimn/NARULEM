import type {ClientMessage,ServerMessage} from '../../shared/types.js';
import type {ConnectionStage,SavedProfile} from './presentation-types.js';

export function savedProfile(storage:Pick<Storage,'getItem'>=localStorage):SavedProfile|null{
 try{
  const name=storage.getItem('narulem:last-name')?.trim();
  if(!name||name.length<3||name.length>16)return null;
  const token=storage.getItem(`narulem:token:${name.toLocaleLowerCase('pt-BR')}`);
  return token&&token.length>=24?{name}:null;
 }catch{return null;}
}

/** Real WebSocket/auth/snapshot stages; no simulated connection progress. */
export class Connection {
 private socket:WebSocket|null=null;
 private pingTimer=0;private deadline=0;private name='';
 private intentionalClose=false;private hasWorld=false;private failed=false;
 ping=0;playerId='';
 onMessage:(message:ServerMessage)=>void=()=>{};
 onClose:(wasIntentional:boolean)=>void=()=>{};
 onStatus:(status:string)=>void=()=>{};
 onStage:(stage:ConnectionStage,text?:string)=>void=()=>{};
 connect(name:string):void{
  this.close();this.intentionalClose=false;this.failed=false;this.hasWorld=false;this.name=name.trim();
  this.onStage('connecting');this.onStatus('Conectando ao vale…');
  const protocol=location.protocol==='https:'?'wss:':'ws:';
  const socket=new WebSocket(`${protocol}//${location.host}/ws`);this.socket=socket;
  this.deadline=window.setTimeout(()=>{if(!this.hasWorld)this.fail('A conexão demorou demais. Tente novamente ou retorne ao menu.');},18000);
  socket.onopen=()=>{
   if(this.socket!==socket)return;
   this.onStage('authenticating');let token:string|undefined;
   try{token=localStorage.getItem(this.tokenKey())??undefined;}catch{/* Session still works without persistent storage. */}
   this.send({type:'login',name:this.name,token});
  };
  socket.onmessage=event=>{
   if(this.socket!==socket||this.failed)return;
   let message:ServerMessage;try{message=JSON.parse(event.data as string) as ServerMessage;}catch{return;}
   if(message.type==='welcome'){
    this.playerId=message.playerId;
    try{localStorage.setItem(this.tokenKey(),message.token);localStorage.setItem('narulem:last-name',this.name);}catch{this.onStatus('Sessão aberta; o navegador bloqueou o armazenamento da credencial.');}
    this.onStage('syncing');window.clearInterval(this.pingTimer);
    this.pingTimer=window.setInterval(()=>this.send({type:'ping',time:Date.now()}),1500);
   }
   if(message.type==='snapshot'&&!this.hasWorld&&message.world.players.some(p=>p.id===this.playerId)){
    this.hasWorld=true;window.clearTimeout(this.deadline);this.onStage('entering');this.onStatus('Conectado');
   }
   if(message.type==='error'&&!this.hasWorld){this.fail(message.text);return;}
   if(message.type==='pong')this.ping=Math.max(0,Date.now()-message.time);
   this.onMessage(message);
  };
  socket.onerror=()=>{if(this.socket===socket)this.fail('Servidor indisponível. Confira sua conexão e tente novamente.');};
  socket.onclose=()=>{
   if(this.socket!==socket)return;
   window.clearInterval(this.pingTimer);window.clearTimeout(this.deadline);this.playerId='';
   if(!this.intentionalClose&&!this.failed)this.onStage('error','Conexão encerrada. Seu progresso pode ser retomado pelo menu.');
   this.onClose(this.intentionalClose);
  };
 }
 private fail(text:string):void{
  if(this.failed)return;this.failed=true;window.clearTimeout(this.deadline);window.clearInterval(this.pingTimer);
  this.onStatus(text);this.onStage('error',text);
  const socket=this.socket;this.socket=null;this.playerId='';if(socket){socket.onclose=null;socket.close();}
  this.onClose(false);
 }
 send(message:ClientMessage):void{if(this.socket?.readyState===WebSocket.OPEN&&!this.failed)this.socket.send(JSON.stringify(message));}
 close():void{
  this.intentionalClose=true;window.clearInterval(this.pingTimer);window.clearTimeout(this.deadline);this.playerId='';
  if(this.socket){this.socket.onclose=null;this.socket.close();this.socket=null;}
 }
 private tokenKey():string{return `narulem:token:${this.name.toLocaleLowerCase('pt-BR')}`;}
}
