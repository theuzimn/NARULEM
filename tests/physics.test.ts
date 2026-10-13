import { describe, it, expect } from 'vitest';
import { CONFIG } from '../shared/config.js';
import { REGIONS } from '../shared/world.js';
import { stepBody } from '../shared/physics.js';
import type { Body } from '../shared/types.js';

const body=():Body=>({x:790,y:540,vx:0,vy:0,grounded:true,facing:1});
describe('authoritative movement kinematics',()=>{
 it('clamps movement intent and reaches configured speed',()=>{
  const b=body();for(let i=0;i<30;i++)stepBody(b,{move:100,walk:false},1/30,REGIONS.village);
  expect(b.vx).toBe(CONFIG.player.runSpeed);expect(b.x).toBeLessThanOrEqual(790+CONFIG.player.runSpeed);expect(b.grounded).toBe(true);
 });
 it('limits a long frame and cannot teleport outside the region',()=>{
  const b=body();stepBody(b,{move:1,walk:false},5,REGIONS.village);expect(b.x).toBeLessThan(810);
  b.x=1599;b.vx=200;stepBody(b,{move:1,walk:false},1/30,REGIONS.village);expect(b.x).toBe(1582);
 });
 it('lands on an elevated one-way platform from above',()=>{
  const b={...body(),x:400,y:420,vy:400,grounded:false};
  for(let i=0;i<3;i++)stepBody(b,{move:0,walk:false},1/30,REGIONS.village);
  expect(b.y).toBe(438);expect(b.grounded).toBe(true);
 });
 it('passes through platform underside on upward jump',()=>{
  const b={...body(),x:400,vy:-CONFIG.player.jumpSpeed,grounded:false};let minY=540;
  for(let i=0;i<12;i++){stepBody(b,{move:0,walk:false},1/30,REGIONS.village);minY=Math.min(minY,b.y);}
  expect(minY).toBeLessThan(438);
 });
 it('brakes to rest and supports a slower walk',()=>{
  const b=body();for(let i=0;i<10;i++)stepBody(b,{move:1,walk:true},1/30,REGIONS.village);
  expect(b.vx).toBe(CONFIG.player.walkSpeed);
  for(let i=0;i<10;i++)stepBody(b,{move:0,walk:false},1/30,REGIONS.village);expect(b.vx).toBe(0);
 });
 it('preserves dash momentum in the air without adding another jump',()=>{
  const b={...body(),y:400,vy:-100,vx:CONFIG.dash.speed,grounded:false};
  stepBody(b,{move:0,walk:false},1/30,REGIONS.village,true);
  expect(b.vx).toBe(CONFIG.dash.speed);expect(b.y).toBe(400);expect(b.grounded).toBe(false);
 });
});
