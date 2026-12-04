import { afterEach, describe, expect, it } from 'vitest';
import { AuthService } from '../server/src/auth.js';
import { SqlitePlayerRepository } from '../server/src/repository.js';
import { GameWorld } from '../server/src/world.js';
import type { ServerMessage } from '../shared/types.js';

const stores: SqlitePlayerRepository[] = [];
afterEach(() => { for (const store of stores.splice(0)) store.close(); });
function fixture() {
  const repository = new SqlitePlayerRepository(':memory:'); stores.push(repository);
  const messages: ServerMessage[] = [], logs: string[] = [];
  const world = new GameWorld(repository, (_id, message) => messages.push(message), text => logs.push(text));
  world.now = 100_000;
  const player = new AuthService(repository).login('TesteNPC', undefined).player;
  world.addPlayer(player);
  return { repository, world, player, messages, logs };
}
const guard = 'npc:village:guard';

describe('Living World authoritative integration', () => {
  it('accepts fractional simulation clocks without weakening durable timestamp validation', () => {
    const { repository, world, player } = fixture();
    world.teleport(player, 'village', 910);
    world.step();
    expect(Number.isInteger(world.now)).toBe(false);
    world.handleAction(player.id, 'interact');
    expect(repository.npcs.memories(guard)[0].at).toBe(Math.floor(world.now));
    expect(world.npcPersistenceFailures).toBe(0);
    expect(player.quest.status).toBe('ACTIVE');
  });

  it('ignores far/dead/cooldown contacts and performs no extra receipt writes for live spam', () => {
    const { repository, world, player } = fixture();
    world.teleport(player, 'village', 1200);
    world.handleAction(player.id, 'interact');
    world.now += 400; world.teleport(player, 'village', 910); player.hp = 0;
    world.handleAction(player.id, 'interact');
    expect(repository.npcs.memories(guard)).toHaveLength(0);
    player.hp = 100; world.handleAction(player.id, 'interact');
    world.handleAction(player.id, 'interact');
    world.now += 400; world.handleAction(player.id, 'interact');
    expect(repository.npcs.memories(guard)).toHaveLength(1);
    expect(repository.database.prepare('SELECT COUNT(*) AS n FROM npc_event_receipts').get()).toMatchObject({ n: 1 });
  });

  it('perceives real nearby damage, not unknown actors or events in other regions', () => {
    const { repository, world, player } = fixture();
    world.teleport(player, 'elyra', 300); world.step();
    const enemy = [...world.enemies.values()].find(enemy => enemy.region === 'elyra')!;
    expect(enemy).toBeDefined();
    player.invulnerableUntil = 0;
    expect(world.damagePlayer(player, 1, enemy)).toBe(true);
    const memory = repository.npcs.memories('npc:elyra:warden')[0];
    expect(memory).toMatchObject({ kind: 'danger', source: 'direct_observation', observation: { type: 'hit', region: 'elyra' } });
    expect(Number.isInteger(memory.at)).toBe(true);
    expect(repository.npcs.get(guard)?.eventCount).toBe(0);
    world.event({ type: 'hit', region: 'village', x: 910, y: 540, actorId: 'unknown-actor' });
    expect(repository.npcs.get(guard)?.eventCount).toBe(0);
    world.handleAction(player.id, 'interact');
    expect(repository.npcs.relationship('npc:elyra:warden', { kind: 'player', id: player.id })?.hostility).toBe(0);
    expect(world.npcPersistenceFailures).toBe(0);
  });

  it('logs failed memory writes and rolls back social effects while preserving the existing quest', () => {
    const { repository, world, player, logs, messages } = fixture();
    repository.database.exec("CREATE TRIGGER deny_npc_memory BEFORE INSERT ON npc_memories BEGIN SELECT RAISE(ABORT,'test disk failure'); END");
    world.teleport(player, 'village', 910);
    world.handleAction(player.id, 'interact');
    expect(world.npcPersistenceFailures).toBe(1);
    expect(logs.some(log => log.includes('test disk failure'))).toBe(true);
    expect(repository.npcs.get(guard)?.eventCount).toBe(0);
    expect(repository.npcs.relationship(guard, { kind: 'player', id: player.id })).toBeNull();
    expect(player.quest.status).toBe('ACTIVE');
    expect(messages.some(message => message.type === 'dialogue')).toBe(true);
  });
});
