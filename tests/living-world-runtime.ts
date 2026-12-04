import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import WebSocket from 'ws';
import { createGameServer } from '../server/src/index.js';
import { CONFIG } from '../shared/config.js';
import type { ClientMessage, ServerMessage, WorldSnapshot } from '../shared/types.js';

// These are test-owned accounts, database and positioning fixtures, never production data.
// Real HTTP, WebSocket parsing/auth/action handlers, ticking and SQLite are used.
const delay = (ms: number) => new Promise<void>(resolveDelay => setTimeout(resolveDelay, ms));
async function until(predicate: () => boolean, label: string, timeout = 5000): Promise<void> {
  const start = Date.now();
  while (!predicate()) {
    if (Date.now() - start > timeout) throw new Error(`Timeout: ${label}`);
    await delay(15);
  }
}
class Peer {
  readonly socket: WebSocket;
  readonly messages: ServerMessage[] = [];
  world: WorldSnapshot | null = null;
  id = '';
  token = '';
  constructor(url: string) {
    this.socket = new WebSocket(url);
    this.socket.on('message', data => {
      const message = JSON.parse(data.toString()) as ServerMessage;
      this.messages.push(message);
      if (message.type === 'snapshot') this.world = message.world;
      if (message.type === 'welcome') { this.id = message.playerId; this.token = message.token; }
    });
  }
  async login(name: string, token?: string): Promise<void> {
    await until(() => this.socket.readyState === WebSocket.OPEN, 'socket connected');
    this.send({ type: 'login', name, token });
    await until(() => this.id !== '', 'authenticated account');
  }
  send(message: ClientMessage): void { this.socket.send(JSON.stringify(message)); }
  get dialogues() { return this.messages.filter((message): message is Extract<ServerMessage, { type: 'dialogue' }> => message.type === 'dialogue'); }
  async interact(): Promise<string> {
    const before = this.dialogues.length;
    this.send({ type: 'action', action: 'interact' });
    await until(() => this.dialogues.length > before, 'dialogue through WebSocket');
    return this.dialogues.at(-1)!.text;
  }
}

const directory = mkdtempSync(join(tmpdir(), 'narulem-living-world-runtime-'));
const ownedDirectory = resolve(directory);
assert.equal(dirname(ownedDirectory), resolve(tmpdir()), 'cleanup must stay in the test temporary parent');
assert(basename(ownedDirectory).startsWith('narulem-living-world-runtime-'));
const dbPath = join(directory, 'runtime.sqlite');
const logs: string[] = [];
const peers: Peer[] = [];
let app: Awaited<ReturnType<typeof createGameServer>> | undefined;
let checks = 0;
const pass = (label: string) => { checks++; console.log(`PASS ${label}`); };
try {
  app = await createGameServer({ port: 0, host: '127.0.0.1', dbPath, dev: false, log: message => logs.push(message) });
  const firstApp = app;
  const health = await fetch(`http://127.0.0.1:${app.port}/health`).then(response => response.json()) as { ok: boolean; tick: number; livingWorld: { persistenceFailures: number } };
  assert.equal(health.ok, true);
  assert.equal(health.livingWorld.persistenceFailures, 0);
  await until(() => firstApp.world.tick > health.tick + 2, 'real server tick');
  pass('HTTP health and live 30 Hz scheduler');

  const a = new Peer(app.url), b = new Peer(app.url); peers.push(a, b);
  await a.login('LivingWorldA'); await b.login('LivingWorldB');
  await until(() => a.world?.players.length === 2 && b.world?.players.length === 2, 'two authenticated clients');
  assert.notEqual(a.id, b.id);
  const pa = app.world.players.get(a.id)!, pb = app.world.players.get(b.id)!;
  const guard = 'npc:village:guard', flora = 'npc:elyra:warden';
  const npcs = app.repository.npcs;
  assert.equal(npcs.list().length, 4);
  assert(npcs.list().every(npc => npc.eventCount === 0));
  pass('four real NPC profiles begin without invented memories; two distinct accounts');

  // Fixture placement only skips walking. The client still requests the existing interaction action.
  app.world.teleport(pa, 'village', 910);
  const firstDialogue = await a.interact();
  assert(firstDialogue.startsWith('Vamos com calma.'));
  assert(firstDialogue.includes('derrote 3 Sentinelas'));
  assert.equal(pa.quest.status, 'ACTIVE');
  assert.equal(npcs.get(guard)!.conversationCount, 1);
  assert.equal(npcs.memories(guard)[0].source, 'direct_interaction');
  assert.deepEqual(npcs.memories(guard)[0].actor, { kind: 'player', id: a.id });
  assert.equal(npcs.relationship(guard, { kind: 'player', id: b.id }), null);
  pass('nearby authoritative interaction records the authenticated player and preserves quest acceptance');

  const dialogues = a.dialogues.length;
  a.send({ type: 'action', action: 'interact' });
  a.send({ type: 'action', action: 'interact' });
  await delay(120);
  assert.equal(a.dialogues.length, dialogues);
  assert.equal(npcs.get(guard)!.conversationCount, 1);
  await delay(300);
  assert((await a.interact()).startsWith('Eu me lembro de você.'));
  assert.equal(npcs.get(guard)!.conversationCount, 1);
  assert.equal(npcs.relationship(guard, { kind: 'player', id: a.id })!.trust, 0);
  pass('350 ms action cooldown and 60 s social coalescing; recognition changes dialogue without buying trust');

  app.world.teleport(pb, 'village', 1200);
  b.send({ type: 'action', action: 'interact' });
  await delay(400);
  assert.equal(b.dialogues.length, 0);
  app.world.teleport(pb, 'village', 910);
  pb.hp = 0; pb.deadUntil = app.world.now + 5000; // Explicit dead-player fixture, no invented NPC event.
  b.send({ type: 'action', action: 'interact' });
  await delay(120);
  assert.equal(b.dialogues.length, 0);
  assert.equal(npcs.relationship(guard, { kind: 'player', id: b.id }), null);
  pb.hp = pb.maxHp; pb.deadUntil = 0;
  pass('distant and dead players cannot create NPC interaction memories');

  const stateBeforeForgery = npcs.get(guard);
  a.socket.send(JSON.stringify({ type: 'npc_event', npcId: guard, kind: 'help', trust: 100, actorId: b.id }));
  await until(() => a.messages.some(message => message.type === 'error' && message.text.includes('desconhecido')), 'forged social message rejected');
  assert.deepEqual(npcs.get(guard), stateBeforeForgery);
  assert.equal(npcs.relationship(guard, { kind: 'player', id: b.id }), null);
  pass('network rejects forged social event and relationship scores');

  // Completed objective fixture isolates reward integration; it does not claim a combat walkthrough.
  pa.quest = { status: 'OBJECTIVE_COMPLETE', investigated: true, kills: CONFIG.quest.requiredKills, fragment: true };
  const initialCoins = pa.coins;
  await delay(400);
  assert((await a.interact()).includes('Santuário está liberado'));
  assert.equal(pa.coins, initialCoins + CONFIG.quest.rewardCoins);
  await delay(400); await a.interact();
  assert.equal(pa.coins, initialCoins + CONFIG.quest.rewardCoins);
  assert.equal(npcs.get(guard)!.conversationCount, 1);
  pass('existing guard quest reward remains single; conversation memory never claims quest completion');

  const initialOtherNpcStates = npcs.list().filter(npc => npc.id !== flora);
  app.world.teleport(pa, 'elyra', 300);
  const enemy = app.world.enemies.get('thornling-1')!;
  // Reposition an existing server enemy and suppress its automatic offense for deterministic perception.
  enemy.x = 340; enemy.staggerUntil = app.world.now + 30000;
  pa.invulnerableUntil = 0;
  assert.equal(app.world.damagePlayer(pa, 1, enemy), true);
  assert.equal(npcs.memories(flora)[0].kind, 'danger');
  assert.deepEqual(npcs.memories(flora)[0].actor, { kind: 'enemy', id: enemy.id });
  assert.equal(npcs.memories(flora)[0].observation?.type, 'hit');
  assert(npcs.get(flora)!.alertUntil > app.world.now);
  assert.deepEqual(npcs.list().filter(npc => npc.id !== flora), initialOtherNpcStates);
  pass('real damage event creates nearby same-region danger memory; distant-region NPCs remain unchanged');

  const floraCount = npcs.get(flora)!.eventCount;
  app.world.teleport(pa, 'elyra', 1600); pa.invulnerableUntil = 0;
  assert.equal(app.world.damagePlayer(pa, 1, enemy), true);
  assert.equal(npcs.get(flora)!.eventCount, floraCount);
  app.world.teleport(pa, 'elyra', 300);
  await delay(400);
  assert((await a.interact()).startsWith('Há perigo por perto.'));
  assert.equal(pa.elyraQuest.status, 'ACTIVE');
  assert.equal(npcs.relationship(flora, { kind: 'enemy', id: enemy.id }), null);
  assert.equal(npcs.get(flora)!.conversationCount, 1);
  pass('range filtering and persisted danger influence the next dialogue while preserving Flora quest');

  app.world.teleport(pa, 'village', 910);
  app.world.teleport(pb, 'village', 790);
  const profilesBeforeRestart = npcs.list();
  const memoriesBeforeRestart = profilesBeforeRestart.map(npc => ({ id: npc.id, memories: npcs.memories(npc.id) }));
  const relationBeforeRestart = npcs.relationship(guard, { kind: 'player', id: a.id });
  const playerId = a.id, token = a.token;
  assert.equal(app.world.npcPersistenceFailures, 0);
  await app.close(); app = undefined;

  app = await createGameServer({ port: 0, host: '127.0.0.1', dbPath, dev: false, log: message => logs.push(message) });
  assert.deepEqual(app.repository.npcs.list(), profilesBeforeRestart);
  assert.deepEqual(app.repository.npcs.list().map(npc => ({ id: npc.id, memories: app!.repository.npcs.memories(npc.id) })), memoriesBeforeRestart);
  assert.deepEqual(app.repository.npcs.relationship(guard, { kind: 'player', id: playerId }), relationBeforeRestart);
  const resumed = new Peer(app.url); peers.push(resumed);
  await resumed.login('LivingWorldA', token);
  assert.equal(resumed.id, playerId);
  const restored = app.world.players.get(playerId)!;
  assert.equal(restored.quest.status, 'COMPLETED');
  assert.equal(restored.coins, initialCoins + CONFIG.quest.rewardCoins);
  assert((await resumed.interact()).startsWith('Eu me lembro de você.'));
  assert.equal(app.repository.npcs.get(guard)!.conversationCount, 1);
  assert.deepEqual(app.repository.npcs.relationship(guard, { kind: 'player', id: playerId }), relationBeforeRestart);
  pass('server and SQLite restart preserve NPC identities, traits, memories, player identity, relationship and social cooldown');

  assert.equal(app.world.npcPersistenceFailures, 0);
  assert(!logs.some(message => /persistence failure|erro no tick|erro websocket/i.test(message)));
  const finalHealth = await fetch(`http://127.0.0.1:${app.port}/health`).then(response => response.json()) as { livingWorld: { persistenceFailures: number } };
  assert.equal(finalHealth.livingWorld.persistenceFailures, 0);
  pass('no persistence, scheduler or WebSocket errors during the complete run');
  console.log(`Living World runtime: ${checks}/${checks} checks passed. No browser or visual QA was performed.`);
} finally {
  for (const peer of peers) if (peer.socket.readyState !== WebSocket.CLOSED) peer.socket.terminate();
  await app?.close();
  rmSync(ownedDirectory, { recursive: true, force: true });
}
