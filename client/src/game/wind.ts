import type {EnvironmentState} from '../../../shared/types.js';
export interface WindSample {direction:-1|1;strength:number;gust:number;x:number}
export type WindGroup='canopy'|'branch'|'grass'|'flag'|'water'|'fire';
/** All layers sample the same server clock and weather seed; no per-object timers or tweens. */
export function sampleWind(environment:EnvironmentState|undefined,now:number):WindSample {
 const kind=environment?.kind??'clear',seed=(environment?.seed??17)%997,t=now*.001;
 const direction:1|-1=seed%5===0?-1:1,base={clear:.18,rain:.48,mist:.12,wind:.78}[kind];
 const gust=(Math.sin(t*.39+seed*.1)+Math.sin(t*.91+seed*.017)+2)*.25;
 const strength=Math.min(1,base*(.68+gust*.55));
 return {direction,strength,gust,x:direction*strength};
}
export function windResponse(group:WindGroup,wind:WindSample,now:number,x:number):number {
 const t=now*.001,phase=x*.007;
 const frequency={canopy:.75,branch:1.1,grass:2.8,flag:3.6,water:1.7,fire:7.2}[group];
 const flutter=Math.sin(t*frequency+phase)*.6+Math.sin(t*frequency*1.73+phase*.73)*.2;
 return wind.x*(.5+flutter*.5);
}
