import { stepBody } from '../../shared/physics.js';
import { REGIONS } from '../../shared/world.js';
import { CONFIG } from '../../shared/config.js';
import type { Body, InputState, PlayerState } from '../../shared/types.js';

/** Movement-only prediction. HP, stamina, cooldowns and rewards always come from snapshots. */
export class MovementPrediction {
 body: Body | null = null;
 private pending: InputState[] = [];
 private authoritative: PlayerState | null = null;
 reconcile(player: PlayerState): void {
  const changedRegion = this.authoritative?.region !== player.region;
  this.authoritative = player;
  if (changedRegion || player.deadUntil > Date.now()) this.pending = [];
  else this.pending = this.pending.filter(input=>input.seq>player.lastInputSeq);
  this.body = { x:player.x,y:player.y,vx:player.vx,vy:player.vy,grounded:player.grounded,facing:player.facing };
  for (const input of this.pending) this.integrate(input);
 }
 push(input: InputState): void {
  if (!this.body || !this.authoritative || this.authoritative.deadUntil>Date.now()) return;
  this.pending.push(input);
  if (this.pending.length > 12) this.pending.shift();
  this.integrate(input);
 }
 clear():void { this.body=null;this.authoritative=null;this.pending=[]; }
 private integrate(input: InputState):void {
  if(!this.body || !this.authoritative) return;
  const dashing = this.authoritative.dashUntil>Date.now();
  if (dashing) this.body.vx = this.authoritative.vx;
  stepBody(this.body,input,1/CONFIG.tickRate,REGIONS[this.authoritative.region],dashing);
  if(Math.abs(input.aimX)>0.05) this.body.facing=input.aimX<0?-1:1;
 }
}
