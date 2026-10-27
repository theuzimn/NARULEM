/**
 * Local Animation Lab preview clock (milliseconds).
 * This clock never determines server-authoritative hit windows or gameplay state.
 * Its input is elapsed presentation time, independent of browser render cadence.
 */
export interface LabClockState {
  elapsed:number;
  frame:number;
  playing:boolean;
}

function validatedTimeline(durations:readonly number[]):number {
  if(!durations.length||durations.some(duration=>!Number.isFinite(duration)||duration<=0)){
    throw new Error('Animation Lab requires positive finite frame durations.');
  }
  return durations.reduce((sum,duration)=>sum+duration,0);
}

/** Locate the frame containing elapsed time. A finished one-shot holds its last frame. */
export function labFrameAt(elapsed:number,durations:readonly number[]):number {
  validatedTimeline(durations);
  const time=Math.max(0,elapsed);
  let boundary=0;
  for(let index=0;index<durations.length-1;index++){
    boundary+=durations[index];
    // Manual stepping places elapsed at this cumulative boundary. Repeatedly
    // subtracting fractional frame lengths can otherwise classify the same
    // instant into the preceding frame (e.g. frame 3 at 30 FPS / 100 ms).
    // Absorb only representational roundoff, never a visible near-boundary gap.
    const roundoff=16*Number.EPSILON*Math.max(1,Math.abs(time),Math.abs(boundary));
    const durationLimit=Math.min(durations[index],durations[index+1])*1e-6;
    const tolerance=Math.min(roundoff,durationLimit);
    if(time<boundary-tolerance)return index;
  }
  return durations.length-1;
}

/**
 * Advance the preview once for the supplied elapsed time; do not clamp a long
 * frame to 100 ms, as that silently slows the preview under render stalls.
 * A looping preview uses modulo so one large update and several small updates
 * reach the same position. A one-shot ends on its final frame.
 */
export function advanceLabClock(
  state:LabClockState,
  deltaMs:number,
  speed:number,
  durations:readonly number[],
  loop:boolean
):LabClockState {
  const total=validatedTimeline(durations);
  if(!state.playing)return {...state};
  const delta=Number.isFinite(deltaMs)?Math.max(0,deltaMs):0;
  const rate=Number.isFinite(speed)?Math.max(0,speed):0;
  const starting=Number.isFinite(state.elapsed)?Math.max(0,state.elapsed):0;
  const advanced=starting+delta*rate;
  // Repeated fractional deltas (e.g. 1000/30) can land a few floating-point
  // units below an exact loop boundary. Without normalization, a finished
  // cycle briefly displays its final frame instead of wrapping to the first.
  // Bound the tolerance to a tiny fraction of the clip duration so legitimate
  // near-end times remain distinguishable.
  const remainder=loop?advanced%total:0;
  const wrapTolerance=Math.min(1e-7,total*1e-9);
  const elapsed=loop?(total-remainder<=wrapTolerance?0:remainder):Math.min(total,advanced);
  return {elapsed,frame:labFrameAt(elapsed,durations),playing:loop||elapsed<total};
}

/** Manual stepping pauses playback and moves to the beginning of a whole frame. */
export function stepLabClock(
  state:LabClockState,
  delta:-1|1,
  durations:readonly number[],
  loop:boolean
):LabClockState {
  validatedTimeline(durations);
  const count=durations.length;
  const current=Math.max(0,Math.min(count-1,Math.trunc(state.frame)||0));
  const frame=loop?(current+delta+count)%count:Math.max(0,Math.min(count-1,current+delta));
  let elapsed=0;
  for(let i=0;i<frame;i++)elapsed+=durations[i];
  return {elapsed,frame,playing:false};
}
