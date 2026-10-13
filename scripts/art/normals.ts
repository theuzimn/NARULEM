import type { Canvas } from '@napi-rs/canvas';
import { canvas } from './pixels.js';
/** Stylized 2.5D normals from a broad silhouette height field. Not a 3D render. */
export function normalMap(source:Canvas){
 const w=source.width,h=source.height,out=canvas(w,h),src=source.getContext('2d').getImageData(0,0,w,h),dst=out.p.context.createImageData(w,h);
 const height=new Float32Array(w*h);for(let i=0;i<w*h;i++){const j=i*4;height[i]=src.data[j+3]?(.28+(src.data[j]+src.data[j+1]+src.data[j+2])/765*.28):0;}
 const get=(x:number,y:number)=>height[Math.max(0,Math.min(h-1,y))*w+Math.max(0,Math.min(w-1,x))];
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(!src.data[i+3]){dst.data[i]=128;dst.data[i+1]=128;dst.data[i+2]=255;continue;}const nx=(get(x-2,y)-get(x+2,y))*1.3,ny=(get(x,y+2)-get(x,y-2))*1.3,nz=.8,len=Math.hypot(nx,ny,nz);dst.data[i]=Math.round(128+nx/len*127);dst.data[i+1]=Math.round(128+ny/len*127);dst.data[i+2]=Math.round(128+nz/len*127);dst.data[i+3]=src.data[i+3];}
 out.p.context.putImageData(dst,0,0);return out.c;
}
