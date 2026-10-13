import {writeFileSync} from 'node:fs';
import {ATLAS_REGIONS,ATLAS_ROUTES,atlasRegion} from '../shared/world-atlas.js';
const lines=[
'# Narulem — Bíblia do mundo · Beta 0.3','',
'O Silêncio desfez as grandes rotas. O vale conserva os caminhos curtos; Elyra guarda, nas raízes, a memória das primeiras estradas. A progressão futura segue os vestígios desse mundo interrompido, da floresta úmida às ilhas, às forjas e às camadas profundas. Os nomes, povos, silhuetas, geografia e motivos gráficos foram criados para Narulem.','',
'## O que existe nesta build','',
'São duas macro-regiões jogáveis: Vale de Narulem (cinco áreas da Beta 0.2) e Bosque de Elyra (uma nova área de 3.600 unidades, nove plataformas e duas conexões). As dez outras macro-regiões são planejamento. Seus bosses, dungeons, recursos e NPCs ainda não existem jogavelmente. Etapas representam intenção de dificuldade, não um sistema de níveis implementado.','',
'O atlas abre com M ou pelo botão de mapa. Há seleção por teclado/toque, aproximação, detalhes regionais e mapa local. Posição, descobertas e progresso são dados do servidor. O mapa não permite teleporte. O segredo de Elyra só é marcado após a descoberta.','',
'## Geografia e progressão','',
'O Vale ocupa a bacia central. Elyra protege suas nascentes ao norte; as Escarpas se levantam a oeste, o Pântano recebe os rios do sul e Solvar começa além da sombra de chuva. A Cordilheira Celeste delimita o norte. O Mar das Ilhas Partidas liga o litoral às ruínas orientais de Asterion. Terras Quebradas e Noctel revelam as falhas que descem às Camadas Profundas. A região secreta é um horizonte narrativo, sem acesso nesta beta.','',
'As rotas marinhas e subterrâneas do atlas são conceituais. Na build, caminhos reais usam os portais em shared/world.ts. Elyra conecta Bosque do Orvalho e Ruínas de Aural, formando uma volta explorável.','',
'## Conexões planejadas','',
...ATLAS_ROUTES.map(r=>`- ${atlasRegion(r.from).name} ↔ ${atlasRegion(r.to).name}: ${r.name} (${r.kind==='sea'?'mar':r.kind==='depth'?'subsolo':'trilha'}; ${r.playable?'conexão jogável':'futura'}).`),'',
...ATLAS_REGIONS.flatMap((r,i)=>[
`## ${i+1}. ${r.name}`,'',`**Estado:** ${r.playable?'macro-região jogável':'planejamento futuro'}. **Progressão:** ${r.progression}`,'',r.lore,'',
`- Bioma: ${r.biome}`,`- Clima: ${r.climate}`,`- Paleta: ${r.palette.join(' · ')}`,`- Atmosfera: ${r.atmosphere}`,`- Inimigos: ${r.enemies.join('; ')}`,`- Recursos: ${r.resources.join('; ')}`,`- Armas e tecnologias: ${r.weapons}`,`- NPCs: ${r.npcs.join('; ')}`,`- Dungeons e lugares: ${r.dungeons.join('; ')}`,`- Boss ou encontro: ${r.boss}`,`- Segredo ou rumor: ${r.secret}`,`- Evento natural: ${r.event}`,'']),
'## Jornada implementada em Elyra','',
'Flora oferece Memória das Raízes. O viajante desperta três totens, incluindo um na copa, coleta a Flor de Névoa sob chuva ou neblina e liberta o Ancião Florescente. O retorno à guardiã encerra a quest e concede 60 moedas, Madeira Âmbar, Pétalas de Névoa e Semente do Ancião. O segredo elevado concede o Amuleto do Primeiro Orvalho, um colecionável sem bônus de combate. Galhos de Madeira Âmbar e Flor de Névoa podem ser coletados novamente após 30 segundos por personagem. Recompensas únicas sem espaço ficam pendentes para entrega, sem repetição.','',
'## Eventos: implementação e preparação','',
'Implementados: céu aberto, chuva, névoa e vento, em ciclos regionais de 60 segundos. O servidor publica tipo, semente, início e fim; clientes desenham efeitos limitados. A flora de Elyra consulta esse mesmo clima no servidor. Caverna e santuário mantêm céu aberto/ambiente estável; chuvas exteriores não atravessam o teto. O laboratório local pode forçar o clima por dois minutos.','',
'Projetados, sem mecânica nesta versão: eclipses nas Terras Quebradas, meteoros na Cordilheira, tremores nas Escarpas, migração de criaturas no pântano e marés que expõem dungeons nas ilhas. Eventos futuros deverão ter uma definição compartilhada, calendário autoritativo, escopo regional e recompensas persistidas com chave única.','',
'## Contratos para expansão','',
'shared/world-atlas.ts contém a intenção geográfica; shared/world.ts contém terreno/portais reais. Adicionar uma região ao atlas não concede acesso. PlayerState.discoveredRegions e elyraQuest migram de forma aditiva; a quest original, armas, inventário, segredo e boss do vale continuam preservados. EnvironmentService e ElyraService isolam novas regras do renderer. Simulação continua central, a 30 Hz.',''
];
writeFileSync('docs/WORLD-BIBLE.md',lines.join('\n'));
console.log('World bible generated from all twelve atlas definitions.');
