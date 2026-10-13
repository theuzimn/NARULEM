import {afterEach,describe,expect,it} from 'vitest';
import {BootFlow} from '../client/src/boot-flow.js';
import {savedProfile} from '../client/src/network.js';
import {canCancelAttack} from '../shared/combat-timing.js';
import {WEAPON_LIST,WEAPONS} from '../shared/weapons.js';
import {AuthService} from '../server/src/auth.js';
import {SqlitePlayerRepository} from '../server/src/repository.js';
import {GameWorld} from '../server/src/world.js';
import {addItem} from '../server/src/inventory.js';
const repos:SqlitePlayerRepository[]=[];
afterEach(()=>{for(const repo of repos.splice(0))repo.close();});
function fixture(){const repo=new SqlitePlayerRepository(':memory:');repos.push(repo);const world=new GameWorld(repo,()=>{},()=>{});world.now=100000;const player=new AuthService(repo).login('Controle',undefined).player;world.addPlayer(player);return{world,player};}
describe('Beta 0.4 real boot and resume flow',()=>{
 it('never enables play before fonts, atlas loading and scene initialization finish',()=>{
  const flow=new BootFlow();expect(flow.connect()).toBe(false);flow.assetProgress(.5);expect(flow.progress).toBe(.4);flow.assetProgress(.2);expect(flow.progress).toBe(.4);
  flow.assetProgress(1);flow.fontsReady();expect(flow.showMenu()).toBe(false);flow.sceneReady();expect(flow.showMenu()).toBe(true);expect(flow.progress).toBe(1);
  expect(flow.connect()).toBe(true);expect(flow.enterWorld()).toBe(false);flow.authenticated();expect(flow.enterWorld()).toBe(true);expect(flow.state).toBe('world');
 });
 it('can retry connection failures without replaying asset loading',()=>{const flow=new BootFlow();flow.assetProgress(1);flow.fontsReady();flow.sceneReady();flow.showMenu();flow.connect();flow.fail('offline');expect(flow.connect()).toBe(true);expect(flow.progress).toBe(1);});
 it('continue requires a locally stored name and credential and handles blocked storage',()=>{
  const data=new Map<string,string>([['narulem:last-name','Viajante']]);const storage={getItem:(key:string)=>data.get(key)??null};expect(savedProfile(storage)).toBeNull();data.set('narulem:token:viajante','x'.repeat(48));expect(savedProfile(storage)).toEqual({name:'Viajante'});expect(savedProfile({getItem:()=>{throw new Error('blocked');}})).toBeNull();
 });
});
describe('authoritative intent buffers and cancel windows',()=>{
 it('every weapon defines an animation, hitbox and explicit cancel timings',()=>{for(const w of WEAPON_LIST)for(const m of [...w.combo,w.skill]){expect(m.animationKey.startsWith('attack')).toBe(true);expect(m.hitbox).toBe(m.motion==='thrust'?'thrust':'arc');expect(m.cancel.dashStartupRatio).toBeLessThan(1);expect(m.cancel.parryRecoveryRatio).toBeGreaterThan(m.cancel.dashRecoveryRatio);}});
 it('blocks dash during the active strike and permits parry late in recovery',()=>{
  const {world,player}=fixture();addItem(player.inventory,'sword_vale');world.equip(player.id,'sword_vale');world.now+=300;world.handleAction(player.id,'attack');const attack=player.attack!,move=WEAPONS.sword_vale.combo[0];
  world.now=attack.startedAt+attack.startup+10;const stamina=player.stamina;expect(canCancelAttack(attack,move,'dash',world.now)).toBe(false);world.handleAction(player.id,'dash');expect(player.attack).toBe(attack);expect(player.stamina).toBe(stamina);
  world.now=attack.startedAt+attack.startup+attack.active+attack.recovery*.8;world.handleAction(player.id,'parry');expect(player.attack).toBeNull();expect(player.parryUntil).toBeGreaterThan(world.now);expect(player.cooldowns.attack).toBeGreaterThan(world.now);
 });
 it('buffers one late combo request, spends once, and ignores an early spam request',()=>{
  const {world,player}=fixture();addItem(player.inventory,'sword_vale');world.equip(player.id,'sword_vale');world.now+=300;world.handleAction(player.id,'attack');const id=player.attack!.id,end=player.cooldowns.attack;
  world.handleAction(player.id,'attack');expect(world.playerRuntime.get(player.id)!.pendingAttack).toBeNull();
  world.now=end-70;world.handleAction(player.id,'attack');world.handleAction(player.id,'attack');expect(player.stamina).toBe(96);world.step(end+1);expect(player.attack!.id).toBeGreaterThan(id);expect(player.combo).toBe(2);expect(player.stamina).toBe(92);
 });
 it('teleport and taking damage discard a buffered attack',()=>{
  const {world,player}=fixture();world.handleAction(player.id,'attack');world.now=player.cooldowns.attack-70;world.handleAction(player.id,'attack');expect(world.playerRuntime.get(player.id)!.pendingAttack).not.toBeNull();world.teleport(player,'forest',100);expect(world.playerRuntime.get(player.id)!.pendingAttack).toBeNull();
  world.now+=500;world.handleAction(player.id,'attack');world.now=player.cooldowns.attack-70;world.handleAction(player.id,'attack');player.invulnerableUntil=0;world.damagePlayer(player,10);expect(world.playerRuntime.get(player.id)!.pendingAttack).toBeNull();
 });
 it('consumption and landing publish actual events for presentation',()=>{
  const {world,player}=fixture();player.hp=40;addItem(player.inventory,'potion');world.handleAction(player.id,'potion');expect(world.flushEvents().some(e=>e.type==='consume')).toBe(true);player.grounded=false;player.y=537;player.vy=500;world.step();expect(world.flushEvents().find(e=>e.type==='land')?.amount).toBe(500);
 });
});
