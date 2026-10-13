export const ANIMATION_STATUSES=['PLANNED','BLOCKOUT','POLISH','APPROVED'] as const;
export type AnimationStatus=typeof ANIMATION_STATUSES[number];
export interface AnimationLibraryEntry {
 id:string;category:string;purpose:string;weaponFamily:string|null;loop:boolean;fps:number;frames:number;
 rootMotion:string;priority:string|number;status:AnimationStatus;condition?:string;
 asset?:{texture:string;manifest:string};
 assetAnimation?:string;
 timingBasis?:'proposal'|'export';
}
export interface AnimationCatalog {version:1;categories:string[];entries:AnimationLibraryEntry[];featuredId?:string}
let catalogRequest:Promise<AnimationCatalog>|null=null;
const record=(value:unknown):value is Record<string,unknown>=>typeof value==='object'&&value!==null;
const assetPath=(value:unknown):value is string=>typeof value==='string'&&/^\/assets\/characters\/[a-zA-Z0-9_./-]+$/.test(value)&&!value.includes('..');
/** Read only the production catalog. Planned entries never receive substitute frames. */
export function loadAnimationCatalog(reload=false):Promise<AnimationCatalog>{
 if(reload)catalogRequest=null;
 return catalogRequest??=fetch('/assets/characters/animation-library/catalog.json',{cache:'no-cache',signal:AbortSignal.timeout(15000)}).then(async response=>{
  if(!response.ok)throw new Error('O catálogo de animações não pôde ser carregado.');
  const value:unknown=await response.json();
  if(!record(value)||value.version!==1||!Array.isArray(value.categories)||!value.categories.every(c=>typeof c==='string')||!Array.isArray(value.entries))throw new Error('Formato inválido do catálogo de animações.');
  const ids=new Set<string>();
  for(const entry of value.entries){
   if(!record(entry)||typeof entry.id!=='string'||!/^[a-zA-Z0-9_-]+$/.test(entry.id)||ids.has(entry.id)||typeof entry.category!=='string'||!value.categories.includes(entry.category)||typeof entry.purpose!=='string'||typeof entry.rootMotion!=='string'||!(typeof entry.weaponFamily==='string'||entry.weaponFamily===null)||typeof entry.loop!=='boolean'||typeof entry.fps!=='number'||!Number.isFinite(entry.fps)||entry.fps<=0||entry.fps>120||typeof entry.frames!=='number'||!Number.isInteger(entry.frames)||entry.frames<1||entry.frames>64||!ANIMATION_STATUSES.includes(entry.status as AnimationStatus)||!(typeof entry.priority==='string'||typeof entry.priority==='number')||(entry.condition!==undefined&&typeof entry.condition!=='string')||(entry.asset!==undefined&&(!record(entry.asset)||!assetPath(entry.asset.texture)||!assetPath(entry.asset.manifest)||entry.status==='PLANNED')))throw new Error('Entrada inválida no catálogo de animações.');
   ids.add(entry.id);
   if(entry.assetAnimation!==undefined&&typeof entry.assetAnimation!=='string')throw new Error('Chave de animação inválida no catálogo.');
  }
  if(value.featuredId!==undefined&&(typeof value.featuredId!=='string'||!ids.has(value.featuredId)))throw new Error('Animação de destaque inválida.');
  return value as unknown as AnimationCatalog;
 }).catch((error:unknown)=>{catalogRequest=null;throw error;});
}
