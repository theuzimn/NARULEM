import { CONFIG } from '../../shared/config.js';
import type { EnemyState, PlayerState } from '../../shared/types.js';

export function canUse(player: PlayerState, cooldown: keyof PlayerState['cooldowns'], now: number, cost = 0): boolean {
  return player.hp > 0 && player.deadUntil <= now && player.cooldowns[cooldown] <= now && player.stamina >= cost;
}
export function comboDamage(combo: number): number { return CONFIG.combat.damage[Math.max(0, Math.min(2, combo - 1))]; }
export function bossPhase(hp: number, maxHp: number): number { return hp / maxHp <= 0.30 ? 3 : hp / maxHp <= 0.65 ? 2 : 1; }
export function inAttackArc(player: PlayerState, enemy: EnemyState, aimX: number, aimY: number, range: number): boolean {
  const dx = enemy.x - player.x;
  const dy = (enemy.y - (enemy.kind === 'guardian' ? 44 : 22)) - (player.y - 20);
  const distance = Math.hypot(dx, dy);
  if (distance > range + (enemy.kind === 'guardian' ? 24 : 8)) return false;
  if (distance < 24) return true;
  const length = Math.hypot(aimX, aimY) || 1;
  return (dx * aimX + dy * aimY) / (length * distance) >= 0.18;
}
export function parryResult(player: PlayerState, now: number, unblockable = false): 'none' | 'normal' | 'perfect' {
  if (unblockable || player.parryUntil <= now) return 'none';
  return now - player.parryStarted <= CONFIG.parry.perfectWindow ? 'perfect' : 'normal';
}
