import { randomUUID } from 'node:crypto';
import { REGIONS } from '../../../shared/world.js';
import type { GameEvent, Npc, RegionId } from '../../../shared/types.js';
import { CONVERSATION_INTERVAL_MS, decide, npcDefinitions, npcIdentity } from './model.js';
import type { NpcDecision, NpcRepository, Participant } from './model.js';

export const NPC_PERCEPTION_RANGE = 260;

/** Server-only domain. No new client command may supply social events or scores. */
export class LivingWorldService {
  constructor(readonly repository: NpcRepository, at: number) { repository.initialize(npcDefinitions(), at); }

  interact(region: RegionId, npc: Npc, playerId: string, at: number): NpcDecision {
    // Simulation ticks may have fractional milliseconds; durable timestamps use whole milliseconds.
    at = Math.floor(at);
    const id = npcIdentity(region, npc.id);
    const state = this.repository.get(id);
    if (!state) throw new Error('Unknown NPC interaction');
    const actor: Participant = { kind: 'player', id: playerId };
    // Decide from the state before this interaction: a first contact is not already a reunion.
    const relationship = this.repository.relationship(id, actor);
    const decision = decide(state, relationship, at);
    // Avoid even a receipt write for repeated live contacts inside the coalescing window.
    if (relationship?.lastConversationAt != null && at - relationship.lastConversationAt < CONVERSATION_INTERVAL_MS) return decision;
    this.repository.apply({ id: randomUUID(), npcId: id, kind: 'conversation', actor, at, source: 'direct_interaction' });
    return decision;
  }

  observeDanger(event: Omit<GameEvent, 'id'>, actor: Participant, at: number): void {
    at = Math.floor(at);
    if (event.type !== 'hit' && event.type !== 'death') return;
    // Proximity perception is intentionally simple: same region and Euclidean distance.
    // No omniscient global memory and no claim of wall/occlusion ray tests in phase 1.
    const witnesses = REGIONS[event.region].npcs.filter(npc => Math.hypot(npc.x - event.x, npc.y - event.y) <= NPC_PERCEPTION_RANGE);
    if (!witnesses.length) return;
    const id = randomUUID();
    for (const npc of witnesses) this.repository.apply({
      id, npcId: npcIdentity(event.region, npc.id), kind: 'danger', actor, at, source: 'direct_observation',
      observation: { type: event.type, region: event.region, x: event.x, y: event.y },
    });
  }
}
