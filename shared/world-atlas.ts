import type { RegionId } from './types.js';

/** World design, not access authority. Only server RegionDef/portals can move a player. */
export type AtlasRegionId = 'vale'|'elyra'|'iron'|'noctel'|'dusk'|'solvar'|'celestial'|'isles'|'asterion'|'broken'|'underworld'|'hidden';
export interface AtlasRegion {
  id: AtlasRegionId; name: string; shortName: string; chapter: string; biome: string; climate: string;
  palette: [string,string,string]; atmosphere: string; lore: string; enemies: string[]; resources: string[];
  weapons: string; npcs: string[]; dungeons: string[]; boss: string; secret: string; event: string;
  progression: string; stage: number; playable: boolean; maps: RegionId[];
  x: number; y: number; labelX: number; labelY: number; territory: string;
}
export interface AtlasRoute { from: AtlasRegionId; to: AtlasRegionId; kind: 'trail'|'sea'|'depth'; playable: boolean; name: string }

export const ATLAS_REGIONS: AtlasRegion[] = [
  {
    id:'vale',name:'Vale de Narulem',shortName:'Vale de Narulem',chapter:'Onde os caminhos começam',
    biome:'Vale temperado · vila · ruínas',climate:'Brisa amena, chuvas breves e névoa baixa.',
    palette:['#789574','#b9a97b','#495b65'],atmosphere:'Madeira gasta, pedra coberta de musgo e luz de fim de tarde.',
    lore:'Depois do Silêncio, as antigas rotas se perderam. As famílias do vale preservaram os caminhos curtos, os nomes das pedras e a promessa de receber quem retornasse.',
    enemies:['Slime','Lobo','Sentinela das Ruínas'],resources:['Ferro do Vale','Pedra','Fragmento Antigo'],
    weapons:'Espadas de patrulha, ferramentas do ferreiro e armamento de Aural.',npcs:['Guarda do vale','Ferreiro','Viajante Estranho'],
    dungeons:['Gruta dos Sussurros','Ruínas de Aural'],boss:'Guardião do Vale · encontro cooperativo disponível',
    secret:'Algumas pedras guardam uma luz anterior à vila.',event:'Chuva leve, vento e névoa ambiental.',progression:'Etapa 1 · exploração, parry e primeira jornada cooperativa.',stage:1,
    playable:true,maps:['village','forest','cave','ruins','arena'],x:346,y:332,labelX:347,labelY:365,
    territory:'M272 275L311 264L350 275L392 272L411 303L401 333L412 362L382 389L334 397L296 378L279 347L253 320Z'
  },
  {
    id:'elyra',name:'Bosque de Elyra',shortName:'Bosque de Elyra',chapter:'O bosque que escuta',
    biome:'Floresta antiga · raízes altas · clareiras',climate:'Úmido; névoa prateada, garoa e rajadas entre as copas.',
    palette:['#4f806f','#94b9a0','#b5c9cf'],atmosphere:'Folhas de prata, troncos azulados e pequenas luzes sob a neblina.',
    lore:'As raízes de Elyra atravessam os marcos da primeira estrada. A guardiã recolhe sinais de uma pulsação subterrânea; o bosque parece devolver os passos de quem o atravessa.',
    enemies:['Espinheiro Errante','Lobo da Névoa','Ancião Florescente'],resources:['Madeira Âmbar','Pétala de Névoa','Semente do Ancião'],
    weapons:'Lâminas leves, hastes de raiz e ferramentas adaptadas à floresta.',npcs:['Flora · Guardiã de Elyra'],
    dungeons:['Caminho das Raízes · rota aberta','Observatório de seiva · potencial futuro'],boss:'Encontro de elite nas raízes · não é um World Boss',
    secret:'A floresta conserva lugares que não aparecem nos relatos dos patrulheiros.',event:'Ciclo de névoa, chuva e vento, apresentado a partir do relógio do mundo.',progression:'Etapa 2 · nova rota após conhecer o vale; objetivo próprio de Elyra.',stage:2,
    playable:true,maps:['elyra'],x:431,y:257,labelX:415,labelY:301,
    territory:'M349 176L383 169L414 187L449 177L481 203L486 246L467 270L429 282L392 272L350 275L331 243L338 210Z'
  },
  {
    id:'iron',name:'Escarpas de Ferro',shortName:'Escarpas de Ferro',chapter:'O peso da primeira forja',
    biome:'Montanhas baixas · desfiladeiros · minas',climate:'Seco e frio nas cristas; calor mineral no fundo dos vales.',
    palette:['#8b8073','#b7865d','#5a655f'],atmosphere:'Pontes de corda, cascalho vermelho e fuligem contra nuvens claras.',
    lore:'As forjas de encosta abasteciam as vigias de Aural. Hoje seus canais de ar ainda assobiam, embora ninguém concorde sobre quem mantém as brasas acesas.',
    enemies:['Carapaças ferruginosas','Corvos de escória','Vigias da forja'],resources:['Aço Cinzento','Ferro do Vale','Carvão de raiz'],
    weapons:'Espadões de placa, martelos de forja e picaretas reforçadas.',npcs:['Mestre das pontes','Ferreira itinerante'],
    dungeons:['Forja dos Sete Foles','Poço de Escória'],boss:'O Fundidor Sem Sino · conceito',
    secret:'Um som ausente marca a oficina mais antiga.',event:'Rajadas de poeira e pequenos desabamentos.',progression:'Etapa 3 · rota mineral ligada ao vale e às montanhas.',stage:3,
    playable:false,maps:[],x:285,y:217,labelX:260,labelY:183,
    territory:'M251 139L282 116L314 127L337 153L349 176L338 210L331 243L350 275L311 264L272 275L241 255L235 219L219 189Z'
  },
  {
    id:'noctel',name:'Profundezas de Noctel',shortName:'Prof. de Noctel',chapter:'A pedra sob a memória',
    biome:'Carste escuro · lagos subterrâneos',climate:'Frio constante; correntes de ar sem origem visível.',
    palette:['#4f5267','#78838b','#a6b5ad'],atmosphere:'Cristais leitosos, rocha púrpura e reflexos muito lentos.',
    lore:'A água de Noctel corre sob as Escarpas e volta à superfície em Elyra. As inscrições no fundo das cisternas parecem ter sido gravadas antes da própria rocha endurecer.',
    enemies:['Mariposas de sal','Escavadores cegos','Ecos de basalto'],resources:['Noctélio','Lunarita','Vidro de Névoa'],
    weapons:'Foices noctélias, lâminas lunares e lentes de exploração.',npcs:['Cartógrafa das águas','Guardião das lanternas'],
    dungeons:['Cisterna Invertida','Arquivo de Basalto'],boss:'A Voz do Lago Imóvel · conceito',
    secret:'Os reflexos talvez preservem um caminho seco.',event:'Maré subterrânea e flora luminosa rara.',progression:'Etapa 4 · exploração de profundidade; acesso previsto pelas Escarpas.',stage:4,
    playable:false,maps:[],x:196,y:285,labelX:180,labelY:321,
    territory:'M146 231L176 222L206 235L235 219L241 255L272 275L253 320L237 353L199 362L163 340L145 303L122 278Z'
  },
  {
    id:'dusk',name:'Pântano do Crepúsculo',shortName:'Pântano do Crepúsculo',chapter:'O último sol na água',
    biome:'Manguezal interior · brejos · ilhotas',climate:'Quente, abafado e coberto por névoa cor de cobre.',
    palette:['#697563','#b48f70','#4c615d'],atmosphere:'Raízes suspensas, insetos dourados e ruínas afundadas.',
    lore:'Quando a estrada do sul cedeu, aldeias inteiras aprenderam a navegar entre seus telhados. Os sinos submersos anunciam mudanças da água, nunca a hora.',
    enemies:['Lobos de junco','Sapos de cobre','Vigias afogados'],resources:['Essência do Crepúsculo','Junco âmbar','Ossos de margem'],
    weapons:'Adagas curvas, foices de junco e lanças anfíbias.',npcs:['Barqueira dos sinos','Curandeiro do brejo'],
    dungeons:['Campanário Afundado','Jardim das Marés Mortas'],boss:'A Matriarca do Junco · conceito',
    secret:'Há um sino que toca acima da superfície.',event:'Migração de criaturas e floração noturna.',progression:'Etapa 4 · alternativa ao caminho mineral; liga o vale ao sul.',stage:4,
    playable:false,maps:[],x:425,y:426,labelX:399,labelY:463,
    territory:'M382 389L412 362L452 352L487 374L487 411L467 434L452 473L414 493L381 469L360 430L334 397Z'
  },
  {
    id:'solvar',name:'Deserto de Solvar',shortName:'Deserto de Solvar',chapter:'As cidades que andam',
    biome:'Dunas minerais · planaltos de vidro',climate:'Dias secos e quentes; noites de frio intenso.',
    palette:['#c9a26a','#d6bd8b','#876d61'],atmosphere:'Sombras longas, areia clara e horizontes cortados por torres.',
    lore:'Os mapas de Solvar registram poços, nunca cidades. Os acampamentos seguem as sombras de enormes obeliscos, guiados por uma geometria que os visitantes ainda não compreendem.',
    enemies:['Besouros de vidro','Caçadores de areia','Autômatos solares'],resources:['Vidro de Névoa','Quartzo solar','Ferro do deserto'],
    weapons:'Lanças de vidro, sabres de caravana e instrumentos de foco solar.',npcs:['Intérprete de sombras','Mercadora dos poços'],
    dungeons:['Poço do Meio-Dia','Palácio Soterrado'],boss:'O Peregrino de Vidro · conceito',
    secret:'Uma sombra se move contra o sol.',event:'Tempestades de areia e noites de meteoros.',progression:'Etapa 5 · travessia das planícies do sul; abertura da navegação futura.',stage:5,
    playable:false,maps:[],x:574,y:433,labelX:598,labelY:468,
    territory:'M487 374L516 351L550 352L580 371L614 366L640 400L631 435L602 466L558 479L530 502L491 479L467 434L487 411Z'
  },
  {
    id:'celestial',name:'Cordilheira Celeste',shortName:'Cordilheira Celeste',chapter:'Onde a lua toca a terra',
    biome:'Alta montanha · campos de neve · observatórios',climate:'Alpino, rarefeito e sujeito a ventos violentos.',
    palette:['#9caeaf','#d2d2b9','#748a91'],atmosphere:'Neve azul, sinos de vento e pedras suspensas pela perspectiva.',
    lore:'Os observadores da cordilheira davam nomes às noites. Seus calendários registram uma lua extra que ninguém no vale se lembra de ter visto.',
    enemies:['Cabras de cristal','Corvos de neve','Sentinelas de altitude'],resources:['Asterita','Lunarita pura','Gelo prismático'],
    weapons:'Katanas lunares, lanças de observatório e instrumentos de vento.',npcs:['Vigia dos astros','Pastora das cristas'],
    dungeons:['Observatório Sem Norte','Mosteiro do Vento Baixo'],boss:'O Astrônomo da Última Neve · conceito',
    secret:'Um calendário contém uma noite que ainda não chegou.',event:'Auroras e uma lua rara; conceito de eclipse futuro.',progression:'Etapa 6 · convergência das rotas de Elyra e Ferro.',stage:6,
    playable:false,maps:[],x:424,y:129,labelX:446,labelY:89,
    territory:'M337 153L348 117L373 108L382 77L412 63L440 78L458 64L481 92L509 106L492 140L506 174L481 203L449 177L414 187L383 169L349 176Z'
  },
  {
    id:'isles',name:'Mar das Ilhas Partidas',shortName:'Ilhas Partidas',chapter:'O mar entre as ruínas',
    biome:'Arquipélago · recifes · falésias',climate:'Marítimo; chuvas passageiras e tempestades abertas.',
    palette:['#729593','#b4baa0','#cfb987'],atmosphere:'Água verde, velas remendadas e ruínas nas marés.',
    lore:'As ilhas compartilham degraus que terminam no mar. Os navegadores acreditam que suas cidades formavam uma única escadaria antes de o mundo se afastar.',
    enemies:['Caranguejos de ruína','Arpões vivos','Vigias de coral'],resources:['Sal prismático','Coral de ferro','Madeira de maré'],
    weapons:'Arpões, foices náuticas e lâminas de coral.',npcs:['Capitã das cartas partidas','Faroleiro sem ilha'],
    dungeons:['Farol Submerso','Escadaria das Marés'],boss:'O Navegante de Coral · conceito',
    secret:'Alguns degraus só se ligam durante a maré mais baixa.',event:'Marés raras, tempestades e migração marinha.',progression:'Etapa 6 · ponte marítima entre Solvar e Asterion.',stage:6,
    playable:false,maps:[],x:746,y:432,labelX:775,labelY:478,
    territory:'M680 381L702 369L726 380L718 406L695 416L676 402ZM749 408L776 399L792 417L781 441L756 448L737 429ZM805 365L824 355L843 369L837 390L817 398L799 382ZM698 463L716 450L735 461L730 480L708 487Z'
  },
  {
    id:'asterion',name:'Ruínas de Asterion',shortName:'Ruínas de Asterion',chapter:'A cidade que mediu o céu',
    biome:'Metrópole antiga · jardins minerais',climate:'Temperado frio; calor residual em corredores selados.',
    palette:['#8c9494','#c4bc93','#788886'],atmosphere:'Arcos quebrados, cobre envelhecido e luz presa em cristal.',
    lore:'Asterion tentou medir a distância entre uma lembrança e seu dono. Seus corredores ainda repetem gestos de habitantes ausentes, como se aguardassem o fim de uma experiência.',
    enemies:['Autômatos de memória','Arquivistas vazios','Jardineiros de cristal'],resources:['Asterita refinada','Ligas de memória','Fragmentos de lente'],
    weapons:'Armas de ressonância e artefatos de precisão.',npcs:['Arquivista sobrevivente','Mecânica dos ecos'],
    dungeons:['Arquivo Circular','Jardim de Lentes'],boss:'A Custódia dos Nomes · conceito',
    secret:'Um arquivo está catalogado sob o nome de quem o encontra.',event:'Ressonância mineral e corrupção temporária de autômatos.',progression:'Etapa 7 · chegada ao continente oriental após a travessia.',stage:7,
    playable:false,maps:[],x:750,y:253,labelX:755,labelY:296,
    territory:'M679 197L710 172L735 183L755 164L784 188L813 191L827 224L813 253L829 279L808 307L777 314L748 298L720 311L691 285L677 250L658 226Z'
  },
  {
    id:'broken',name:'Terras Quebradas',shortName:'Terras Quebradas',chapter:'A cicatriz da travessia',
    biome:'Planalto fraturado · fendas · estepes',climate:'Seco; tempestades elétricas junto às grandes fendas.',
    palette:['#9e8b76','#686c6c','#b49978'],atmosphere:'Pontes naturais, cascalho suspenso e luz irregular nas fissuras.',
    lore:'Foi aqui que a estrada oriental se partiu. Os viajantes contam as fendas em voz alta, porque uma nova abertura pode surgir entre a ida e o retorno.',
    enemies:['Corredores de fenda','Vultos de poeira','Gigantes de laje'],resources:['Osso Ancestral','Asterita bruta','Pedra de eco'],
    weapons:'Martelos ancestrais, espadões de laje e ferramentas de travessia.',npcs:['Guia das fissuras','Pesquisadora dos tremores'],
    dungeons:['Ponte Sem Margem','Coração de Laje'],boss:'O Andarilho das Fendas · conceito',
    secret:'Uma travessia aparece somente quando o chão se aquieta.',event:'Tremores e abertura temporária de fendas.',progression:'Etapa 7 · rota difícil entre as montanhas, Solvar e o leste.',stage:7,
    playable:false,maps:[],x:559,y:254,labelX:585,labelY:283,
    territory:'M506 174L536 152L569 170L596 162L627 185L638 220L618 245L632 277L605 310L567 320L550 352L516 351L487 374L452 352L467 313L467 270L486 246L481 203Z'
  },
  {
    id:'underworld',name:'Submundo de Ildra',shortName:'Submundo de Ildra',chapter:'As camadas sob os nomes',
    biome:'Cavernas profundas · rios térmicos · estratos',climate:'Quente e mineral; bolsões de frio sem luz solar.',
    palette:['#67585f','#a27966','#9c9281'],atmosphere:'Basalto escuro, brasa rara e rios cujo som antecede a água.',
    lore:'Noctel termina onde começam as camadas de Ildra. Cada estrato parece ter sustentado um mundo anterior, e cada mundo deixou uma porta virada para baixo.',
    enemies:['Escavadores de basalto','Ecos ancestrais','Guardiões de estrato'],resources:['Noctélio denso','Osso Ancestral','Essência profunda'],
    weapons:'Armas de osso, mecanismos de pressão e ferramentas de escavação.',npcs:['Cronista dos estratos','Ferreiro de pressão'],
    dungeons:['Biblioteca das Camadas','Rio sem Leito'],boss:'O Primeiro Escavador · conceito',
    secret:'Um estrato não pertence à sequência dos demais.',event:'Tremores, marés térmicas e despertar de fauna profunda.',progression:'Etapa 8 · aprofundamento de Noctel; endgame apenas conceitual.',stage:8,
    playable:false,maps:[],x:264,y:557,labelX:264,labelY:591,
    territory:'M177 517L203 502L236 509L266 497L300 511L331 504L352 529L340 557L309 566L282 578L251 568L222 579L190 559L169 540Z'
  },
  {
    id:'hidden',name:'Terras além do Véu',shortName:'Além do Véu',chapter:'Uma margem não cartografada',
    biome:'Bioma reservado · hipótese dos cartógrafos',climate:'Desconhecido; relatos contraditórios.',
    palette:['#aaa38f','#c9c2a3','#8d998e'],atmosphere:'Ausência deliberada; a carta sugere uma margem, não uma resposta.',
    lore:'Há cartas antigas que deixam espaço para uma costa a oeste. Nenhuma expedição trouxe provas suficientes para transformar o rumor em geografia.',
    enemies:['Não definidos'],resources:['Não catalogados'],weapons:'Identidade ainda reservada à descoberta comunitária.',
    npcs:['Possível testemunha sem nome'],dungeons:['Localização e estrutura reservadas'],boss:'Não definido · região secreta futura',
    secret:'O próprio acesso deverá nascer de pistas do mundo, sem marcador de missão.',event:'Possível noite rara; conceito sem condição implementada.',progression:'Etapa desconhecida · descoberta futura, sem acesso nesta build.',stage:0,
    playable:false,maps:[],x:108,y:164,labelX:104,labelY:204,
    territory:'M65 116L92 105L120 116L132 143L154 155L144 181L118 187L94 176L72 181L57 158L47 141Z'
  }
];

export const ATLAS_ROUTES: AtlasRoute[] = [
  {from:'vale',to:'elyra',kind:'trail',playable:true,name:'Trilha do Orvalho'},
  {from:'vale',to:'iron',kind:'trail',playable:false,name:'Estrada das Forjas'},
  {from:'iron',to:'noctel',kind:'depth',playable:false,name:'Poços de Noctel'},
  {from:'iron',to:'celestial',kind:'trail',playable:false,name:'Passo dos Sinos'},
  {from:'elyra',to:'celestial',kind:'trail',playable:false,name:'Subida das Copas'},
  {from:'vale',to:'dusk',kind:'trail',playable:false,name:'Estrada Afundada'},
  {from:'dusk',to:'solvar',kind:'trail',playable:false,name:'Margem de Cobre'},
  {from:'elyra',to:'broken',kind:'trail',playable:false,name:'Limiar das Raízes'},
  {from:'celestial',to:'broken',kind:'trail',playable:false,name:'Passo Fraturado'},
  {from:'broken',to:'solvar',kind:'trail',playable:false,name:'Travessia de Laje'},
  {from:'solvar',to:'isles',kind:'sea',playable:false,name:'Rota dos Poços ao Mar'},
  {from:'isles',to:'asterion',kind:'sea',playable:false,name:'Mar das Cartas Partidas'},
  {from:'noctel',to:'underworld',kind:'depth',playable:false,name:'Descida de Ildra'}
];

export const atlasForRegion = (region: RegionId): AtlasRegion => ATLAS_REGIONS.find(entry => entry.maps.includes(region)) || ATLAS_REGIONS[0];
export const atlasRegion = (id: AtlasRegionId): AtlasRegion => ATLAS_REGIONS.find(entry => entry.id === id)!;
