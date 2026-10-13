export type WeaponCategory = 'short_sword'|'sword'|'greatsword'|'katana'|'scythe'|'hammer'|'spear'|'daggers'|'pickaxe'|'shovel';
export type WeaponId = 'sword' | `${WeaponCategory}_${'vale'|'lunar'|'ancient'}`;
export type MaterialId = 'vale_iron'|'grey_steel'|'lunarite'|'noctelium'|'asterite'|'mistglass'|'dusk_essence'|'ancient_bone'|'ironroot'|'guardian_shard'|'amberwood'|'mistpetal'|'elderseed';
export type AttackMotion = 'slash-down'|'slash-back'|'heavy-rise'|'thrust'|'sweep'|'slam'|'double'|'hook';
export type AttackAnimationKey = 'attack1'|'attack2'|'attack3'|'attackThrust'|'attackSlam'|'attackSweep'|'attackDouble';
export interface AttackDefinition {
 name:string; motion:AttackMotion; startup:number; active:number; recovery:number; damage:number;
 stagger:number; range:number; stamina:number; arc:number; hitOffsets:number[]; knockback:number;
 animationKey:AttackAnimationKey; hitbox:'arc'|'thrust';
 cancel:{dashStartupRatio:number;dashRecoveryRatio:number;parryRecoveryRatio:number};
}
export interface WeaponDefinition {
 id:WeaponId; name:string; category:WeaponCategory; rarity:'COMMON'|'UNCOMMON'|'RARE'|'EPIC'|'LEGENDARY'; material:MaterialId;
 damage:number; attackSpeed:number; range:number; stagger:number; staminaCost:number;
 combo:AttackDefinition[]; sprite:string; icon:string; lore:string; passive:string; effects:string[];
 acquisition:'starter'|'npc'|'drop'|'quest'|'boss'|'secret'|'exploration';
 pivot:{x:number;y:number}; scale:number; tint:number; skill:AttackDefinition; skillCooldown:number;
}
export interface AttackState {
 id:number; weaponId:WeaponId; comboIndex:number; startedAt:number; startup:number; active:number; recovery:number;
 aimX:number; aimY:number; skill:boolean;
}
