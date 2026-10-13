export const CONFIG = {
 tickRate: 30, snapshotRate: 15, maxPlayers: 8, inputTimeout: 350, saveInterval: 5000,
 player: { hp: 120, stamina: 100, walkSpeed: 135, runSpeed: 235, acceleration: 1800, friction: 2100, gravity: 1500, jumpSpeed: 640, width: 22, height: 38, respawnMs: 2800, coyoteMs: 95, jumpBufferMs: 100 },
 dash: { cost: 24, cooldown: 900, duration: 155, speed: 680, invulnerability: 135 },
 parry: { cost: 18, cooldown: 520, window: 240, perfectWindow: 85, stagger: 800, perfectStagger: 1600, refund: 12 },
 stamina: { regen: 23, delay: 650 },
 combat: { damage: [18,22,30], cooldown: 290, comboWindow: 850, attackBufferMs:140, range: 92, knockback: 145, skillDamage: 48, skillRange: 185, skillCooldown: 4200 },
 inventory: { slots: 48, maxStack: 99 }, interactionRange: 82, pickupRange: 55,
 potion: { heal: 60, cooldown: 7000 },
 quest: { requiredKills: 3, rewardCoins: 35 },
 elyra: { rewardCoins:60, requiredTotems:3, gatherCooldown:30000, eliteStaggerResistance:0.45 },
 environment: { cycleMs:60000, forcedDurationMs:120000 },
 boss: { hp: 1250, rewardCoins: 100, respawnMs: 45000, resetMs: 12000 },
 chat: { maxLength: 180, cooldown: 1200 },
 enemies: {
  slime: { hp: 48, damage: 12, speed: 56, range: 49, windup: 720, cooldown: 1600, respawn: 12000 },
  wolf: { hp: 80, damage: 18, speed: 145, range: 70, windup: 530, cooldown: 1300, respawn: 15000 },
  sentinel: { hp: 132, damage: 25, speed: 65, range: 95, windup: 900, cooldown: 1750, respawn: 16000 },
  guardian: { hp: 1250, damage: 28, speed: 93, range: 135, windup: 1000, cooldown: 1500, respawn: 45000 },
  thornling: { hp:96, damage:16, speed:75, range:72, windup:740, cooldown:1450, respawn:18000 },
  mistwolf: { hp:138, damage:23, speed:170, range:82, windup:650, cooldown:1550, respawn:22000 },
  elderbloom: { hp:680, damage:30, speed:55, range:150, windup:1050, cooldown:1850, respawn:60000 }
 }
} as const;
