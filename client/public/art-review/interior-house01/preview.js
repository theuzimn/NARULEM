/* global document, window, Image, requestAnimationFrame, performance */
// This demo has no imports from the game, networking, storage or camera code.
const canvas=document.querySelector('#scene');
const context=canvas.getContext('2d');
const detail=document.querySelector('#detail');
const detailContext=detail.getContext('2d');
const status=document.querySelector('#status');
const action=document.querySelector('#door-action');
const label=document.querySelector('#action-label');
const locationLabel=document.querySelector('#location');
const objectSelect=document.querySelector('#object');
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const objects=[
 {key:'cupboard',x:406,y:205},{key:'lamp',x:115,y:109},
 {key:'lamp',x:335,y:109},{key:'bed',x:364,y:231},
 {key:'chair',x:179,y:222},{key:'table',x:249,y:217},
];
let inside=true,quality='high',x=72,facing=1,transition=0,lastTime=0,lastPaint=0,dirty=true;
const held=new Set();
let manifest,assets;
const doorX=()=>inside?72:240;
const nearDoor=()=>Math.abs(x-doorX())<=28;
const floorY=()=>inside?238:248;
function draw(key,cx,base,frame=0,flip=false){
 const item=assets.get(key),{width,height}=item;
 context.save();context.translate(Math.round(cx),Math.round(base));
 if(flip)context.scale(-1,1);
 context.drawImage(item.image,frame*width,0,width,height,-width/2,-height,width,height);
 context.restore();
}
function updateUI(){
 canvas.dataset.location=inside?'interior':'exterior';
 canvas.dataset.proxyX=String(Math.round(x));
 canvas.dataset.quality=quality;
 locationLabel.textContent=inside?'01 / INTERIOR':'02 / EXTERIOR — DEMONSTRAÇÃO';
 label.textContent=inside?'Sair da casa':'Entrar na casa';
 action.disabled=Boolean(transition)||!nearDoor();
 if(!transition)status.textContent=nearDoor()
  ?(inside?'A porta está livre. E para sair.':'De volta à soleira. E para entrar.')
  :'Aproxime-se da porta para interagir.';
}
function interact(){
 if(!assets||transition||!nearDoor())return;
 transition=performance.now()+260;held.clear();dirty=true;
 status.textContent=inside?'Abrindo a porta…':'Entrando na casa…';updateUI();
}
function reset(){
 inside=true;x=72;facing=1;transition=0;held.clear();dirty=true;updateUI();
}
function inspect(){
 if(!assets)return;
 const item=assets.get(objectSelect.value),{width,height,image}=item;
 const scale=2;
 detail.width=width*scale+16;detail.height=height*scale+16;
 detailContext.imageSmoothingEnabled=false;
 detailContext.fillStyle='#1c3331';detailContext.fillRect(0,0,detail.width,detail.height);
 for(let y=0;y<detail.height;y+=10)for(let x=0;x<detail.width;x+=10)if((x+y)%20===0){detailContext.fillStyle='#223b35';detailContext.fillRect(x,y,10,10);}
 detailContext.drawImage(image,0,0,width,height,8,8,width*scale,height*scale);
 document.querySelector('#asset-info').textContent=`${width} × ${height} px · ampliação ${scale}× · alpha transparente`;
}
function paint(time,moving){
 context.imageSmoothingEnabled=false;
 context.fillStyle='#203838';context.fillRect(0,0,480,272);
 const room=assets.get('room');
 context.drawImage(room.image,inside?0:480,0,480,272,0,0,480,272);
 draw('door',doorX(),inside?224:239,transition?1:0);
 if(inside)for(const object of objects)draw(object.key,object.x,object.y);
 // Low/High only controls this decorative overlay; every sprite transform is identical.
 if(quality==='high'){
  const t=reducedMotion?0:time;
  context.globalAlpha=.055+Math.sin(t/650)*.008;
  context.fillStyle='#ffcf78';
  if(inside){
   for(const cx of [115,335]){
    context.fillRect(cx-27,78,54,44);context.fillRect(cx-17,72,34,57);
   }
   context.fillStyle='#d9e1b4';
   context.beginPath();context.moveTo(219,144);context.lineTo(276,144);context.lineTo(318,207);context.lineTo(254,207);context.closePath();context.fill();
  }else context.fillRect(208,153,64,80);
  context.globalAlpha=1;
  if(inside)for(let i=0;i<9;i++){
   context.fillStyle=i%2?'#b4b590':'#c4bf90';
   context.fillRect(Math.floor(221+(i*17)%70+Math.sin(t/1600+i)*4),Math.floor(147+(i*11+t/260)%61),1,1);
  }
 }
 context.fillStyle=inside?'#4c4b38':'#455647';context.fillRect(Math.round(x)-9,floorY()-2,18,3);
 draw('proxy',x,floorY(),moving?1+Math.floor(time/135)%2:0,facing<0);
 if(nearDoor()&&!transition){
  context.strokeStyle='#dcc28c';context.lineWidth=1;
  context.strokeRect(doorX()-22,inside?225:240,44,3);
 }
 updateUI();
}
function tick(time){
 const delta=Math.min(.05,(time-lastTime)/1000);lastTime=time;
 let moving=false;
 if(transition&&time>=transition){inside=!inside;x=inside?72:240;transition=0;dirty=true;}
 if(!transition){
  const direction=Number(held.has('right'))-Number(held.has('left'));
  if(direction){const next=Math.max(inside?47:32,Math.min(inside?429:448,x+direction*72*delta));moving=next!==x;x=next;facing=direction;dirty=true;}
 }
 if(dirty||transition||(quality==='high'&&time-lastPaint>=1000/30&&!reducedMotion)){
  paint(time,moving);lastPaint=time;dirty=false;
 }
 requestAnimationFrame(tick);
}
for(const direction of ['left','right']){
 const button=document.querySelector(`#${direction}`);
 button.addEventListener('pointerdown',event=>{event.preventDefault();button.setPointerCapture(event.pointerId);held.add(direction);});
 const release=()=>{held.delete(direction);dirty=true;};
 button.addEventListener('pointerup',release);button.addEventListener('pointercancel',release);button.addEventListener('lostpointercapture',release);
}
window.addEventListener('keydown',event=>{
 if(event.target instanceof window.HTMLSelectElement)return;
 if(['ArrowLeft','KeyA','ArrowRight','KeyD'].includes(event.code)){
  event.preventDefault();held.add(['ArrowLeft','KeyA'].includes(event.code)?'left':'right');
 }
 if(event.code==='KeyE'&&!event.repeat){event.preventDefault();interact();}
});
window.addEventListener('keyup',event=>{
 if(['ArrowLeft','KeyA'].includes(event.code))held.delete('left');
 if(['ArrowRight','KeyD'].includes(event.code))held.delete('right');
 dirty=true;
});
window.addEventListener('blur',()=>{held.clear();dirty=true;});
document.addEventListener('visibilitychange',()=>{held.clear();dirty=true;});
action.addEventListener('click',interact);
document.querySelector('#reset').addEventListener('click',reset);
objectSelect.addEventListener('change',inspect);
for(const button of document.querySelectorAll('[data-quality]')){
 button.addEventListener('click',()=>{
  quality=button.dataset.quality;dirty=true;
  for(const other of document.querySelectorAll('[data-quality]'))other.setAttribute('aria-pressed',String(other===button));
 });
}
try{
 const response=await fetch('assets/manifest.json');if(!response.ok)throw new Error('Manifesto indisponível');
 manifest=await response.json();
 const loaded=await Promise.all(manifest.sprites.map(async item=>{
  const image=new Image();image.src=`assets/${item.key}.png`;await image.decode();
  if(image.width!==item.width*item.frames||image.height!==item.height)throw new Error(`Dimensões inválidas: ${item.key}`);
  return [item.key,{...item,image}];
 }));
 assets=new Map(loaded);document.querySelector('#loading').hidden=true;
 inspect();updateUI();lastTime=performance.now();requestAnimationFrame(tick);
}catch(error){
 document.querySelector('#loading').textContent='Não foi possível carregar a prévia. Recarregue a página para tentar novamente.';
 status.textContent=String(error);action.disabled=true;
}
