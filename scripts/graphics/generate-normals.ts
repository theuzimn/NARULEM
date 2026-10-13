import {createCanvas,loadImage} from '@napi-rs/canvas';
import {mkdir,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {ENVIRONMENT_NORMAL_KEYS} from '../../client/src/game/normal-assets.js';

/** Editable 2.5D planes, not noisy luminance-to-bump conversion or a claimed 3D bake. */
export async function generateEnvironmentNormals(){
 const directory=resolve('client/public/assets/environment');await mkdir(resolve(directory,'normals'),{recursive:true});
 for(const key of ENVIRONMENT_NORMAL_KEYS){
  const source=await loadImage(resolve(directory,`${key}.png`)),canvas=createCanvas(source.width,source.height),context=canvas.getContext('2d');
  context.drawImage(source,0,0);const pixels=context.getImageData(0,0,source.width,source.height),out=context.createImageData(source.width,source.height);
  const cylinder=key==='barrel'||key==='well'||key==='elyra-totem',faceted=key==='crystal'||key==='ore';
  for(let y=0;y<source.height;y++)for(let x=0;x<source.width;x++){
   const at=(y*source.width+x)*4,alpha=pixels.data[at+3];if(!alpha)continue;
   let nx=(x/source.width-.5)*(cylinder?1.5:1.1),ny=(.5-y/source.height)*(cylinder?.22:.8);
   if(faceted){nx=Math.round(nx*3)/3;ny=Math.round(ny*3)/3;}else{nx=Math.round(nx*9)/9;ny=Math.round(ny*9)/9;}
   const nz=Math.sqrt(Math.max(.18,1-nx*nx-ny*ny)),length=Math.hypot(nx,ny,nz);
   out.data[at]=Math.round(128+127*nx/length);out.data[at+1]=Math.round(128+127*ny/length);out.data[at+2]=Math.round(128+127*nz/length);out.data[at+3]=alpha;
  }
  context.putImageData(out,0,0);await writeFile(resolve(directory,'normals',`${key}.png`),canvas.toBuffer('image/png'));
 }
 return ENVIRONMENT_NORMAL_KEYS.length;
}
if(process.argv[1]&&resolve(process.argv[1])===resolve('scripts/graphics/generate-normals.ts'))console.log(`Generated ${await generateEnvironmentNormals()} original environment normal maps.`);
