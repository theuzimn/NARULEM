import { afterEach, describe, expect, it, vi } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import type { IncomingMessage } from 'node:http';
import { CONFIG } from '../shared/config.js';
import type { ItemStack } from '../shared/types.js';
import { AuthService, validName } from '../server/src/auth.js';
import { bossPhase, comboDamage, inAttackArc } from '../server/src/combat.js';
import { chooseBossAttack } from '../server/src/enemies.js';
import { addItem, countItem, removeItem } from '../server/src/inventory.js';
import { canEnableDev, localDevRequest, RateLimiter, sanitizeChat, validOrigin } from '../server/src/network.js';
import { guardDialogue, updateQuest } from '../server/src/quest.js';
import { SqlitePlayerRepository } from '../server/src/repository.js';
import { GameWorld } from '../server/src/world.js';

const repositories: SqlitePlayerRepository[] = [];
afterEach(() => { for (const r of repositories.splice(0)) r.close(); vi.unstubAllEnvs(); });
function fixture() {
  const repository = new SqlitePlayerRepository(':memory:'); repositories.push(repository);
  const auth = new AuthService(repository);
  const world = new GameWorld(repository, () => {}, () => {});
  world.now = 100000;
  const { player, token } = auth.login('Jogador', undefined); world.addPlayer(player);
  return { repository, auth, world, player, token };
}
function advance(world: GameWorld, ticks: number) { for (let i = 0; i < ticks; i++) world.step(); }

describe('authoritative combat and movement', () => {
  it('rejects injected positions/speed and replayed sequence; stale input stops movement', () => {
    const { world, player } = fixture();
    expect(world.setInput(player.id, { seq: 1, move: 99, walk: false, aimX: 1, aimY: 0, x: 9000 })).toBe(false);
    expect(world.setInput(player.id, { seq: 2, move: 1, walk: false, aimX: 1, aimY: 0, x: 9000 })).toBe(true);
    expect(player.x).toBe(790);
    expect(world.setInput(player.id, { seq: 2, move: -1, walk: false, aimX: 1, aimY: 0 })).toBe(false);
    advance(world, 30);
    expect(player.vx).toBe(0);
    expect(player.x).toBeLessThan(900);
    expect(player.y).toBe(540);
  });
  it('spends dash stamina once, enforces cooldown and regenerates after delay', () => {
    const { world, player } = fixture();
    world.handleAction(player.id, 'dash');
    expect(player.stamina).toBe(76);
    world.handleAction(player.id, 'dash');
    expect(player.stamina).toBe(76);
    advance(world, 9);
    expect(player.stamina).toBe(76);
    advance(world, 30);
    expect(player.stamina).toBeGreaterThan(76);
    expect(player.stamina).toBeLessThanOrEqual(100);
  });
  it('has coyote jump and buffer without granting a second airborne jump', () => {
    const { world, player } = fixture();
    world.handleAction(player.id, 'jump');
    expect(player.vy).toBe(-CONFIG.player.jumpSpeed);
    advance(world, 4);
    const velocity = player.vy;
    world.handleAction(player.id, 'jump');
    expect(player.vy).toBe(velocity);
    player.y = 539; player.vy = 100; player.grounded = false;
    world.handleAction(player.id, 'jump');
    world.step();
    expect(player.vy).toBe(-CONFIG.player.jumpSpeed);
  });
  it('distinguishes normal and perfect parry and excludes unblockable slams', () => {
    const { world, player } = fixture();
    const enemy = world.enemies.get('sentinel-1')!;
    world.handleAction(player.id, 'parry');
    world.now += 30;
    expect(world.damagePlayer(player, 25, enemy)).toBe(false);
    expect(player.hp).toBe(120);
    expect(player.stamina).toBe(94);
    expect(enemy.staggerUntil).toBe(world.now + CONFIG.parry.perfectStagger);
    world.now += 700; player.invulnerableUntil = 0;
    world.handleAction(player.id, 'parry'); world.now += 130;
    world.damagePlayer(player, 25, enemy);
    expect(enemy.staggerUntil).toBe(world.now + CONFIG.parry.stagger);
    expect(player.stamina).toBe(76);
    world.now += 700; player.invulnerableUntil = 0;
    world.handleAction(player.id, 'parry');
    world.damagePlayer(player, 36, enemy, true);
    expect(player.hp).toBe(84);
  });
  it('enforces directional range, attack cadence and three-hit combo', () => {
    const { world, player } = fixture();
    world.teleport(player, 'ruins', 400);
    const enemy = world.enemies.get('sentinel-1')!;
    enemy.x = 455;
    expect(inAttackArc(player, enemy, -1, 0, 92)).toBe(false);
    expect(inAttackArc(player, enemy, 1, 0, 92)).toBe(true);
    world.handleAction(player.id, 'attack'); expect(enemy.hp).toBe(132);
    advance(world,3); expect(enemy.hp).toBe(114);
    world.handleAction(player.id, 'attack'); expect(enemy.hp).toBe(114);
    advance(world,6); world.handleAction(player.id, 'attack'); advance(world,3); expect(enemy.hp).toBe(92);
    advance(world,6); enemy.x = 455; world.handleAction(player.id, 'attack'); advance(world,3); expect(enemy.hp).toBe(62);
    expect([comboDamage(1), comboDamage(2), comboDamage(3)]).toEqual([18, 22, 30]);
  });
  it('respawns death in village without losing inventory', () => {
    const { world, player } = fixture();
    world.teleport(player, 'forest', 400); player.invulnerableUntil = 0;
    const inventory = structuredClone(player.inventory);
    world.damagePlayer(player, 200);
    expect(player.hp).toBe(0);
    advance(world, 86);
    expect(player.hp).toBe(120); expect(player.region).toBe('village');
    expect(player.inventory).toEqual(inventory);
  });
});

describe('inventory, drops and progression', () => {
  it('respects slot/stack limits and atomic add/remove', () => {
    const inventory: ItemStack[] = [{ itemId: 'stone', quantity: 98 }];
    expect(addItem(inventory, 'stone', 2)).toBe(true);
    expect(inventory.map(s => s.quantity)).toEqual([99, 1]);
    expect(removeItem(inventory, 'stone', 101)).toBe(false);
    expect(countItem(inventory, 'stone')).toBe(100);
    while (inventory.length < CONFIG.inventory.slots) inventory.push({ itemId: 'iron', quantity: 99 });
    const copy = structuredClone(inventory);
    expect(addItem(inventory, 'potion')).toBe(false); expect(inventory).toEqual(copy);
    expect(addItem(inventory, 'stone', -2)).toBe(false);
  });
  it('requires investigated ruins, three kills, a collected fragment and returning to guard', () => {
    const { player } = fixture();
    guardDialogue(player); expect(player.quest.status).toBe('ACTIVE');
    player.quest.kills = 3; addItem(player.inventory, 'fragment'); updateQuest(player);
    expect(player.quest.status).toBe('ACTIVE');
    player.quest.investigated = true; updateQuest(player);
    expect(player.quest.status).toBe('OBJECTIVE_COMPLETE');
    guardDialogue(player); guardDialogue(player);
    expect(player.quest.status).toBe('COMPLETED'); expect(player.coins).toBe(35);
  });
  it('blocks arena entry until the guard completes the quest', () => {
    const { world, player } = fixture();
    player.x = 1320; world.handleAction(player.id, 'interact');
    expect(player.region).toBe('village');
    player.quest.status = 'COMPLETED'; world.now += 400; world.handleAction(player.id, 'interact');
    expect(player.region).toBe('arena');
  });
  it('gives nearby collaborators distinct owner drops and no remote theft', () => {
    const { world, auth, player } = fixture();
    const second = auth.login('Amigo', undefined).player; world.addPlayer(second);
    world.teleport(player, 'ruins', 400); world.teleport(second, 'ruins', 900);
    player.quest.status = second.quest.status = 'ACTIVE';
    const enemy = world.enemies.get('sentinel-1')!;
    world.damageEnemy(enemy, 1000, player);
    expect(player.quest.kills).toBe(1); expect(second.quest.kills).toBe(1);
    const drops = [...world.drops.values()];
    expect(drops).toHaveLength(8); expect(new Set(drops.map(d => d.id)).size).toBe(8);
    player.x = enemy.x; world.step();
    expect(countItem(player.inventory, 'fragment')).toBe(1);
    expect(countItem(second.inventory, 'fragment')).toBe(0);
    expect([...world.drops.values()].every(d => d.ownerId === second.id)).toBe(true);
  });
  it('secret requires close interaction and is granted only once', () => {
    const { world, player } = fixture();
    world.teleport(player, 'cave', 700); world.handleAction(player.id, 'interact');
    expect(player.secretFound).toBe(false);
    world.teleport(player, 'cave', 145); world.now += 400; world.handleAction(player.id, 'interact');
    world.now += 400; world.handleAction(player.id, 'interact');
    expect(player.secretFound).toBe(true); expect(countItem(player.inventory, 'ring')).toBe(1);
  });
});

describe('boss and durable accounts', () => {
  it('phase thresholds unlock wave, charge and parryable combos', () => {
    expect([bossPhase(100, 100), bossPhase(65, 100), bossPhase(30, 100)]).toEqual([1, 2, 3]);
    expect(chooseBossAttack(2, 1)).toBe('wave');
    expect(chooseBossAttack(3, 0)).toBe('combo'); expect(chooseBossAttack(3, 1)).toBe('charge');
  });
  it('atomically records one first reward/player, group, date and pending overflow without loss', () => {
    const { repository, player } = fixture();
    player.inventory = Array.from({length: CONFIG.inventory.slots}, () => ({ itemId: 'stone' as const, quantity: 99 }));
    const before = structuredClone(player.inventory);
    const record = { id: 'clear1', boss: 'guardian', group: [player.id], durationMs: 12345, date: '2026-09-30T10:00:00.000Z' };
    expect(repository.recordBossClear([player], record)).toEqual([player.id]);
    expect(player.inventory).toEqual(before); expect(player.coins).toBe(100); expect(player.bossClear).toBe(record.date);
    expect(repository.recordBossClear([player], { ...record, id: 'clear2' })).toEqual([]);
    expect(player.coins).toBe(100); expect(repository.claimPending(player)).toBe(false);
    player.inventory.pop(); expect(repository.claimPending(player)).toBe(true);
    expect(countItem(player.inventory, 'crest')).toBe(1); expect(repository.claimPending(player)).toBe(false);
    const saved = repository.findByName(player.name)!.player;
    expect(saved.coins).toBe(100); expect(saved.bossClear).toBe(record.date);
  });
  it('awards a participant who disconnected during a cooperative victory', () => {
    const { world, auth, player, repository } = fixture();
    const second = auth.login('Amigo', undefined).player; world.addPlayer(second);
    const boss = world.enemies.get('guardian')!;
    world.damageEnemy(boss, 1, second); world.removePlayer(second.id);
    world.damageEnemy(boss, 2000, player);
    expect(repository.findByName('Amigo')!.player.coins).toBe(100);
    expect(player.coins).toBe(100);
  });
  it('validates names, prevents name takeover and authenticates case-insensitive reconnect', () => {
    const { auth, token, player, repository } = fixture();
    expect(validName('a')).toBe(false); expect(validName('<script>')).toBe(false);
    expect(() => auth.login('jogador', undefined)).toThrow('reservado');
    expect(() => auth.login('JOGADOR', 'wrong')).toThrow('reservado');
    player.hp = 17; player.stamina = 8; player.cooldowns.skill = Date.now() + 4200;
    repository.save(player);
    const returning = auth.login('JOGADOR', token).player;
    expect(returning.id).toBe(player.id); expect(returning.hp).toBe(17); expect(returning.stamina).toBe(8);
    expect(returning.cooldowns.skill).toBe(player.cooldowns.skill);
    expect(repository.findByName('Jogador')!.tokenHash).not.toBe(token);
  });
  it('survives a real SQLite close/open with progress, secret and settings', () => {
    const dir = mkdtempSync(join(tmpdir(), 'narulem-test-'));
    try {
      const path = join(dir, 'save.sqlite');
      const first = new SqlitePlayerRepository(path);
      const account = new AuthService(first).login('Persistente', undefined);
      account.player.secretFound = true; account.player.settings.sound = false; account.player.coins = 77;
      account.player.quest.status = 'COMPLETED'; addItem(account.player.inventory, 'ring'); first.save(account.player); first.close();
      const second = new SqlitePlayerRepository(path);
      const loaded = new AuthService(second).login('persistente', account.token).player;
      expect(loaded.coins).toBe(77); expect(loaded.secretFound).toBe(true); expect(loaded.settings.sound).toBe(false);
      expect(loaded.quest.status).toBe('COMPLETED'); expect(countItem(loaded.inventory, 'ring')).toBe(1);
      second.close();
    } finally { rmSync(dir, { recursive: true, force: true }); }
  });
});

describe('network boundaries', () => {
  it('rate limits bursts and sanitizes short text', () => {
    const limiter = new RateLimiter(1, 2, 1000);
    expect(limiter.consume(1000)).toBe(true); expect(limiter.consume(1000)).toBe(true);
    expect(limiter.consume(1000)).toBe(false); expect(limiter.consume(2000)).toBe(true);
    expect(sanitizeChat(' <b>oi</b>\n ')).toBe('boi/b'); expect(sanitizeChat('a'.repeat(181))).toBeNull();
  });
  it('requires dev flag, explicit env, nonproduction and a loopback socket', () => {
    vi.stubEnv('NARULEM_DEV', '1'); vi.stubEnv('NODE_ENV', 'development');
    expect(canEnableDev(true, '127.0.0.1')).toBe(true); expect(canEnableDev(true, '192.168.1.8')).toBe(false);
    expect(canEnableDev(false, '127.0.0.1')).toBe(false);
    vi.stubEnv('NODE_ENV', 'production'); expect(canEnableDev(true, '127.0.0.1')).toBe(false);
    vi.stubEnv('NODE_ENV', 'development'); vi.stubEnv('NARULEM_DEV', '0'); expect(canEnableDev(true, '127.0.0.1')).toBe(false);
  });
  it('blocks LAN users behind the local Vite proxy and hostile browser origins', () => {
    vi.stubEnv('NARULEM_DEV', '1'); vi.stubEnv('NODE_ENV', 'development');
    const request = { socket: { remoteAddress: '127.0.0.1' }, headers: { origin: 'http://localhost:5173', host: 'localhost:5173', 'x-narulem-client-address': '192.168.1.8' } } as unknown as IncomingMessage;
    expect(localDevRequest(true, request)).toBe(false);
    request.headers['x-narulem-client-address'] = '127.0.0.1'; expect(localDevRequest(true, request)).toBe(true);
    request.headers.origin = 'https://evil.test'; expect(localDevRequest(true, request)).toBe(false);
    expect(validOrigin('https://evil.test', 'localhost:5173')).toBe(false);
    expect(validOrigin('http://localhost:5173', 'localhost:5173')).toBe(true);
    expect(validOrigin(undefined, 'localhost:2567')).toBe(true);
  });
});
