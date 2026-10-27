import {describe,it,expect} from 'vitest';
import {advanceLabClock,labFrameAt,stepLabClock,type LabClockState} from '../client/src/game/lab-clock.js';
const start:LabClockState={elapsed:0,frame:0,playing:true};
const speeds=[.5,1,2];
it('reproduces and resolves the historical 30 FPS step/resume counterexample',()=>{
 const d=Array<number>(16).fill(1000/30);
 const selected=stepLabClock({elapsed:0,frame:2,playing:false},1,d,false);
 expect(selected).toEqual({elapsed:100,frame:3,playing:false});
 expect(advanceLabClock({...selected,playing:true},0,1,d,false)).toEqual({...selected,playing:true});
});
it.each([[18,500,9],[24,250,6],[24,500,12],[30,100,3],[60,100,6],[60,250,15]])('literal oracle: %i FPS at %i ms -> frame %i',(fps,time,frame)=>{
 expect(labFrameAt(time,Array<number>(16).fill(1000/fps))).toBe(frame);
});
describe.each([18,24,30,60])('%i authored FPS',fps=>{
 const d=Array<number>(16).fill(1000/fps);
 const total=d.reduce((a,b)=>a+b,0);
 it('step both directions, every frame, loop and one-shot; zero delta preserves selection',()=>{
  for(const loop of [false,true])for(let frame=0;frame<16;frame++)for(const delta of [-1,1] as const){
   const selected=stepLabClock({elapsed:0,frame,playing:false},delta,d,loop);
   const expected=loop?(frame+delta+16)%16:Math.max(0,Math.min(15,frame+delta));
   expect(selected.frame).toBe(expected);
   for(const speed of speeds){
    const resumed=advanceLabClock({...selected,playing:true},0,speed,d,loop);
    expect(resumed.frame).toBe(expected);expect(resumed.elapsed).toBe(selected.elapsed);
    expect(resumed.playing).toBe(true);
   }
  }
 });
 it('keeps before/exact/after internal boundaries distinct',()=>{
  let boundary=0;for(let frame=1;frame<16;frame++){
   boundary+=d[frame-1];const gap=d[frame]*.0001;
   expect(labFrameAt(boundary-gap,d)).toBe(frame-1);
   expect(labFrameAt(boundary,d)).toBe(frame);
   expect(labFrameAt(boundary+gap,d)).toBe(frame);
  }
 });
 it('250 ms equals 15x16 +10 and irregular partitions at every speed',()=>{
  for(const speed of speeds)for(const loop of [false,true]){
   const one=advanceLabClock(start,250,speed,d,loop);
   for(const parts of [[...Array<number>(15).fill(16),10],[17,3,80,1,149],[50,50,150]]){
    const many=parts.reduce((s,dt)=>advanceLabClock(s,dt,speed,d,loop),start);
    expect(many.frame).toBe(one.frame);expect(many.elapsed).toBeCloseTo(one.elapsed,8);expect(many.playing).toBe(one.playing);
   }
  }
 });
 it('pause and speed zero preserve a valid selected state',()=>{
  const paused=stepLabClock({...start,frame:6},1,d,true);
  expect(advanceLabClock(paused,250,2,d,true)).toEqual(paused);
  const resumed={...paused,playing:true};
  expect(advanceLabClock(resumed,250,0,d,true)).toEqual(resumed);
 });
 it('distinguishes last-frame start from one-shot end and clamps a long stall',()=>{
  const selected=stepLabClock({...start,frame:14},1,d,false);
  expect(advanceLabClock({...selected,playing:true},0,1,d,false).playing).toBe(true);
  expect(advanceLabClock(start,total-0.00001,1,d,false).playing).toBe(true);
  const final=advanceLabClock(start,total,1,d,false);
  expect(final).toEqual({elapsed:total,frame:15,playing:false});
  expect(advanceLabClock(start,5000,1,d,false)).toEqual(final);
  expect(advanceLabClock(final,5000,2,d,false)).toEqual(final);
 });
 it('wraps at configured total and preserves a legitimate near-end frame',()=>{
  const end=advanceLabClock(start,total,1,d,true);
  expect(end.frame).toBe(0);expect(end.elapsed).toBeCloseTo(0,8);expect(end.playing).toBe(true);
  expect(advanceLabClock(start,total-.00001,1,d,true).frame).toBe(15);
  const backward=stepLabClock(start,-1,d,true);expect(backward.frame).toBe(15);
  expect(stepLabClock(backward,1,d,true)).toEqual({elapsed:0,frame:0,playing:false});
 });
});
it('variable phase durations preserve partitions and all configured boundaries',()=>{
 for(const d of [[60,60,60,20,20,20,100,100],[1000/18,1000/24,1000/30,1000/60]]){
  for(const speed of speeds)for(const total of [180,240,440,1000]){
   const one=advanceLabClock(start,total,speed,d,true);let many=start;
   for(let left=total;left>0;left-=16)many=advanceLabClock(many,Math.min(left,16),speed,d,true);
   expect(many.frame).toBe(one.frame);expect(many.elapsed).toBeCloseTo(one.elapsed,8);
  }
 }
});
it('invalid inputs are sanitized or rejected without mutating source inputs',()=>{
 const d=Object.freeze([100,100,100]);const s=Object.freeze({...start});
 expect(advanceLabClock(s,250,1,d,true)).toEqual({elapsed:250,frame:2,playing:true});
 expect(s.elapsed).toBe(0);
 for(const dt of [-10,NaN,Infinity])expect(advanceLabClock(start,dt,1,d,true).elapsed).toBe(0);
 for(const speed of [-10,NaN,Infinity])expect(advanceLabClock(start,10,speed,d,true).elapsed).toBe(0);
 expect(()=>labFrameAt(0,[])).toThrow();expect(()=>advanceLabClock(start,16,1,[100,0],true)).toThrow();
});
