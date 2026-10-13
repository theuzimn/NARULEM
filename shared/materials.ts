import type { MaterialId } from './weapon-types.js';
export interface MaterialDefinition { id:MaterialId; name:string; rarity:'COMMON'|'UNCOMMON'|'RARE'|'EPIC'; color:string; lore:string; source:string }
export const MATERIALS:Record<MaterialId,MaterialDefinition>={
 vale_iron:{id:'vale_iron',name:'Ferro do Vale',rarity:'COMMON',color:'#c7bb9c',lore:'Nasce nas encostas onde as primeiras casas foram erguidas. Tem a cor das manhãs frias.',source:'Pedreiras do vale'},
 grey_steel:{id:'grey_steel',name:'Aço Cinzento',rarity:'UNCOMMON',color:'#aabac7',lore:'Temperado devagar, guarda a disciplina dos antigos vigias.',source:'Sentinelas das ruínas'},
 lunarite:{id:'lunarite',name:'Lunarita',rarity:'RARE',color:'#b9e8e7',lore:'A pedra clara conserva um brilho mesmo quando nenhuma luz entra na gruta.',source:'Veios profundos da caverna'},
 noctelium:{id:'noctelium',name:'Noctélio',rarity:'RARE',color:'#a798d4',lore:'Escuro por fora, violeta na fratura. O silêncio parece pesar ao seu redor.',source:'Sentinelas das ruínas'},
 asterite:{id:'asterite',name:'Asterita',rarity:'RARE',color:'#f2ca8c',lore:'Pequenos pontos dourados percorrem seu interior como viajantes num céu de pedra.',source:'Minérios da caverna'},
 mistglass:{id:'mistglass',name:'Vidro de Névoa',rarity:'RARE',color:'#b7cfdc',lore:'Translúcido e frio, revela a forma das coisas sem mostrar suas cores.',source:'Altar secreto'},
 dusk_essence:{id:'dusk_essence',name:'Essência do Crepúsculo',rarity:'RARE',color:'#d2a3c4',lore:'Uma lembrança da hora em que o bosque muda de voz.',source:'Lobos do bosque'},
 ancient_bone:{id:'ancient_bone',name:'Osso Ancestral',rarity:'RARE',color:'#dcd1ac',lore:'Ninguém no vale reconhece a criatura. As marcas gravadas são mais jovens que o osso.',source:'Sentinelas das ruínas'},
 ironroot:{id:'ironroot',name:'Raiz Férrea',rarity:'UNCOMMON',color:'#acb18b',lore:'Cresce entre pedras e aprende sua resistência. Ainda guarda o cheiro da terra.',source:'Criaturas do bosque'},
 guardian_shard:{id:'guardian_shard',name:'Fragmento do Guardião',rarity:'EPIC',color:'#e4c482',lore:'Um pedaço da vigília do vale. Mesmo partido, vibra quando alguém se aproxima.',source:'Guardião do Vale'},
 amberwood:{id:'amberwood',name:'Madeira Âmbar',rarity:'UNCOMMON',color:'#d9ae74',lore:'A seiva endureceu como uma manhã dourada. Os ramos caídos alimentam as oficinas sem ferir o bosque.',source:'Galhos caídos e Brotos Espinhosos de Elyra'},
 mistpetal:{id:'mistpetal',name:'Pétala de Névoa',rarity:'RARE',color:'#b5dfe0',lore:'Abre apenas quando o ar guarda água. Seca, continua fria ao toque.',source:'Flor de Névoa de Elyra durante chuva ou neblina'},
 elderseed:{id:'elderseed',name:'Semente do Ancião',rarity:'EPIC',color:'#bad49b',lore:'No interior da casca pulsa uma floresta ainda por nascer.',source:'Ancião Florescente e memória das raízes de Elyra'}
};
