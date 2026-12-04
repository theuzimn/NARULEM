import { randomUUID } from 'node:crypto';
import { CONFIG } from '../../shared/config.js';
import { ITEMS } from '../../shared/items.js';
import { getWeapon, WEAPONS, WEAPON_LIST } from '../../shared/weapons.js';
import type { AttackDefinition, WeaponId } from '../../shared/weapon-types.js';
import { stepBody } from '../../shared/physics.js';
import { ENEMY_SPAWNS, REGIONS, SECRET, SPAWN } from '../../shared/world.js';
import type { Action, ClientMessage, DropState, EnemyState, GameEvent, InputState, ItemId, OreState, PlayerState, ProjectileState, RegionId, ServerMessage, WorldSnapshot } from '../../shared/types.js';
import { canUse, parryResult } from './combat.js';
import { makeEnemy, tickEnemies, tickProjectiles, type EnemyRuntime } from './enemies.js';
import { addItem, countItem, removeItem } from './inventory.js';
import { guardDialogue, updateQuest } from './quest.js';
import type { WorldRepository } from './repository.js';
import { attackDuration, weaponContact } from './weapon-combat.js';
import { canCancelAttack } from '../../shared/combat-timing.js';
import { EnvironmentService } from './environment.js';
import { ElyraService, newElyraQuest } from './elyra.js';
import { LivingWorldService } from './living-world/service.js';

export interface PlayerRuntime { input: InputState; lastInput: number; staminaSpent: number; interactionAt: number; lastGrounded: number; jumpBufferedUntil: number; pendingAttack:{skill:boolean;until:number;weaponId:WeaponId}|null }
export class GameWorld {
  readonly players = new Map<string, PlayerState>();
  readonly enemies = new Map<string, EnemyState>();
  readonly enemyRuntime = new Map<string, EnemyRuntime>();
  readonly playerRuntime = new Map<string, PlayerRuntime>();
  readonly ores = new Map<string, OreState>();
  readonly drops = new Map<string, DropState>();
  readonly projectiles = new Map<string, ProjectileState>();
  readonly bossParticipants = new Set<string>();
  readonly environment = new EnvironmentService();
  readonly elyra:ElyraService;
  readonly livingWorld: LivingWorldService;
  /** Observable degradation; memory failures never deny an existing quest or combat action. */
  npcPersistenceFailures = 0;
  private bossParticipantPlayers = new Map<string, PlayerState>();
  private attackTargets = new Map<string, Map<number, Set<string>>>();
  private attackSerial = 0;
  now = Date.now();
  tick = 0;
  bossStartedAt = 0;
  private eventId = 0;
  private events: GameEvent[] = [];
  constructor(readonly repository: WorldRepository, readonly send: (playerId: string, message: ServerMessage) => void = () => {}, readonly log: (message: string) => void = console.log) {
    this.livingWorld = new LivingWorldService(repository.npcs, this.now);
    this.elyra=new ElyraService(repository,{now:()=>this.now,weather:()=>this.environment.current('elyra',this.now).kind,send:this.send,event:event=>this.event(event),log:this.log});
    for (const spawn of ENEMY_SPAWNS) this.spawnEnemy(spawn.id, spawn.kind, spawn.region, spawn.x);
    for (const [id, region, x, kind] of [
      ['ore-v1', 'village', 440, 'stone'], ['ore-f1', 'forest', 870, 'stone'],
      ['ore-c1', 'cave', 470, 'iron'], ['ore-c2', 'cave', 1090, 'iron'],
      ['ore-r1', 'ruins', 710, 'stone'],['ore-e1','elyra',1070,'stone'],['ore-e2','elyra',3270,'iron']
    ] as const) this.ores.set(id, { id, region, x, y: 540, kind, availableAt: 0 });
  }
  id(prefix: string): string { return `${prefix}-${randomUUID()}`; }
  spawnEnemy(id: string, kind: EnemyState['kind'], region: RegionId, x: number): EnemyState {
    const enemy = makeEnemy(id, kind, region, x);
    this.enemies.set(id, enemy);
    this.enemyRuntime.set(id, { spawnX: x, attackIndex: 0, attackUntil: 0, comboLeft: 0, hitIds: new Set(), lastOccupied: this.now, contributors: new Map() });
    return enemy;
  }
  addPlayer(player: PlayerState): void {
    player.attack = null;
    player.obtainedRewards ??= [];
    player.discoveredRegions??=['village'];player.elyraQuest??=newElyraQuest();player.elyraSecretFound??=false;
    if(!player.discoveredRegions.includes(player.region))player.discoveredRegions.push(player.region);
    this.progressionRewards(player);
    this.repository.claimPending(player);
    this.players.set(player.id, player);
    this.playerRuntime.set(player.id, { input: { seq: -1, move: 0, walk: false, aimX: 1, aimY: 0 }, lastInput: this.now, staminaSpent: 0, interactionAt: 0, lastGrounded: this.now, jumpBufferedUntil: 0, pendingAttack:null });
  }
  removePlayer(id: string): void {
    const player = this.players.get(id);
    if (player) this.repository.save(player);
    this.players.delete(id);
    this.playerRuntime.delete(id);
    this.attackTargets.delete(id);
  }
  setInput(id: string, input: unknown): boolean {
    const player = this.players.get(id);
    const runtime = this.playerRuntime.get(id);
    if (!player || !runtime || !input || typeof input !== 'object') return false;
    const data = input as Record<string, unknown>;
    if (!Number.isSafeInteger(data.seq) || (data.seq as number) < 0 || (data.seq as number) <= player.lastInputSeq || (data.seq as number) > 2 ** 31 - 1 ||
      typeof data.move !== 'number' || !Number.isFinite(data.move) || Math.abs(data.move) > 1 || typeof data.walk !== 'boolean' ||
      typeof data.aimX !== 'number' || !Number.isFinite(data.aimX) || typeof data.aimY !== 'number' || !Number.isFinite(data.aimY)) return false;
    const length = Math.hypot(data.aimX, data.aimY);
    runtime.input = { seq: data.seq as number, move: data.move, walk: data.walk, aimX: length > 0.001 ? data.aimX / length : player.facing, aimY: length > 0.001 ? data.aimY / length : 0 };
    runtime.lastInput = this.now;
    player.lastInputSeq = runtime.input.seq;
    if (player.attack) return true;
    if (Math.abs(runtime.input.aimX) > 0.1) player.facing = runtime.input.aimX < 0 ? -1 : 1;
    else if (runtime.input.move) player.facing = runtime.input.move < 0 ? -1 : 1;
    return true;
  }
  handleAction(id: string, action: Action): void {
    const p = this.players.get(id);
    const runtime = this.playerRuntime.get(id);
    if (!p || !runtime || p.hp <= 0) return;
    const now = this.now;
    switch (action) {
      case 'jump':
        runtime.jumpBufferedUntil = now + CONFIG.player.jumpBufferMs;
        this.tryJump(p, runtime);
        break;
      case 'dash':
        if (!canUse(p, 'dash', now, CONFIG.dash.cost) || !this.canCancel(p,'dash')) break;
        runtime.pendingAttack=null;
        p.stamina -= CONFIG.dash.cost;
        runtime.staminaSpent = now;
        p.cooldowns.dash = now + CONFIG.dash.cooldown;
        p.dashUntil = now + CONFIG.dash.duration;
        p.invulnerableUntil = Math.max(p.invulnerableUntil, now + CONFIG.dash.invulnerability);
        p.parryUntil = 0;
        p.attack = null; this.attackTargets.delete(p.id);
        p.vx = (runtime.input.move ? Math.sign(runtime.input.move) : p.facing) * CONFIG.dash.speed;
        this.event({ type: 'dash', region: p.region, x: p.x, y: p.y, actorId: id });
        break;
      case 'parry':
        if (!canUse(p, 'parry', now, CONFIG.parry.cost) || p.dashUntil > now || !this.canCancel(p,'parry')) break;
        p.attack=null;this.attackTargets.delete(p.id);runtime.pendingAttack=null;
        p.stamina -= CONFIG.parry.cost;
        runtime.staminaSpent = now;
        p.cooldowns.parry = now + CONFIG.parry.cooldown;
        p.parryStarted = now;
        p.parryUntil = now + CONFIG.parry.window;
        this.event({ type: 'parry', region: p.region, x: p.x, y: p.y, actorId: id });
        break;
      case 'attack': this.requestAttack(p, runtime, false); break;
      case 'skill': this.requestAttack(p, runtime, true); break;
      case 'interact':
        if (runtime.interactionAt > now) break;
        runtime.interactionAt = now + 350;
        this.interact(p);
        break;
      case 'potion':
        if (!canUse(p, 'potion', now) || p.hp >= p.maxHp || !removeItem(p.inventory, 'potion')) break;
        p.hp = Math.min(p.maxHp, p.hp + CONFIG.potion.heal);
        p.cooldowns.potion = now + CONFIG.potion.cooldown;
        this.event({ type: 'consume', region: p.region, x: p.x, y: p.y, actorId: p.id, text: '+60 HP' });
        break;
    }
  }
  private canCancel(p:PlayerState,action:'dash'|'parry'):boolean {
    if(!p.attack)return true;
    const weapon=getWeapon(p.attack.weaponId);if(!weapon)return false;
    return canCancelAttack(p.attack,p.attack.skill?weapon.skill:weapon.combo[p.attack.comboIndex],action,this.now);
  }
  private requestAttack(p:PlayerState,runtime:PlayerRuntime,skill:boolean):void {
    if(!p.equippedWeapon)return;
    const remaining=p.cooldowns.attack-this.now;
    if(remaining>0&&remaining<=CONFIG.combat.attackBufferMs&&p.attack){
      runtime.pendingAttack={skill,until:this.now+CONFIG.combat.attackBufferMs+1000/CONFIG.tickRate,weaponId:p.equippedWeapon};return;
    }
    this.attack(p,runtime,skill);
  }
  private attack(p: PlayerState, runtime: PlayerRuntime, skill: boolean): void {
    const weapon = getWeapon(p.equippedWeapon);
    if (!weapon || !countItem(p.inventory, weapon.id)) return;
    const cooldown = skill ? 'skill' : 'attack';
    if (!canUse(p, cooldown, this.now) || p.attack || p.dashUntil > this.now || p.parryUntil > this.now || p.cooldowns.attack > this.now) return;
    const combo = skill ? 0 : this.now - p.lastAttack <= Math.max(CONFIG.combat.comboWindow, 1300) ? p.combo % weapon.combo.length + 1 : 1;
    const definition = skill ? weapon.skill : weapon.combo[combo - 1];
    if (p.stamina < definition.stamina) { this.send(p.id, {type:'notice',text:'Stamina insuficiente para este golpe.'}); return; }
    p.stamina -= definition.stamina; if (definition.stamina) runtime.staminaSpent = this.now;
    p.combo = combo;
    p.lastAttack = this.now;
    p.cooldowns[cooldown] = this.now + (skill ? weapon.skillCooldown : attackDuration(definition));
    p.cooldowns.attack = this.now + attackDuration(definition);
    p.attack = {id:++this.attackSerial,weaponId:weapon.id,comboIndex:Math.max(0,combo-1),startedAt:this.now,startup:definition.startup,active:definition.active,recovery:definition.recovery,aimX:runtime.input.aimX,aimY:runtime.input.aimY,skill};
    this.attackTargets.set(p.id, new Map());
    this.event({ type: 'attack', region: p.region, x: p.x, y: p.y, actorId: p.id, amount: p.combo, text: skill ? 'skill' : weapon.category,weaponId:weapon.id,combo:p.attack.comboIndex,attackId:p.attack.id });
  }
  equip(id:string, itemId:unknown):boolean {
    const p=this.players.get(id);
    if(!p||p.hp<=0||p.attack||p.dashUntil>this.now||p.parryUntil>this.now||p.cooldowns.attack>this.now) return false;
    if(itemId!==null&&(typeof itemId!=='string'||!Object.hasOwn(WEAPONS,itemId)||!countItem(p.inventory,itemId as WeaponId))) return false;
    this.playerRuntime.get(id)!.pendingAttack=null;
    p.equippedWeapon=itemId as WeaponId|null; p.combo=0; p.lastAttack=0;
    p.cooldowns.attack=Math.max(p.cooldowns.attack,this.now+250);
    this.event({type:'equip',region:p.region,x:p.x,y:p.y,actorId:p.id,weaponId:p.equippedWeapon??undefined});
    return true;
  }
  private resolveAttack(p:PlayerState):void {
    const attack=p.attack;
    if(!attack)return;
    const weapon=getWeapon(attack.weaponId)!;
    const definition=attack.skill?weapon.skill:weapon.combo[attack.comboIndex];
    const elapsed=this.now-attack.startedAt;
    if(elapsed>=attackDuration(definition)){p.attack=null;this.attackTargets.delete(p.id);return;}
    if(elapsed<definition.startup||elapsed>=definition.startup+definition.active)return;
    const hitSets=this.attackTargets.get(p.id)!;
    for(let index=0;index<definition.hitOffsets.length;index++){
      const begins=definition.startup+definition.hitOffsets[index];
      const ends=definition.startup+(definition.hitOffsets[index+1]??definition.active);
      if(elapsed<begins||elapsed>=ends)continue;
      let hits=hitSets.get(index);if(!hits){hits=new Set();hitSets.set(index,hits);}
      for(const enemy of this.enemies.values()){
        if(hits.has(enemy.id)||!weaponContact(p,enemy,definition))continue;
        hits.add(enemy.id);
        this.damageEnemy(enemy,Math.round(definition.damage/definition.hitOffsets.length),p,definition);
      }
      for(const ore of this.ores.values()){
        if(ore.region===p.region&&Math.hypot(ore.x-p.x,ore.y-p.y)<=definition.range&&(ore.x-p.x)*attack.aimX>=-15&&!hits.has(ore.id)){hits.add(ore.id);this.mine(p,ore);}
      }
    }
  }
  damageEnemy(enemy: EnemyState, amount: number, attacker: PlayerState, definition?:AttackDefinition): void {
    if (enemy.hp <= 0 || amount <= 0) return;
    if(enemy.kind==='guardian'&&this.bossStartedAt&&this.now<this.bossStartedAt+1500)return;
    enemy.hp = Math.max(0, enemy.hp - amount);
    const runtime = this.enemyRuntime.get(enemy.id)!;
    runtime.contributors.set(attacker.id, this.now);
    if (enemy.kind === 'guardian') this.registerBossParticipant(attacker);
    if (enemy.kind !== 'guardian') enemy.x = Math.max(30, Math.min(REGIONS[enemy.region].width-30, enemy.x + Math.sign(enemy.x - attacker.x) * (definition?.knockback??CONFIG.combat.knockback*0.12)*(enemy.kind==='elderbloom'?0.4:1)));
    if(definition&&enemy.kind!=='guardian'&&enemy.hp>0){enemy.staggerUntil=Math.max(enemy.staggerUntil,this.now+definition.stagger*(enemy.kind==='elderbloom'?CONFIG.elyra.eliteStaggerResistance:1));enemy.state='stagger';enemy.vx=0;}
    this.event({ type: 'hit', region: enemy.region, x: enemy.x, y: enemy.y - 22, actorId: attacker.id, targetId: enemy.id, amount,weaponId:attacker.equippedWeapon??undefined,combo:attacker.attack?.comboIndex,attackId:attacker.attack?.id });
    if (enemy.hp === 0) this.killEnemy(enemy);
  }
  damagePlayer(player: PlayerState, damage: number, source?: EnemyState, unblockable = false): boolean {
    if (player.hp <= 0 || player.invulnerableUntil > this.now) return false;
    const result = parryResult(player, this.now, unblockable);
    if (result !== 'none') {
      const perfect = result === 'perfect';
      if (source && source.hp > 0) {
        source.staggerUntil = this.now + (perfect ? CONFIG.parry.perfectStagger : CONFIG.parry.stagger);
        source.state = 'stagger';
        source.vx = 0;
        if (source.kind === 'guardian') this.registerBossParticipant(player);
      }
      player.parryUntil = 0;
      player.invulnerableUntil = this.now + 180;
      if (perfect) player.stamina = Math.min(CONFIG.player.stamina, player.stamina + CONFIG.parry.refund + (getWeapon(player.equippedWeapon)?.category==='katana'?4:0));
      this.event({ type: perfect ? 'perfect' : 'parry', region: player.region, x: player.x, y: player.y - 18, actorId: player.id, targetId: source?.id, text: perfect ? 'PERFECT PARRY' : 'PARRY' });
      return false;
    }
    player.hp = Math.max(0, player.hp - damage);
    player.attack=null;this.attackTargets.delete(player.id);this.playerRuntime.get(player.id)!.pendingAttack=null;
    if (source?.kind === 'guardian') this.registerBossParticipant(player);
    player.invulnerableUntil = this.now + 360;
    player.vx = (source ? Math.sign(player.x - source.x) || 1 : 1) * 220;
    player.vy = -160;
    player.grounded = false;
    this.event({ type: 'hit', region: player.region, x: player.x, y: player.y - 25, actorId: source?.id, targetId: player.id, amount: damage });
    if (!player.hp) {
      player.deadUntil = this.now + CONFIG.player.respawnMs;
      player.dashUntil = player.parryUntil = 0;
      this.event({ type: 'death', region: player.region, x: player.x, y: player.y, actorId: player.id });
      this.log(`morte: ${player.name}`);
    }
    return true;
  }
  private killEnemy(enemy: EnemyState): void {
    enemy.state = 'dead'; enemy.vx = 0; enemy.respawnAt = this.now + CONFIG.enemies[enemy.kind].respawn;
    this.event({ type: 'death', region: enemy.region, x: enemy.x, y: enemy.y, actorId: enemy.id });
    if (enemy.kind === 'guardian') {
      const participants = [...this.bossParticipants].map(id => this.players.get(id) ?? this.bossParticipantPlayers.get(id)).filter((p): p is PlayerState => !!p);
      const date = new Date(this.now).toISOString();
      const ids = this.repository.recordBossClear(participants, { id: randomUUID(), boss: 'guardian', group: participants.map(p => p.id), durationMs: Math.max(0, this.now - this.bossStartedAt), date });
      for(const p of participants)this.progressionRewards(p);
      this.event({ type: 'victory', region: enemy.region, x: enemy.x, y: enemy.y, actorId: enemy.id, text: 'GUARDIÃO DERROTADO • O VALE RESPIRA' });
      for (const p of participants) this.send(p.id, { type: 'notice', text: ids.includes(p.id) ? 'Primeira vitória registrada! +100 moedas e Insígnia do Vale (entrega automática quando houver espaço).' : 'Vitória cooperativa! Sua primeira vitória já está registrada.' });
      this.log(`boss derrotado: ${participants.map(p => p.name).join(', ')} · ${Math.round((this.now - this.bossStartedAt) / 1000)}s`);
      this.projectiles.clear(); this.bossParticipants.clear(); this.bossParticipantPlayers.clear(); this.bossStartedAt = 0;
      return;
    }
    const contributors = this.enemyRuntime.get(enemy.id)!.contributors;
    const players = [...this.players.values()].filter(p => p.hp > 0 && p.region === enemy.region && (Math.abs(p.x - enemy.x) < 500 || (contributors.get(p.id) ?? 0) > this.now - 20000));
    for (const player of players) {
      if(enemy.kind==='elderbloom')this.elyra.eliteDefeated(player);
      if(enemy.kind==='thornling'||enemy.kind==='mistwolf'||enemy.kind==='elderbloom'){
        this.createDrop(player,enemy,enemy.kind==='thornling'?'amberwood':enemy.kind==='mistwolf'?'mistpetal':'elderseed');
        if(enemy.kind!=='thornling')this.createDrop(player,{...enemy,x:enemy.x+18},'potion');
        continue;
      }
      if (enemy.kind === 'sentinel' && player.quest.status === 'ACTIVE') { player.quest.kills = Math.min(CONFIG.quest.requiredKills, player.quest.kills + 1); updateQuest(player); }
      const itemId: ItemId = enemy.kind === 'slime' ? 'gel' : enemy.kind === 'wolf' ? 'pelt' : 'fragment';
      this.createDrop(player, enemy, itemId);
      if (enemy.kind === 'sentinel' || enemy.kind === 'wolf') this.createDrop(player, { ...enemy, x: enemy.x + 15 }, 'potion');
      const weaponDrops:WeaponId[]=enemy.kind==='wolf'?['short_sword_ancient','katana_ancient','daggers_ancient']:enemy.kind==='sentinel'?['pickaxe_ancient']:[];
      const reward=weaponDrops.find(id=>!player.obtainedRewards.includes(`drop:${id}`)&&![...this.drops.values()].some(d=>d.ownerId===player.id&&d.itemId===id));
      if(reward)this.createDrop(player,{...enemy,x:enemy.x-12},reward);
      this.createDrop(player,{...enemy,x:enemy.x+24},enemy.kind==='sentinel'?'grey_steel':enemy.kind==='wolf'?'dusk_essence':'ironroot');
    }
  }
  private createDrop(player: PlayerState, source: { region: RegionId; x: number; y: number }, itemId: ItemId): void {
    const id = this.id('drop');
    this.drops.set(id, { id, region: source.region, x: source.x, y: source.y, itemId, quantity: 1, ownerId: player.id, expiresAt: this.now + 90000 });
  }
  private interact(p: PlayerState): void {
    const region = REGIONS[p.region];
    const near = (object: {x: number; y: number}) => Math.hypot(p.x - object.x, p.y - object.y) <= CONFIG.interactionRange;
    const npc = region.npcs.find(near);
    if (npc) {
      let greeting = '';
      try { greeting = this.livingWorld.interact(p.region, npc, p.id, this.now).greeting + '\n\n'; }
      catch (error) { this.npcMemoryFailure(error); }
      this.event({type:'interact',region:p.region,x:p.x,y:p.y,actorId:p.id,targetId:npc.id});
      if(npc.id==='warden')this.elyra.warden(p,greeting);
      else if (npc.id === 'guard') {
        const result = guardDialogue(p);
        this.send(p.id, { type: 'dialogue', title: 'Guarda • Ecos das Ruínas', text: greeting + result.text });
        if (result.completed) { this.progressionRewards(p); this.repository.save(p); this.log(`quest completada: ${p.name}`); }
      } else if(npc.id==='smith'){
        const reward=WEAPON_LIST.find(w=>w.acquisition==='npc'&&!p.obtainedRewards.includes(`smith:${w.id}`));
        if(reward)this.repository.grantReward(p,`smith:${reward.id}`,[{itemId:reward.id,quantity:1}]);
        this.send(p.id,{type:'dialogue',title:'Ferreiro • Arsenal de treino',text:greeting+(reward?`Receba ${reward.name}. Cada categoria pede um ritmo diferente. Equipe pelo inventário; volte a falar comigo para experimentar outra das dez armas do vale. Materiais aguardam uma futura oficina de criação.`:'As dez armas de treino já são suas. As ruínas guardam juramentos; na gruta há um suporte de armas claras. A forja completa ainda está sendo preparada.')});
      }else this.send(p.id, { type: 'dialogue', title: npc.name, text: greeting + 'Minha avó dizia que a primeira luz nunca abandonou a pedra. Na gruta, onde a água deixa de cantar, uma parede espera alguém que esqueceu de acreditar nela.' });
      return;
    }
    if(this.elyra.interact(p)){this.event({type:'activate',region:p.region,x:p.x,y:p.y,actorId:p.id});return;}
    if(p.region==='cave'&&near({x:620,y:540})){
      this.event({type:'open',region:p.region,x:p.x,y:p.y,actorId:p.id});
      const reward=WEAPON_LIST.find(w=>w.acquisition==='exploration'&&!p.obtainedRewards.includes(`cache:${w.id}`));
      if(reward)this.repository.grantReward(p,`cache:${reward.id}`,[{itemId:reward.id,quantity:1},{itemId:'lunarite',quantity:1}]);
      this.send(p.id,{type:'dialogue',title:'Suporte dos exploradores',text:reward?`Entre ferramentas abandonadas, você encontra ${reward.name}. Há outras peças envoltas em tecido neste suporte. Toque novamente para examinar outra.`:'O suporte está vazio. Dez armas claras voltaram a conhecer mãos vivas.'});
      return;
    }
    if (p.region === 'cave' && near(SECRET)) {
      if (p.secretFound) { this.send(p.id, { type: 'dialogue', title: 'Altar esquecido', text: 'A pedra guarda a forma de um anel. A primeira luz caminha com você.' }); return; }
      if (!addItem(p.inventory, 'ring')) { this.send(p.id, { type: 'notice', text: 'O inventário está cheio. Abra espaço antes de tocar o altar.' }); return; }
      p.secretFound = true;
      this.progressionRewards(p);
      this.repository.save(p);
      this.event({ type: 'secret', region: p.region, x: p.x, y: p.y, actorId: p.id, text: 'ANEL DA PRIMEIRA LUZ' });
      this.send(p.id, { type: 'dialogue', title: 'A primeira luz', text: 'Antes do vale ter nome, alguém deixou uma promessa aqui: “A luz encontra quem continua.” Você encontrou o Anel da Primeira Luz, um colecionável raro.' });
      return;
    }
    const portal = region.portals.find(near);
    if (portal) {
      if(p.region==='arena'&&this.bossStartedAt&&this.enemies.get('guardian')!.hp>0){this.send(p.id,{type:'notice',text:'O selo do Santuário está fechado. Derrote o Guardião para sair.'});return;}
      if (portal.locked && p.quest.status !== 'COMPLETED') { this.send(p.id, { type: 'notice', text: 'O Guarda libera o Santuário ao concluir Ecos das Ruínas.' }); return; }
      this.teleport(p, portal.to, portal.targetX);
      return;
    }
    const ore = [...this.ores.values()].find(o => o.region === p.region && near(o) && o.availableAt <= this.now);
    if (ore) { this.mine(p, ore); return; }
  }
  private mine(p: PlayerState, ore: OreState): void {
    const multiplier=getWeapon(p.equippedWeapon)?.category==='pickaxe'?2:1;
    if (ore.availableAt > this.now || !addItem(p.inventory, ore.kind, (ore.kind === 'stone' ? 2 : 1)*multiplier)) return;
    ore.availableAt = this.now + 25000;
    this.createDrop(p,ore,ore.kind==='stone'?'vale_iron':ore.id==='ore-c1'?'lunarite':'asterite');
    this.event({ type: 'mine', region: ore.region, x: ore.x, y: ore.y, actorId: p.id, targetId: ore.id, text: ITEMS[ore.kind].name });
  }
  teleport(p: PlayerState, region: RegionId, x: number): void {
    p.region = region; p.x = Math.max(18,Math.min(REGIONS[region].width-18,x)); p.y = REGIONS[region].groundY;
    if(!p.discoveredRegions.includes(region)){
      p.discoveredRegions.push(region);this.repository.save(p);
      this.event({type:'discovery',region,x:p.x,y:p.y,actorId:p.id,text:REGIONS[region].name});
    }
    p.vx = p.vy = 0; p.grounded = true; p.dashUntil = p.parryUntil = 0;
    p.attack=null;this.attackTargets.delete(p.id);
    p.invulnerableUntil = this.now + 900;
    this.playerRuntime.get(p.id)!.input.move = 0;
    this.playerRuntime.get(p.id)!.lastGrounded = this.now;
    this.playerRuntime.get(p.id)!.jumpBufferedUntil = 0;
    this.playerRuntime.get(p.id)!.pendingAttack=null;
  }
  resetBoss(): void {
    const boss = this.enemies.get('guardian');
    if (boss) Object.assign(boss, makeEnemy('guardian', 'guardian', 'arena', 1030));
    const runtime = this.enemyRuntime.get('guardian');
    if (runtime) { runtime.attackIndex = runtime.comboLeft = 0; runtime.contributors.clear(); }
    this.projectiles.clear(); this.bossParticipants.clear(); this.bossParticipantPlayers.clear(); this.bossStartedAt = 0;
  }
  devCommand(id: string, message: Extract<ClientMessage, {type: 'dev'}>): void {
    const p = this.players.get(id);
    if (!p) return;
    if (message.command === 'teleport' && message.region && Object.hasOwn(REGIONS, message.region)) this.teleport(p, message.region, message.region === 'arena' ? 700 : message.region === 'cave' ? 180 : message.region === 'ruins' ? 400 : message.region==='elyra'?300:790);
    if (message.command === 'giveItem' && message.itemId && Object.hasOwn(ITEMS, message.itemId)) { addItem(p.inventory, message.itemId, 1); updateQuest(p); }
    if (message.command === 'resetQuest') p.quest = { status: 'NOT_STARTED', kills: 0, fragment: false, investigated: false };
    if (message.command === 'spawnBoss') this.resetBoss();
    if (message.command === 'spawnEnemy' && [...this.enemies.keys()].filter(k => k.startsWith('dev-')).length < 10) this.spawnEnemy(this.id('dev'), p.region==='elyra'?'thornling':'sentinel', p.region, Math.min(REGIONS[p.region].width-70, p.x + 160));
    if(message.command==='forceWeather'&&!this.environment.force(message.region??p.region,message.weather,this.now))this.send(id,{type:'notice',text:'Evento natural inválido.'});
    if(message.command==='restore'){p.hp=p.maxHp;p.stamina=CONFIG.player.stamina;p.deadUntil=0;}
    if(message.command==='weaponLab'&&message.itemId&&Object.hasOwn(WEAPONS,message.itemId)){
      if(!countItem(p.inventory,message.itemId)&&!addItem(p.inventory,message.itemId)){this.send(id,{type:'notice',text:'Inventário cheio: a arma não foi descartada. Libere espaço antes de usar o laboratório.'});return;}
      if(!this.equip(id,message.itemId))this.send(id,{type:'notice',text:'Arma adicionada. Aguarde a recuperação do golpe para equipar.'});
    }
  }
  step(now = this.now + 1000 / CONFIG.tickRate, dt = 1 / CONFIG.tickRate): void {
    this.now = now; this.tick++;
    for (const p of this.players.values()) {
      const runtime = this.playerRuntime.get(p.id)!;
      if (this.tick % 60 === 0 && this.repository.claimPending(p)) this.send(p.id, { type: 'notice', text: 'Recompensas pendentes foram entregues ao inventário.' });
      if (p.hp <= 0) {
        if (p.deadUntil <= now) {
          this.teleport(p, SPAWN.region, SPAWN.x);
          p.hp = p.maxHp; p.stamina = CONFIG.player.stamina; p.deadUntil = 0;
          p.invulnerableUntil = now + 2000;
        }
        continue;
      }
      const input = now - runtime.lastInput > CONFIG.inputTimeout ? { move: 0, walk: false } : runtime.input;
      const wasGrounded=p.grounded,fallVelocity=p.vy;
      const movement=p.attack?{...input,move:input.move*(getWeapon(p.attack.weaponId)?.category==='greatsword'||getWeapon(p.attack.weaponId)?.category==='hammer'?0.38:0.72)}:input;
      stepBody(p, movement, dt, REGIONS[p.region], p.dashUntil > now);
      if(!wasGrounded&&p.grounded)this.event({type:'land',region:p.region,x:p.x,y:p.y,actorId:p.id,amount:Math.max(0,fallVelocity)});
      if (p.grounded) runtime.lastGrounded = now;
      this.tryJump(p, runtime);
      this.resolveAttack(p);
      if(runtime.pendingAttack){
        const pending=runtime.pendingAttack;
        if(pending.until<now||pending.weaponId!==p.equippedWeapon)runtime.pendingAttack=null;
        else if(!p.attack&&p.cooldowns.attack<=now){runtime.pendingAttack=null;this.attack(p,runtime,pending.skill);}
      }
      if (now - runtime.staminaSpent >= CONFIG.stamina.delay) p.stamina = Math.min(CONFIG.player.stamina, p.stamina + CONFIG.stamina.regen * dt);
      if (p.region === 'ruins' && p.x >= 300 && p.quest.status === 'ACTIVE') { p.quest.investigated = true; updateQuest(p); }
    }
    tickEnemies(this, dt);
    tickProjectiles(this, dt);
    for (const [id, drop] of this.drops) {
      if (drop.expiresAt <= now) { this.drops.delete(id); continue; }
      const p = this.players.get(drop.ownerId);
      if (p && p.hp > 0 && p.region === drop.region && Math.hypot(p.x - drop.x, p.y - drop.y) < CONFIG.pickupRange && addItem(p.inventory, drop.itemId, drop.quantity)) {
        this.drops.delete(id); updateQuest(p);
        if(Object.hasOwn(WEAPONS,drop.itemId)&&!p.obtainedRewards.includes(`drop:${drop.itemId}`)){p.obtainedRewards.push(`drop:${drop.itemId}`);this.repository.save(p);}
        this.event({ type: 'loot', region: p.region, x: drop.x, y: drop.y, actorId: p.id, text: `+${drop.quantity} ${ITEMS[drop.itemId].name}` });
      }
    }
  }
  event(event: Omit<GameEvent, 'id'>): void {
    this.events.push({ ...event, time:this.now, id: ++this.eventId });
    if (this.events.length > 300) this.events.shift();
    if ((event.type === 'hit' || event.type === 'death') && event.actorId) {
      const player = this.players.get(event.actorId), enemy = this.enemies.get(event.actorId);
      const actor = player ?? enemy;
      if (actor?.region === event.region) {
        try { this.livingWorld.observeDanger(event, { kind: player ? 'player' : 'enemy', id: actor.id }, this.now); }
        catch (error) { this.npcMemoryFailure(error); }
      }
    }
  }
  private npcMemoryFailure(error: unknown): void {
    this.npcPersistenceFailures++;
    this.log(`living-world persistence failure #${this.npcPersistenceFailures}: ${error instanceof Error ? error.message : String(error)}`);
  }
  flushEvents(): GameEvent[] { const events = this.events; this.events = []; return events; }
  snapshot(): WorldSnapshot {
    return { time: this.now, tick: this.tick, players: [...this.players.values()], enemies: [...this.enemies.values()], ores: [...this.ores.values()], drops: [...this.drops.values()], projectiles: [...this.projectiles.values()], bossStartedAt: this.bossStartedAt,environments:this.environment.all(this.now) };
  }
  saveAll(): void { for (const player of this.players.values()) this.repository.save(player); }
  private tryJump(p: PlayerState, runtime: PlayerRuntime): void {
    if (runtime.jumpBufferedUntil >= this.now && p.dashUntil <= this.now && (p.grounded || this.now - runtime.lastGrounded <= CONFIG.player.coyoteMs)) {
      p.vy = -CONFIG.player.jumpSpeed; p.grounded = false;
      runtime.lastGrounded = -Infinity; runtime.jumpBufferedUntil = 0;
      this.event({type:'jump',region:p.region,x:p.x,y:p.y,actorId:p.id});
    }
  }
  private registerBossParticipant(p: PlayerState): void {
    this.bossParticipants.add(p.id);
    this.bossParticipantPlayers.set(p.id, p);
  }
  private progressionRewards(p:PlayerState):void {
    if(p.quest.status==='COMPLETED')this.repository.grantReward(p,'beta:quest',[{itemId:'sword_ancient',quantity:1},{itemId:'spear_ancient',quantity:1},{itemId:'ancient_bone',quantity:2}]);
    if(p.secretFound)this.repository.grantReward(p,'beta:secret',[{itemId:'scythe_ancient',quantity:1},{itemId:'shovel_ancient',quantity:1},{itemId:'mistglass',quantity:2},{itemId:'noctelium',quantity:2}]);
    if(p.bossClear)this.repository.grantReward(p,'beta:boss',[{itemId:'greatsword_ancient',quantity:1},{itemId:'hammer_ancient',quantity:1},{itemId:'guardian_shard',quantity:3}]);
  }
}
