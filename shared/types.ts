import type { WeaponId, MaterialId, AttackState } from './weapon-types.js';
export type RegionId = 'village' | 'forest' | 'cave' | 'ruins' | 'arena' | 'elyra';
export type EnemyKind = 'slime' | 'wolf' | 'sentinel' | 'guardian' | 'thornling' | 'mistwolf' | 'elderbloom';
export type ItemId = WeaponId | MaterialId | 'gel' | 'pelt' | 'fragment' | 'potion' | 'stone' | 'iron' | 'ring' | 'crest' | 'dew_amulet';
export type QuestStatus = 'NOT_STARTED' | 'ACTIVE' | 'OBJECTIVE_COMPLETE' | 'COMPLETED';
export type Action = 'jump' | 'dash' | 'attack' | 'parry' | 'skill' | 'interact' | 'potion';
export interface ItemStack { itemId: ItemId; quantity: number }
export interface QuestState { status: QuestStatus; investigated: boolean; kills: number; fragment: boolean }
export interface ElyraQuestState { status:QuestStatus; totems:string[]; eliteDefeated:boolean; flowerCollected:boolean }
export type EnvironmentKind = 'clear'|'rain'|'mist'|'wind';
export interface EnvironmentState { region:RegionId; kind:EnvironmentKind; startedAt:number; endsAt:number; seed:number }
export interface Body { x: number; y: number; vx: number; vy: number; grounded: boolean; facing: -1 | 1 }
export interface InputState { seq: number; move: number; walk: boolean; aimX: number; aimY: number }
export interface PlayerState extends Body {
 id: string; name: string; region: RegionId; hp: number; maxHp: number; stamina: number;
 inventory: ItemStack[]; quest: QuestState; coins: number; secretFound: boolean; bossClear: string | null;
 equippedWeapon: WeaponId | null; attack: AttackState | null; obtainedRewards: string[];
 discoveredRegions:RegionId[]; elyraQuest:ElyraQuestState; elyraSecretFound:boolean;
 cooldowns: Record<'dash'|'attack'|'parry'|'skill'|'potion',number>; dashUntil: number; parryUntil: number; parryStarted: number; invulnerableUntil: number;
 deadUntil: number; combo: number; lastAttack: number; lastInputSeq: number; settings: { sound: boolean }; color: number;
}
export interface EnemyState extends Body {
 id: string; kind: EnemyKind; region: RegionId; hp: number; maxHp: number; phase: number;
 state: 'idle'|'chase'|'telegraph'|'attack'|'stagger'|'dead'; attackKind: 'melee'|'slam'|'wave'|'charge'|'combo';
 telegraphUntil: number; staggerUntil: number; nextAttack: number; respawnAt: number; targetId: string | null;
}
export interface OreState { id: string; region: RegionId; x: number; y: number; kind: 'stone'|'iron'; availableAt: number }
export interface DropState { id: string; region: RegionId; x: number; y: number; itemId: ItemId; quantity: number; ownerId: string; expiresAt: number }
export interface ProjectileState { id: string; region: RegionId; x: number; y: number; vx: number; damage: number; ownerId: string; expiresAt: number; unblockable: boolean }
export interface WorldSnapshot { time: number; tick: number; players: PlayerState[]; enemies: EnemyState[]; ores: OreState[]; drops: DropState[]; projectiles: ProjectileState[]; bossStartedAt: number; environments:EnvironmentState[] }
export interface GameEvent { id: number; time?:number; type: 'attack'|'hit'|'parry'|'perfect'|'dash'|'death'|'loot'|'phase'|'victory'|'mine'|'secret'|'bossIntro'|'equip'|'jump'|'land'|'interact'|'gather'|'discovery'|'consume'|'activate'|'open'; region: RegionId; x: number; y: number; actorId?: string; targetId?: string; amount?: number; text?: string; weaponId?: WeaponId; combo?: number; attackId?: number }
export type ClientMessage =
 | { type: 'login'; name: string; token?: string }
 | { type: 'input'; input: InputState }
 | { type: 'action'; action: Action }
 | { type: 'equip'; itemId: WeaponId | null }
 | { type: 'chat'; text: string }
 | { type: 'ping'; time: number }
 | { type: 'settings'; sound: boolean }
 | { type: 'dev'; command: 'teleport'|'resetQuest'|'giveItem'|'spawnBoss'|'spawnEnemy'|'restore'|'weaponLab'|'forceWeather'; region?: RegionId; itemId?: ItemId; weather?:EnvironmentKind };
export type ServerMessage =
 | { type: 'welcome'; playerId: string; token: string; dev: boolean }
 | { type: 'snapshot'; world: WorldSnapshot }
 | { type: 'events'; events: GameEvent[] }
 | { type: 'chat'; name: string; text: string; time: number }
 | { type: 'dialogue'; title: string; text: string }
 | { type: 'notice'; text: string }
 | { type: 'error'; text: string }
 | { type: 'pong'; time: number };
export interface Platform { x: number; y: number; w: number; h: number }
export interface Portal { id: string; x: number; y: number; to: RegionId; targetX: number; label: string; locked?: boolean }
export interface Npc { id: 'guard'|'smith'|'traveler'|'warden'; name: string; x: number; y: number }
export interface RegionDef { id: RegionId; name: string; subtitle: string; width: number; height: number; groundY: number; platforms: Platform[]; portals: Portal[]; npcs: Npc[]; palette: { sky: number; distant: number; foliage: number; ground: number; accent: number } }
