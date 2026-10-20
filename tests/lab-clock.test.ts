import {describe,it,expect} from 'vitest';
import {advanceLabClock,labFrameAt,stepLabClock,type LabClockState} from '../client/src/game/lab-clock.js';

const start:LabClockState={elapsed:0,frame:0,playing:true};
const uniform=[100,100,100,100];
describe('Animation Lab local preview timing',()=>{
 it('does not discard time during a >100 ms render stall',()=>{
  const one=advanceLabClock(start,250,1,uniform,true);
  let many=start;
  for(const delta of [50,50,150])many=advanceLabClock(many,delta,1,uniform,true);
  expect(one).toEqual({elapsed:250,frame:2,playing:true});
  expect(many).toEqual(one);
 });
 it('honors authored variable frame durations and loops deterministically',()=>{
  const durations=[120,60,40,180];
  expect(labFrameAt(119,durations)).toBe(0);
  expect(labFrameAt(120,durations)).toBe(1);
  expect(labFrameAt(180,durations)).toBe(2);
  expect(labFrameAt(399,durations)).toBe(3);
  expect(advanceLabClock(start,820,1,durations,true)).toEqual({elapsed:20,frame:0,playing:true});
 });
 it('keeps speed independent of render cadence and does not advance while paused',()=>{
  const slow=advanceLabClock(start,300,.5,uniform,true);
  const fast=advanceLabClock(start,75,2,uniform,true);
  expect(slow).toEqual(fast);
  expect(advanceLabClock({...slow,playing:false},500,2,uniform,true)).toEqual({...slow,playing:false});
 });
 it('holds the last frame at the end of an authored one-shot',()=>{
  const stopped=advanceLabClock(start,500,1,uniform,false);
  expect(stopped).toEqual({elapsed:400,frame:3,playing:false});
  expect(advanceLabClock(stopped,100,1,uniform,false)).toEqual(stopped);
 });
 it('steps whole frames and wraps only for looping previews',()=>{
  const paused=stepLabClock(start,-1,uniform,true);
  expect(paused).toEqual({elapsed:300,frame:3,playing:false});
  expect(stepLabClock(paused,1,uniform,true)).toEqual({elapsed:0,frame:0,playing:false});
  expect(stepLabClock(start,-1,uniform,false)).toEqual({elapsed:0,frame:0,playing:false});
  expect(stepLabClock({...start,frame:3},1,uniform,false)).toEqual({elapsed:300,frame:3,playing:false});
 });
 it('supports fractional authored FPS without integer rounding of playback time',()=>{
  const d=Array.from({length:16},()=>1000/24);
  let a=start;for(const delta of [20,30,50,80,120])a=advanceLabClock(a,delta,1,d,true);
  const b=advanceLabClock(start,300,1,d,true);
  expect(a.frame).toBe(b.frame);
  expect(a.elapsed).toBeCloseTo(b.elapsed,8);
 });
 it('rejects invalid frame durations instead of emitting a misleading frame',()=>{
  expect(()=>advanceLabClock(start,16,1,[100,0],true)).toThrow();
  expect(()=>labFrameAt(0,[])).toThrow();
 });
 it('normalizes fractional 30 FPS drift at exact loop boundaries',()=>{
  const durations=[15,250,45,180,10];
  let thirty=start;
  for(let i=0;i<150;i++)thirty=advanceLabClock(thirty,1000/30,1,durations,true);
  let sixty=start;
  for(let i=0;i<300;i++)sixty=advanceLabClock(sixty,1000/60,1,durations,true);
  expect(thirty.frame).toBe(0);
  expect(thirty.elapsed).toBeCloseTo(0,7);
  expect(sixty.frame).toBe(0);
  expect(thirty.frame).toBe(sixty.frame);
 });
 it('does not snap a legitimate near-end frame to the next loop',()=>{
  const durations=[15,250,45,180,10];
  const state=advanceLabClock(start,500-0.00001,1,durations,true);
  expect(state.frame).toBe(4);
  expect(state.elapsed).toBeCloseTo(500-0.00001,8);
 });
});
