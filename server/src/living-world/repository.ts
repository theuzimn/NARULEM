import { createHash } from 'node:crypto';
import type { DatabaseSync } from 'node:sqlite';
import { REGIONS } from '../../../shared/world.js';
import { CONVERSATION_INTERVAL_MS, MEMORY_LIMIT, evolveRelationship, neutralRelationship } from './model.js';
import type { EventResult, NpcDefinition, NpcEvent, NpcMemory, NpcRepository, NpcState, Participant, Personality, Relationship } from './model.js';

const identifier = (value: string) => typeof value === 'string' && /^[A-Za-z0-9:_-]{1,160}$/.test(value);
const timestamp = (value: number) => Number.isSafeInteger(value) && value >= 0 && value <= Number.MAX_SAFE_INTEGER - 30_000;
function checkPersonality(value: Personality): void {
  for (const key of ['sociability', 'empathy', 'caution', 'assertiveness'] as const) {
    if (!Number.isInteger(value?.[key]) || value[key] < 0 || value[key] > 100) throw new Error('Invalid NPC personality');
  }
}
type StateRow = { id: string; definition: string; created_at: number; revision: number; event_count: number; conversation_count: number; last_event_at: number; alert_until: number };
type RelationRow = { npc_id: string; actor_kind: Participant['kind']; actor_id: string; trust: number; friendship: number; rivalry: number; hostility: number; encounters: number; last_conversation_at: number | null };

/** Uses the game's existing SQLite connection; never reads or writes client state. */
export class SqliteNpcRepository implements NpcRepository {
  constructor(private readonly database: DatabaseSync) {
    this.atomic(() => {
      database.exec('CREATE TABLE IF NOT EXISTS npc_schema(version INTEGER PRIMARY KEY)');
      const version = database.prepare('SELECT MAX(version) AS version FROM npc_schema').get() as { version: number | null };
      if (version.version !== null && version.version !== 1) throw new Error('Unsupported NPC schema version');
      database.exec(`
        CREATE TABLE IF NOT EXISTS npc_profiles(id TEXT PRIMARY KEY, definition TEXT NOT NULL, created_at INTEGER NOT NULL);
        CREATE TABLE IF NOT EXISTS npc_states(npc_id TEXT PRIMARY KEY REFERENCES npc_profiles(id), revision INTEGER NOT NULL DEFAULT 0,
          event_count INTEGER NOT NULL DEFAULT 0, conversation_count INTEGER NOT NULL DEFAULT 0, last_event_at INTEGER NOT NULL DEFAULT 0, alert_until INTEGER NOT NULL DEFAULT 0);
        CREATE TABLE IF NOT EXISTS npc_relationships(npc_id TEXT NOT NULL REFERENCES npc_profiles(id), actor_kind TEXT NOT NULL CHECK(actor_kind IN ('npc','player')),
          actor_id TEXT NOT NULL, trust INTEGER NOT NULL CHECK(trust BETWEEN 0 AND 100), friendship INTEGER NOT NULL CHECK(friendship BETWEEN 0 AND 100),
          rivalry INTEGER NOT NULL CHECK(rivalry BETWEEN 0 AND 100), hostility INTEGER NOT NULL CHECK(hostility BETWEEN 0 AND 100),
          encounters INTEGER NOT NULL, last_conversation_at INTEGER, PRIMARY KEY(npc_id,actor_kind,actor_id));
        CREATE TABLE IF NOT EXISTS npc_event_receipts(npc_id TEXT NOT NULL REFERENCES npc_profiles(id), event_id TEXT NOT NULL, fingerprint TEXT NOT NULL,
          PRIMARY KEY(npc_id,event_id));
        CREATE TABLE IF NOT EXISTS npc_memories(npc_id TEXT NOT NULL REFERENCES npc_profiles(id), revision INTEGER NOT NULL, event TEXT NOT NULL,
          PRIMARY KEY(npc_id,revision));
        INSERT OR IGNORE INTO npc_schema VALUES(1);
      `);
    });
  }

  private atomic<T>(work: () => T): T {
    // Savepoints also compose with a caller-owned SQLite transaction.
    this.database.exec('SAVEPOINT npc_write');
    try {
      const result = work();
      this.database.exec('RELEASE SAVEPOINT npc_write');
      return result;
    } catch (error) {
      this.database.exec('ROLLBACK TO SAVEPOINT npc_write; RELEASE SAVEPOINT npc_write');
      throw error;
    }
  }

  initialize(definitions: readonly NpcDefinition[], at: number): void {
    if (!timestamp(at)) throw new Error('Invalid NPC initialization time');
    this.atomic(() => {
      for (const definition of definitions) {
        if (!identifier(definition.id) || definition.id !== `npc:${definition.region}:${definition.localId}` || definition.profileVersion !== 1 || !definition.name.trim()) throw new Error('Invalid NPC definition');
        checkPersonality(definition.personality);
        this.database.prepare('INSERT INTO npc_profiles VALUES(?,?,?) ON CONFLICT(id) DO NOTHING').run(definition.id, JSON.stringify(definition), at);
        this.database.prepare('INSERT INTO npc_states(npc_id) VALUES(?) ON CONFLICT(npc_id) DO NOTHING').run(definition.id);
        this.get(definition.id); // Fail on an incompatible/corrupt persisted profile instead of silently resetting it.
      }
    });
  }

  list(): NpcState[] {
    const rows = this.database.prepare('SELECT id FROM npc_profiles ORDER BY id').all() as { id: string }[];
    return rows.map(row => this.get(row.id)!);
  }

  get(id: string): NpcState | null {
    const row = this.database.prepare(`SELECT p.id,p.definition,p.created_at,s.revision,s.event_count,s.conversation_count,s.last_event_at,s.alert_until
      FROM npc_profiles p JOIN npc_states s ON s.npc_id=p.id WHERE p.id=?`).get(id) as StateRow | undefined;
    if (!row) return null;
    const definition = JSON.parse(row.definition) as NpcDefinition;
    if (definition.profileVersion !== 1 || definition.id !== row.id) throw new Error('Unsupported or corrupt NPC profile');
    checkPersonality(definition.personality);
    return { ...definition, createdAt: row.created_at, revision: row.revision, eventCount: row.event_count,
      conversationCount: row.conversation_count, lastEventAt: row.last_event_at, alertUntil: row.alert_until };
  }

  relationship(id: string, target: Participant): Relationship | null {
    const row = this.database.prepare('SELECT * FROM npc_relationships WHERE npc_id=? AND actor_kind=? AND actor_id=?').get(id, target.kind, target.id) as RelationRow | undefined;
    return row ? { npcId: row.npc_id, target: { kind: row.actor_kind, id: row.actor_id }, trust: row.trust, friendship: row.friendship,
      rivalry: row.rivalry, hostility: row.hostility, encounters: row.encounters, lastConversationAt: row.last_conversation_at } : null;
  }

  memories(id: string, limit = MEMORY_LIMIT): NpcMemory[] {
    if (!Number.isInteger(limit) || limit < 1 || limit > MEMORY_LIMIT) throw new Error('Invalid memory limit');
    const rows = this.database.prepare('SELECT event,revision FROM npc_memories WHERE npc_id=? ORDER BY revision DESC LIMIT ?').all(id, limit) as { event: string; revision: number }[];
    return rows.map(row => ({ ...JSON.parse(row.event) as NpcEvent, recordedRevision: row.revision }));
  }

  apply(event: NpcEvent): EventResult {
    if (!event || !identifier(event.id) || !identifier(event.npcId) || !identifier(event.actor?.id) || !timestamp(event.at)) throw new Error('Invalid NPC event');
    const conversation = event.kind === 'conversation' && event.source === 'direct_interaction' && event.actor.kind === 'player';
    const social = ['help', 'conflict', 'harm'].includes(event.kind) && event.source === 'npc_action' && event.actor.kind === 'npc';
    const danger = event.kind === 'danger' && event.source === 'direct_observation' && ['player', 'enemy'].includes(event.actor.kind);
    if (!conversation && !social && !danger) throw new Error('Invalid NPC event provenance');
    const observation = event.observation;
    if (observation && (!danger || !['hit', 'death'].includes(observation.type) || !Object.hasOwn(REGIONS, observation.region) || !Number.isFinite(observation.x) || !Number.isFinite(observation.y))) throw new Error('Invalid NPC observation');
    if (event.actor.kind === 'npc' && event.actor.id === event.npcId) throw new Error('NPC cannot relate to itself');
    // Canonical payload excludes unrecognized properties; no free-form player text enters memory.
    const canonical: NpcEvent = { id: event.id, npcId: event.npcId, kind: event.kind, actor: { kind: event.actor.kind, id: event.actor.id }, at: event.at, source: event.source };
    if (observation) canonical.observation = { type: observation.type, region: observation.region, x: observation.x, y: observation.y };
    const payload = JSON.stringify(canonical);
    const fingerprint = createHash('sha256').update(payload).digest('hex');
    return this.atomic(() => {
      const state = this.get(event.npcId);
      if (!state) throw new Error('Unknown NPC');
      const receipt = this.database.prepare('SELECT fingerprint FROM npc_event_receipts WHERE npc_id=? AND event_id=?').get(event.npcId, event.id) as { fingerprint: string } | undefined;
      if (receipt) {
        if (receipt.fingerprint !== fingerprint) throw new Error('NPC event ID reused with a different payload');
        return { status: 'duplicate', state };
      }
      if (event.actor.kind === 'npc' && !this.get(event.actor.id)) throw new Error('Unknown NPC actor');
      if (event.actor.kind === 'player' && !this.database.prepare('SELECT id FROM players WHERE id=?').get(event.actor.id)) throw new Error('Unknown player actor');
      this.database.prepare('INSERT INTO npc_event_receipts VALUES(?,?,?)').run(state.id, event.id, fingerprint);
      const relationship = danger ? null : this.relationship(state.id, event.actor) ?? neutralRelationship(state.id, event.actor);
      if (conversation && relationship?.lastConversationAt !== null && relationship && event.at - relationship.lastConversationAt < CONVERSATION_INTERVAL_MS) {
        return { status: 'coalesced', state };
      }
      if (relationship) {
        const next = evolveRelationship(relationship, event, state.personality);
        this.database.prepare(`INSERT INTO npc_relationships VALUES(?,?,?,?,?,?,?,?,?) ON CONFLICT(npc_id,actor_kind,actor_id) DO UPDATE SET
          trust=excluded.trust,friendship=excluded.friendship,rivalry=excluded.rivalry,hostility=excluded.hostility,encounters=excluded.encounters,last_conversation_at=excluded.last_conversation_at`)
          .run(next.npcId, next.target.kind, next.target.id, next.trust, next.friendship, next.rivalry, next.hostility, next.encounters, next.lastConversationAt);
      }
      const nextRevision = state.revision + 1;
      this.database.prepare(`UPDATE npc_states SET revision=?,event_count=event_count+1,conversation_count=conversation_count+?,
        last_event_at=MAX(last_event_at,?),alert_until=MAX(alert_until,?) WHERE npc_id=?`)
        .run(nextRevision, conversation ? 1 : 0, event.at, danger ? event.at + 30_000 : 0, state.id);
      this.database.prepare('INSERT INTO npc_memories VALUES(?,?,?)').run(state.id, nextRevision, payload);
      this.database.prepare('DELETE FROM npc_memories WHERE npc_id=? AND revision<=?').run(state.id, nextRevision - MEMORY_LIMIT);
      return { status: 'applied', state: this.get(state.id)! };
    });
  }
}
