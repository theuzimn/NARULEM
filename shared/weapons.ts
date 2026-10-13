import type { AttackDefinition, AttackMotion, MaterialId, WeaponCategory, WeaponDefinition, WeaponId } from './weapon-types.js';
export const CATEGORIES:Record<WeaponCategory,string>={short_sword:'Espada Curta',sword:'Espada',greatsword:'Espadão',katana:'Katana',scythe:'Foice',hammer:'Martelo',spear:'Lança',daggers:'Adagas Duplas',pickaxe:'Picareta',shovel:'Pá'};
type Profile={damage:number;range:number;stagger:number;cost:number;timing:[number,number,number];motions:AttackMotion[];arc:number;knockback:number;skill:AttackMotion};
const profiles:Record<WeaponCategory,Profile>={
 short_sword:{damage:13,range:66,stagger:100,cost:3,timing:[65,80,115],motions:['slash-down','thrust','slash-back'],arc:105,knockback:12,skill:'thrust'},
 sword:{damage:18,range:92,stagger:160,cost:4,timing:[95,100,165],motions:['slash-down','slash-back','heavy-rise'],arc:130,knockback:18,skill:'heavy-rise'},
 greatsword:{damage:34,range:126,stagger:390,cost:11,timing:[260,155,360],motions:['slash-down','sweep','heavy-rise'],arc:155,knockback:38,skill:'slam'},
 katana:{damage:17,range:96,stagger:135,cost:4,timing:[85,65,145],motions:['thrust','slash-back','slash-down'],arc:100,knockback:14,skill:'slash-down'},
 scythe:{damage:24,range:142,stagger:220,cost:8,timing:[185,170,230],motions:['hook','sweep','heavy-rise'],arc:225,knockback:20,skill:'sweep'},
 hammer:{damage:38,range:82,stagger:500,cost:12,timing:[290,100,375],motions:['slam','slash-back','slam'],arc:105,knockback:44,skill:'slam'},
 spear:{damage:20,range:166,stagger:155,cost:5,timing:[140,90,195],motions:['thrust','thrust','sweep'],arc:55,knockback:25,skill:'thrust'},
 daggers:{damage:16,range:58,stagger:75,cost:3,timing:[45,110,105],motions:['double','double','heavy-rise','double'],arc:105,knockback:7,skill:'double'},
 pickaxe:{damage:22,range:87,stagger:270,cost:7,timing:[205,105,265],motions:['hook','slam','heavy-rise'],arc:100,knockback:25,skill:'hook'},
 shovel:{damage:21,range:108,stagger:245,cost:6,timing:[155,115,215],motions:['sweep','slam','thrust'],arc:155,knockback:32,skill:'slam'}
};
const names:Record<WeaponCategory,[string,string,string]>={
 short_sword:['Faca da Patrulha','Curva de Lunarita','Presa do Crepúsculo'],
 sword:['Espada do Alvorecer','Lâmina da Névoa Serena','Juramento de Aural'],
 greatsword:['Espadão de Aço Cinzento','Fio do Horizonte Pálido','Bastião do Guardião'],
 katana:['Sabre da Chuva Mansa','Fio da Lua Baixa','Último Poente'],
 scythe:['Foice de Raiz Férrea','Arco da Maré Clara','Foice Noctélia'],
 hammer:['Martelo do Pedreiro','Malho de Asterita','Sino da Vigília'],
 spear:['Lança das Veredas','Agulha do Céu Velado','Espinho Ancestral'],
 daggers:['Gêmeas do Bosque','Duas Gotas de Névoa','Sussurros do Crepúsculo'],
 pickaxe:['Picareta da Encosta','Dente de Lunarita','Quebra-Ecos'],
 shovel:['Pá do Caminhante','Pá da Terra Prateada','Sepultadora de Promessas']
};
const lore:Record<WeaponCategory,[string,string,string]>={
 short_sword:['As patrulhas do vale confiavam nela quando os caminhos estreitavam.','Sua curva acompanha os veios claros encontrados na pedra.','Dizem que o bosque só revela esta presa a quem ouve seu último canto.'],
 sword:['Uma guarda simples, polida pelas mãos de aprendizes.','O fio parece desaparecer quando atravessa a luz fria.','A inscrição pede proteção, jamais obediência. Foi deixada por quem voltou das ruínas.'],
 greatsword:['O aço cinzento exige espaço e decisão.','Uma lâmina longa como a lembrança de uma noite sem estrelas.','As linhas da guarda repetem os pilares do Santuário. O peso honra quem sustentou o vale.'],
 katana:['Forjada para cortar com o movimento inteiro do corpo.','O reflexo chega um instante depois do fio.','Seu cabo escuro guarda os nós de uma despedida antiga.'],
 scythe:['A raiz viva foi curvada sem jamais se partir.','Sob a lua, o arco parece recolher gotas de luz.','A lâmina escura desenha círculos onde antes só havia sombra.'],
 hammer:['Marcas de obra transformadas em marcas de batalha.','Asterita pulsa no núcleo a cada impacto.','O Guardião caiu, mas o som da vigília permanece.'],
 spear:['Feita para manter os perigos longe dos primeiros viajantes.','Fina o bastante para parecer um raio atravessando a névoa.','Um osso sem espécie conhecida forma a ponta. A pedra o guardou por eras.'],
 daggers:['Duas lâminas curtas feitas da mesma barra de ferro.','Cada fio reflete uma metade da mesma lua.','Parecem leves demais até o instante em que encontram resistência.'],
 pickaxe:['Abriu túneis antes de aprender a abrir caminho em combate.','Sua ponta reconhece a luz escondida nos veios.','Talhada para romper a pedra que insiste em lembrar.'],
 shovel:['Uma ferramenta honesta, equilibrada por um ferreiro curioso.','A terra cai de sua lâmina como poeira de estrelas.','Encontrada onde ninguém mais cava. No cabo: “O que perdemos ainda semeia.”']
};
const variants=['vale','lunar','ancient'] as const;
function definition(category:WeaponCategory,index:number):WeaponDefinition{
 const p=profiles[category],variant=variants[index],id=`${category}_${variant}` as WeaponId;
 const factor=[1,1.14,1.29][index],speed=[1,0.91,1.04][index];
 const attack=(motion:AttackMotion,combo:number,skill=false):AttackDefinition=>{
  const finisher=combo===2 || (category==='daggers'&&combo===3);
  const startup=Math.round(p.timing[0]*speed*(finisher?1.2:1)*(skill?1.3:1));
  const active=Math.round(p.timing[1]*(skill?1.4:1));
  return {name:skill?'Técnica da arma':`${['Abertura','Retorno','Conclusão','Rajada'][combo]} · ${CATEGORIES[category]}`,motion,startup,active,recovery:Math.round(p.timing[2]*speed*(skill?1.25:1)),
   damage:Math.round(p.damage*factor*(finisher?1.55:combo===1?1.15:1)*(skill?2.15:1)),stagger:Math.round(p.stagger*(finisher?1.6:1)*(skill?1.4:1)),range:Math.round(p.range*(skill?1.23:1)),stamina:Math.round(p.cost*(skill?2.4:1)),arc:motion==='thrust'?48:motion==='sweep'?Math.max(p.arc,170):p.arc,
   hitOffsets:category==='daggers'?[0,Math.round(active*0.56)]:[0],knockback:Math.round(p.knockback*(finisher?1.4:1)),
   animationKey:motion==='thrust'?'attackThrust':motion==='slam'?'attackSlam':motion==='sweep'||motion==='hook'?'attackSweep':motion==='double'?'attackDouble':(['attack1','attack2','attack3'] as const)[combo%3],
   hitbox:motion==='thrust'?'thrust':'arc',cancel:{dashStartupRatio:.55,dashRecoveryRatio:.35,parryRecoveryRatio:.65}};
 };
 const material:MaterialId=index===0?(category==='scythe'?'ironroot':category==='greatsword'?'grey_steel':'vale_iron'):index===1?(category==='hammer'?'asterite':['sword','daggers','spear'].includes(category)?'mistglass':'lunarite'):(['greatsword','hammer'].includes(category)?'guardian_shard':category==='spear'?'ancient_bone':['short_sword','daggers','katana'].includes(category)?'dusk_essence':'noctelium');
 const acquisition:WeaponDefinition['acquisition']=index===0?'npc':index===1?'exploration':['greatsword','hammer'].includes(category)?'boss':['sword','spear'].includes(category)?'quest':['shovel','scythe'].includes(category)?'secret':'drop';
 return {id,name:names[category][index],category,rarity:index===0?'COMMON':index===1?'RARE':'EPIC',material,damage:Math.round(p.damage*factor),attackSpeed:Number((1000/(p.timing.reduce((a,b)=>a+b,0)*speed)).toFixed(2)),range:p.range,stagger:p.stagger,staminaCost:p.cost,combo:p.motions.map((m,i)=>attack(m,i)),sprite:`/assets/weapons/${id}.png`,icon:`/assets/icons/${id}.png`,lore:lore[category][index],passive:category==='pickaxe'?'Veio aberto: dobra o rendimento da mineração.':category==='katana'?'Foco sereno: perfect parry recupera +4 de stamina.':'',effects:index===2?['ancient-sparks']:index===1?['moon-trail']:['steel-trail'],acquisition,pivot:{x:24,y:72},scale:1,tint:index===0?0xd7c7a2:index===1?0x9cdddd:0xc0a2e2,skill:attack(p.skill,2,true),skillCooldown:category==='daggers'?3600:category==='hammer'?5200:4200};
}
export const WEAPON_LIST:WeaponDefinition[]=(Object.keys(CATEGORIES) as WeaponCategory[]).flatMap(c=>variants.map((_,i)=>definition(c,i)));
const legacy:WeaponDefinition={...definition('sword',0),id:'sword',name:'Espada de Teste',rarity:'COMMON',acquisition:'starter',sprite:'/assets/weapons/sword.png',icon:'/assets/icons/sword.png',lore:'A primeira lâmina do vale. Seus riscos contam o início desta história.',staminaCost:0,combo:[18,22,30].map((damage,i)=>({...definition('sword',0).combo[i],damage,startup:70,active:85,recovery:135,stamina:0})),skill:{...definition('sword',0).skill,damage:48,range:185,stamina:0}};
export const WEAPONS:Record<WeaponId,WeaponDefinition>=Object.fromEntries([legacy,...WEAPON_LIST].map(w=>[w.id,w])) as Record<WeaponId,WeaponDefinition>;
export function getWeapon(id:WeaponId|null):WeaponDefinition|null{return id&&Object.hasOwn(WEAPONS,id)?WEAPONS[id]:null;}

