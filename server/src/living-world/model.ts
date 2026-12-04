import type { Npc, RegionId } from '../../../shared/types.js';
import { REGIONS } from '../../../shared/world.js';

export const MEMORY_LIMIT = 128;
export const CONVERSATION_INTERVAL_MS = 60_000;
export interface Personality { sociability: number; empathy: number; caution: number; assertiveness: number }
export interface NpcDefinition {
  id: string; localId: Npc['id']; region: RegionId; name: string;
  personality: Personality; profileVersion: 1;
}
export interface NpcState extends NpcDefinition {
  createdAt: number; revision: number; eventCount: number; conversationCount: number;
  lastEventAt: number; alertUntil: number;
}
export interface Participant { kind: 'npc' | 'player' | 'enemy'; id: string }
export interface Relationship {
  npcId: string; target: Participant; trust: number; friendship: number;
  rivalry: number; hostility: number; encounters: number; lastConversationAt: number | null;
}
export type SocialEventKind = 'conversation' | 'help' | 'conflict' | 'harm' | 'danger';
export interface NpcEvent {
  id: string; npcId: string; kind: SocialEventKind; actor: Participant;
  at: number; source: 'direct_interaction' | 'npc_action' | 'direct_observation';
  observation?: { type: 'hit' | 'death'; region: RegionId; x: number; y: number };
}
export interface NpcMemory extends NpcEvent { recordedRevision: number }
export interface EventResult { status: 'applied' | 'duplicate' | 'coalesced'; state: NpcState }
export interface NpcDecision {
  intent: 'alert' | 'guarded' | 'friendly' | 'recognize' | 'reserved' | 'welcome';
  reason: 'recent_danger' | 'adverse_relationship' | 'positive_relationship' | 'remembered_contact' | 'cautious_personality' | 'open_personality';
  npcId: string; stateRevision: number; greeting: string;
}
export interface NpcRepository {
  initialize(definitions: readonly NpcDefinition[], at: number): void;
  list(): NpcState[];
  get(id: string): NpcState | null;
  relationship(id: string, target: Participant): Relationship | null;
  memories(id: string, limit?: number): NpcMemory[];
  apply(event: NpcEvent): EventResult;
}

export function npcIdentity(region: RegionId, localId: Npc['id']): string { return `npc:${region}:${localId}`; }

// Authored gameplay parameters, not invented biographies or inferred past events.
// Existing REGIONS remains the only source of NPC names, IDs and placements.
const PERSONALITIES: Record<Npc['id'], Personality> = {
  traveler: { sociability: 35, empathy: 60, caution: 70, assertiveness: 35 },
  smith: { sociability: 65, empathy: 55, caution: 40, assertiveness: 65 },
  guard: { sociability: 40, empathy: 50, caution: 80, assertiveness: 80 },
  warden: { sociability: 55, empathy: 80, caution: 65, assertiveness: 60 },
};
export function npcDefinitions(): NpcDefinition[] {
  return Object.values(REGIONS).flatMap(region => region.npcs.map(npc => ({
    id: npcIdentity(region.id, npc.id), localId: npc.id, region: region.id, name: npc.name,
    personality: { ...PERSONALITIES[npc.id] }, profileVersion: 1 as const,
  })));
}

export function decide(state: NpcState, relationship: Relationship | null, at: number): NpcDecision {
  let intent: NpcDecision['intent'], reason: NpcDecision['reason'], greeting: string;
  if (state.alertUntil > at) {
    intent = 'alert'; reason = 'recent_danger'; greeting = 'Há perigo por perto. Vamos conversar com cuidado.';
  } else if (relationship && (relationship.hostility >= 30 || relationship.rivalry >= 40)) {
    intent = 'guarded'; reason = 'adverse_relationship'; greeting = 'Prefiro manter esta conversa objetiva.';
  } else if (relationship && relationship.trust >= 20 && relationship.friendship >= 10) {
    intent = 'friendly'; reason = 'positive_relationship'; greeting = 'É bom falar com alguém em quem posso confiar.';
  } else if (relationship && relationship.encounters > 0) {
    intent = 'recognize'; reason = 'remembered_contact'; greeting = 'Eu me lembro de você. Podemos continuar nossa conversa.';
  } else if (state.personality.caution > state.personality.sociability) {
    intent = 'reserved'; reason = 'cautious_personality'; greeting = 'Vamos com calma. Diga o que precisa.';
  } else {
    intent = 'welcome'; reason = 'open_personality'; greeting = 'Pode se aproximar. Estou ouvindo.';
  }
  return { intent, reason, greeting, npcId: state.id, stateRevision: state.revision };
}

export function neutralRelationship(npcId: string, target: Participant): Relationship {
  return { npcId, target: { ...target }, trust: 0, friendship: 0, rivalry: 0, hostility: 0, encounters: 0, lastConversationAt: null };
}
export function evolveRelationship(previous: Relationship, event: NpcEvent, personality: Personality): Relationship {
  const next = structuredClone(previous);
  const bound = (n: number) => Math.max(0, Math.min(100, n));
  next.encounters++;
  switch (event.kind) {
    case 'conversation':
      // Conversation gives limited familiarity; spamming never buys trust.
      next.friendship = Math.max(next.friendship, Math.min(20, next.friendship + (personality.sociability >= 50 ? 2 : 1)));
      next.lastConversationAt = Math.max(next.lastConversationAt ?? 0, event.at);
      break;
    case 'help':
      next.trust = bound(next.trust + 10);
      next.friendship = bound(next.friendship + (personality.empathy >= 60 ? 8 : 5));
      next.hostility = bound(next.hostility - 5);
      break;
    case 'conflict':
      next.rivalry = bound(next.rivalry + (personality.assertiveness >= 60 ? 12 : 8));
      next.trust = bound(next.trust - 5);
      break;
    case 'harm':
      next.hostility = bound(next.hostility + 20);
      next.trust = bound(next.trust - 15);
      next.friendship = bound(next.friendship - 10);
      break;
  }
  return next;
}
