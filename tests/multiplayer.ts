import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import WebSocket from 'ws';
import { createGameServer } from '../server/src/index.js';
import type { ClientMessage, PlayerState, ServerMessage, WorldSnapshot } from '../shared/types.js';
import { WEAPON_LIST } from '../shared/weapons.js';
import { addItem } from '../server/src/inventory.js';

const delay=(ms:number)=>new Promise<void>(resolve=>setTimeout(resolve,ms));
async function until(predicate:()=>boolean,label:string,timeout=5000){
 const start=Date.now();while(!predicate()){if(Date.now()-start>timeout)throw new Error(`Timeout: ${label}`);await delay(20);}
}
class Peer {
 socket:WebSocket; messages:ServerMessage[]=[]; world:WorldSnapshot|null=null; id='';token='';seq=0;
 constructor(url:string){
  this.socket=new WebSocket(url);
  this.socket.on('message',data=>{
   const message=JSON.parse(data.toString()) as ServerMessage;this.messages.push(message);
   if(message.type==='snapshot')this.world=message.world;
   if(message.type==='welcome'){this.id=message.playerId;this.token=message.token;}
  });
 }
 async login(name:string,token?:string){await until(()=>this.socket.readyState===WebSocket.OPEN,'socket open');this.send({type:'login',name,token});await until(()=>!!this.id,'login');}
 send(message:ClientMessage){this.socket.send(JSON.stringify(message));}
 input(move=0,aimX=1){this.send({type:'input',input:{seq:++this.seq,move,walk:false,aimX,aimY:0}});}
 get player(){return this.world?.players.find(p=>p.id===this.id);}
 close(){this.socket.close();}
}

const directory=mkdtempSync(join(tmpdir(),'narulem-integration-'));
const dbPath=join(directory,'integration.sqlite');
let app=await createGameServer({port:0,host:'127.0.0.1',dbPath,dev:false});
const peers:Peer[]=[];
const peer=()=>{const p=new Peer(`ws://127.0.0.1:${app.port}/ws`);peers.push(p);return p;};
const check=(name:string)=>console.log(`PASS ${name}`);
try {
 const a=peer(),b=peer();await a.login('ViajanteA');await b.login('ViajanteB');
 await until(()=>a.world?.players.length===2&&b.world?.players.length===2,'two snapshots');check('2 jogadores no mesmo mundo');
 const additional:Peer[]=[];
 for(let i=0;i<6;i++){const extra=peer();await extra.login(`Extra${i}`);additional.push(extra);}
 await until(()=>a.world?.players.length===8,'eight players');
 const ninth=peer();await until(()=>ninth.socket.readyState===WebSocket.OPEN,'ninth socket');ninth.send({type:'login',name:'Excedente'});
 await until(()=>ninth.messages.some(m=>m.type==='error'&&m.text.includes('cheio')),'room capacity');ninth.close();
 for(const extra of additional)extra.close();await until(()=>app.world.players.size===2,'extra players left');check('8 jogadores simultâneos e limite de capacidade');
 const pa=app.world.players.get(a.id)!,pb=app.world.players.get(b.id)!;
 const startX=pa.x;
 for(let i=0;i<10;i++){a.input(1);await delay(33);}
 a.input();await delay(100);
 assert(pa.x>startX+30&&pa.x<startX+130);
 await until(()=>Math.abs((b.world?.players.find(p=>p.id===a.id)?.x??0)-pa.x)<8,'remote movement');check('movimento autoritativo e sincronizado');
 const before=pa.x;
 a.socket.send(JSON.stringify({type:'position',x:999999,hp:999999,coins:999999}));
 a.socket.send(JSON.stringify({type:'input',input:{seq:++a.seq,move:999,walk:false,aimX:1,aimY:0,x:99999}}));
 a.send({type:'dev',command:'teleport',region:'arena'});await delay(100);
 assert.equal(pa.region,'village');assert(Math.abs(pa.x-before)<12);assert.equal(pa.coins,0);check('posição/dinheiro forjados e DEV desautorizado recusados');
 a.send({type:'action',action:'dash'});await delay(80);assert(pa.stamina<90);
 const stamina=pa.stamina;a.send({type:'action',action:'dash'});await delay(80);assert(pa.stamina<=stamina+1);check('dash, stamina e cooldown');
 for(const weapon of WEAPON_LIST.filter(w=>w.id.endsWith('_vale'))){
  addItem(pa.inventory,weapon.id);a.send({type:'equip',itemId:weapon.id});
  await until(()=>pa.equippedWeapon===weapon.id&&b.world?.players.find(p=>p.id===a.id)?.equippedWeapon===weapon.id,`remote equipment ${weapon.category}`);
  await delay(240);
 }
 a.send({type:'equip',itemId:null});await until(()=>b.world?.players.find(p=>p.id===a.id)?.equippedWeapon===null,'remote unequip');await delay(240);
 a.send({type:'equip',itemId:'sword'});await until(()=>pa.equippedWeapon==='sword','legacy equip');await delay(240);check('10 armas equipadas por protocolo, visíveis ao parceiro e desequipar');
 a.send({type:'chat',text:'Olá <script>alert(1)</script>'});
 a.send({type:'chat',text:'SPAM'});
 await until(()=>b.messages.some(m=>m.type==='chat'&&m.name==='ViajanteA'),'global chat');
 assert(!b.messages.some(m=>m.type==='chat'&&m.text==='SPAM'));
 check('chat distribuído com cooldown');
 const duplicate=peer();await until(()=>duplicate.socket.readyState===WebSocket.OPEN,'duplicate socket');
 duplicate.send({type:'login',name:'ViajanteA',token:a.token});await until(()=>duplicate.messages.some(m=>m.type==='error'),'duplicate blocked');duplicate.close();check('nome/sessão duplicada bloqueados');

 // Fixture placement skips long walks only. All interactions, attacks and rewards use the real protocol.
 for(const p of [pa,pb])app.world.teleport(p,'village',910);
 await delay(400);a.send({type:'action',action:'interact'});b.send({type:'action',action:'interact'});
 await until(()=>pa.quest.status==='ACTIVE'&&pb.quest.status==='ACTIVE','quest accepted');
 for(const id of ['sentinel-1','sentinel-2','sentinel-3']){
  const enemy=app.world.enemies.get(id)!;
  app.world.teleport(pa,'ruins',enemy.x-48);app.world.teleport(pb,'ruins',enemy.x+48);
  // Freeze only enemy offense for deterministic rule checks; its full HP and player cooldowns remain.
  enemy.staggerUntil=app.world.now+12000;
  a.input(0,1);b.input(0,-1);await delay(120);
  for(let hit=0;hit<10&&enemy.hp>0;hit++){
   pa.x=enemy.x-40;pb.x=enemy.x+40;
   a.send({type:'action',action:'attack'});b.send({type:'action',action:'attack'});await delay(330);
  }
  assert.equal(enemy.hp,0,`${id} killed by shared attacks`);
  pa.x=enemy.x-20;pb.x=enemy.x+20;await delay(120);
 }
 assert.equal(pa.quest.kills,3);assert.equal(pb.quest.kills,3);
 assert(pa.inventory.some(i=>i.itemId==='fragment'));assert(pb.inventory.some(i=>i.itemId==='fragment'));
 assert.equal(pa.quest.status,'OBJECTIVE_COMPLETE');check('3 inimigos compartilhados, drops pessoais e quest');
 for(const p of [pa,pb])app.world.teleport(p,'village',910);
 await delay(450);a.send({type:'action',action:'interact'});b.send({type:'action',action:'interact'});
 await until(()=>pa.quest.status==='COMPLETED'&&pb.quest.status==='COMPLETED','quest completed');assert.equal(pa.coins,35);
 app.world.teleport(pa,'cave',145);await delay(400);a.send({type:'action',action:'interact'});
 await until(()=>pa.secretFound,'secret');assert.equal(pa.inventory.find(i=>i.itemId==='ring')?.quantity,1);
 await delay(400);a.send({type:'action',action:'interact'});await delay(80);assert.equal(pa.inventory.find(i=>i.itemId==='ring')?.quantity,1);check('segredo único e persistido');
 app.world.teleport(pa,'cave',470);await delay(400);a.send({type:'action',action:'interact'});
 await until(()=>pa.inventory.some(i=>i.itemId==='iron'),'mining');const ore=app.world.ores.get('ore-c1')!;
 assert(ore.availableAt>app.world.now);check('mineração e respawn de recurso');
 // Perfect parry evaluated by the same authoritative damage entry used by enemy AI.
 app.world.teleport(pa,'ruins',900);pa.invulnerableUntil=0;pa.stamina=100;
 a.send({type:'action',action:'parry'});await until(()=>pa.parryUntil>app.world.now,'parry request');
 const hp=pa.hp;app.world.damagePlayer(pa,25,app.world.enemies.get('sentinel-2'));
 assert.equal(pa.hp,hp);assert.equal(pa.stamina,94);check('perfect parry anula dano e devolve stamina');
 for(const p of [pa,pb])app.world.teleport(p,'village',1320);
 await delay(450);a.send({type:'action',action:'interact'});b.send({type:'action',action:'interact'});
 await until(()=>pa.region==='arena'&&pb.region==='arena','boss gate');
 const boss=app.world.enemies.get('guardian')!;
 // Exercise the full boss HP with legal timed attack requests; phase mechanics have separate unit coverage.
 const phases=new Set<number>();
 for(let hit=0;hit<45&&boss.hp>0;hit++){
  pa.x=boss.x-45;pb.x=boss.x+45;pa.y=pb.y=540;
  pa.invulnerableUntil=pb.invulnerableUntil=app.world.now+1000;
  a.input(0,1);b.input(0,-1);
  a.send({type:'action',action:'attack'});b.send({type:'action',action:'attack'});
  await delay(310);phases.add(boss.phase);
 }
 assert.equal(boss.hp,0);assert(phases.has(2)&&phases.has(3));
 assert(pa.bossClear&&pb.bossClear);assert.equal(pa.coins,135);assert.equal(pb.coins,135);
 assert(pa.inventory.some(i=>i.itemId==='crest'));check('boss cooperativo, 3 fases e primeira recompensa');
 const saved={id:a.id,token:a.token,clear:pa.bossClear};
 app.world.damagePlayer(pa,9999); // First clear invulnerability may still be active; clear it explicitly for death test.
 pa.invulnerableUntil=0;app.world.damagePlayer(pa,9999);
 assert.equal(pa.hp,0);await until(()=>pa.hp>0&&pa.region==='village','death respawn',5000);
 assert(pa.inventory.some(i=>i.itemId==='ring'));check('morte, retorno à vila e preservação de itens');
 a.send({type:'equip',itemId:'katana_vale'});await until(()=>pa.equippedWeapon==='katana_vale','saved katana');
 a.close();b.close();await until(()=>app.world.players.size===0,'disconnect saves');await app.close();
 app=await createGameServer({port:0,host:'127.0.0.1',dbPath,dev:false});
 const restored=peer();await restored.login('ViajanteA',saved.token);
 await until(()=>!!restored.player,'restored snapshot');
 const p=restored.player as PlayerState;
 assert.equal(p.id,saved.id);assert.equal(p.bossClear,saved.clear);assert.equal(p.coins,135);assert.equal(p.quest.status,'COMPLETED');assert.equal(p.secretFound,true);
 assert.equal(p.equippedWeapon,'katana_vale');
 assert(p.inventory.some(i=>i.itemId==='ring')&&p.inventory.some(i=>i.itemId==='crest'));check('SQLite após reinício real do servidor');
 console.log('Multiplayer integration: all checks passed.');
} finally {
 for(const p of peers)if(p.socket.readyState===WebSocket.OPEN||p.socket.readyState===WebSocket.CONNECTING)p.close();
 await delay(100);await app.close();rmSync(directory,{recursive:true,force:true});
}
