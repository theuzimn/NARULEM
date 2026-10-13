import type { Action, InputState } from '../../shared/types.js';

interface InputCallbacks {
 action:(action:Action)=>void; blocked:()=>boolean; inventory:()=>void; menu:()=>void; chat:()=>void; map:()=>void;
 aim:(x:number,y:number)=>{aimX:number;aimY:number};
}
export class GameInput {
 private keys=new Set<string>();
 private joystick=0;
 private joystickPointer:number|null=null;
 private aim={aimX:1,aimY:0};
 private seq=0;
 private mouse:{x:number;y:number}|null=null;
 private isTouch=matchMedia('(pointer: coarse)').matches || (navigator.maxTouchPoints>0 && innerWidth<1100);
 constructor(private callbacks:InputCallbacks){
  document.body.classList.toggle('touch',this.isTouch);
  window.addEventListener('keydown',this.keydown);
  window.addEventListener('keyup',e=>this.keys.delete(e.code));
  window.addEventListener('blur',()=>this.clear());
  document.addEventListener('visibilitychange',()=>{if(document.hidden)this.clear();});
  const game=document.getElementById('game')!;
  game.addEventListener('contextmenu',e=>e.preventDefault());
  game.addEventListener('pointermove',e=>{
   if(e.pointerType==='touch')return;
   const bounds=game.getBoundingClientRect();this.mouse={x:e.clientX-bounds.left,y:e.clientY-bounds.top};
  });
  game.addEventListener('pointerdown',e=>{
   if(this.callbacks.blocked() || e.pointerType==='touch')return;
   e.preventDefault();
   if(e.button===0)this.callbacks.action('attack');
   if(e.button===2)this.callbacks.action('parry');
  });
  document.querySelectorAll<HTMLButtonElement>('#touch-controls [data-action]').forEach(button=>{
   button.addEventListener('pointerdown',e=>{
    e.preventDefault();if(!this.callbacks.blocked())this.callbacks.action(button.dataset.action as Action);
   });
  });
  const stick=document.getElementById('joystick')!;
  const knob=document.getElementById('joystick-knob')!;
  const move=(event:PointerEvent)=>{
   const box=stick.getBoundingClientRect();
   const dx=event.clientX-(box.left+box.width/2),dy=event.clientY-(box.top+box.height/2);
   const radius=Math.max(16,box.width*0.3),len=Math.max(1,Math.hypot(dx,dy)/radius);
   const x=dx/len,y=dy/len;
   this.joystick=Math.abs(x)<8?0:Math.max(-1,Math.min(1,x/radius));
   if(Math.abs(this.joystick)>0.1)this.aim={aimX:Math.sign(this.joystick),aimY:0};
   knob.style.transform=`translate(${x}px,${y}px)`;
  };
  stick.addEventListener('pointerdown',e=>{e.preventDefault();this.joystickPointer=e.pointerId;stick.setPointerCapture(e.pointerId);move(e);});
  stick.addEventListener('pointermove',e=>{if(e.pointerId===this.joystickPointer)move(e);});
  const release=()=>{this.joystickPointer=null;this.joystick=0;knob.style.transform='';};
  stick.addEventListener('pointerup',release);stick.addEventListener('pointercancel',release);
 }
 private keydown=(event:KeyboardEvent)=>{
  if(this.callbacks.blocked())return;
  if(['Space','ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Tab'].includes(event.code))event.preventDefault();
  this.keys.add(event.code);
  if(event.repeat)return;
  if(event.code==='KeyI'||event.code==='Tab'){this.clear();this.callbacks.inventory();return;}
  if(event.code==='KeyM'){this.clear();this.callbacks.map();return;}
  if(event.code==='Escape'){this.clear();this.callbacks.menu();return;}
  if(event.code==='Enter'){this.clear();this.callbacks.chat();return;}
  const actions:Record<string,Action>={Space:'jump',ShiftLeft:'dash',ShiftRight:'dash',KeyQ:'skill',KeyE:'interact',KeyR:'potion'};
  if(actions[event.code])this.callbacks.action(actions[event.code]);
 };
 sample():InputState {
  let move=0;
  if(!this.callbacks.blocked()){
   move=this.joystick || (Number(this.keys.has('KeyD')||this.keys.has('ArrowRight'))-Number(this.keys.has('KeyA')||this.keys.has('ArrowLeft')));
   if(this.mouse&&!this.isTouch)this.aim=this.callbacks.aim(this.mouse.x,this.mouse.y);
   else if(move)this.aim={aimX:Math.sign(move),aimY:0};
  }
  return {seq:++this.seq,move,walk:this.keys.has('ControlLeft')||this.keys.has('ControlRight'),...this.aim};
 }
 clear():void {this.keys.clear();this.joystick=0;}
}
