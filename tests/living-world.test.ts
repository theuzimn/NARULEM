import { afterEach, describe, expect, it } from 'vitest';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { AuthService } from '../server/src/auth.js';
import { SqlitePlayerRepository } from '../server/src/repository.js';
import {
  CONVERSATION_INTERVAL_MS, MEMORY_LIMIT, decide, npcDefinitions, npcIdentity,
  type NpcEvent, type Participant,
} from '../server/src/living-world/model.js';

const repositories = new Set<SqlitePlayerRepository>();
const temporaryDirectories: string[] = [];
const START = 100_000;
const GUARD = npcIdentity('village', 'guard');
const SMITH = npcIdentity('village', 'smith');
const WARDEN = npcIdentity('elyra', 'warden');

afterEach(() => {
  for (const repository of repositories) repository.close();
  repositories.clear();
  // These paths are exclusively the fresh directories created by this test file.
  for (const directory of temporaryDirectories.splice(0)) rmSync(directory, { recursive: true, force: true });
});

function open(path = ':memory:') {
  const repository = new SqlitePlayerRepository(path);
  repositories.add(repository);
  repository.npcs.initialize(npcDefinitions(), START);
  return repository;
}
function close(repository: SqlitePlayerRepository) {
  repository.close();
  repositories.delete(repository);
}
function fixture() {
  const repository = open();
  const { player } = new AuthService(repository).login('Memoria', undefined);
  const actor: Participant = { kind: 'player', id: player.id };
  return { repository, actor, player };
}
function conversation(actor: Participant, id = 'contact-1', at = START): NpcEvent {
  return { id, npcId: GUARD, kind: 'conversation', actor, at, source: 'direct_interaction' };
}
function social(kind: 'help' | 'conflict' | 'harm', id: string, at = START): NpcEvent {
  return { id, npcId: GUARD, kind, actor: { kind: 'npc', id: SMITH }, at, source: 'npc_action' };
}
function persistentPath() {
  const directory = mkdtempSync(join(tmpdir(), 'narulem-living-world-test-'));
  temporaryDirectories.push(directory);
  return join(directory, 'world.sqlite');
}

describe('persistent NPC identities and individual state', () => {
  it('uses the four existing world NPCs without duplicating Flora or inventing relationships', () => {
    const repository = open();
    const definitions = npcDefinitions();
    expect(repository.npcs.list().map(npc => npc.id).sort()).toEqual(definitions.map(npc => npc.id).sort());
    expect(definitions).toHaveLength(4);
    expect(new Set(definitions.map(npc => npc.id)).size).toBe(4);
    expect(repository.npcs.get(WARDEN)?.localId).toBe('warden');
    expect(repository.npcs.get('npc:elyra:elyra-warden')).toBeNull();
    expect(repository.npcs.get(GUARD)?.personality).not.toEqual(repository.npcs.get(SMITH)?.personality);
    for (const definition of definitions) {
      const state = repository.npcs.get(definition.id)!;
      expect(state).toMatchObject({ ...definition, eventCount: 0, conversationCount: 0, createdAt: START });
      expect(repository.npcs.memories(definition.id)).toEqual([]);
    }
    expect(repository.npcs.relationship(GUARD, { kind: 'npc', id: SMITH })).toBeNull();
  });

  it('reinitialization preserves existing state, personality and memories', () => {
    const { repository, actor } = fixture();
    repository.npcs.apply(conversation(actor));
    const before = repository.npcs.get(GUARD);
    const memories = repository.npcs.memories(GUARD);
    repository.npcs.initialize(npcDefinitions(), START + 99_000);
    expect(repository.npcs.get(GUARD)).toEqual(before);
    expect(repository.npcs.memories(GUARD)).toEqual(memories);
    expect(repository.npcs.list()).toHaveLength(4);
  });

  it('persists identities, player contact, NPC relations and duplicate receipts across reopening SQLite', () => {
    const path = persistentPath();
    const first = open(path);
    const { player, token } = new AuthService(first).login('Persistente', undefined);
    const actor: Participant = { kind: 'player', id: player.id };
    const event = conversation(actor);
    first.npcs.apply(event);
    first.npcs.apply(social('help', 'help-persist', START + 1));
    const state = first.npcs.get(GUARD);
    const memories = first.npcs.memories(GUARD);
    const playerRelationship = first.npcs.relationship(GUARD, actor);
    const npcRelationship = first.npcs.relationship(GUARD, { kind: 'npc', id: SMITH });
    close(first);

    const second = open(path);
    const reconnected = new AuthService(second).login('Persistente', token);
    expect(reconnected.player.id).toBe(player.id);
    expect(second.npcs.get(GUARD)).toEqual(state);
    expect(second.npcs.memories(GUARD)).toEqual(memories);
    expect(second.npcs.relationship(GUARD, actor)).toEqual(playerRelationship);
    expect(second.npcs.relationship(GUARD, { kind: 'npc', id: SMITH })).toEqual(npcRelationship);
    expect(second.npcs.apply(event).status).toBe('duplicate');
    expect(second.npcs.get(GUARD)).toEqual(state);
  });
});

describe('trusted events, memories and relationship changes', () => {
  it('records real contact once and returns the resulting state', () => {
    const { repository, actor } = fixture();
    const before = repository.npcs.get(GUARD)!;
    const event = conversation(actor);
    const result = repository.npcs.apply(event);
    expect(result.status).toBe('applied');
    expect(result.state).toEqual(repository.npcs.get(GUARD));
    expect(result.state.eventCount).toBe(before.eventCount + 1);
    expect(result.state.conversationCount).toBe(before.conversationCount + 1);
    expect(result.state.revision).toBeGreaterThan(before.revision);
    expect(repository.npcs.memories(GUARD)).toEqual([{ ...event, recordedRevision: result.state.revision }]);
    expect(repository.npcs.relationship(GUARD, actor)).toMatchObject({ encounters: 1, trust: 0, lastConversationAt: START });

    expect(repository.npcs.apply(event).status).toBe('duplicate');
    expect(repository.npcs.get(GUARD)).toEqual(result.state);
    expect(repository.npcs.memories(GUARD)).toHaveLength(1);
    expect(repository.npcs.relationship(GUARD, actor)?.encounters).toBe(1);
  });

  it('rejects reuse of an event ID for different content without corrupting the original', () => {
    const { repository, actor } = fixture();
    const event = conversation(actor);
    repository.npcs.apply(event);
    const state = repository.npcs.get(GUARD);
    expect(() => repository.npcs.apply({ ...event, at: START + 1 })).toThrow();
    expect(repository.npcs.get(GUARD)).toEqual(state);
    expect(repository.npcs.memories(GUARD)).toHaveLength(1);
  });

  it('coalesces repeated conversations but accepts the exact interval boundary', () => {
    const { repository, actor } = fixture();
    repository.npcs.apply(conversation(actor));
    const state = repository.npcs.get(GUARD);
    const relationship = repository.npcs.relationship(GUARD, actor);
    const repeated = conversation(actor, 'contact-too-soon', START + CONVERSATION_INTERVAL_MS - 1);
    expect(repository.npcs.apply(repeated).status).toBe('coalesced');
    expect(repository.npcs.get(GUARD)).toEqual(state);
    expect(repository.npcs.relationship(GUARD, actor)).toEqual(relationship);
    expect(repository.npcs.memories(GUARD)).toHaveLength(1);
    expect(repository.npcs.apply(repeated).status).toBe('duplicate');
    expect(repository.npcs.apply(conversation(actor, 'contact-boundary', START + CONVERSATION_INTERVAL_MS)).status).toBe('applied');
    expect(repository.npcs.get(GUARD)?.conversationCount).toBe(2);
  });

  it('coalesces delayed contact without regressing relationship time or an active alert', () => {
    const { repository, actor } = fixture();
    repository.npcs.apply(conversation(actor));
    repository.npcs.apply({ id: 'danger-before-delayed-contact', npcId: GUARD, kind: 'danger', actor, at: START + 1, source: 'direct_observation' });
    const before = repository.npcs.get(GUARD);
    const relationship = repository.npcs.relationship(GUARD, actor);
    const delayed = conversation(actor, 'delayed-contact', START - 1);
    expect(repository.npcs.apply(delayed).status).toBe('coalesced');
    expect(repository.npcs.get(GUARD)).toEqual(before);
    expect(repository.npcs.relationship(GUARD, actor)).toEqual(relationship);
    expect(repository.npcs.apply(delayed).status).toBe('duplicate');
  });

  it('keeps contact histories distinct for different players and different NPCs', () => {
    const { repository, actor } = fixture();
    const other = new AuthService(repository).login('Outro', undefined).player;
    const otherActor: Participant = { kind: 'player', id: other.id };
    expect(repository.npcs.apply(conversation(actor, 'one')).status).toBe('applied');
    expect(repository.npcs.apply(conversation(otherActor, 'two')).status).toBe('applied');
    expect(repository.npcs.apply({ ...conversation(actor, 'three'), npcId: SMITH }).status).toBe('applied');
    expect(repository.npcs.relationship(GUARD, actor)?.encounters).toBe(1);
    expect(repository.npcs.relationship(GUARD, otherActor)?.encounters).toBe(1);
    expect(repository.npcs.relationship(SMITH, actor)?.encounters).toBe(1);
    expect(repository.npcs.get(GUARD)?.conversationCount).toBe(2);
    expect(repository.npcs.get(SMITH)?.conversationCount).toBe(1);
  });

  it('models NPC relationships directionally and bounds social values', () => {
    const repository = open();
    const target: Participant = { kind: 'npc', id: SMITH };
    for (let i = 0; i < 30; i++) repository.npcs.apply(social('help', `help-${i}`, START + i));
    expect(repository.npcs.relationship(GUARD, target)).toMatchObject({ trust: 100, friendship: 100, rivalry: 0, hostility: 0, encounters: 30 });
    expect(repository.npcs.relationship(SMITH, { kind: 'npc', id: GUARD })).toBeNull();
    for (let i = 0; i < 30; i++) repository.npcs.apply(social('conflict', `conflict-${i}`, START + 30 + i));
    for (let i = 0; i < 30; i++) repository.npcs.apply(social('harm', `harm-${i}`, START + 60 + i));
    expect(repository.npcs.relationship(GUARD, target)).toMatchObject({ trust: 0, friendship: 0, rivalry: 100, hostility: 100, encounters: 90 });
    expect(repository.npcs.relationship(SMITH, { kind: 'npc', id: GUARD })).toBeNull();
  });

  it('conversation familiarity is capped and never grants trust by repetition', () => {
    const { repository, actor } = fixture();
    for (let i = 0; i < 40; i++) repository.npcs.apply(conversation(actor, `chat-${i}`, START + i * CONVERSATION_INTERVAL_MS));
    expect(repository.npcs.relationship(GUARD, actor)).toMatchObject({ friendship: 20, trust: 0, encounters: 40 });
  });

  it('bounds retained memories while preserving idempotence for pruned events', () => {
    const repository = open();
    const first = social('help', 'oldest-event');
    repository.npcs.apply(first);
    for (let i = 0; i < MEMORY_LIMIT + 8; i++) repository.npcs.apply(social('help', `retained-${i}`, START + i + 1));
    const memories = repository.npcs.memories(GUARD);
    expect(memories).toHaveLength(MEMORY_LIMIT);
    expect(memories.some(memory => memory.id === first.id)).toBe(false);
    const state = repository.npcs.get(GUARD);
    const relationship = repository.npcs.relationship(GUARD, first.actor);
    expect(repository.npcs.apply(first).status).toBe('duplicate');
    expect(repository.npcs.get(GUARD)).toEqual(state);
    expect(repository.npcs.relationship(GUARD, first.actor)).toEqual(relationship);
  });

  it('rolls back state, relationship and receipt if storing a memory fails', () => {
    const { repository, actor } = fixture();
    const event = conversation(actor, 'retry-after-rollback');
    const state = repository.npcs.get(GUARD);
    repository.database.exec("CREATE TRIGGER reject_npc_memory BEFORE INSERT ON npc_memories BEGIN SELECT RAISE(ABORT, 'injected memory failure'); END;");
    expect(() => repository.npcs.apply(event)).toThrow('injected memory failure');
    expect(repository.npcs.get(GUARD)).toEqual(state);
    expect(repository.npcs.relationship(GUARD, actor)).toBeNull();
    expect(repository.npcs.memories(GUARD)).toEqual([]);
    expect(repository.database.prepare('SELECT COUNT(*) AS count FROM npc_event_receipts').get()?.count).toBe(0);
    repository.database.exec('DROP TRIGGER reject_npc_memory');
    expect(repository.npcs.apply(event).status).toBe('applied');
    expect(repository.npcs.get(GUARD)?.conversationCount).toBe(1);
  });

  it('participates in an outer world transaction without committing it prematurely', () => {
    const { repository, actor } = fixture();
    const event = conversation(actor, 'outer-transaction');
    const before = repository.npcs.get(GUARD);
    repository.database.exec('BEGIN IMMEDIATE');
    expect(repository.npcs.apply(event).status).toBe('applied');
    expect(repository.npcs.get(GUARD)?.conversationCount).toBe(1);
    repository.database.exec('ROLLBACK');
    expect(repository.npcs.get(GUARD)).toEqual(before);
    expect(repository.npcs.relationship(GUARD, actor)).toBeNull();
    expect(repository.npcs.memories(GUARD)).toEqual([]);
    expect(repository.npcs.apply(event).status).toBe('applied');
  });

  it('rejects unbounded or invalid memory query sizes', () => {
    const repository = open();
    for (const limit of [0, -1, 0.5, Number.NaN, Number.POSITIVE_INFINITY, MEMORY_LIMIT + 1]) {
      expect(() => repository.npcs.memories(GUARD, limit)).toThrow();
    }
  });
});

describe('event validation prevents fabricated or malformed state', () => {
  it.each([
    ['unknown receiver', { npcId: 'npc:village:unknown' }],
    ['unknown NPC actor', { kind: 'help', source: 'npc_action', actor: { kind: 'npc', id: 'npc:village:unknown' } }],
    ['unknown player actor', { actor: { kind: 'player', id: 'missing-player' } }],
    ['self relation', { kind: 'help', source: 'npc_action', actor: { kind: 'npc', id: GUARD } }],
    ['empty event ID', { id: '' }],
    ['empty actor ID', { actor: { kind: 'player', id: '' } }],
    ['negative time', { at: -1 }],
    ['fractional time', { at: START + 0.5 }],
    ['non-finite time', { at: Number.NaN }],
    ['unsafe integer time', { at: Number.MAX_SAFE_INTEGER + 1 }],
    ['wrong conversation source', { source: 'npc_action' }],
    ['NPC conversation actor', { actor: { kind: 'npc', id: SMITH } }],
    ['player-written social effect', { kind: 'help', source: 'npc_action' }],
    ['danger without observation', { kind: 'danger', source: 'direct_interaction' }],
    ['unknown event kind', { kind: 'invented' }],
  ])('rejects %s atomically', (_label, changes) => {
    const { repository, actor } = fixture();
    const state = repository.npcs.get(GUARD);
    const invalid = { ...conversation(actor), ...changes } as NpcEvent;
    expect(() => repository.npcs.apply(invalid)).toThrow();
    expect(repository.npcs.get(GUARD)).toEqual(state);
    expect(repository.npcs.memories(GUARD)).toEqual([]);
    expect(repository.npcs.relationship(GUARD, actor)).toBeNull();
    expect(repository.database.prepare('SELECT COUNT(*) AS count FROM npc_event_receipts').get()?.count).toBe(0);
  });
});

describe('individual decisions', () => {
  it('distinguishes cautious/open first contact and recognizes a remembered player', () => {
    const { repository, actor } = fixture();
    expect(decide(repository.npcs.get(GUARD)!, null, START)).toMatchObject({ intent: 'reserved', reason: 'cautious_personality' });
    expect(decide(repository.npcs.get(SMITH)!, null, START)).toMatchObject({ intent: 'welcome', reason: 'open_personality' });
    repository.npcs.apply(conversation(actor));
    const state = repository.npcs.get(GUARD)!;
    expect(decide(state, repository.npcs.relationship(GUARD, actor), START)).toMatchObject({
      intent: 'recognize', reason: 'remembered_contact', npcId: GUARD, stateRevision: state.revision,
    });
  });

  it('responds to supportive and hostile history with distinct decisions', () => {
    const repository = open();
    const target: Participant = { kind: 'npc', id: SMITH };
    repository.npcs.apply(social('help', 'help-one'));
    repository.npcs.apply(social('help', 'help-two', START + 1));
    expect(decide(repository.npcs.get(GUARD)!, repository.npcs.relationship(GUARD, target), START + 1)).toMatchObject({ intent: 'friendly', reason: 'positive_relationship' });
    repository.npcs.apply(social('harm', 'harm-one', START + 2));
    repository.npcs.apply(social('harm', 'harm-two', START + 3));
    expect(decide(repository.npcs.get(GUARD)!, repository.npcs.relationship(GUARD, target), START + 3)).toMatchObject({ intent: 'guarded', reason: 'adverse_relationship' });
  });

  it('prioritizes observed danger and returns to the relationship after its expiry', () => {
    const { repository, actor } = fixture();
    repository.npcs.apply(conversation(actor));
    const event: NpcEvent = { id: 'observed-danger', npcId: GUARD, kind: 'danger', actor, source: 'direct_observation', at: START + 1 };
    const result = repository.npcs.apply(event);
    expect(result.state.alertUntil).toBeGreaterThan(event.at);
    const relationship = repository.npcs.relationship(GUARD, actor);
    expect(decide(result.state, relationship, event.at)).toMatchObject({ intent: 'alert', reason: 'recent_danger' });
    expect(decide(result.state, relationship, result.state.alertUntil)).toMatchObject({ intent: 'recognize', reason: 'remembered_contact' });
  });
});
