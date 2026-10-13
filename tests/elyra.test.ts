import {afterEach,describe,expect,it,vi} from 'vitest';
import {mkdtempSync,rmSync} from 'node:fs';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
import WebSocket from 'ws';
import {CONFIG} from '../shared/config.js';
import {ELYRA_POINTS,REGIONS} from '../shared/world.js';
import {stepBody} from '../shared/physics.js';
import type {Body,ClientMessage,ServerMessage} from '../shared/types.js';
import {AuthService} from '../server/src/auth.js';
import {EnvironmentService} from '../server/src/environment.js';
import {countItem} from '../server/src/inventory.js';
import {createGameServer} from '../server/src/index.js';
import {SqlitePlayerRepository} from '../server/src/repository.js';
import {GameWorld} from '../server/src/world.js';

const repositories:SqlitePlayerRepository[]=[];
afterEach(()=>{for(const repository of repositories.splice(0))repository.close();vi.unstubAllEnvs();});
function fixture(){
 const repository=new SqlitePlayerRepository(':memory:');repositories.push(repository);
 const world=new GameWorld(repository,()=>{},()=>{});world.now=100000;
 const auth=new AuthService(repository),account=auth.login('Exploradora',undefined),player=account.player;world.addPlayer(player);
 return{repository,world,auth,player,token:account.token};
}
function touch(f:ReturnType<typeof fixture>,point:{x:number;y:number}){
 f.player.x=point.x;f.player.y=point.y;f.world.now+=400;f.world.handleAction(f.player.id,'interact');
}
function accept(f:ReturnType<typeof fixture>){f.world.teleport(f.player,'elyra',ELYRA_POINTS.warden.x);touch(f,ELYRA_POINTS.warden);}

describe('Elyra routes and content',()=>{
 it('connects two existing regions with a much larger region and reachable upper route',()=>{
  expect(REGIONS.elyra.width).toBe(3600);expect(REGIONS.elyra.height).toBe(900);
  expect(REGIONS.forest.portals.some(p=>p.to==='elyra')).toBe(true);expect(REGIONS.ruins.portals.some(p=>p.to==='elyra')).toBe(true);
  expect(REGIONS.elyra.portals.map(p=>p.to)).toEqual(['forest','ruins']);
  const platforms=REGIONS.elyra.platforms;
  for(let i=0;i<platforms.length;i++){
   const target=platforms[i],previous=platforms[i-1];
   const body:Body={x:previous?previous.x+previous.w-12:target.x-45,y:previous?.y??540,vx:CONFIG.player.runSpeed,vy:-CONFIG.player.jumpSpeed,grounded:false,facing:1};
   let reached=false;
   for(let tick=0;tick<100;tick++){
    stepBody(body,{move:1,walk:false},1/60,REGIONS.elyra);
    if(body.grounded&&body.y===target.y&&body.x>=target.x-10&&body.x<=target.x+target.w+10){reached=true;break;}
    if(body.grounded)break;
   }
   expect(reached,`platform ${i} reachable from previous route segment`).toBe(true);
  }
 });
 it('discovers regions only through server-controlled transitions and persists them once',()=>{
  const f=fixture();f.world.teleport(f.player,'forest',1530);touch(f,{x:1530,y:540});
  expect(f.player.region).toBe('elyra');expect(f.player.discoveredRegions).toContain('elyra');
  touch(f,{x:3500,y:540});expect(f.player.region).toBe('ruins');
  f.world.teleport(f.player,'elyra',300);expect(f.player.discoveredRegions.filter(r=>r==='elyra')).toHaveLength(1);
  const saved=f.repository.findByName(f.player.name)!.player;expect(saved.discoveredRegions).toEqual(f.player.discoveredRegions);
  expect(f.world.flushEvents().some(e=>e.type==='discovery'&&e.region==='elyra')).toBe(true);
 });
 it('keeps enemy chase, knockback and projectiles beyond the old 1600px boundary',()=>{
  const f=fixture();f.world.teleport(f.player,'elyra',3250);
  const elite=f.world.enemies.get('elderbloom-1')!;elite.nextAttack=Infinity;elite.x=3000;
  f.world.step();expect(elite.x).toBeGreaterThan(3000);
  f.world.damageEnemy(elite,1,f.player);expect(elite.x).toBeGreaterThan(2900);
  elite.state='telegraph';elite.attackKind='wave';elite.telegraphUntil=f.world.now;f.player.y=400;f.player.grounded=false;
  f.world.step();expect(f.world.projectiles.size).toBe(2);expect([...f.world.projectiles.values()].every(p=>p.x>2800)).toBe(true);
 });
 it('preserves existing content and migrates missing Beta 0.2 fields additively',()=>{
  const f=fixture(),old=JSON.parse(JSON.stringify(f.player));
  delete old.discoveredRegions;delete old.elyraQuest;delete old.elyraSecretFound;
  old.region='ruins';old.coins=163;old.quest.status='COMPLETED';old.bossClear='2026-09-30T10:00:00.000Z';old.secretFound=true;
  f.repository.database.prepare('UPDATE players SET state=? WHERE id=?').run(JSON.stringify(old),f.player.id);
  const restored=f.auth.login(f.player.name,f.token).player;
  expect(restored.discoveredRegions).toEqual(['village','ruins']);expect(restored.elyraQuest.status).toBe('NOT_STARTED');expect(restored.elyraSecretFound).toBe(false);
  expect(restored.coins).toBe(163);expect(restored.inventory).toEqual(old.inventory);expect(restored.quest).toEqual(old.quest);expect(restored.bossClear).toBe(old.bossClear);expect(restored.secretFound).toBe(true);
 });
});

describe('authoritative Elyra quest, flora and secret',()=>{
 it('requires the warden, three distinct totems, weather-gated flower, elite and return dialogue',()=>{
  const f=fixture();f.world.teleport(f.player,'elyra',890);touch(f,ELYRA_POINTS.totems[0]);expect(f.player.elyraQuest.totems).toHaveLength(0);
  accept(f);expect(f.player.elyraQuest.status).toBe('ACTIVE');
  for(const point of ELYRA_POINTS.totems)touch(f,point);touch(f,ELYRA_POINTS.totems[0]);
  expect(f.player.elyraQuest.totems).toHaveLength(3);expect(f.player.elyraQuest.status).toBe('ACTIVE');
  f.world.environment.force('elyra','clear',f.world.now);touch(f,ELYRA_POINTS.flower);expect(f.player.elyraQuest.flowerCollected).toBe(false);
  f.world.environment.force('elyra','mist',f.world.now);touch(f,ELYRA_POINTS.flower);expect(f.player.elyraQuest.flowerCollected).toBe(true);
  const elite=f.world.enemies.get('elderbloom-1')!;f.player.x=elite.x;f.player.y=540;f.world.damageEnemy(elite,1000,f.player);
  expect(f.player.elyraQuest.eliteDefeated).toBe(true);expect(f.player.elyraQuest.status).toBe('OBJECTIVE_COMPLETE');expect(f.player.coins).toBe(0);
  touch(f,ELYRA_POINTS.warden);touch(f,ELYRA_POINTS.warden);expect(f.player.elyraQuest.status).toBe('COMPLETED');expect(f.player.coins).toBe(CONFIG.elyra.rewardCoins);
  expect(f.player.obtainedRewards.filter(k=>k==='elyra:quest')).toHaveLength(1);
 });
 it('shares elite credit with nearby cooperative players but not remote players',()=>{
  const f=fixture();accept(f);const friend=f.auth.login('AmigaElyra',undefined).player,remote=f.auth.login('Distante',undefined).player;
  f.world.addPlayer(friend);f.world.addPlayer(remote);friend.elyraQuest.status=remote.elyraQuest.status='ACTIVE';
  f.world.teleport(friend,'elyra',3150);f.world.teleport(remote,'elyra',300);f.world.teleport(f.player,'elyra',3060);
  f.world.damageEnemy(f.world.enemies.get('elderbloom-1')!,1000,f.player);
  expect(f.player.elyraQuest.eliteDefeated).toBe(true);expect(friend.elyraQuest.eliteDefeated).toBe(true);expect(remote.elyraQuest.eliteDefeated).toBe(false);
 });
 it('requires reaching the upper secret, rewards once and protects full inventories',()=>{
  const f=fixture();f.world.teleport(f.player,'elyra',ELYRA_POINTS.secret.x);touch(f,{x:ELYRA_POINTS.secret.x,y:540});expect(f.player.elyraSecretFound).toBe(false);
  f.player.inventory=Array.from({length:CONFIG.inventory.slots},()=>({itemId:'stone' as const,quantity:99}));const before=structuredClone(f.player.inventory);
  touch(f,ELYRA_POINTS.secret);touch(f,ELYRA_POINTS.secret);expect(f.player.elyraSecretFound).toBe(true);expect(f.player.inventory).toEqual(before);
  expect(f.player.obtainedRewards.filter(k=>k==='elyra:secret')).toHaveLength(1);
  f.player.inventory.splice(-2);expect(f.repository.claimPending(f.player)).toBe(true);expect(countItem(f.player.inventory,'dew_amulet')).toBe(1);expect(countItem(f.player.inventory,'elderseed')).toBe(2);
 });
 it('enforces resource proximity, cooldown and capacity without destroying the resource',()=>{
  const f=fixture();f.world.teleport(f.player,'elyra',400);touch(f,{x:400,y:540});expect(countItem(f.player.inventory,'amberwood')).toBe(0);
  touch(f,ELYRA_POINTS.amberwood[0]);expect(countItem(f.player.inventory,'amberwood')).toBe(2);touch(f,ELYRA_POINTS.amberwood[0]);expect(countItem(f.player.inventory,'amberwood')).toBe(2);
  f.world.now+=CONFIG.elyra.gatherCooldown;touch(f,ELYRA_POINTS.amberwood[0]);expect(countItem(f.player.inventory,'amberwood')).toBe(4);
  expect(f.world.flushEvents().filter(e=>e.type==='gather')).toHaveLength(2);
 });
 it('persists Elyra quest, secret, materials and discovery across real SQLite close/open',()=>{
  const directory=mkdtempSync(join(tmpdir(),'narulem-elyra-')),path=join(directory,'save.sqlite');
  try{
   const first=new SqlitePlayerRepository(path),auth=new AuthService(first),account=auth.login('PersistElyra',undefined),p=account.player;
   p.region='elyra';p.x=2700;p.discoveredRegions.push('elyra');p.elyraSecretFound=true;p.elyraQuest={status:'COMPLETED',totems:ELYRA_POINTS.totems.map(t=>t.id),eliteDefeated:true,flowerCollected:true};
   first.grantReward(p,'elyra:secret',[{itemId:'dew_amulet',quantity:1}],60);first.close();
   const second=new SqlitePlayerRepository(path),restored=new AuthService(second).login(p.name,account.token).player;
   expect(restored.region).toBe('elyra');expect(restored.x).toBe(2700);expect(restored.discoveredRegions).toContain('elyra');expect(restored.elyraQuest).toEqual(p.elyraQuest);expect(restored.elyraSecretFound).toBe(true);expect(restored.coins).toBe(60);expect(countItem(restored.inventory,'dew_amulet')).toBe(1);second.close();
  }finally{rmSync(directory,{recursive:true,force:true});}
 });
});

describe('synchronized natural environment',()=>{
 it('has reproducible regional cycles, all four events and bounded dev overrides',()=>{
  const a=new EnvironmentService(),b=new EnvironmentService(),kinds=new Set();
  for(let i=0;i<4;i++){const now=1700000000000+i*CONFIG.environment.cycleMs;expect(a.current('elyra',now)).toEqual(b.current('elyra',now));kinds.add(a.current('elyra',now).kind);}
  expect(kinds.size).toBe(4);expect(a.force('__proto__','rain',1000)).toBe(false);expect(a.force('elyra','eclipse',1000)).toBe(false);
  expect(a.force('elyra','rain',1000)).toBe(true);expect(a.current('elyra',1001).kind).toBe('rain');
  expect(a.current('elyra',1000+CONFIG.environment.forcedDurationMs)).toEqual(b.current('elyra',1000+CONFIG.environment.forcedDurationMs));
 });
 it('sends the same environment to two peers and denies client-controlled weather/progression',async()=>{
  const app=await createGameServer({port:0,host:'127.0.0.1',dbPath:':memory:',dev:false,log:()=>{}}),sockets:WebSocket[]=[];
  const wait=async(predicate:()=>boolean)=>{const end=Date.now()+4000;while(!predicate()){if(Date.now()>end)throw new Error('WebSocket test timeout');await new Promise(resolve=>setTimeout(resolve,10));}};
  try{
   const peers=[0,1].map(index=>{const socket=new WebSocket(app.url),messages:ServerMessage[]=[];sockets.push(socket);socket.on('message',raw=>messages.push(JSON.parse(raw.toString()) as ServerMessage));return{socket,messages,index};});
   for(const peer of peers){await wait(()=>peer.socket.readyState===WebSocket.OPEN);peer.socket.send(JSON.stringify({type:'login',name:`ClimaTeste${peer.index}`}));await wait(()=>peer.messages.some(m=>m.type==='welcome'));}
   app.world.environment.force('elyra','mist',app.world.now);
   await wait(()=>peers.every(p=>p.messages.some(m=>m.type==='snapshot'&&m.world.environments.find(e=>e.region==='elyra')?.kind==='mist')));
   peers[0].socket.send(JSON.stringify({type:'dev',command:'forceWeather',region:'elyra',weather:'rain'} satisfies ClientMessage));
   peers[0].socket.send(JSON.stringify({type:'questComplete',quest:'elyra',coins:9999}));
   await wait(()=>peers[0].messages.filter(m=>m.type==='error').length>=2);
   expect(app.world.environment.current('elyra',app.world.now).kind).toBe('mist');
   for(const p of app.world.players.values()){expect(p.elyraQuest.status).toBe('NOT_STARTED');expect(p.coins).toBe(0);}
  }finally{for(const socket of sockets)socket.terminate();await app.close();}
 });
});
