import { createCanvas, type SKRSContext2D } from '@napi-rs/canvas';

export type Point = [number,number];
export class Pixels {
 constructor(readonly context:SKRSContext2D){context.imageSmoothingEnabled=false;}
 rect(x:number,y:number,w:number,h:number,color:string){this.context.fillStyle=color;this.context.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));}
 point(x:number,y:number,color:string){this.rect(x,y,1,1,color);}
 line(x0:number,y0:number,x1:number,y1:number,color:string,width=1){
  x0=Math.round(x0);x1=Math.round(x1);y0=Math.round(y0);y1=Math.round(y1);
  const dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let error=dx+dy;
  for(let guard=0;guard<2000;guard++){this.rect(x0-width/2,y0-width/2,width,width,color);if(x0===x1&&y0===y1)break;const e=2*error;if(e>=dy){error+=dy;x0+=sx;}if(e<=dx){error+=dx;y0+=sy;}}
 }
 poly(points:Point[],color:string){
  const ys=points.map(p=>p[1]);const min=Math.floor(Math.min(...ys)),max=Math.ceil(Math.max(...ys));
  for(let y=min;y<=max;y++){const crosses:number[]=[];for(let i=0,j=points.length-1;i<points.length;j=i++){
   const [x1,y1]=points[i],[x2,y2]=points[j];if((y1<=y&&y2>y)||(y2<=y&&y1>y))crosses.push(x1+(y-y1)*(x2-x1)/(y2-y1));
  }crosses.sort((a,b)=>a-b);for(let i=0;i<crosses.length;i+=2)this.rect(Math.ceil(crosses[i]),y,Math.floor(crosses[i+1])-Math.ceil(crosses[i])+1,1,color);}
 }
 ellipse(cx:number,cy:number,rx:number,ry:number,color:string){for(let y=-Math.floor(ry);y<=ry;y++){const w=Math.floor(rx*Math.sqrt(Math.max(0,1-y*y/(ry*ry))));this.rect(cx-w,cy+y,w*2+1,1,color);}}
 outline(points:Point[],color:string,width=1){for(let i=0;i<points.length;i++)this.line(...points[i],...points[(i+1)%points.length],color,width);}
}
export function canvas(width:number,height:number){const c=createCanvas(width,height);const p=new Pixels(c.getContext('2d'));return {c,p};}
export function seeded(seed:number){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)/4294967296;};}
