import type {AttackDefinition,AttackState} from './weapon-types.js';

/** Shared readable frame data. The server alone accepts/rejects a cancel request. */
export function canCancelAttack(attack:AttackState,definition:AttackDefinition,action:'dash'|'parry',now:number):boolean{
 const elapsed=now-attack.startedAt;
 if(elapsed<0)return false;
 if(action==='dash'&&elapsed<=attack.startup*definition.cancel.dashStartupRatio)return true;
 const recoveryStart=attack.startup+attack.active;
 const ratio=action==='dash'?definition.cancel.dashRecoveryRatio:definition.cancel.parryRecoveryRatio;
 return elapsed>=recoveryStart+attack.recovery*ratio;
}
