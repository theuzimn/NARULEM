import { afterEach, describe, expect, it } from 'vitest';
import { CONFIG } from '../shared/config.js';
import { MATERIALS } from '../shared/materials.js';
import { ITEMS } from '../shared/items.js';
import { CATEGORIES, getWeapon, WEAPONS, WEAPON_LIST } from '../shared/weapons.js';
import type { WeaponId } from '../shared/weapon-types.js';
import { AuthService } from '../server/src/auth.js';
import { addItem, countItem } from '../server/src/inventory.js';
import { safePlayerState } from '../server/src/player.js';
import { SqlitePlayerRepository } from '../server/src/repository.js';
import { GameWorld } from '../server/src/world.js';

const repositories:SqlitePlayerRepository[]=[];
afterEach(()=>{for(const repository of repositories.splice(0))repository.close();});
function fixture(){
 const repository=new SqlitePlayerRepository(':memory:');repositories.push(repository);
 const world=new GameWorld(repository,()=>{},()=>{});world.now=100000;
 const auth=new AuthService(repository),{player,token}=auth.login('Armeiro',undefined);world.addPlayer(player);
 return {repository,world,auth,player,token};
}
function ticks(world:GameWorld,count:number){for(let i=0;i<count;i++)world.step();}
function equip(f:ReturnType<typeof fixture>,id:WeaponId){addItem(f.player.inventory,id);expect(f.world.equip(f.player.id,id)).toBe(true);ticks(f.world,8);}

describe('data driven arsenal',()=>{
 it('defines thirty original usable weapons, ten categories and thirteen material records',()=>{
  expect(WEAPON_LIST).toHaveLength(30);expect(Object.keys(CATEGORIES)).toHaveLength(10);expect(Object.keys(MATERIALS)).toHaveLength(13);
  expect(new Set(WEAPON_LIST.map(w=>w.name)).size).toBe(30);
  for(const w of WEAPON_LIST){
   expect(ITEMS[w.id].weaponId).toBe(w.id);expect(MATERIALS[w.material]).toBeDefined();
   expect(w.icon).toBe(`/assets/icons/${w.id}.png`);expect(w.sprite).toBe(`/assets/weapons/${w.id}.png`);
   expect(w.lore.length).toBeGreaterThan(30);expect(w.combo.length).toBeGreaterThanOrEqual(3);
   expect(w.pivot).toEqual({x:24,y:72});
   for(const attack of [...w.combo,w.skill]){
    expect(attack.startup).toBeGreaterThan(0);expect(attack.active).toBeGreaterThan(33);expect(attack.recovery).toBeGreaterThan(0);
    expect(attack.damage).toBeGreaterThan(0);expect(attack.hitOffsets.every(offset=>offset>=0&&offset<attack.active)).toBe(true);
   }
  }
  const profiles=Object.keys(CATEGORIES).map(c=>WEAPONS[`${c}_vale` as WeaponId]).map(w=>JSON.stringify(w.combo));
  expect(new Set(profiles).size).toBe(10);expect(getWeapon(null)).toBeNull();
 });
 it('migrates an alpha save without deleting inventory, quest, money or reconnect identity',()=>{
  const {player,repository,auth,token}=fixture();
  const old=JSON.parse(JSON.stringify(player));delete old.equippedWeapon;delete old.attack;delete old.obtainedRewards;
  old.coins=219;old.quest.status='COMPLETED';old.secretFound=true;
  repository.database.prepare('UPDATE players SET state=? WHERE id=?').run(JSON.stringify(old),player.id);
  const migrated=auth.login(player.name,token).player;
  expect(migrated.inventory).toEqual(player.inventory);expect(migrated.equippedWeapon).toBe('sword');expect(migrated.attack).toBeNull();
  expect(migrated.obtainedRewards).toEqual([]);expect(migrated.coins).toBe(219);expect(migrated.quest.status).toBe('COMPLETED');
  expect(migrated.id).toBe(player.id);expect(migrated.secretFound).toBe(true);
  migrated.equippedWeapon=null;expect(safePlayerState(migrated).equippedWeapon).toBeNull();
 });
});

describe('authoritative weapon timing and equipment',()=>{
 it('rejects unowned or invented weapons, and unequipping cannot bypass recovery or skill cooldown',()=>{
  const f=fixture(),{world,player}=f;
  expect(world.equip(player.id,'hammer_ancient')).toBe(false);expect(world.equip(player.id,'__proto__')).toBe(false);
  equip(f,'sword_vale');world.handleAction(player.id,'skill');const skillCooldown=player.cooldowns.skill;
  expect(world.equip(player.id,null)).toBe(false);expect(world.equip(player.id,'sword')).toBe(false);
  ticks(world,30);expect(world.equip(player.id,null)).toBe(true);ticks(world,8);
  world.handleAction(player.id,'attack');expect(player.attack).toBeNull();
  expect(world.equip(player.id,'sword')).toBe(true);ticks(world,8);world.handleAction(player.id,'skill');
  expect(player.attack).toBeNull();expect(player.cooldowns.skill).toBe(skillCooldown);
 });
 it('delays damage until active frames and hits each target once across the active window',()=>{
  const f=fixture(),{world,player}=f;equip(f,'sword_vale');world.teleport(player,'ruins',400);
  const enemy=world.enemies.get('sentinel-1')!;enemy.x=440;enemy.nextAttack=Infinity;
  world.handleAction(player.id,'attack');const initial=enemy.hp;
  ticks(world,2);expect(enemy.hp).toBe(initial);ticks(world,1);expect(enemy.hp).toBe(initial-WEAPONS.sword_vale.combo[0].damage);
  ticks(world,2);expect(enemy.hp).toBe(initial-WEAPONS.sword_vale.combo[0].damage);
  const attackId=player.attack!.id;world.handleAction(player.id,'attack');expect(player.attack!.id).toBe(attackId);
 });
 it('locks aim at startup even when client sends an opposite direction before impact',()=>{
  const f=fixture(),{world,player}=f;equip(f,'sword_vale');world.teleport(player,'ruins',700);
  const enemy=world.enemies.get('sentinel-1')!;enemy.x=640;enemy.nextAttack=Infinity;
  world.handleAction(player.id,'attack');
  world.setInput(player.id,{seq:1,move:0,walk:false,aimX:-1,aimY:0});
  expect(player.attack!.aimX).toBe(1);expect(player.facing).toBe(1);ticks(world,5);expect(enemy.hp).toBe(132);
 });
 it('dual daggers resolve two scheduled contacts without unlimited multi-hit damage',()=>{
  const f=fixture(),{world,player}=f;equip(f,'daggers_vale');world.teleport(player,'ruins',400);
  const enemy=world.enemies.get('sentinel-1')!;enemy.x=425;enemy.nextAttack=Infinity;
  world.handleAction(player.id,'attack');ticks(world,2);expect(enemy.hp).toBe(124);
  ticks(world,2);expect(enemy.hp).toBe(116);ticks(world,1);expect(enemy.hp).toBe(116);
 });
 it('spear reaches farther but its thrust corridor rejects high targets and foes behind the player',()=>{
  const f=fixture(),{world,player}=f;equip(f,'spear_vale');world.teleport(player,'ruins',400);
  const first=world.enemies.get('sentinel-1')!,behind=world.enemies.get('sentinel-2')!,high=world.enemies.get('sentinel-3')!;
  first.x=535;behind.x=350;high.x=480;high.y=400;
  first.nextAttack=behind.nextAttack=high.nextAttack=Infinity;
  world.handleAction(player.id,'attack');ticks(world,5);
  expect(first.hp).toBe(112);expect(behind.hp).toBe(132);expect(high.hp).toBe(132);
 });
 it('heavy weapons consume stamina and their third hit has increased stagger',()=>{
  const f=fixture(),{world,player}=f;equip(f,'hammer_vale');world.teleport(player,'ruins',400);
  const enemy=world.enemies.get('sentinel-1')!;enemy.x=445;enemy.hp=enemy.maxHp=1000;enemy.nextAttack=Infinity;
  const w=WEAPONS.hammer_vale;player.combo=2;player.lastAttack=world.now;
  world.handleAction(player.id,'attack');expect(player.stamina).toBe(100-w.combo[2].stamina);
  ticks(world,11);expect(enemy.hp).toBe(1000-w.combo[2].damage);
  expect(enemy.staggerUntil-world.now).toBeGreaterThanOrEqual(w.combo[0].stagger*1.5);
 });
 it('dash cancels pending hit but keeps the spent stamina and attack recovery',()=>{
  const f=fixture(),{world,player}=f;equip(f,'greatsword_vale');world.teleport(player,'ruins',400);
  const enemy=world.enemies.get('sentinel-1')!;enemy.x=450;enemy.nextAttack=Infinity;
  world.handleAction(player.id,'attack');const cooldown=player.cooldowns.attack;
  world.handleAction(player.id,'dash');expect(player.attack).toBeNull();expect(player.stamina).toBe(65);
  ticks(world,12);expect(enemy.hp).toBe(132);expect(player.cooldowns.attack).toBe(cooldown);
 });
});

describe('real passive effects and acquisition',()=>{
 it('pickaxe doubles mining output and katana adds four stamina to perfect parry',()=>{
  const f=fixture(),{world,player}=f;equip(f,'pickaxe_vale');world.teleport(player,'cave',470);
  world.handleAction(player.id,'interact');expect(countItem(player.inventory,'iron')).toBe(2);
  world.now+=500;expect(world.equip(player.id,'sword')).toBe(true);ticks(world,8);
  world.ores.get('ore-c1')!.availableAt=0;world.handleAction(player.id,'interact');expect(countItem(player.inventory,'iron')).toBe(3);
  equip(f,'katana_vale');player.invulnerableUntil=0;player.stamina=100;
  world.handleAction(player.id,'parry');world.now+=30;world.damagePlayer(player,25,world.enemies.get('sentinel-1'));
  expect(player.stamina).toBe(98);
 });
 it('keeps full-inventory rewards durable and applies each source only once',()=>{
  const {world,player,repository}=fixture();
  player.inventory=Array.from({length:CONFIG.inventory.slots},()=>({itemId:'stone' as const,quantity:99}));
  const before=structuredClone(player.inventory);
  expect(repository.grantReward(player,'test:weapon',[{itemId:'hammer_ancient',quantity:1}])).toBe(true);
  expect(repository.grantReward(player,'test:weapon',[{itemId:'hammer_ancient',quantity:1}])).toBe(false);
  expect(player.inventory).toEqual(before);expect(repository.claimPending(player)).toBe(false);
  player.inventory.pop();expect(repository.claimPending(player)).toBe(true);expect(countItem(player.inventory,'hammer_ancient')).toBe(1);
  expect(repository.findByName(player.name)!.player.obtainedRewards).toContain('test:weapon');
  world.devCommand(player.id,{type:'dev',command:'weaponLab',itemId:'spear_ancient'});
  expect(countItem(player.inventory,'spear_ancient')).toBe(0);expect(player.inventory).toHaveLength(CONFIG.inventory.slots);
 });
 it('provides all thirty weapons through real NPC, exploration, quest, secret, boss and enemy sources',()=>{
  const {world,player}=fixture();
  const interact=()=>{world.now+=400;world.handleAction(player.id,'interact');};
  player.x=620;for(let i=0;i<11;i++)interact();
  expect(WEAPON_LIST.filter(w=>w.acquisition==='npc').every(w=>countItem(player.inventory,w.id)===1)).toBe(true);
  world.teleport(player,'cave',620);for(let i=0;i<11;i++)interact();
  expect(WEAPON_LIST.filter(w=>w.acquisition==='exploration').every(w=>countItem(player.inventory,w.id)===1)).toBe(true);
  world.teleport(player,'village',910);player.quest={status:'OBJECTIVE_COMPLETE',kills:3,fragment:true,investigated:true};interact();
  expect(countItem(player.inventory,'sword_ancient')).toBe(1);expect(countItem(player.inventory,'spear_ancient')).toBe(1);
  world.teleport(player,'cave',145);interact();expect(countItem(player.inventory,'scythe_ancient')).toBe(1);
  world.teleport(player,'arena',800);const boss=world.enemies.get('guardian')!;world.damageEnemy(boss,2000,player);
  expect(countItem(player.inventory,'greatsword_ancient')).toBe(1);expect(countItem(player.inventory,'hammer_ancient')).toBe(1);
  for(let i=0;i<3;i++){
   world.teleport(player,'forest',1000);const wolf=world.spawnEnemy(`reward-wolf-${i}`,'wolf','forest',1000);
   world.damageEnemy(wolf,1000,player);player.x=wolf.x;world.step();
  }
  world.teleport(player,'ruins',900);const sentinel=world.spawnEnemy('reward-sentinel','sentinel','ruins',900);
  world.damageEnemy(sentinel,1000,player);player.x=sentinel.x;world.step();
  for(const weapon of WEAPON_LIST)expect(countItem(player.inventory,weapon.id),weapon.name).toBe(1);
 });
});
