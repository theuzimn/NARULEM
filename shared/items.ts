import type { ItemId } from './types.js';
import type { WeaponId } from './weapon-types.js';
import { WEAPONS } from './weapons.js';
import { MATERIALS } from './materials.js';
export type Rarity = 'COMMON'|'UNCOMMON'|'RARE'|'EPIC'|'LEGENDARY';
export interface ItemDef { id: ItemId; name: string; description: string; icon: string; rarity: Rarity; type: 'weapon'|'material'|'consumable'|'collectible'; color: string; weaponId?:WeaponId }
const BASE_ITEMS = {
 dew_amulet:{id:'dew_amulet',name:'Amuleto do Primeiro Orvalho',description:'Colecionável de Elyra. Uma gota suspensa conserva o céu que as raízes viram nascer.',icon:'',rarity:'EPIC',type:'collectible',color:'#beded3'},
 sword:{id:'sword',name:'Espada de Teste',description:'Uma lâmina simples. Três golpes, muitas possibilidades.',icon:'⚔',rarity:'COMMON',type:'weapon',color:'#dde5e4'},
 gel:{id:'gel',name:'Gel de Slime',description:'Uma gota que insiste em se mover.',icon:'●',rarity:'COMMON',type:'material',color:'#92d191'},
 pelt:{id:'pelt',name:'Pele de Lobo',description:'Material da floresta.',icon:'◆',rarity:'COMMON',type:'material',color:'#c4ad8a'},
 fragment:{id:'fragment',name:'Fragmento Antigo',description:'Uma memória das ruínas, gravada na pedra.',icon:'◇',rarity:'UNCOMMON',type:'material',color:'#8ad3c7'},
 potion:{id:'potion',name:'Poção Simples',description:'Recupera 60 HP. Recarga de 7 segundos. Use R.',icon:'♥',rarity:'COMMON',type:'consumable',color:'#e89595'},
 stone:{id:'stone',name:'Pedra',description:'Um começo modesto para uma construção futura.',icon:'⬟',rarity:'COMMON',type:'material',color:'#a3b4b4'},
 iron:{id:'iron',name:'Minério de Ferro',description:'Metal bruto. O ferreiro vai se interessar um dia.',icon:'⬢',rarity:'UNCOMMON',type:'material',color:'#d7b592'},
 ring:{id:'ring',name:'Anel da Primeira Luz',description:'Colecionável. A luz se lembra de quem a encontrou.',icon:'◌',rarity:'RARE',type:'collectible',color:'#f0d89a'},
 crest:{id:'crest',name:'Insígnia do Vale',description:'Primeira vitória contra o Guardião do Vale.',icon:'✧',rarity:'EPIC',type:'collectible',color:'#bdabec'}
} satisfies Partial<Record<ItemId,ItemDef>>;
export const ITEMS:Record<ItemId,ItemDef>={
 ...Object.fromEntries(Object.values(BASE_ITEMS).map(item=>[item.id,{...item,icon:`/assets/icons/${item.id}.png`}])) ,
 ...Object.fromEntries(Object.values(MATERIALS).map(m=>[m.id,{id:m.id,name:m.name,description:`${m.lore} Origem: ${m.source}.`,icon:`/assets/icons/${m.id}.png`,rarity:m.rarity,type:'material',color:m.color}])),
 ...Object.fromEntries(Object.values(WEAPONS).map(w=>[w.id,{id:w.id,name:w.name,description:w.lore,icon:w.icon,rarity:w.rarity,type:'weapon',color:w.rarity==='EPIC'?'#bdabec':w.rarity==='RARE'?'#9ed9df':'#ddd1ad',weaponId:w.id}]))
} as Record<ItemId,ItemDef>;
