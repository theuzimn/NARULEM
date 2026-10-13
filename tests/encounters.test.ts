import { afterEach, describe, expect, it } from 'vitest';
import { AuthService } from '../server/src/auth.js';
import { SqlitePlayerRepository } from '../server/src/repository.js';
import { GameWorld } from '../server/src/world.js';
import { CONFIG } from '../shared/config.js';

const repositories:SqlitePlayerRepository[]=[];
afterEach(()=>{for(const r of repositories.splice(0))r.close();});
function arena(){
 const repository=new SqlitePlayerRepository(':memory:');repositories.push(repository);
 const world=new GameWorld(repository,()=>{},()=>{});world.now=100000;
 const player=new AuthService(repository).login('TesteBoss',undefined).player;world.addPlayer(player);
 world.teleport(player,'arena',980);player.invulnerableUntil=0;
 const boss=world.enemies.get('guardian')!;
 world.step();world.now+=1501;
 return {world,player,boss};
}
describe('live encounter mechanics',()=>{
 it('plays a protected intro and closes the exit until victory',()=>{
  const {world,player,boss}=arena();world.resetBoss();world.step();
  expect(world.flushEvents().some(e=>e.type==='bossIntro')).toBe(true);
  const hp=boss.hp;world.damageEnemy(boss,100,player);expect(boss.hp).toBe(hp);
  player.x=65;world.handleAction(player.id,'interact');expect(player.region).toBe('arena');
  world.now+=1600;world.damageEnemy(boss,2000,player);world.now+=400;world.handleAction(player.id,'interact');
  expect(player.region).toBe('village');expect(boss.state).toBe('dead');
 });
 it('emits two moving waves in phase 2 and lets a jump avoid them',()=>{
  const {world,player,boss}=arena();boss.hp=800;boss.state='telegraph';boss.attackKind='wave';boss.telegraphUntil=world.now;
  player.y=430;player.vy=0;player.grounded=false;
  world.step();expect(boss.phase).toBe(2);expect(world.projectiles.size).toBe(2);expect(player.hp).toBe(120);
  const waves=[...world.projectiles.values()];expect(waves[0].vx).toBeLessThan(0);expect(waves[1].vx).toBeGreaterThan(0);
 });
 it('phase 3 charge cannot be parried but dash invulnerability prevents contact damage',()=>{
  const {world,player,boss}=arena();boss.hp=350;boss.state='telegraph';boss.attackKind='charge';boss.telegraphUntil=world.now;boss.facing=-1;
  world.handleAction(player.id,'parry');world.step();world.step();expect(boss.phase).toBe(3);expect(player.hp).toBeLessThan(120);
  player.hp=120;player.invulnerableUntil=0;player.x=boss.x-30;player.parryUntil=0;
  world.enemyRuntime.get(boss.id)!.hitIds.clear();world.handleAction(player.id,'dash');world.step();expect(player.hp).toBe(120);
 });
 it('jump escapes ground slam and successful parry stops a boss combo',()=>{
  const {world,player,boss}=arena();boss.state='telegraph';boss.attackKind='slam';boss.telegraphUntil=world.now;
  player.y=450;player.grounded=false;world.step();expect(player.hp).toBe(120);
  player.y=540;player.vy=0;player.grounded=true;player.x=boss.x-60;
  boss.state='telegraph';boss.attackKind='combo';boss.facing=-1;boss.telegraphUntil=world.now;
  world.handleAction(player.id,'parry');world.step();expect(player.hp).toBe(120);expect(boss.state).toBe('stagger');
  expect(boss.staggerUntil).toBeGreaterThan(world.now+1000);
 });
 it('resets an abandoned boss and controls ore replenishment',()=>{
  const {world,player,boss}=arena();world.step();boss.hp=400;
  world.teleport(player,'cave',470);world.now+=CONFIG.boss.resetMs+100;world.step();expect(boss.hp).toBe(boss.maxHp);expect(world.bossStartedAt).toBe(0);
  world.handleAction(player.id,'interact');const ore=world.ores.get('ore-c1')!;const first=player.inventory.find(i=>i.itemId==='iron')!.quantity;
  world.now+=400;world.handleAction(player.id,'interact');expect(player.inventory.find(i=>i.itemId==='iron')!.quantity).toBe(first);
  world.now=ore.availableAt+1;world.handleAction(player.id,'interact');expect(player.inventory.find(i=>i.itemId==='iron')!.quantity).toBe(first+1);
 });
});
