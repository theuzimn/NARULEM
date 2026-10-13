import type { RegionDef, RegionId } from './types.js';
export interface ElyraPoint { id:string; name:string; x:number; y:number }
export const ELYRA_POINTS = {
 warden:{id:'elyra-warden',name:'Flora, Guardiã das Raízes',x:300,y:540},
 totems:[{id:'elyra-root',name:'Totem da Raiz',x:890,y:540},{id:'elyra-canopy',name:'Totem da Copa',x:1550,y:230},{id:'elyra-spring',name:'Totem da Nascente',x:2830,y:540}],
 flower:{id:'elyra-flower',name:'Flor de Névoa',x:2420,y:540},
 secret:{id:'elyra-secret',name:'Ninho do Primeiro Orvalho',x:2120,y:185},
 elite:{id:'elderbloom-1',name:'Ancião Florescente',x:3100,y:540},
 ruinedArch:{id:'elyra-arch',name:'Arco das Raízes',x:1850,y:540},
 amberwood:[{id:'elyra-wood-1',name:'Madeira Âmbar',x:610,y:540},{id:'elyra-wood-2',name:'Madeira Âmbar',x:1730,y:540},{id:'elyra-wood-3',name:'Madeira Âmbar',x:2710,y:540}]
} satisfies {warden:ElyraPoint;totems:ElyraPoint[];flower:ElyraPoint;secret:ElyraPoint;elite:ElyraPoint;ruinedArch:ElyraPoint;amberwood:ElyraPoint[]};
const base = { width:1600,height:720,groundY:540 };
export const REGIONS: Record<RegionId,RegionDef> = {
 village:{...base,id:'village',name:'Vale do Início',subtitle:'VILA • UM LUGAR PARA RECOMEÇAR',palette:{sky:0x182c35,distant:0x254048,foliage:0x3c665b,ground:0x293c38,accent:0xd6c08b},platforms:[{x:360,y:438,w:130,h:18},{x:1130,y:425,w:160,h:18}],npcs:[{id:'traveler',name:'Viajante Estranho',x:255,y:540},{id:'smith',name:'Ferreiro',x:620,y:540},{id:'guard',name:'Guarda',x:910,y:540}],portals:[{id:'v-cave',x:70,y:540,to:'cave',targetX:1440,label:'Caverna'},{id:'v-forest',x:1080,y:540,to:'forest',targetX:120,label:'Floresta'},{id:'v-arena',x:1320,y:540,to:'arena',targetX:130,label:'Campo do Boss',locked:true},{id:'v-ruins',x:1530,y:540,to:'ruins',targetX:120,label:'Ruínas'}]},
 forest:{...base,id:'forest',name:'Bosque do Orvalho',subtitle:'FLORESTA • ALÉM DAS COPAS',palette:{sky:0x152e2c,distant:0x20443b,foliage:0x376751,ground:0x293c31,accent:0x98c994},platforms:[{x:360,y:438,w:150,h:18},{x:640,y:365,w:150,h:18},{x:960,y:445,w:180,h:18}],npcs:[],portals:[{id:'f-v',x:65,y:540,to:'village',targetX:1030,label:'Vila'},{id:'f-elyra',x:1530,y:540,to:'elyra',targetX:120,label:'Bosque de Elyra'}]},
 cave:{...base,id:'cave',name:'Gruta dos Sussurros',subtitle:'CAVERNA • O SILÊNCIO TAMBÉM FALA',palette:{sky:0x121f2b,distant:0x1c303e,foliage:0x305264,ground:0x253441,accent:0x82bcc7},platforms:[{x:450,y:447,w:130,h:18},{x:700,y:370,w:180,h:18},{x:1070,y:440,w:130,h:18}],npcs:[],portals:[{id:'c-v',x:1530,y:540,to:'village',targetX:130,label:'Vila'}]},
 ruins:{...base,id:'ruins',name:'Ruínas de Aural',subtitle:'RUÍNAS • ECOS SOB A PEDRA',palette:{sky:0x252b39,distant:0x343e4e,foliage:0x536272,ground:0x333d45,accent:0xa4cac8},platforms:[{x:330,y:443,w:170,h:24},{x:730,y:390,w:180,h:24},{x:1230,y:445,w:170,h:24}],npcs:[],portals:[{id:'r-v',x:65,y:540,to:'village',targetX:1450,label:'Vila'},{id:'r-elyra',x:1530,y:540,to:'elyra',targetX:3420,label:'Vereda de Elyra'}]},
 arena:{...base,id:'arena',name:'Santuário do Vale',subtitle:'GUARDIÃO DO VALE • ARENA COOPERATIVA',palette:{sky:0x232939,distant:0x333949,foliage:0x53605d,ground:0x383c42,accent:0xe2be80},platforms:[{x:320,y:450,w:130,h:20},{x:1140,y:450,w:130,h:20}],npcs:[],portals:[{id:'a-v',x:65,y:540,to:'village',targetX:1260,label:'Vila'}]},
 elyra:{...base,id:'elyra',name:'Bosque de Elyra',subtitle:'ELYRA • ONDE AS RAÍZES GUARDAM O CÉU',width:3600,height:900,palette:{sky:0x142b38,distant:0x284b56,foliage:0x54745e,ground:0x34493f,accent:0xcac695},platforms:[{x:480,y:440,w:220,h:24},{x:820,y:355,w:220,h:24},{x:1130,y:285,w:200,h:24},{x:1450,y:230,w:210,h:24},{x:1770,y:285,w:190,h:24},{x:2030,y:185,w:210,h:24},{x:2310,y:280,w:180,h:24},{x:2600,y:370,w:230,h:24},{x:2990,y:445,w:200,h:24}],npcs:[{id:'warden',name:ELYRA_POINTS.warden.name,x:ELYRA_POINTS.warden.x,y:540}],portals:[{id:'elyra-f',x:65,y:540,to:'forest',targetX:1450,label:'Bosque do Orvalho'},{id:'elyra-r',x:3500,y:540,to:'ruins',targetX:1440,label:'Ruínas de Aural'}]}
};
export const SPAWN = { region:'village' as RegionId,x:790,y:540 };
export const SECRET = { x:145,y:540,wallX:310 };
export const ENEMY_SPAWNS = [
 {id:'slime-1',kind:'slime' as const,region:'forest' as const,x:430},
 {id:'slime-2',kind:'slime' as const,region:'forest' as const,x:740},
 {id:'wolf-1',kind:'wolf' as const,region:'forest' as const,x:1100},
 {id:'wolf-2',kind:'wolf' as const,region:'forest' as const,x:1400},
 {id:'sentinel-1',kind:'sentinel' as const,region:'ruins' as const,x:470},
 {id:'sentinel-2',kind:'sentinel' as const,region:'ruins' as const,x:890},
 {id:'sentinel-3',kind:'sentinel' as const,region:'ruins' as const,x:1350},
 {id:'slime-3',kind:'slime' as const,region:'cave' as const,x:850},
 {id:'guardian',kind:'guardian' as const,region:'arena' as const,x:1030},
 {id:'thornling-1',kind:'thornling' as const,region:'elyra' as const,x:730},
 {id:'thornling-2',kind:'thornling' as const,region:'elyra' as const,x:1230},
 {id:'mistwolf-1',kind:'mistwolf' as const,region:'elyra' as const,x:1710},
 {id:'mistwolf-2',kind:'mistwolf' as const,region:'elyra' as const,x:2340},
 {id:'thornling-3',kind:'thornling' as const,region:'elyra' as const,x:2680},
 {id:'elderbloom-1',kind:'elderbloom' as const,region:'elyra' as const,x:ELYRA_POINTS.elite.x}
];
