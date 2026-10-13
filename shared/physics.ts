import { CONFIG } from './config.js';
import type { Body, InputState, RegionDef } from './types.js';
export function approach(value:number,target:number,amount:number):number { return value<target?Math.min(target,value+amount):Math.max(target,value-amount); }
// Shared kinematics; only the server may commit gameplay state. Coordinates use feet as origin.
export function stepBody(body:Body,input:Pick<InputState,'move'|'walk'>,dt:number,region:RegionDef,dashing=false):void {
 dt=Math.min(Math.max(dt,0),1/20);
 const move=Math.max(-1,Math.min(1,input.move));
 if(!dashing){
  const target=move*(input.walk?CONFIG.player.walkSpeed:CONFIG.player.runSpeed);
  body.vx=approach(body.vx,target,(move?CONFIG.player.acceleration:CONFIG.player.friction)*dt);
  body.vy=Math.min(850,body.vy+CONFIG.player.gravity*dt);
 } else {body.vy=0;}
 const oldY=body.y;
 body.x=Math.max(18,Math.min(region.width-18,body.x+body.vx*dt));
 body.y+=body.vy*dt;
 body.grounded=false;
 if(body.vy>=0){
  for(const p of [...region.platforms,{x:0,y:region.groundY,w:region.width,h:100}]){
   if(body.x+10>p.x&&body.x-10<p.x+p.w&&oldY<=p.y+1&&body.y>=p.y){body.y=p.y;body.vy=0;body.grounded=true;break;}
  }
 }
 if(body.y>region.groundY){body.y=region.groundY;body.vy=0;body.grounded=true;}
}
