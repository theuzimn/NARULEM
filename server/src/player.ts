import { CONFIG } from '../../shared/config.js';
import { REGIONS, SPAWN } from '../../shared/world.js';
import type { PlayerState } from '../../shared/types.js';
import { getWeapon } from '../../shared/weapons.js';
import { newElyraQuest } from './elyra.js';

export function createPlayer(id: string, name: string): PlayerState {
  return {
    id, name, ...SPAWN, vx: 0, vy: 0, grounded: true, facing: 1,
    hp: CONFIG.player.hp, maxHp: CONFIG.player.hp, stamina: CONFIG.player.stamina,
    inventory: [{ itemId: 'sword', quantity: 1 }, { itemId: 'potion', quantity: 5 }],
    quest: { status: 'NOT_STARTED', investigated: false, kills: 0, fragment: false },
    coins: 0, secretFound: false, bossClear: null,
    equippedWeapon: 'sword', attack: null, obtainedRewards: [],
    discoveredRegions:['village'],elyraQuest:newElyraQuest(),elyraSecretFound:false,
    cooldowns: { dash: 0, attack: 0, parry: 0, skill: 0, potion: 0 },
    dashUntil: 0, parryUntil: 0, parryStarted: 0, invulnerableUntil: 0,
    deadUntil: 0, combo: 0, lastAttack: 0, lastInputSeq: -1,
    settings: { sound: true }, color: [...id].reduce((n, c) => n + c.charCodeAt(0), 0) % 5
  };
}

/** Persist safe standing coordinates, vitals and cooldowns; discard transient animations. */
export function safePlayerState(player: PlayerState): PlayerState {
  const p = structuredClone(player);
  // Schema 2 migration is additive: alpha saves keep their identity and progress.
  p.obtainedRewards ??= [];
  p.discoveredRegions??=['village'];
  p.discoveredRegions=[...new Set([...p.discoveredRegions,p.region])];
  p.elyraQuest??=newElyraQuest();p.elyraSecretFound??=false;
  if (p.equippedWeapon === undefined) p.equippedWeapon = p.inventory.some(i => i.itemId === 'sword') ? 'sword' : null;
  if (p.equippedWeapon && (!getWeapon(p.equippedWeapon) || !p.inventory.some(i => i.itemId === p.equippedWeapon))) p.equippedWeapon = null;
  p.attack = null;
  if (p.hp <= 0 || p.region === 'arena') Object.assign(p, SPAWN);
  p.y = REGIONS[p.region].groundY;
  p.x = Math.max(35, Math.min(REGIONS[p.region].width - 35, p.x));
  if (p.hp <= 0) { p.hp = p.maxHp; p.stamina = CONFIG.player.stamina; }
  p.vx = p.vy = 0;
  p.grounded = true;
  p.deadUntil = p.dashUntil = p.parryUntil = p.parryStarted = p.invulnerableUntil = 0;
  p.combo = p.lastAttack = 0;
  p.lastInputSeq = -1;
  return p;
}
