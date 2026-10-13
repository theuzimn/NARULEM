import { CONFIG } from '../../shared/config.js';
import { REGIONS } from '../../shared/world.js';
import type { EnvironmentKind, EnvironmentState, RegionId } from '../../shared/types.js';

export const WEATHER_KINDS:readonly EnvironmentKind[]=['clear','rain','mist','wind'];
const REGION_CYCLES:Record<RegionId,readonly EnvironmentKind[]>={
 village:['clear','wind','clear','rain'],forest:['clear','rain','mist','wind'],
 cave:['clear'],ruins:['wind','clear','mist','rain'],arena:['clear'],elyra:['mist','clear','rain','wind']
};
function regionSeed(region:RegionId):number{return [...region].reduce((seed,char)=>(seed*31+char.charCodeAt(0))>>>0,17);}

/** Epoch-based cycles make every client and server restart observe the same natural weather. */
export class EnvironmentService {
 private forced=new Map<RegionId,EnvironmentState>();
 current(region:RegionId,now:number):EnvironmentState {
  const forced=this.forced.get(region);
  if(forced&&forced.endsAt>now)return {...forced};
  if(forced)this.forced.delete(region);
  const cycle=Math.floor(now/CONFIG.environment.cycleMs),sequence=REGION_CYCLES[region],seed=regionSeed(region);
  return {region,kind:sequence[(cycle+seed)%sequence.length],startedAt:cycle*CONFIG.environment.cycleMs,endsAt:(cycle+1)*CONFIG.environment.cycleMs,seed:(seed+cycle*48271)>>>0};
 }
 all(now:number):EnvironmentState[]{return(Object.keys(REGIONS) as RegionId[]).map(region=>this.current(region,now));}
 force(region:unknown,kind:unknown,now:number):boolean {
  if(typeof region!=='string'||!Object.hasOwn(REGIONS,region)||typeof kind!=='string'||!WEATHER_KINDS.includes(kind as EnvironmentKind))return false;
  this.forced.set(region as RegionId,{region:region as RegionId,kind:kind as EnvironmentKind,startedAt:now,endsAt:now+CONFIG.environment.forcedDurationMs,seed:regionSeed(region as RegionId)});
  return true;
 }
}
