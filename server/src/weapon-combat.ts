import type { EnemyState, PlayerState } from '../../shared/types.js';
import type { AttackDefinition } from '../../shared/weapon-types.js';

/** Facing and frame data come from the server's locked attack, never a client hit claim. */
export function weaponContact(player: PlayerState, enemy: EnemyState, definition: AttackDefinition): boolean {
  const attack = player.attack;
  if (!attack || player.region !== enemy.region || enemy.hp <= 0) return false;
  const dx = enemy.x - player.x, dy = (enemy.y - (enemy.kind === 'guardian' ? 40 : 22)) - (player.y - 28);
  const radius = enemy.kind === 'guardian' ? 27 : 12;
  const distance = Math.hypot(dx, dy);
  if (distance > definition.range + radius) return false;
  const forward = dx * attack.aimX + dy * attack.aimY;
  if (definition.hitbox === 'thrust') return forward >= -radius && Math.abs(dx * attack.aimY - dy * attack.aimX) <= 25 + radius;
  if (distance < 22) return true;
  return forward / distance >= Math.cos(definition.arc * Math.PI / 360);
}
export function attackDuration(definition: AttackDefinition): number { return definition.startup + definition.active + definition.recovery; }
