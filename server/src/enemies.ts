import { CONFIG } from '../../shared/config.js';
import { REGIONS } from '../../shared/world.js';
import { bossPhase } from './combat.js';
import type { EnemyState, GameEvent, PlayerState, ProjectileState } from '../../shared/types.js';

export interface EnemyRuntime {
  spawnX: number;
  attackIndex: number;
  attackUntil: number;
  comboLeft: number;
  hitIds: Set<string>;
  lastOccupied: number;
  contributors: Map<string, number>;
}
export interface EnemyWorld {
  now: number;
  players: Map<string, PlayerState>;
  enemies: Map<string, EnemyState>;
  enemyRuntime: Map<string, EnemyRuntime>;
  projectiles: Map<string, ProjectileState>;
  bossStartedAt: number;
  bossParticipants: Set<string>;
  event(event: Omit<GameEvent, 'id'>): void;
  damagePlayer(player: PlayerState, damage: number, source: EnemyState | undefined, unblockable?: boolean): boolean;
  resetBoss(): void;
  log(message: string): void;
  id(prefix: string): string;
}

export function makeEnemy(id: string, kind: EnemyState['kind'], region: EnemyState['region'], x: number): EnemyState {
  const hp = CONFIG.enemies[kind].hp;
  return { id, kind, region, x, y: REGIONS[region].groundY, vx: 0, vy: 0, grounded: true, facing: -1,
    hp, maxHp: hp, phase: 1, state: 'idle', attackKind: 'melee', telegraphUntil: 0, staggerUntil: 0,
    nextAttack: 0, respawnAt: 0, targetId: null };
}

export function tickEnemies(world: EnemyWorld, dt: number): void {
  const now = world.now;
  for (const enemy of world.enemies.values()) {
    const runtime = world.enemyRuntime.get(enemy.id)!;
    const def = CONFIG.enemies[enemy.kind];
    const boss = enemy.kind === 'guardian';
    const elite=enemy.kind==='elderbloom',wolf=enemy.kind==='wolf'||enemy.kind==='mistwolf';
    if (enemy.state === 'dead') {
      if (now >= enemy.respawnAt) {
        Object.assign(enemy, makeEnemy(enemy.id, enemy.kind, enemy.region, runtime.spawnX));
        runtime.contributors.clear();
        runtime.attackIndex = runtime.comboLeft = 0;
      }
      continue;
    }
    const players = [...world.players.values()].filter(p => p.region === enemy.region && p.hp > 0);
    if (!players.length) {
      enemy.vx = 0;
      if (boss && world.bossStartedAt && now - runtime.lastOccupied > CONFIG.boss.resetMs) world.resetBoss();
      else if (!boss) { enemy.state = 'idle'; enemy.hp = Math.min(enemy.maxHp, enemy.hp + dt * 12); }
      continue;
    }
    runtime.lastOccupied = now;
    const target = players.reduce((a, b) => Math.abs(a.x - enemy.x) < Math.abs(b.x - enemy.x) ? a : b);
    enemy.targetId = target.id;
    if (boss && !world.bossStartedAt) {
      world.bossStartedAt = now;
      enemy.state='idle'; enemy.nextAttack=now+1500; enemy.vx=0;
      world.event({type:'bossIntro',region:enemy.region,x:enemy.x,y:enemy.y,actorId:enemy.id,text:'GUARDIÃO DO VALE • A VIGÍLIA DESPERTA'});
      world.log('boss iniciado');
    }
    if(boss&&now<world.bossStartedAt+1500){enemy.vx=0;continue;}
    if (boss) {
      const phase = bossPhase(enemy.hp, enemy.maxHp);
      if (phase !== enemy.phase) {
        enemy.phase = phase;
        world.event({ type: 'phase', region: enemy.region, x: enemy.x, y: enemy.y, actorId: enemy.id, amount: phase, text: phase === 2 ? 'O Guardião desperta as ondas do vale.' : 'Última vigília — use dash contra a investida rubra!' });
      }
    }
    if (enemy.staggerUntil > now) { enemy.state = 'stagger'; enemy.vx = 0; continue; }
    if (enemy.state === 'stagger') { enemy.state = 'chase'; runtime.comboLeft = 0; enemy.nextAttack = now + 250; }
    if (enemy.state === 'telegraph') {
      enemy.vx = 0;
      if (now >= enemy.telegraphUntil) executeAttack(world, enemy, runtime, players);
      continue;
    }
    if (enemy.state === 'attack') {
      if (enemy.attackKind === 'charge') {
        enemy.x = Math.max(90, Math.min(REGIONS[enemy.region].width-90, enemy.x + enemy.vx * dt));
        for (const player of players) {
          if (!runtime.hitIds.has(player.id) && Math.abs(player.x - enemy.x) < (boss ? 92 : 60) && Math.abs(player.y - enemy.y) < 75) {
            runtime.hitIds.add(player.id);
            world.damagePlayer(player, boss ? 34 : def.damage, enemy, boss);
          }
        }
      }
      if (now >= runtime.attackUntil) {
        enemy.vx = 0;
        if (runtime.comboLeft > 0) {
          runtime.comboLeft--;
          enemy.state = 'telegraph';
          enemy.facing = target.x < enemy.x ? -1 : 1;
          enemy.telegraphUntil = now + 380;
        } else {
          enemy.state = 'chase';
          enemy.nextAttack = now + def.cooldown / (boss ? 1 + (enemy.phase - 1) * 0.3 : 1);
        }
      }
      continue;
    }
    const distance = Math.abs(target.x - enemy.x);
    if (!boss && distance > 480) { enemy.state = 'idle'; enemy.vx = 0; continue; }
    enemy.facing = target.x < enemy.x ? -1 : 1;
    enemy.state = 'chase';
    const engageRange = boss ? 290 : elite?220:wolf ? 185 : def.range - 4;
    if (distance <= engageRange && now >= enemy.nextAttack) {
      enemy.state = 'telegraph';
      enemy.vx = 0;
      enemy.attackKind = boss ? chooseBossAttack(enemy.phase, runtime.attackIndex++) : elite?(['melee','slam','wave'] as const)[runtime.attackIndex++%3]:wolf ? 'charge' : 'melee';
      enemy.telegraphUntil = now + (boss ? enemy.attackKind === 'charge' ? 1000 : def.windup / (1 + (enemy.phase - 1) * 0.15) : def.windup);
      runtime.comboLeft = enemy.attackKind === 'combo' ? 2 : 0;
    } else if (distance > (boss ? 110 : def.range - 6)) {
      enemy.vx = enemy.facing * def.speed * (boss ? 1 + (enemy.phase - 1) * 0.25 : 1);
      enemy.x = Math.max(35, Math.min(REGIONS[enemy.region].width-35, enemy.x + enemy.vx * dt));
    } else enemy.vx = 0;
  }
}

export function chooseBossAttack(phase: number, index: number): EnemyState['attackKind'] {
  const patterns: EnemyState['attackKind'][][] = [['melee', 'slam'], ['melee', 'wave', 'slam'], ['combo', 'charge', 'wave', 'slam']];
  const list = patterns[phase - 1] ?? patterns[0];
  return list[index % list.length];
}

function executeAttack(world: EnemyWorld, enemy: EnemyState, runtime: EnemyRuntime, players: PlayerState[]): void {
  const def = CONFIG.enemies[enemy.kind];
  const now = world.now;
  enemy.state = 'attack';
  runtime.hitIds.clear();
  runtime.attackUntil = now + 300;
  world.event({ type: 'attack', region: enemy.region, x: enemy.x, y: enemy.y, actorId: enemy.id, text: enemy.attackKind });
  if (enemy.attackKind === 'wave') {
    for (const direction of [-1, 1]) {
      const id = world.id('wave');
      world.projectiles.set(id, { id, region: enemy.region, x: enemy.x + direction * 40, y: enemy.y - 18, vx: direction * (enemy.phase === 3 ? 390 : 315), damage: 24, ownerId: enemy.id, expiresAt: now + 4300, unblockable: false });
    }
    return;
  }
  if (enemy.attackKind === 'charge') {
    enemy.vx = enemy.facing * (enemy.kind === 'guardian' ? 540 : 410);
    runtime.attackUntil = now + (enemy.kind === 'guardian' ? 650 : 330);
    return;
  }
  for (const player of players) {
    const dx = player.x - enemy.x;
    const slam = enemy.attackKind === 'slam';
    const range = slam ? 260 : def.range;
    if (Math.abs(dx) > range || (!slam && dx * enemy.facing < -30)) continue;
    if (slam ? player.y < enemy.y - 45 : Math.abs(player.y - enemy.y) > 82) continue;
    world.damagePlayer(player, slam ? def.damage+8 : def.damage, enemy, slam);
    if (enemy.staggerUntil > now) break;
  }
}

export function tickProjectiles(world: EnemyWorld, dt: number): void {
  for (const [id, projectile] of world.projectiles) {
    projectile.x += projectile.vx * dt;
    if (projectile.expiresAt < world.now || projectile.x < 0 || projectile.x > REGIONS[projectile.region].width) { world.projectiles.delete(id); continue; }
    for (const player of world.players.values()) {
      if (player.hp <= 0 || player.region !== projectile.region || Math.abs(player.x - projectile.x) > 30 || Math.abs((player.y - 18) - projectile.y) > 30) continue;
      world.damagePlayer(player, projectile.damage, world.enemies.get(projectile.ownerId), projectile.unblockable);
      world.projectiles.delete(id);
      break;
    }
  }
}
