import {describe,it,expect} from 'vitest';
import {advancePlayerAnimation,createAnimationMemory,idleAnimation,attackFrame,queueAnimationCue,weaponMotion,type AnimationInput} from '../client/src/game/animation-state.js';
import {ANIMATIONS,STANCE_ANIMATIONS,characterPose,handAttachment} from '../shared/animation-data.js';
import {ATLAS_REGIONS,ATLAS_ROUTES,atlasForRegion} from '../shared/world-atlas.js';
import {REGIONS} from '../shared/world.js';
import type {RegionId} from '../shared/types.js';

const base:AnimationInput={time:0,serverNow:1000,body:{x:100,y:540,vx:0,vy:0,grounded:true,facing:1},hp:120,dashUntil:0,parryUntil:0,attack:null,category:'sword',weaponId:'sword'};
describe('expressive animation state without gameplay mutation',()=>{
 it('has ten independent stances and the complete contextual idle chain',()=>{
  expect(new Set(Object.values(STANCE_ANIMATIONS)).size).toBe(10);
  expect([0,4500,9000,13000,19000,26000,29500,33000].map(t=>idleAnimation(t,'sword'))).toEqual(['stanceSword','idleShift','idleLook','idleAdjust','idleRest','idleLook','idleShift','stanceSword']);
 });
 it('resets idle on movement and inserts braking after a run',()=>{
  let memory=createAnimationMemory();
  memory=advancePlayerAnimation(memory,{...base,time:9000,body:{...base.body,vx:235}}).memory;
  const stop=advancePlayerAnimation(memory,{...base,time:9050});expect(stop.animation).toBe('stop');
  const idle=advancePlayerAnimation(stop.memory,{...base,time:9300});expect(idle.animation).toBe('stanceSword');expect(idle.idleElapsed).toBeLessThan(500);
 });
 it('gives death, hurt and combat priority over social cues and preview',()=>{
  const memory=queueAnimationCue(createAnimationMemory(),'gather',100);
  expect(advancePlayerAnimation(memory,{...base,time:120,hp:0,preview:{name:'idleRest',startedAt:100}}).animation).toBe('death');
  expect(advancePlayerAnimation(memory,{...base,time:120,hitUntil:200}).animation).toBe('hurt');
  expect(advancePlayerAnimation(memory,{...base,time:120,dashUntil:1200}).animation).toBe('dash');
  expect(advancePlayerAnimation(memory,{...base,time:120}).animation).toBe('gather');
  const mining=queueAnimationCue(memory,'mine',120);expect(advancePlayerAnimation(mining,{...base,time:140,category:'shovel'}).animation).toBe('dig');
 });
 it('uses server hit windows and leaves input snapshots untouched',()=>{
  const input={...base,attack:{id:4,weaponId:'sword' as const,comboIndex:0,startedAt:1000,startup:100,active:120,recovery:200,aimX:1,aimY:0,skill:false}};
  const before=JSON.stringify(input);expect(attackFrame(0,input.attack)).toBe(0);expect(attackFrame(100,input.attack)).toBe(3);expect(attackFrame(220,input.attack)).toBe(6);
  expect(advancePlayerAnimation(createAnimationMemory(),input).animation).toBe('attack1');expect(JSON.stringify(input)).toBe(before);
  for(const t of [0,99,100,219,220,419]){const right=weaponMotion('slam',t,input.attack,160,1),left=weaponMotion('slam',t,input.attack,160,-1);expect(right.angle).toBeCloseTo(-left.angle);expect(Number.isFinite(right.angle)).toBe(true);}
 });
 it('keeps both weapon grips tied to real rasterized glove coordinates',()=>{
  for(const name of Object.keys(ANIMATIONS))for(let f=0;f<8;f++){
   const pose=characterPose(name,f),front=handAttachment(name,f),back=handAttachment(name,f,true);
   expect(front.x).toBe(pose.handR[0]-30);expect(front.y).toBe(pose.handR[1]-80);expect(back.x).toBe(pose.handL[0]-32);expect(back.y).toBe(pose.handL[1]-80);
  }
 });
});
describe('world atlas topology',()=>{
 it('distinguishes two playable macros from ten planned regions and covers each live area once',()=>{
  expect(ATLAS_REGIONS).toHaveLength(12);expect(ATLAS_REGIONS.filter(r=>r.playable)).toHaveLength(2);
  for(const id of Object.keys(REGIONS) as RegionId[]){expect(ATLAS_REGIONS.filter(r=>r.maps.includes(id))).toHaveLength(1);expect(atlasForRegion(id).playable).toBe(true);}
  for(const r of ATLAS_REGIONS){expect(r.lore.length).toBeGreaterThan(60);expect(r.palette).toHaveLength(3);expect(r.event.length).toBeGreaterThan(10);}
 });
 it('connects all charted regions and leaves the secret horizon deliberately uncharted',()=>{
  const ids=new Set(ATLAS_REGIONS.map(r=>r.id)),seen=new Set(['vale']);
  for(const route of ATLAS_ROUTES){expect(ids.has(route.from)).toBe(true);expect(ids.has(route.to)).toBe(true);}
  for(let i=0;i<12;i++)for(const route of ATLAS_ROUTES)if(seen.has(route.from)||seen.has(route.to)){seen.add(route.from);seen.add(route.to);}
  expect(seen.size).toBe(11);expect(seen.has('hidden')).toBe(false);
 });
});
