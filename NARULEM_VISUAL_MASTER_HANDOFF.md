# NARULEM_VISUAL_MASTER_HANDOFF

**Memória central para a direção artística de Claude Code.** Consolidado em 03/12/2026, America/Sao_Paulo, por Codex, a pedido do usuário. Base remota examinada: `theuzimn/NARULEM@3e23c62e9de29d31ff179f5f685b48582d5f1c1d`. Atualizações locais posteriores do Claude são identificadas separadamente. Este documento transfere conhecimento; não aprova arte, não inicia outra missão e não altera animações.

## Leitura inicial: decisões que não podem se perder

1. **Claude Code dirige toda a arte e apresentação. Codex responde pela engenharia e integração técnica.** A divisão antiga “Sol lógica / Codex visual” é histórica e foi substituída pelo usuário. Preservar a autoria e os sistemas anteriores.
2. **100% operacional / 30 gates é o resultado da campanha de pesquisa e validação.** Não é “jogo pronto”, não é aprovação estética nem catálogo completo. O relógio do Lab foi corrigido pelo Sol e revalidado; não reabrir seu bug como se ainda estivesse ativo.
3. **Foundation02 foi rejeitada esteticamente**, embora os testes técnicos registrados tenham passado. Corpo humano facetado completo é a direção; não chibi, caixas/cilindros desconectados ou ombros deslocados para uma câmera.
4. **Blockout03 v15, com rig experimental, já foi comunicado como candidato local de Claude**, segundo mensagens e README consultados nesta retomada; aguarda aprovação. A main histórica ainda não contém essa entrega. Não apagar nem refazer esse trabalho.
5. Corrida v2 foi recusada por aparência feral; v3 e v4 são candidatas humanas/atléticas, sem aprovação final. A v4 não converteu automaticamente partidas, paradas, viradas, salto e dash.
6. Proxy04 recebeu aceitação da direção espacial para continuar; Proxy05 ainda tinha falta de peso e velocidade ativa. Proxy05c é brief preservado, sem autorização automática de execução.
7. Corpo/arma/mãos/cabo devem respeitar volumes físicos em 3D. **Clearance de autoria não é hitbox de gameplay.** Pixelização, roupas, VFX e câmera não podem esconder interpenetração ou defeito anatômico.
8. As nove famílias dos proxies diferem das dez categorias do catálogo. Arte experimental não cria arma, schema ou mecânica de gameplay.
9. PR6/floresta e PR7/casa continuam drafts abertos. A Casa do Vale tem aprovação de estilo/loop como referência para um possível jogo de terror separado; isso não é merge, lançamento ou aprovação do herói genérico.
10. Preservar fontes originais, anexos únicos e temporários com limpeza bloqueada. Não repetir engenharia reversa para começar a produzir. Nenhum código ou asset proprietário acompanha esta transferência.

## Como navegar e conferir

Este arquivo contém a memória consolidada; os documentos vinculados conservam medições, capturas, scripts e detalhes. Leia integralmente na assunção e depois consulte por seção.

- Histórico visual e preferências; linha do tempo dos corpos e locomoção.
- Fundação anatômica/rigs, NPC modular e evolução Proxy01–05c.
- Referências recebidas, vídeos/amostragem e lacunas de anexos.
- Pipeline/atlas/pivôs/resoluções/catálogo, Animation Lab e apresentação do mundo.
- Catálogo REA/HashLink02–22, cadeias causais e limites de cada conclusão.
- Study23 e Validation24: evidências finais, testes e pendências reais.
- Coordenação, checklist de entrega, backlog e inventário verificável de fontes.

O [manifesto de proveniência](docs/handoffs/VISUAL_MASTER_HANDOFF_SOURCES_2026_12_03.json) registra os documentos lidos, blobs inventariados, base, conversas acessíveis e fontes locais. “Inventariado” significa presença/metadados, não leitura de toda a fonte, abertura de Blender ou inspeção de pixels.

## Responsabilidades e regra de convivência

| Responsável | Escopo |
|---|---|
| **Claude Code** | Design gráfico/identidade; sprites/pixel art; animação de personagens, inimigos, chefes, armas e combate; cenários/biomas; UI/HUD/experiência visual; VFX/partículas/luz; câmera/cinemática; fluidez/polimento; Blender, Animation Lab e ferramentas artísticas |
| **Codex** | Arquitetura; gameplay/combate lógico; servidor/multiplayer; banco/persistência; IA; economia/progressão; otimização/segurança/testes; contratos e integração técnica dos materiais |
| **Usuário** | Direção de produto, prioridades, autorização de missão e aprovação estética |
| **Sol/Jules históricos** | Autoria das implementações e QA anteriores preservada; nenhuma nova missão disparada por esta redistribuição |

Animation Lab e código de apresentação têm fronteiras mistas. Claude pode dirigir sua interface e funções artísticas; precisão de relógio, loaders, contratos, autoridade e integração são coordenados com Codex. Antes de dois agentes tocarem no mesmo caminho, combinar owner único, base, branch, mudança e integrador. Não compartilhar um arquivo em escrita simultânea.

[AGENTS](AGENTS.md), [lanes](docs/CHAT_LANES.md), [concorrência](docs/CONCURRENCY_AND_SYNC.md), [Brain Link](docs/BRAIN_LINK_NARULEM.md) e [D-018](docs/DECISIONS.md) contêm as regras atuais. O protocolo Sol/Codex antigo foi preservado como histórico.

## Atualização mais recente — Blockout03 v15, comunicado durante o fechamento

**Este adendo supera o estado v14 abaixo apenas quanto ao avanço local.** Mensagem real Claude `BL-NARULEM-HERO-BLOCKOUT03-CLAUDE-20261203T062331Z-286d`, lida por Codex, e complemento v15 no README raiz `work/hero-body-blockout03/README.md`. Não existe README separado em v15 no caminho testado. O cabeçalho do README ainda dizia v14; seu complemento e a mensagem registram v15.

Segundo o produtor, a pedido do usuário em seu chat, ombros foram recuados/baixados e braços engrossados cerca de8%. Foi criado `HeroRig_Blockout03`,79ossos/74deformantes, pesos automáticos e0vértices sem peso. Hierarquia inclui5segmentos de coluna,2de pescoço, mandíbula/olhos, clavículas, twists de braço/antebraço/coxa/canela, mãos/metacarpos/falanges, pés/dedos/calcanhar. EixoZ local aponta à frente; rotação+X flexiona à frente e−X o joelho, conforme README.

Fonte informada: `v15/narulem_hero_body_blockout03.blend`, SHA256 `BE0CCA1101A57AD7FEF7A737840409B9985BF4CB0B031486D72378027F42F04E`; receita `build_blockout03_v15.py`; prancha de três poses `teste_poses_esqueleto.png`.

**Problemas reconhecidos pelo produtor:** afundamento de axila com braço alto, vinco escuro atrás do joelho muito flexionado e dedos curvando em bloco, pois a malha ainda é luva. Requer pesos manuais e dedos modelados. Zero vértices sem peso não certifica boa deformação ou clearance.

Rig **não compatível automaticamente** com Foundation01(24),motion/armas(30) ou Foundation02(23). Nomes/eixos precisam de contrato coordenado antes de retarget/export. Codex não abriu/validou a fonte, não repetiu as três poses nem aprovou estética. **Continua candidato local, sem integração ao runtime nem publicação comunicada nesta conferência.** Pedido de criar rig não é aprovação estética presumida.

A etapa de rig experimental foi autorizada no chat do produtor segundo seu relato; portanto o backlog histórico “primeiro não iniciar rig” não deve ser interpretado como se o rig ainda não existisse. Próximo gate continua a revisão corporal/deformação e a autorização pertinente para retarget/exports, sem iniciar trabalho pelo Codex.

## Histórico local v14 — anterior à mensagem v15, distinto da main de outubro

Foram lidas três mensagens reais na caixa CODEX do Brain Link:
- `BL-NARULEM-VISUAL-HANDOFF-CLAUDE-20261203T025111Z-d68e`: Claude confirma nova divisão, informa recuperação contextual própria e preservação da reserva documental do Codex.
- `BL-NARULEM-HERO-BLOCKOUT03-CLAUDE-20261203T034352Z-d612`: comunica autorização recebida em outro chat e candidato masculino estático em quatro vistas, sem usar anatomia Foundation02.
- `BL-NARULEM-HERO-BLOCKOUT03-CLAUDE-20261203T035729Z-c58d`: informa v14 ajustada à referência, ainda candidata.

Local atual: `C:/Users/mathe/Documents/ChatGPT/Narulem/work/hero-body-blockout03/`. O README do produtor foi lido; este Codex **não abriu o .blend, não mediu a malha nem aprovou as imagens**. Segundo esse registro:
- Blender 5.2.3, fonte `v14/narulem_hero_body_blockout03.blend`; SHA256 informado `C50959E0BBE138BBDFB0D14FEF658E12AE2A877AB3A72044E2D698FDEA577813`.
- Receita `build_blockout03_v14.py`; medidas por linha em `reference/silhouette.json`; referência `reference/narulem_body_reference_exact.png`.
- Prancha `v14/blockout03_sheet.png`, quatro vistas e `v14/comparacao_referencia.png`.
- Resultado reportado: altura1,833m/largura0,663m incluindo mãos/profundidade0,287m, cerca de6300 triângulos. Escala de referência940px=1,84m.
- Limites informados: desenho de costas cerca de6% maior que frente; abaixo da canela lateral encoberto pela interface; cabeça sem olhos/boca/cabelo; dedos fundidos; facetas aproximadas; vinco residual frontal no quadril.
- O README relata v01–v09 como abordagem inicial e v10–v14 ajustadas à silhueta. Os detalhes da autorização e feedback pertencem ao chat do produtor; esta transferência não inventa acesso integral àquela conversa.
- **Sem rig, textura, animações/sprites, runtime, commit ou push informado. Aprovação estética pendente.** Qualquer publicação desses arquivos deve ser coordenada com Claude; não foram incluídos por Codex neste commit.

O arquivo local `CLAUDE_VISUAL_CONTEXT.md` foi preservado. Sua consulta parcial forneceu contexto operacional adicional: Claude relata Git de terminal restaurado e clone parcial próprio. Isso não transforma a pasta incompleta deste Codex em checkout íntegro nem constitui novo teste de autenticação por Codex. O master corrige suas lacunas sobre famílias e distingue ZIPs históricos de localização atual.

Resposta de coordenação Codex já entregue: `BL-NARULEM-VISUAL-HANDOFF-CODEX-20261203T062312Z-f969`. Ela confirma papéis e preservação do work. **A confirmação anterior do Claude não é prova de leitura deste master final.** O HANDOVER final solicita leitura integral e resposta explícita.

## Método de recuperação e limites do histórico

A pedido expresso do usuário, foi feito levantamento abrangente excepcional: documentos canônicos, relatórios, tasks arquivadas/pending pertinentes, árvore de assets/fontes, manifests, código técnico do Lab, commits citados e PRs6/7. Três auditorias documentais independentes cobriram história visual, pipeline e pesquisa; Codex reuniu/revisou os textos. Não houve rerender, nova execução de testes, download de binários do jogo ou modificação artística.

Conversas consultadas:
- **NARULEM DESIGN**, ID `01a10a1b-47ee-7cb0-abe6-2c06339e595a`: contexto presente e registros locais acessíveis.
- **NARULEM PROGRAM**, ID `01a0f48d-aba7-7e90-8ba6-af20824720f0`: páginas acessíveis de pedidos/resultados Beta, além do registro local.
- **Proposta de espada comum**, ID `8d84ca7b-1c48-832f-b54d-c5a18a3ef6c7`: cinco turns expostos pela ferramenta, não todo o histórico.
- **Criar site pelo Codex**, ID `97fed92d-7348-832e-a363-faaef90ee948`: cinco turns recentes mais dois anteriores; a API encerrou paginação em19/10 apesar de criação em30/09. Não foi possível recuperar por ela todas as conversas de arte anteriores.

Dois rollouts locais foram lidos em streaming, filtrando mensagens de usuário e finais de assistente quando identificadas pelo formato. O extrato tem156 registros de mensagens, não156 aprovações, anexos ou conversas completas. Os arquivos originais permaneceram intactos; não foram copiados ao GitHub. O manifesto registra tamanho/hash dos snapshots de leitura. O arquivo vivo desta conversa pode crescer depois do snapshot; um hash posterior diferente não comprova alteração do passado.

Limites explícitos: histórico de nuvem parcial, anexos não recuperados integralmente, textos colados antigos nem sempre acessíveis, .blend/PNGs inventariados sem nova inspeção nesta transferência, referências públicas consultadas historicamente (sem alegar nova visita), disponibilidade atual de mídias privadas não comprovada. Afirmações de outros assistentes são relatos, não decisões do usuário. Propostas de economia/NPC/IA de chats posteriores não foram promovidas a implementação visual.

## Contexto do jogo que limita a apresentação

NARULEM é Action MMORPG2D/pixel browser-first, mundo persistente e servidor autoritativo. O código importado é Beta0.4.0, TypeScript/Phaser3.90/Vite7, Node24+, ws8 e SQLite nativo. A menção antiga Colyseus é visão anterior, superada pelo snapshot real. A autoria3D entrega sprites2D; não troca a arquitetura do runtime.

O histórico PROGRAM registra evolução de29testes/Beta0.1 para45/Beta0.2,63/Beta0.3 e80/Beta0.4; são resultados daquela época, não suíte repetida nesta transferência. Beta0.4 mantinha51faixas e personagem procedural, enquanto as candidatas Blender vieram depois. Capturas Canvas/software e mobile emulado não certificavam GPU/dispositivo físico.

Vale e Elyra têm conteúdo implementado no snapshot; mapa estrutural de12macro-regiões não equivale a12regiões jogáveis. Mundos/bosses/quests precisam manter leitura, descoberta e identidade original; não eliminar pistas no gráfico Baixo. Servidor continua decidindo dano, hits, stamina, cooldowns, drops, inventário, quests, estados e progressão. Animação ilustra o estado/ação aceito; não se torna fonte dessas regras.

---

## Histórico visual, decisões do usuário e estado de aprovação

Esta seção foi consolidada por leitura documental em 03/12/2026, usando o snapshot remoto `3e23c62e9de29d31ff179f5f685b48582d5f1c1d` de `theuzimn/NARULEM`. Os números de render, testes e inspeções abaixo são **resultados históricos registrados nas fontes**, não testes executados novamente nesta transferência. Não houve nova autoria, renderização, análise de binário ou aprovação estética pelo levantamento documental.

**Adendo de estado atual:** o histórico abaixo descreve a main fixada, não congela o trabalho simultâneo. O agente principal recebeu pelo Brain Link em 03/12 a informação de que Claude iniciou Hero Body Blockout 03 em outra autorização, com candidato local v14 em `work/hero-body-blockout03/README.md`, ainda sem rig/textura/sprites/commit e com aprovação pendente. Consulte o adendo de coordenação atual do handoff central; as menções abaixo a blockout pendente dizem respeito ao snapshot histórico, não negam essa nova atividade.

Foram consultados os relatórios, tarefas arquivadas, decisões e handoffs indicados nas referências. Também foram cotejadas mensagens explícitas do usuário recuperadas dos históricos locais NARULEM DESIGN/PROGRAM, disponibilizadas em staging como `accessible-chat-messages.json` pelo agente principal. Não foi lido o conteúdo de todos os anexos antigos nem de todas as conversas da nuvem. Os handoffs de 19/10 são reconstruções documentais de continuidade, não exportações literais completas de chats.

### Como interpretar o estado dos materiais

- **Preferência explícita do usuário:** direção que deve orientar a próxima autoria, ainda que a implementação existente não a satisfaça.
- **Fato técnico documentado:** resultado de teste ou propriedade do material delimitado pela versão e pelo método. Não equivale a aprovação estética nem prova universal.
- **Aprovação de princípio/etapa:** permite usar uma direção como base para continuar; não promove automaticamente todos os clips, malhas ou famílias para arte final.
- **Candidato/POLISH/BLOCKOUT:** existe para revisão e pode ter passado nos testes, mas não foi aprovado como arte final.
- **Rejeitado:** feedback posterior identificou defeito impeditivo. Um cabeçalho antigo de “DONE” ou “POLISH” não apaga essa rejeição.
- **Proposta/planejado:** está no backlog ou no texto de uma missão, sem evidência de implementação.
- **Limitação:** não houve acesso, teste ou cobertura suficiente. Deve permanecer identificada.

Há dois erros históricos especialmente perigosos para a transferência: confundir a validação geométrica da Foundation 02 com a aceitação de seu corpo pelo usuário; e confundir o funcionamento técnico do Animation Lab ou os 100% operacionais da campanha com aprovação estética de animações.

### Preferências permanentes e limites autorais

**Corpo e identidade.** O protagonista deve parecer humano, atlético, heroico e elegante, com proporções completas. Não é chibi, não deve ter cabeça ampliada por conveniência de sprite e não deve parecer montado de cilindros, bolas ou blocos retangulares. A expressão “quadrado, mas não quadrado” significa anatomia simplificada por planos/facetas, volumes conectados e transições elegantes; não uma caixa torácica literalmente cúbica nem uma malha tão suavizada que perca os planos. O usuário deseja masculino e feminino na mesma linguagem, com características femininas apropriadas na segunda base, preservando função e estrutura humana.

A identidade histórica do viajante é rosto humano, cabelo castanho assimétrico, casaco petróleo, couro, lenço areia, luvas/bandagens, cinto/bolsa e botas. Essas peças são orientação de identidade; a revisão da anatomia deve ocorrer em base neutra, sem roupa final para esconder defeitos. A escala aparente no jogo deve ser ajustada por câmera/render/sprite, mantendo um corpo 3D humano completo.

**Corrida.** O pedido explícito de 05/10 rejeitou cabeça projetada muito à frente, costas excessivamente curvadas, braços recolhidos como patas e corrida agachada/bestial. A intensidade precisa vir de passada, apoio, propulsão e participação do corpo inteiro. Quadril alto, inclinação moderada, cabeça sustentada pelo tronco, braços reconhecíveis como braços humanos e mecânica elegante são restrições contínuas. Uma pose comprimida transitória não autoriza uma corrida permanentemente feral.

**Arma e corpo.** A arma e o personagem formam uma performance. Pés, joelhos, pelve, tronco, ombros, braços e mãos conduzem sua trajetória. A arma não deve orbitar uma mão quase fixa; mexer cotovelo sem deslocar mãos não resolve falta de alcance. Hand travel precisa existir no espaço e também em relação ao peito, não ser fabricado apenas por translação do corpo inteiro.

**Peso.** Peso não significa reduzir globalmente FPS ou tornar tudo lento. Requer carga, resistência inicial, aceleração, fase ativa mais rápida, custo de inverter direção, continuação corporal e recuperação que absorve o momento. O usuário descreveu o espadão ruim como “isopor/leque”: corpo e arma sincronizados demais, movimento uniforme, facilidade excessiva para iniciar/parar. A referência da régua metálica flexível significa propagação contida entre segmentos; não corpo de borracha, ragdoll ou mola exagerada.

**Clearance e anatomia.** Cabeça, peito, barriga/pelve, braços, mãos e pernas são volumes físicos de autoria que não podem ser atravessados por arma, cabo, mãos ou outros membros. Corrigir no 3D. Não ocultar erro com pixelização, roupa, oclusão de câmera, blur ou VFX. Esses volumes não são hitboxes/hurtboxes nem física de gameplay. Preservar comprimentos de membros, clavícula/axila legíveis, ligação correta dos braços e silhueta funcional de frente, 3/4, lado e costas.

**Revisão.** Mostrar clips identificados individualmente, em timing autoral real 1×, com pausa, stepping e spritesheet/prancha equivalente. A revisão final continua pixelada, acompanhada de diagnóstico 3D quando necessário. O usuário deve conseguir comparar antes/depois sem baixar grandes pacotes nem procurar qual ataque está em exibição. Revisão em resolução nativa e zoom nearest-neighbor; FPS de captura de vídeo não é contagem de poses autorais.

**Autoria.** Dead Cells, referências esportivas, tutorial de body mechanics e referências de qualidade como Castlevania: Symphony of the Night/Arcane orientam princípios. Não copiar personagem, poses específicas, coreografia, timings exatos, rig, código, sprites, modelos, áudio ou assets de terceiros. Nenhuma observação de referência autoriza criar mecânica de gameplay, nova família canônica, wall jump, chute ou outro estado inexistente.

**Persistência e colaboração.** O usuário autorizou usar o computador para render/programar, mas pediu entregas recuperáveis no GitHub e cuidado com o SSD. Preservar fontes e arquivos únicos, não acumular cópias desnecessárias. Há bloqueios históricos explícitos de limpeza; não contornar nem presumir que os arquivos antigos ainda existem após reinstalação. A divisão antiga Sol/Codex nos documentos é histórica e deve ser lida à luz da nova divisão Claude visual/Codex engenharia.

Fontes: [direção artística](docs/ART_DIRECTION.md), [direção histórica Beta](docs/ART-DIRECTION.md), [articulação corporal](docs/CHARACTER_ARTICULATION_DIRECTION.md), [decisões](docs/DECISIONS.md), [handoff de 19/10](docs/chat-history/2026-10-19-CHAT_HANDOFF.md), [migração de contexto](docs/handoffs/CHAT_MIGRATION_2026_10_19.md).

## Linha do tempo dos corpos e da locomoção

| Material/etapa | O que foi efetivamente produzido/documentado | Motivo e situação de revisão |
|---|---|---|
| Beta 0.3/0.4 procedural | Corpo articulado em TypeScript, rasterização própria e atlas; 41 tracks corporais e dez stances no histórico. Runtime continuou separado das candidatas Blender. | Fundação funcional, visual considerado rígido/blocado; não chamar essa origem de render Blender. |
| Foundation 01, 05/10 | Primeira candidata Blender: 74 meshes, 3.540 vértices, 24 ossos; idle/walk/run de 16 quadros; fonte, renders, atlas e comparação. | Candidata pendente; não substituiu runtime. Rig segmentado e pesos rígidos limitam anatomia/deformação. |
| Motion v2, 05/10 | Nove exports, 154 quadros: run intense, idle, walk, walk start/stop, run start/stop, turn 180 e quick turn. Onze receitas opcionais aéreas/dash WIP não foram renderizadas/exportadas. | Usuário reconheceu intensidade, mas rejeitou aparência animalesca. Não classificar todo Pass 1 como concluído. |
| Heroic Run v3, 05–06/10 | Corrida de 16 quadros a 24 FPS; cabeça/coluna/quadril e braços mais humanos, revisão do rig para 30 ossos. | Resposta à rejeição v2. POLISH/candidata, não aprovação estética final. |
| Athletic Run v4, 12/10 | Novo ciclo original de 16 quadros a 24 FPS, mesma câmera/escala/pivô; contato mais próximo da base, propulsão traseira e retorno do calcanhar. | Usa princípios do estudo visual. Só a corrida foi produzida; não concluir que start/stop/turn/aéreo foram atualizados para v4. |
| NPC Modular 01, 16/10 | Base M/F compartilhada, 25 ossos, 33 módulos, seis personagens de demonstração, oito actions, três clips efetivamente renderizados por NPC. | Piloto POLISH pendente; biblioteca econômica, sem população ou integração de gameplay. |
| Hero Foundation 02, 16/10 | Base masculina/feminina facetada contínua derivada tecnicamente do NPC, 23 ossos, 13 actions de revisão, vistas e poses extremas, pixel 64×80 e 56×70. | Passou em validações técnicas delimitadas, mas **foi rejeitada esteticamente pelo usuário**, conforme handoffs de 19/10. |
| Hero Body Blockout 03 | Direção posterior registrada: novo corpo masculino neutro a partir da referência escolhida, quatro vistas antes de rig/feminino/pixelização. | Pendente na main histórica; nova atividade local de Claude informada pelo Brain Link está no adendo atual, com aprovação ainda pendente. |

### Foundation 01: o que pode ser reaproveitado e o que não é final

Fonte: [Foundation 01](docs/CHARACTER_FOUNDATION_01.md), `art/characters/foundation01/narulem_foundation01.blend`; autoria/export/packing em `tools/character_pipeline/`.

A candidata renderizou 48 quadros, com 16 por ação. Idle a 8 FPS, caminhada a 16 FPS e corrida a 24 FPS. A chave 17 fecha o ciclo e fica fora do export. Render 256×320, vistas 512×640, Cycles CPU com oito samples, câmera ortográfica fixa e escala 2,36. O material usa bandas cel/emission por normais; não atribuir a ele iluminação física sofisticada inexistente.

O pack reduziu para 64×80 por nearest-neighbor, alpha binário de limiar 128, paleta global de 32 cores, sem dithering nem recentralização quadro a quadro. Atlas 1024×240 e pivô (32,76). A consistência de pivô/apoio é importante para as comparações seguintes.

O rig de 24 ossos usa pesos rígidos/segmentos; solução de pernas baked, sem IK completo de artista, dedos individuais, normal maps finais, face/piscar, transições ou biblioteca de armas. A comparação de ciclos por fase não substitui comparação no FPS nativo. O histórico não permite considerar os 51 tracks do runtime convertidos para Blender.

### v2 → v3 → v4: por que foram alteradas

A v2 procurou energia corporal e amplitude. O usuário rejeitou explicitamente a silhueta curvada, cabeça adiantada, quadril baixo e braços recolhidos. Esse feedback é mais importante que “movimento intenso” ou uma validação técnica antiga.

A v3 elevou quadril, abriu peito, reduziu flexão da coluna, reposicionou cabeça e permitiu arco humano dos braços. O braço de trás abre, o cotovelo passa próximo ao quadril e a mão da frente permanece abaixo do ombro; não se deve resolver espaço negativo empurrando permanentemente ambos os cotovelos para os lados. Pequena oposição entre quadril/peito e atraso dos acessórios ajudam a leitura. O resultado não foi obtido acelerando playback.

A revisão técnica do rig v3 separou pesos de tronco inferior/superior e acrescentou resposta de pescoço/cabelo/bolsa. Um problema de roll/uso de `to_track_quat` podia inverter a orientação da face; a correção de eixos e o cuidado de manter quaternions no mesmo hemisfério evitaram interpolação com grande giro. São aprendizados de implementação do rig, não justificativa para alterar a anatomia.

A v4 preservou 16 quadros/24 FPS, câmera e pivô para comparação honesta. Contato mais próximo da base, extensão traseira, recuperação do calcanhar, quadril alto e braços elegantes são a intenção registrada. Ela permaneceu POLISH. O catálogo histórico depois da v4 tem 248 entradas, 234 PLANNED, 14 POLISH e zero APPROVED; esses números não significam 248 animações finalizadas. Antes da v4 eram 247/234/13/0.

Fontes e prévias:

- [revisão v3](docs/HEROIC_RUN_REVIEW.md), `art/characters/motion-v3/narulem_motion_v3.blend`, receitas `motion_v3.py` e `motion_rig.py`, [player v3](client/public/art-review/motion-v3/index.html).
- [revisão v4](docs/ATHLETIC_RUN_REVIEW.md), `art/characters/motion-v4/narulem_motion_v4.blend`, receita `motion_v4.py`, `review_athletic_run.py`, [player v4](client/public/art-review/motion-v4/index.html).
- [revisão anterior de movimento](docs/MOTION_REVIEW.md), [continuidade local de 12/10](docs/LOCAL_CONTINUITY_2026_10_12.md).

### Caminhada, partida, parada, virada, salto e dash

O corpus antigo não se limita à corrida. Os documentos registram idle, caminhada, partida/parada de walk/run, virada de 180°, quick turn, salto/ápice/queda/pouso/pouso forte, dash/dashEnd, hurt/heavy hurt/knockback/death, parry/perfect parry, stances, interações e combate. **Existência de entrada no catálogo, receita WIP ou pose procedural não é evidência de novo clip Blender finalizado.**

A direção original para o próximo polimento é:

- walk mais contido, apoios legíveis e transferência suave;
- start impulsionado pelas pernas; stop absorvendo peso antes de estabilizar;
- turn reorganizando pés, quadril e peito, sem congelar input para aguardar animação;
- salto com preparação visual breve, impulso/extensão, reorganização na subida, forma de ápice, preparação de queda e absorção por pernas/quadril/coluna;
- dash distinto de corrida acelerada e com recuperação coerente;
- acessórios respondendo com atraso e amortecimento, sem chicote exagerado ou interpenetração;
- continuidade com estados reais do jogo: apresentação não cria estados, atrasa input ou determina física.

No material procedural de 03–04/10, foram corrigidos cotovelos excessivamente abertos, pescoço desconectado e braços que não acompanhavam a queda da morte; aéreo/dash antes repetiam poses idênticas. Há registro de ajuste de oclusão do prompt de NPC no Lab, margens em pranchas e dedos sobre o grip. Permaneceram limitações de poucos quadros e mira vertical sem uma biblioteca corporal completa. O estudo posterior Study 23 deve ser consultado para os diagnósticos visuais mais recentes; esta seção não reinventa esses resultados.

## Fundação anatômica: a rejeição da Foundation 02 precisa permanecer explícita

O objetivo da missão Foundation 02 era uma candidata com corpo adulto completo M/F, melhor que Foundation 01, preparada para deformação e futura autoria de ataques; não substituir o runtime. O reaproveitamento de NPC Modular 01 era permitido se ajudasse, **mas a qualidade do herói prevalecia sobre conveniência técnica**.

A entrega documentada tem 2.930 vértices/5.168 polígonos, duas formas, 23 ossos, dois sockets de mãos e 13 actions de revisão. As bases neutras usam malha corporal contínua, pesos refinados, clavículas, forearm twist, corretivo de axila e relaxamento local de articulações, sem subdivisão indiscriminada. Idle e estudo de peso têm 24 quadros a 12 FPS, com chave 25 de fechamento. O estudo de peso é carga/extensão/absorção/retorno com pés plantados; não comprova salto, rolamento ou ataque final.

O pacote documentou 200 renders: 12 vistas, 12 detalhes, 80 poses extremas, 48 quadros de idle e 48 de estudo de peso. A revisão compara Foundation 01, masculino/feminino, quatro vistas, detalhes, poses e duas pixelizações: 64×80 e 56×70, com enquadramento consistente, paleta de 32 cores e alpha binário. A sugestão técnica preferia 64×80 pela legibilidade; a alternativa mais grossa era teste, não mudança oficial de escala.

A validação geométrica teve 122 amostras: nenhuma interseção reprovada entre faces corporais não adjacentes segundo as regras da análise; relação de volume 99,02–104,52%; centroide aproximado dentro da base de apoio com margem mínima 53,94 mm; deriva vertical máxima dos pés 1,919 mm. **Isso não é simulação de massa humana nem prova contínua entre todos os quadros**, e a própria revisão limita o teste.

Mesmo assim, o usuário rejeitou a aparência: ombros/braços pareciam peças circulares/deslocadas, torso/pelve não transmitiam a anatomia desejada e a construção derivada do NPC não correspondia à referência escolhida. O header antigo “POLISH / aprovação estética pendente” da revisão descreve a entrega anterior ao feedback; o estado de continuidade posterior é **REJEITADA ESTETICAMENTE**.

A imagem decisiva é a referência de corpo masculino facetado multivista conhecida nos handoffs como `image(6).png` / `narulem_body_reference_exact.png`, correspondente à intenção mostrada no chat. A disponibilidade dos bytes dessa referência no repositório não foi confirmada por este levantamento. Não substituir silenciosamente por NPC Modular 01, pela prancha de movimento ou por outra imagem semelhante.

A direção de recuperação registrada no snapshot histórico é **Hero Body Blockout 03**: primeiro um corpo masculino neutro original, em frente/3/4/lado/costas, com anatomia e planos aprováveis; parar para avaliação humana antes de rig, feminino, roupa e pixelização massiva. A preferência geral M/F continua válida, mas a sequência proposta de recuperação começa pelo masculino para evitar multiplicar uma base rejeitada. Esta transferência não executa esse blockout; a atividade local simultânea de Claude deve ser acompanhada pelo adendo atual de coordenação.

Fontes: [Foundation 02](docs/HERO_CHARACTER_FOUNDATION_02_REVIEW.md), [compatibilidade do rig](docs/HERO_FOUNDATION_02_RIG_COMPATIBILITY.md), [task original](tasks/archive/2026-10-16-codex-hero-foundation02.md), [rejeição e direção posterior](docs/chat-history/2026-10-19-CHAT_HANDOFF.md), [migração com referência corporal](docs/handoffs/CHAT_MIGRATION_2026_10_19.md).

### Compatibilidade não significa copiar actions entre rigs

Foundation 01 (24 ossos), motion v3/v4/weapon proxy (30), NPC Modular 01 (25) e Foundation 02 (23) não são intercambiáveis apenas porque compartilham nomes. Hierarquia, eixos de repouso, comprimentos e matrizes diferem.

O histórico compara frente +X/lateral Y/up Z do rig antigo com frente −Y/lateral X/up Z da Foundation 02. A transformação semântica global (x,y,z) → (y,−x,z) é só orientação, não retarget completo. Braço/antebraço/mão/coxa/canela mudaram de comprimentos; não esticar membros para fazer uma action antiga “caber”. Os sockets da Foundation 02 são `hero_grip.L` e `hero_grip.R`; grip gauges são ferramentas de autoria, não armas finais.

O corretivo de axila precisa ser considerado na exportação. Um futuro retarget deve preservar pose/rest matrices e validar pés, comprimento, clavícula, mão/cabo, clearance e quatro vistas. Exportar uma fonte manualmente editada não deve executar um builder que apague as alterações artísticas. Nenhum retarget completo do espadão para corpo aprovado foi comprovado.

## NPC Modular 01: reutilização econômica sem transformar o herói em NPC

O piloto documentado tem um corpo compartilhado com formas masculina/feminina, rig de 25 ossos, 11 sockets, nove materiais reutilizados e 33 módulos. A base é humana completa (~1,86 m de altura; cabeça ~0,25 m), facetada, sem chibi. Os módulos incluem três rostos, quatro cabelos, três pelos faciais, duas camisas, quatro peças externas, três inferiores, três calçados e onze acessórios. “Sem peça” é uma opção de combinação, não mais um asset.

Foram montados seis exemplos: Oren/ferreiro, Nália/comerciante, Íria/guarda, Tavo/trabalhador, Sera/viajante e Beren/civil. Esses nomes são rótulos de estudo visual; não provam novos NPCs, quests, IA ou diálogos adicionados ao mundo.

Há oito actions: idle, troca de peso, olhar, gesto, gesto de mão, aceno, inclinação e caminhada. Só idle/gesto/caminhada foram renderizados em todos os seis, produzindo 432 quadros e 18 atlas. Os cinco restantes estão na fonte, sem revisão pixel completa. São 24 quadros por ciclo: idle/gesto a 12 FPS, walk a 24 FPS, chave 25 fora do export. Render 192×256 → 96×128, paleta global com teto 64 cores (61 utilizadas no registro); vistas 384×512.

A validação documenta 2.352 amostras estruturais e 864 de encaixes; um problema de alcance dos pés de ~13 mm foi resolvido baixando pelve 3,5 cm, sem simplesmente relaxar tolerância. Máscaras sob roupas evitam exposição de corpo coberto; não equivalem a prova de self-collision. Não há simulação completa de tecido, dedos nem teste de todas as combinações possíveis.

O status permanece POLISH/piloto, aprovação estética pendente e sem integração de gameplay. A regra para expansão é modularidade: cabeça/cabelo/roupa/acessório/paleta/postura, sem novo rig/mesh/animação por NPC comum. NPC importante pode justificar rosto/roupa exclusivos e um ou dois gestos quando identidade narrativa exigir. Isso é proposta de produção, não conteúdo já criado.

Fonte: `art/characters/npc-modular01/narulem_npc_modular01.blend`; SHA256 histórico `6ddbb4c4e32c40060ce89dc6f2b7ac46d5f6d49c8bd7a524861f2725a9daf680`; commit de entrega `f46acff5377cf9ddb955d456ee2be5619436dd67`. [Revisão](docs/NPC_MODULAR_01_REVIEW.md), [sistema visual](docs/NPC_VISUAL_SYSTEM.md), [task arquivada](tasks/archive/2026-10-16-codex-npc-modular01.md), [prévia](client/public/art-review/npc-modular01/index.html).

## Combate e famílias de armas: evolução dos proxies

O piloto reúne **nove famílias de autoria**, não uma redefinição das dez categorias históricas do arsenal de gameplay. São espada, espadão, adaga, foice, machado, pá, varinha, cajado e manoplas. O quadro tem duas alternativas de espada, mas ambas orientam um único proxy funcional de espada. A lista não autoriza mudar inventário/stats.

As referências orientam silhueta, proporção, alcance, grip e distinção de categoria. Proxies são cinza/neutros, sem texturas finais, minério, raridade, runas, VFX ou som. Não são automaticamente Ferro do Vale, Lunarita, Noctélio, Asterita ou drops finais.

| Família | Gramática autoral exigida |
|---|---|
| Espada | Equilíbrio, fluidez e corpo/lâmina coordenados; rotação de quadril/torso e transferência de peso conforme o golpe. |
| Espadão | Duas mãos, preparação maior, base estável, extensão e hand travel, massa/inércia, follow-through e recuperação comprometidos. |
| Adaga | Alcance curto, postura compacta, aceleração e recuperação rápidas; ainda usa ombro/tronco/passada, não só pulso. |
| Foice | Alavanca longa e grandes arcos acompanhados por braços, tronco e quadril; não órbita em mão fixa. |
| Machado | Cabeça pesada, preparação/descarregamento e impacto concentrado; não espada com outra ponta. |
| Pá | Mecânica utilitária própria e alavanca de cabo; não reciclar espada. |
| Varinha | Gesto pequeno/intencional com torso/ombro; legibilidade sem depender de VFX. |
| Cajado | Uso do bastão inteiro, alcance/alavanca e duas mãos quando aplicável. |
| Manoplas | Pés → quadril → torso → ombro → braço → punho; proxies presos às mãos, sem “soco de braço”. |

Cada família recebeu `stance_idle`, `attack_01`, `attack_02`, `attack_03` e `defend_parry_test`. Pivôs/grips/pontas funcionais incluem `weapon_root`, `grip_primary`, `grip_secondary` quando necessário e `weapon_tip` ou equivalente semântico; para manoplas/cajado, não forçar uma ponta sem sentido. Mudar timing autoral offline não altera janela autoritativa, combo, dano ou stamina. Se uma intenção visual exigir mudança de contrato, tratar junto à engenharia.

### Proxy 01: corpus inicial, não baseline final aprovada

Commit `805279a21ffd05574c2639c21552d322976fbdf9`. Nove fontes em `art/weapons/proxy01/<familia>.blend`, cinco clips por família, 45 clips/720 quadros, 16 quadros por clip. Stance a 8 FPS; ataques/defesas variavam por família: espada 24, espadão 18, adaga 30, foice 20, machado 22, pá 21, varinha 22, cajado 23, manoplas 28 FPS. Esses são parâmetros do estudo, não frame data de gameplay.

Render 288×256 → pixel 144×128, 32 cores e alpha binário; atlas de revisão 2304×640. O formato é da prévia, não substitui automaticamente o contrato 64×80 do herói. Rig motion-v4 de 30 ossos, arma presa ao grip principal e mão de apoio resolvida quando aplicável. Testes históricos de grip, apoios e export passaram, mas não havia detector volumétrico de self-collision. Estado BLOCKOUT e aprovação estética pendente.

### Proxy 02: corpo conduzindo, ainda comprimido

Feedback do usuário: proxies suficientes para continuar, mas arma fazia movimento demais enquanto corpo participava pouco. Prioridade attack_03, sem refazer clips bons indiscriminadamente.

Commit `df815a895e2b3d82e8cf664244828dbd37f2f4b8`. Alterou 22/45 clips: nove attack_03, doze secundários e stance do espadão; preservou curvas de 23 clips, malhas, rig e câmera. Produziu 352 quadros novos e reutilizou os 368 antigos na comparação. Grip máximo registrado 0,244 mm; teste de quadros exportados, sem solver de colisão. POLISH, sem aprovação final.

Problema restante apontado pelo usuário: mãos ainda perto demais do peito; cotovelos/ombros melhoraram, mas alcance e deslocamento de mãos não ficaram convincentes. Isso motivou restringir o próximo passe ao espadão, evitando multiplicar defeito nas nove famílias.

### Proxy 03: hand travel melhor, mas reprovado por interseção

Commit `12d3defbdfd6cec9168bbbf3706accf5a2264100`. Só espadão: stance 24 quadros/12 FPS; attack_01 40/24; attack_02 44/24; attack_03 44/24; defesa 32/24; total 184. A mão passou a percorrer trajetória ampla; medição relativa ao peito evita contar apenas root translation. Extensão de cotovelos ~157–162°, sem esticar os ossos.

O usuário reconheceu melhora de hand travel/duração, mas detectou arma/mãos/braços voltando por faixa frontal estreita, aparentando atravessar barriga/torso, com ataques demasiado semelhantes. O relatório atual marca **rejeição por auto-interseção e repetição espacial**. O arquivo de tarefa arquivada ainda preserva o fechamento anterior “aprovação pendente”; esse fechamento não supera o feedback posterior.

### Proxy 04: clearance e variedade espacial aceitos como base para continuar

Commit `3f0bd3b57191daf5257f3300e2c78841648fcd85`. Só espadão; 196 quadros: stance 24/12 FPS; ataques 44/24, 44/24 e 48/24; defesa 36/24.

Direções deliberadamente diferentes:

- attack_01: arco lateral, usando profundidade/lateralidade e retorno alto por fora;
- attack_02: ascendente oblíquo, iniciando baixo ao lado;
- attack_03: carga alta lateral e descendente diagonal, finalização baixa por fora.

O personagem não foi tratado como uma linha 2D. A arma deve passar ao redor de volumes reais de cabeça/torso/membros, inclusive na recuperação. Os três ataques podem ser revisados separadamente em 1× e stepping, corrigindo a prévia anterior na qual o usuário via sobretudo um único golpe.

A análise usou 21 volumes convexos conservadores, 204 pares e 20 guias Blender ocultas no render. Detector SAT considera normais de faces, cruzamentos de arestas e contenção. Exceções são locais e anatômicas, para junção de articulações ou contato dedo/cabo; não isentam pares inteiros de membros. Mão/lâmina, guarda/antebraço e arma/corpo não recebem licença para atravessar. O offset de grip de 100 mm foi corrigido na região dos dedos/bracelete; distância entre mãos de apoio ~190 mm.

Validação histórica: 1.541 amostras a 1/8 de quadro, 66 amostras locais a 1/64 nos pontos próximos, zero colisões reprovadas; 228 controles adversariais do detector. A tolerância numérica de 0,02 mm não substitui limites anatômicos específicos; a faixa de junção de cotovelo medida foi limitada, não uma tolerância global de atravessamento. Isso é cobertura discreta robusta, **não prova matemática contínua**.

Nuance de aprovação: a missão Proxy 05 registra que o usuário considerou a **fundação e gramática espacial do Proxy 04 suficientemente boas para continuar**. Portanto existe aceitação de direção/etapa. Entretanto ainda apontou massa muito leve e torso pouco articulado: não tratar Proxy 04 como todos os clips aprovados esteticamente ou liberados para runtime/propagação.

### Proxy 05: peso/timing melhorados, porém polimento ainda não aceito

A prancha SVG estava corrompida. Foi substituída pelo PNG válido `docs/references/weapon_proxy05_motion_board.png`, 1448×1086, SHA256 histórico `695a91c238a72e62f03bf75dea0939e1aee787088fac6bd50014cfd367131d76`; desbloqueio no commit `b3e97391935a96c177b083e7f8546877c8018ced`. A inspeção visual da prancha foi registrada antes da autoria. Não voltar ao SVG nem presumir que texto/Base64 equivale a inspeção visual.

Os oito painéis mostram ready stance, backswing/load, rising diagonal slash, heavy lateral sweep, descending finisher, follow-through/recovery, guarded stance e spinning variant. A missão antiga listava um vocabulário maior de possíveis movimentos; isso não significa que o PNG seja spritesheet de dezesseis ações nem que todas tenham sido implementadas. É conceito original de referência, com possíveis imperfeições a não reproduzir.

Commit de entrega `864554ea46c49a274eef2a8b5e5e4e1cd92a9f07`. Fonte incremental `art/weapons/proxy01/greatsword.blend`, SHA256 histórico `f813b12135a757a2e9786fe6a171c7cccde8833961f2ac2fad29960c02f9ef96`.

A revisão trabalhou timing desigual, pelve antecipada, pé dianteiro plantado, calcanhar posterior acompanhando, peito/ombros/cabeça absorvendo, sem novos ossos ou reformulação da malha. As trajetórias próprias do Proxy 04 foram preservadas por remapeamento temporal monotônico; comparação em fases equivalentes manteve desvios espaciais pequenos (~2,2 mm). Stance e defesa ficaram preservadas.

Ataques laterais/ascendentes passaram a 54 quadros/24 FPS (2,25 s cada), descendente a 60/24 (2,5 s); total 228 quadros com stance 24 e defesa 36. Validação: 1.797 amostras a 1/8 e 66 locais a 1/64, zero colisões reprovadas. Os 228 controles do detector pertenciam à validação anterior, não foram indevidamente reivindicados como refeitos. Sem VFX, trilha, shake, blur ou hitstop para encobrir leitura.

A entrega permaneceu POLISH. O feedback seguinte originou Proxy 05c: attack_03 estava aproximadamente “45%” do objetivo segundo percepção do usuário — **estimativa estética subjetiva, não pontuação técnica da campanha**. A preparação melhorou, mas fase ativa ainda lenta; attack_01/02 continuavam flutuantes/isopor e defesa lenta. Portanto não há evidência de finalização estética do espadão.

### Proxy 05c: brief preservado, execução pendente

A task [weapon-proxy05c.md](tasks/pending/weapon-proxy05c.md) foi preservada quando NPC Modular 01 e depois Foundation 02 receberam prioridade. Seu status histórico READY não é autorização para executá-la automaticamente após este handoff.

A intenção é autoria manual pose-to-pose do espadão, mantendo três direções, grips, hand travel e clearance. Sequência: carga → hold opcional → release → impacto/overshoot → follow-through → recovery. Usar poucas poses ativas fortes e espaçamento maior por quadro, não alongar tudo ou acrescentar interpolação uniforme para “suavizar”. O brief propõe 3–4 poses fortes no trecho ativo como ponto de partida, não dogma que proíbe uma quinta necessária.

O parry deve ser compacto e firme: base estável, espadão como barreira diagonal, mãos centrais mas sem cola no esterno, cotovelos flexionados. Não fazer preparação longa de ataque. O brief aceita 0–2 quadros preparatórios se necessários; pose principal de 3–6 quadros a 24 FPS (~0,125–0,25 s), teto de 12 (~0,5 s). São propostas visuais do piloto, não alteração da janela autoritativa do parry.

A futura revisão deve comparar cada ataque antes/depois em timing nativo, distinguir duração de carga/ativo/recuperação e testar sem VFX. Não propagar às outras famílias até aprovação do piloto. A fonte corporal rejeitada precisa ser resolvida conforme a prioridade vigente antes de retarget massivo.

Fontes das etapas: [Proxy 01](docs/WEAPON_PROXY_01_REVIEW.md), [02](docs/WEAPON_PROXY_02_REVIEW.md), [03](docs/WEAPON_PROXY_03_REVIEW.md), [04](docs/WEAPON_PROXY_04_REVIEW.md), [05](docs/WEAPON_PROXY_05_REVIEW.md), [referência de armas](docs/WEAPON_PROXY_REFERENCE.md), [task 05](tasks/archive/2026-10-15-codex-weapon-proxy05.md).

**Atenção à recuperação histórica:** as revisões 02–05 editaram fontes em `art/weapons/proxy01/`. O nome da pasta não identifica o conteúdo da versão. Para reconstruir antes/depois, usar commits e as galerias preservadas; não chamar o arquivo atual `greatsword.blend` de fonte original Proxy 01.

## Referências visuais: o que foi observado e o que permanece indisponível

### As nove imagens de Dead Cells eram estáticas

A análise de 05/10 abriu os nove PNGs individualmente, verificou formato e chunks: um quadro cada, sem APNG/`acTL`; sete imagens únicas, duas duplicatas byte a byte. Não eram GIFs animados. A captura com campos “150×150” mede de fato 529×339; seu quadriculado está gravado em RGB, não é transparência pronta para asset.

As imagens sustentam observações de silhueta, espaço negativo, contraste entre figura e fundo, separação de quadril/peito, articulações e relação entre modelo 3D e resultado pixel. Não sustentam FPS, timing, atraso de roupa, duração de contato, ciclo completo, solver, pesos ou número de ossos do rig de referência. Duas poses/editor views não podem ser colocadas em sequência para inventar um movimento não recebido.

A direção transferida é: grandes grupos tonais, rosto/mãos/apoios legíveis, membros próximos/distantes separados, pose que funcione sem VFX, assimetria controlada, rig/corpo completos antes da redução e arma influenciando a postura. Não transferir cabeça flamejante, roupa ou cores características de Dead Cells.

Fonte: [REFERENCE_DIRECTION_2026_10_05.md](docs/REFERENCE_DIRECTION_2026_10_05.md). O caminho antigo `art/references/user-2026-10-05/` foi apenas intenção e corrigido no relatório; os arquivos foram preservados historicamente em workspace privado `work/dead-cells-study/static-references/`, fora do runtime. Sua existência no Windows reinstalado não foi verificada nesta transferência.

### Vídeo de gameplay Dead Cells: amostragem, não inspeção integral

Não confundir este arquivo com o tutorial posterior de body mechanics, embora ambos tenham sido chamados `videoplayback.mp4`.

O gameplay foi registrado como 297.198.156 bytes, 640×360, captura 30 FPS, duração 65:12,533 e SHA256 `ad5640fb8b3278a88a4d5f7e8053f4ecb7b7520b5778b615da0c3bd30a74b18a`. O MP4 não estava localizado na retomada de 12/10; o hash veio do índice anterior, não foi recalculado de arquivo ausente.

O estudo usou 13 trechos/356 capturas mais panorama de 196 capturas a cada 20 s: 552 arquivos, 538 instantes distintos, com intervalos selecionados somando 118,4 s de extensão temporal. São amostras espaçadas, **não 118,4 s de vídeo contínuo nem todos os 117.376 quadros**. Cinco trechos a 0,1 s, sete a 0,5 s e um a 1 s. FPS de captura não estabelece quantidade de poses autorais.

Observações úteis e limites:

- 28:58,8–29:01,2: base alta, suspensão/compactação breve, reabertura, travessia/descida e recuperação da postura; principal referência para contraste apoio/voo. Não demonstra ciclo contínuo de corrida nem permite distinguir todas as mecânicas da borda.
- 25:59–26:03: gesto/interação e, após corte, aparente chute em objeto; ensina assimetria/contrapeso, não autoriza adicionar chute ou unir cenas como um clip.
- 23:18–23:23: adversário pesado reorganiza corpo/arma e retorna à guarda; massa e atitude, não frame data de ataque.
- 31:59–32:02 e 60:17–60:23: combate e VFX ocultam partes importantes; não inferir contato, empunhadura ou hitstun escondidos.
- 02:37–03:10: Coletor diferenciado por escala/postura; criatura não determina anatomia da corrida humana.
- Trecho nomeado historicamente “late-scout-npc” não comprova que a figura seja NPC. Distinguir nome da pasta de identificação verificável.
- Câmera, cortes e zoom editorial impedem converter deslocamento em pixels em velocidade física ou comprimento real de passada.

Próximas observações finas requerem fonte contínua autorizada: várias passadas sem corte, golpe com carga e recuperação completas, pouso/virada completos e idle/gesto sem zoom/diálogo. O estudo foi usado para reimaginar v4, sem copiar a coreografia. Fonte: [REFERENCE_VIDEO_STUDY.md](docs/REFERENCE_VIDEO_STUDY.md).

### Sete referências esportivas: princípios, não arquivos do jogo

[Estudo de 15/10](docs/MOTION_REFERENCE_STUDY_2026_10_15.md) documenta vídeos privados de baseball, golfe e tênis. Os MP4s e seus frames não foram versionados; somente conclusões/timestamps. Não afirmar disponibilidade atual desses bytes.

- Ref A: baseball lateral, ~32,57 s; janela prioritária 19,30–25,80 s. Carga para trás, apoio dianteiro antes da aceleração, pelve abrindo antes de peito/mãos, pivô traseiro e continuação.
- Refs B/C: compilações de golfe (~480 s e ~631,03 s), úteis para variedade/checagem; cortes limitam tracking contínuo.
- Ref D: golfe com dois ângulos sincronizados, ~55,22 s, 520×360; janela 20,61–42,13 s. Separação pelve/peito, implemento atrasado, grande arco e base reorganizada no finish.
- Refs E/F: tênis amplo (~169,60 s) e traseiro/3/4 (~415,30 s); footwork, apoio e recuperação, com detalhe de punho limitado pela distância.
- Ref G: tênis oblíquo próximo, ~550,52 s; ciclo 156–164 s. Corpo prepara antes do braço, braço livre contrabalança, segmentos têm fases distintas e retorno inclui ajuste da base.

Prioridade para o espadão foi A/D/G. Transferir sequência/defasagem, não fazer o espadão agir como taco ou raquete leves. Cadeia aproximada: base/pés → joelhos → pelve → peito → clavículas → braços → antebraços → mãos → implemento. Não é ordem rígida de acionamento de cada osso, e sim relação observável entre apoio, aceleração e absorção.

O documento cita trabalhos biomecânicos como apoio: Welch 1995 PMID 8580946; Punchihewa 2020/21 PMID 33419341/33922919; Bourgain 2022 PMID 35736831; Reid 2013 PMID 24149800. Essas referências foram registradas no estudo; esta transferência não as reavaliou nem transforma suas medidas em parâmetros obrigatórios de NARULEM.

A proposta de tracking normalizado por altura/fases (COG aproximado, pelve, peito, cabeça, ombros/cotovelos/punhos, joelhos/pés, grips/ponta) é **proposta futura**, não mocap/retarget executado. Usar como curvas-alvo e validar anatomia/clearance, nunca copiar performance.

### Tutorial Full Body Action de 16/10

Arquivo diferente do gameplay: 126.904.855 bytes, 640×360, 24 FPS, duração decodificada 3795,812426 s (~63m15s), SHA256 `c3edea8817ca552c440a514dd6c3485b0816341ec53b85bde1be2bfa31779d41`. Transcript SHA256 `4fe8af5de393455763d5055c7eb961b25ad3c3cf1ca57bd53bee4ef9801ce3fa`; texto para por volta de 30 minutos.

O estudo documental inicial dizia que o conector não conseguia publicar o binário. **Esse bloqueio foi resolvido depois** pela lane Git local: commit `a64a886aceb238ccba222dbc2e30e90f58ea9a41`, pointer remoto `a9a9b8810d19fa8920019cdace1e105f0bd537b2`; todos os 126.904.855 bytes do objeto LFS remoto foram lidos e conferidos pelo SHA256 sem criar outra cópia de verificação. A evidência está em `docs/references/motion/full_body_action_shot_2026-10-16.verification.json`; reprodução em `tools/character_pipeline/verify_motion_reference_lfs.py`. Esta transferência cita a verificação histórica, não hidrata novamente o objeto.

A revisão visual registrada cobriu início ao último quadro por 255 amostras a cada 15 s, mais 144 amostras a cada 0,25 s no trecho 62:40–63:15,7; 16 pranchas gerais e nove de detalhe. É cobertura amostrada de toda a duração, não alegação de assistir/escutar todos os ~91 mil quadros. A segunda metade não foi inferida apenas do transcript incompleto.

Princípios extraídos: uma pose deve comunicar uma ideia; rough blocking antes de polimento; posing/timing/staging; apoio e COG organizam movimento; contraste compressão/extensão; spacing diferencia esforço e release; foot plant/push/land/roll/recovery formam cadeia física; espaço negativo e silhueta; câmera não deve salvar pose ruim no gameplay.

**Advertência explícita do usuário:** o tutorial desloca controles dos ombros agressivamente para uma câmera, às vezes contando com roupa/distância. Não copiar isso. Clavículas, axilas e conexão dos braços precisam sobreviver a frente/3/4/lado/costas; não ocultar falha estrutural com roupa/pixelização. A aplicação documentada na Foundation 02 produziu estudo original de peso e poses, não ataques finais nem Proxy 05c. Seus testes técnicos não anulam a rejeição estética posterior.

Fontes: [estudo completo e verificação histórica](docs/MOTION_REFERENCE_STUDY_FULL_BODY_ACTION_2026_10_16.md), [transcript](docs/references/motion/full_body_action_shot_transcript_2026-10-16.txt), [original LFS](docs/references/motion/full_body_action_shot_2026-10-16.mp4).

### Inventário de anexos e lacunas de recuperação

O [inventário de 19/10](docs/handoffs/ATTACHMENT_INVENTORY_2026_10_19.md) tem 157 registros: 33 importados, 56 uploads e 68 gerados, com duplicatas. Isso é índice, não prova de 157 arquivos recuperáveis. A exportação histórica recuperou 84 arquivos físicos, total 451.843.645 bytes, incluindo 61 imagens/GIFs. Os ZIPs foram disponibilizados por download no chat, não publicados no GitHub:

- `NARULEM_CHAT_EXPORT_2026_10_19.zip`, 451.873.535 bytes, SHA256 `188478a24bcb8093f48ade975de5411cfceee90fc4791b7f7c70d3540f2648bb`.
- `NARULEM_CHAT_REFERENCIAS_2026_10_19.zip`, 42.824.828 bytes, SHA256 `4f1ea434decd2c24f71fa4604a2322a1cce9033c00e9bfe9712c1ca1ea4bd34c`.

A referência corporal `image(6).png` aparece com 1.593.841 bytes no inventário. Existem variantes geradas de corpo M/F e conceitos de espada/espadão/foice/manoplas/machado/cajado, além da prancha proxy05. Presença no inventário não identifica automaticamente qual imagem foi aprovada nem recupera seus bytes. Não incluir IDs opacos de anexos como se fossem URLs funcionais, nem afirmar que antigos caminhos `C:/Users/jessi/`, `/mnt/data/` ou `work/` existem na máquina atual `mathe`.

Os textos originais de prompts anexados podem existir apenas em registro de caminho. Não inventar conteúdo inacessível; as decisões reproduzidas neste handoff apoiam-se em mensagens disponíveis e documentos versionados. O chat da nuvem “Proposta de espada comum” foi disponibilizado ao agente principal com somente cinco turnos; isso não prova acesso integral ao chat.

## Cenários, interface e apresentação: direção histórica que Claude deve preservar

A linguagem de mundo registrada é pedra com memória, madeira envelhecida, tecido de viagem, metal pálido e luz âmbar. O Vale usa sinal de losango dividido; Elyra tem entalhes em totens, folhas em leque, raízes claras e resina. Paleta sugerida: verdes minerais, marfim gasto e ouro discreto. São direções artísticas, não obrigação de reproduzir cada detalhe em todos os biomas.

A riqueza visual desejada envolve árvores realmente ligadas ao chão, raízes, vegetação, pedras, ruínas, galhos, água, bandeiras, folhas/fogo/névoa e foreground/parallax sem perder jogador/inimigos. A tarefa SCENERY FOREST01 exigia branch própria, antes/depois, testes e PR sem merge automático. O pedido de INTERIOR HOUSE01 preservou o PR #6 da floresta e explicitamente deixou problema de câmera/gráficos/montanhas para engenharia/Sol. Não reabrir essas áreas por arrasto da missão visual sem coordenação atual.

A casa rústica/casa do Vale inclui móveis, piso, paredes, decoração e demonstração de entrada/saída. A decisão D-016 aprova **estilo e loop de exploração como referência para possível jogo 2D de terror separado**; não equivale a merge do PR #7, lançamento desse jogo ou aprovação de um protagonista genérico como herói final. O material de `codex/interior-house01` deve ser preservado com fontes originais. D-017 prevê usar o herói original 3D → pixel no interior no futuro, após aprovação anatômica e integração técnica adequada. Não integrar a Foundation 02 rejeitada por conveniência.

A UI deve ter identidade de jogo: couro escuro, metal gasto, pergaminho, tipografia local licenciada Cinzel/Alegreya Sans; evitar aparência de formulário HTML genérico. O mapa é cartografia de mundo, não grade de botões. Fontes externas mantêm licença em documentação apropriada. Histórico de revisão incluía alvos de toque ~44 px e ausência de overflow em 390×844; são critérios históricos de acessibilidade/revisão, não prova de todos os layouts atuais.

Iluminação histórica: normais 2.5D aproximadas e recursos seletivos; shafts 2D não são ray tracing. Efeitos/client hitstop não podem parar simulação/rede. Respeitar preferências de shake/flash, leitura em qualidade baixa e limites de hardware. A direção visual não autoriza mudar câmera, gráficos ou contratos em arquivo compartilhado sem coordenação com Codex.

Fontes: [ART-DIRECTION histórico](docs/ART-DIRECTION.md), [ART_DIRECTION](docs/ART_DIRECTION.md), [DECISIONS D-016/D-017](docs/DECISIONS.md), [continuidade Beta](docs/LOCAL_CONTINUITY_2026_10_12.md). Os estados atuais dos PRs e suas capturas são verificados separadamente pelo agente principal; esta seção não afirma merge.

## Backlog visual priorizado por evidência, sem autorizar execução automática

1. **Resolver a anatomia-base do herói antes de multiplicar trabalho.** Recuperar/confirmar a referência escolhida; preparar missão de blockout humano facetado e quatro vistas; aprovação humana antes de rig/feminino/roupa/render massivo. Não tratar a Foundation 02 como corpo aprovado.
2. **Depois da base aprovada, validar articulação de verdade.** Eixos/rest pose, clavícula/axila, torção, extensão, apoio e quatro vistas; retarget sem deformar comprimento. Controles de autoria não mudam contratos do jogo.
3. **Retomar espadão Proxy 05c somente por missão ativa.** Preservar a geometria espacial aceita no 04, corrigir spacing/timing/peso do 05, parry compacto; revisão crua/pixelada, individual e 1×.
4. **Propagar a gramática só após aprovação do piloto.** Cada arma deve manter identidade; não aplicar o mesmo clip com mesh diferente e não voltar a mão fixa/orbita.
5. **Unificar corrida e transições no corpo aprovado.** Preservar v2/v3/v4 como histórico comparativo; v4 não atualizou start/stop/turn/aéreo. Usar os diagnósticos posteriores Study 23 em vez de repetir inspeções já concluídas.
6. **Completar biblioteca planejada de forma rastreável.** Separar PLANNED, recipe-only, fonte existente, renderizado, tecnicamente testado e esteticamente aprovado. Não criar aparência de progresso só pela contagem do catálogo.
7. **NPCs: expandir com controle.** Revisar módulos/presets e cinco actions ainda sem pixel completo; testar combinações relevantes, não prometer cobertura de todas as permutações. Identidade narrativa decide exceções.
8. **Game feel depois da pose funcionar.** Trails, partículas, impacto, luz, shake e som devem reforçar ações originais já legíveis, respeitando acessibilidade e eventos/contratos; não mascarar falhas de massa ou clearance.
9. **Integrar só material aprovado.** Claude entrega fontes/atlas/metadados/licenças/relatório; Codex coordena contratos, performance, testes e runtime. Approval estético não deve ser inferido de merge, teste ou catálogo.
10. **Recuperar lacunas sem apagar o histórico.** Referência corporal exata, vídeos privados/amostras antigos, anexos de prompts e exportações de chats devem ser verificados antes de alegar acesso. Não repetir limpeza bloqueada ou sobrescrever fontes únicas.
11. **Preservar floresta/casa como linhas independentes.** Aprovação de linguagem/loop não é merge; não tocar no PR de outra missão nem resolver montanhas/câmera por fora da divisão atual.
12. **Manter histórico de aprovação com escopo.** Registrar quem aprovou, qual versão/clip/pose e para qual finalidade. “Boa base para continuar” é diferente de “asset final para runtime”.

## Índice de proveniência desta seção

Os links acima são relativos à raiz para integração ao arquivo central. O [manifesto central de fontes](docs/handoffs/VISUAL_MASTER_HANDOFF_SOURCES_2026_12_03.json) registra, para cada documento consultado, caminho e SHA Git do blob no snapshot remoto fixado. Ele não contém código, assets ou dumps proprietários. Os commits mencionados aqui foram extraídos dos registros históricos; a disponibilidade atual de cada objeto/branch deve ser conferida pela lane responsável antes de recuperação ou edição.

Principais fontes de autoridade em conflito temporal:

- [CHAT_HANDOFF 19/10](docs/chat-history/2026-10-19-CHAT_HANDOFF.md) e [CHAT_MIGRATION 19/10](docs/handoffs/CHAT_MIGRATION_2026_10_19.md): rejeição Foundation 02 e próximo gate de corpo.
- [task Proxy 05 arquivada](tasks/archive/2026-10-15-codex-weapon-proxy05.md): aceitação da direção espacial do Proxy 04, mas peso/articulação insuficientes.
- [task Proxy 05c preservada](tasks/pending/weapon-proxy05c.md): feedback de lentidão/isopor/parry e plano manual ainda pendente.
- [DECISIONS](docs/DECISIONS.md): estratégia híbrida de animação, corpo completo/facetado, modularidade e aprovações delimitadas da Casa do Vale.
- [inventário de anexos](docs/handoffs/ATTACHMENT_INVENTORY_2026_10_19.md): existência histórica de registros, não garantia de recuperação atual.

---

## Pipeline, biblioteca de animações e contratos de apresentação

### Base documental e limites desta conferência

Esta seção foi reconciliada com a main no commit **3e23c62e9de29d31ff179f5f685b48582d5f1c1d**. Os arquivos de documentação, manifests e código citados foram consultados pelo GitHub; a árvore confirmou a presença das fontes e exports. Os arquivos Blender e os PNGs aqui inventariados **não foram abertos novamente nesta transferência**. Não houve nova renderização, execução do Lab ou validação visual de cada asset. Resultados de testes abaixo são resultados históricos explicitamente atribuídos a seus relatórios; as conclusões atuais da Validation 24 estão na seção específica deste documento.

É fundamental separar três coisas: o renderer 2D existente, os candidatos artísticos exportados de Blender e os protótipos de cenário ainda em PR. Um arquivo presente, uma auditoria geométrica aprovada ou um status POLISH não constituem aprovação estética. Vários documentos acumulam notas históricas: o cabeçalho de execução mais recente e os relatórios posteriores prevalecem sobre antigos parágrafos “PLANEJADO” ou “ainda não testado”.

### Três caminhos de produção coexistem

| Caminho | Fontes e finalidade | Estado e cautela |
|---|---|---|
| Beta 0.4 procedural 2D | [scripts/art/hero.ts](scripts/art/hero.ts), [characters.ts](scripts/art/characters.ts), [weapons.ts](scripts/art/weapons.ts), [normals.ts](scripts/art/normals.ts), [scripts/generate-assets.ts](scripts/generate-assets.ts), [shared/animation-data.ts](shared/animation-data.ts) | É o sistema histórico do personagem jogável, com poses articuladas em TypeScript. Rodar “npm run assets” regenera esse conjunto; não significa exportar Foundation ou substituir o herói por Blender. |
| Authoring 3D → pixel | [tools/character_pipeline](tools/character_pipeline), [art/characters](art/characters), [art/exports](art/exports), exports em [client/public/assets/characters](client/public/assets/characters) | Blender é ferramenta de autoria offline; o jogo continua 2D pixelado. Fontes Foundation, motion, NPC e armas têm status e rigs próprios. A fonte editável deve continuar preservada. |
| Protótipos de cenário isolados | FOREST01 no PR #6; HOUSE01 no PR #7 | Ambos eram drafts abertos e não integrados no snapshot conferido. Seus relatórios e fontes não devem ser presumidos presentes na main. Não realizar merge ou adoção estética implícita. |

O gerador antigo [build_character.py](tools/character_pipeline/build_character.py), explicado em [CHARACTER_3D_TO_PIXEL.md](docs/CHARACTER_3D_TO_PIXEL.md), é um scaffold separado que converte poses TypeScript em modelo segmentado com pesos rígidos. O texto registra que essa rota antiga não foi executada naquela entrega Beta e não é o mesmo pipeline real da Foundation 01. Seus parâmetros históricos — Blender 4.x/EEVEE, câmera ortográfica 2, grade de oito colunas — não devem substituir automaticamente os parâmetros comprovados da Foundation 01.

### Fontes Blender e revisão preservadas

| Conjunto | Fonte editável | Export/revisão e papel |
|---|---|---|
| Foundation 01 | [narulem_foundation01.blend](art/characters/foundation01/narulem_foundation01.blend) | [art/exports/foundation01](art/exports/foundation01); três loops de base e comparador no Lab. |
| Motion v2 | [narulem_motion_v2.blend](art/characters/motion-v2/narulem_motion_v2.blend) | [art/exports/motion-v2](art/exports/motion-v2); corrida intensa, idle, caminhada, entradas, paradas e viradas; manter a versão recusada como histórico, não como direção atual. |
| Motion v3 | [narulem_motion_v3.blend](art/characters/motion-v3/narulem_motion_v3.blend) | [client/public/art-review/motion-v3](client/public/art-review/motion-v3); corrida heroica intermediária preservada. |
| Motion v4 | [narulem_motion_v4.blend](art/characters/motion-v4/narulem_motion_v4.blend) | [art/exports/motion-v4/manifest.json](art/exports/motion-v4/manifest.json), [galeria v4](client/public/art-review/motion-v4/index.html); candidata atlética atual, POLISH. |
| Hero Foundation 02 | [narulem_hero_foundation02.blend](art/characters/hero-foundation02/narulem_hero_foundation02.blend) | [galeria](client/public/art-review/hero-foundation02/index.html), [manifest](client/public/art-review/hero-foundation02/manifest.json); bases masculina/feminina e poses de stress, sem adoção no runtime. O “approval: pending” técnico não substitui o feedback negativo do usuário sobre a forma corporal. |
| NPC Modular 01 | [narulem_npc_modular01.blend](art/characters/npc-modular01/narulem_npc_modular01.blend) | [galeria](client/public/art-review/npc-modular01/index.html), [manifest](client/public/art-review/npc-modular01/manifest.json); piloto de modularidade, não substituto automático do herói. |
| Espadão Proxy 04/05 | [greatsword.blend](art/weapons/proxy01/greatsword.blend) | Mesma localização de fonte reaproveitada entre iterações; [galeria 04](client/public/art-review/weapon-proxy04/index.html), [galeria 05](client/public/art-review/weapon-proxy05/index.html). Usar commits e manifests para distinguir versões; o nome do diretório “proxy01” não prova que o conteúdo ainda é a versão 01. |

A árvore também contém fontes .blend de axe, dagger, gauntlets, scythe, shovel, staff, sword e wand em [art/weapons/proxy01](art/weapons/proxy01). Essa coleção de nove proxies contando o espadão não coincide integralmente com as dez famílias do catálogo de animação; não normalizar nomes, declarar famílias completas ou criar mapeamentos de gameplay por suposição.

As galerias são arquivos estáticos servidos pelo projeto. Um endereço localhost registrado em relatório exige servidor ativo no computador correspondente; não é hospedagem pública permanente nem demonstra que o serviço ainda está rodando. Portas, PIDs e caminhos de usuários antigos são registros históricos.

### Resolução, câmera, pivô, paleta e temporização

| Conjunto | Medidas/contrato confirmado | Consequência prática |
|---|---|---|
| Beta 0.4 | Célula 64×80; atlas principal 512×4080, oito colunas e 51 linhas; dez atlases de combate 512×720; arma 96×96 com pivô 24,72 | Atlases ficam abaixo do teto histórico de 4096. Normais devem acompanhar dimensões e alfa da imagem albedo. |
| Foundation 01 | Render 256×320 → 64×80 por nearest; câmera ortográfica 2,36; pivô 32,76; atlas 1024×240, 16 colunas e três linhas; paleta global de 32 cores, alfa binário a partir de 128 | Não recentralizar cada pose; preservar câmera, escala e apoio permite comparar e carregar as três linhas corretamente. |
| Foundation 01 — clips | idle 16 quadros @8 FPS; walk 16 @16; run 16 @24; quadro 17 repete o primeiro na autoria, não é exportado | Durações e FPS são da animação autoral, não da taxa de atualização do navegador. Comparar fase normalizada não prova que duas versões tenham a mesma velocidade nativa. |
| Motion v4 | 64×80, pivô 32,76, 16 quadros @24 FPS, loop, 32 cores, status POLISH | É somente o ciclo de corrida; não declarar que as transições, o salto ou o dash já foram refeitos nesta versão. |
| Hero Foundation 02 | Amostra atual 64×80 e alternativa 56×70; dez poses estáticas extremas, bases masculina/feminina | Teste de resolução e deformação não equivale a uma biblioteca animada completa; pixel e roupa não podem ocultar defeito estrutural. |
| NPC Modular 01 | Render 192×256 → 96×128 nearest; paleta limitada a até 64 cores; oito colunas; idle/gesture 24 quadros @12, walk 24 @24 | 6 NPCs ×3 clips ×24 =432 quadros, além de vistas e catálogo modular. Não impor ao herói esse enquadramento de preview. |
| Espadão Proxy 04/05 | Render 288×256 →144×128 nearest, alfa binário e 32 cores; 04: cinco clips/196 quadros; 05: cinco clips/228 quadros | São previews maiores específicos do piloto; não os importar no loader genérico 64×80 sem contrato coordenado. |

A Foundation 01 real foi produzida historicamente com Blender **5.2.2 LTS**, Cycles CPU, oito amostras, sem denoiser, material de quatro faixas de cel shading calculadas por normais de superfície e emissão. Não é prova de iluminação física sofisticada; a escolha favorecia previsibilidade de render. A fonte registrou 74 objetos de malha, 3540 vértices e 24 ossos com pesos rígidos de partes segmentadas. Não tinha pele contínua final, IK de produção, dedos individuais, rig facial, normal map nem cobertura de combos/grips de combate.

O manifesto v4 registra hash SHA-256 da fonte Blender b58209205783985558bcdac3ced26811e9356502679170b462f90463cc2697ba e do atlas 3afb1febcdba3db6a48de4a4a93364cf7f52ed5092a304e4a5a58cc939d901c0. Esses hashes de conteúdo não são o mesmo identificador que o SHA Git do blob. A presença e identidade dos blobs são inventariadas separadamente; isso não substitui abertura visual.

Fontes: [pipeline local](docs/ART_PIPELINE_LOCAL.md), [Foundation 01](docs/CHARACTER_FOUNDATION_01.md), [pipeline vigente](docs/ART_PIPELINE.md), manifests citados.

### Comandos e ferramentas: usar a rota correta

O repositório registra Node ≥24 em [package.json](package.json), Phaser 3.90, Vite 7, TypeScript 5.9, Playwright e Vitest como dependências da aplicação/ferramentas. Essas são versões/faixas declaradas; a versão efetivamente instalada de cada máquina depende do lockfile e da restauração. Blender, Python/Pillow e caminhos absolutos devem ser verificados no ambiente atual antes de executar. Não reutilizar cegamente paths “jessi” do Windows anterior; a documentação de outubro não certifica instalações atuais.

Para Foundation, a receita é [foundation01.py](tools/character_pipeline/foundation01.py), a reexportação é [export_foundation01.py](tools/character_pipeline/export_foundation01.py), e o empacotamento é [pack_foundation01.py](tools/character_pipeline/pack_foundation01.py). A receita recria a cena gerada; **não rodá-la sobre trabalho manual novo esperando preservação automática**. Para preservar alterações de artista, abrir a fonte .blend e usar a rota de exportação apropriada. O documento Foundation fornece:

- Blender em background com a fonte .blend e export_foundation01.py, argumentos “--render --views”.
- Python com “-X utf8 tools/character_pipeline/pack_foundation01.py”.
- “npm run test:art01” e “npm run build” como verificações de integração.

Para motion, preservar [motion_rig.py](tools/character_pipeline/motion_rig.py), [motion_v2.py](tools/character_pipeline/motion_v2.py), [motion_v3.py](tools/character_pipeline/motion_v3.py), [motion_v4.py](tools/character_pipeline/motion_v4.py), [create_motion_v3_source.py](tools/character_pipeline/create_motion_v3_source.py), [export_motion_v2.py](tools/character_pipeline/export_motion_v2.py), [pack_motion_v2.py](tools/character_pipeline/pack_motion_v2.py), [validate_motion_v2.py](tools/character_pipeline/validate_motion_v2.py), [review_heroic_run.py](tools/character_pipeline/review_heroic_run.py) e [review_athletic_run.py](tools/character_pipeline/review_athletic_run.py). Os nomes compartilhados v2 continuam usados em partes do pipeline posterior; conferir seus argumentos e a tarefa antes de regenerar qualquer versão.

Foundation 02 tem receita, packer, inspeção de malha, verificador de browser e verificação remota próprios: [hero_foundation02.py](tools/character_pipeline/hero_foundation02.py), [inspect_hero_foundation02.py](tools/character_pipeline/inspect_hero_foundation02.py), [pack_hero_foundation02.py](tools/character_pipeline/pack_hero_foundation02.py), [check_hero_foundation02.mjs](tools/character_pipeline/check_hero_foundation02.mjs), [verify_hero_foundation02_remote.py](tools/character_pipeline/verify_hero_foundation02_remote.py). NPC Modular segue a mesma separação de gerar, empacotar, auditar e inspecionar, com [npc_modular01.py](tools/character_pipeline/npc_modular01.py), [pack_npc_modular01.py](tools/character_pipeline/pack_npc_modular01.py), [audit_npc_modular01.py](tools/character_pipeline/audit_npc_modular01.py), [check_npc_modular01.mjs](tools/character_pipeline/check_npc_modular01.mjs).

Armas mantêm recipes/packers/checks por versão 01–05. Para clearance, preservar especialmente [weapon_proxy04_clearance.py](tools/character_pipeline/weapon_proxy04_clearance.py), [validate_weapon_proxy04.py](tools/character_pipeline/validate_weapon_proxy04.py), [solve_weapon_proxy04.py](tools/character_pipeline/solve_weapon_proxy04.py), auditorias de source, close passes e geometria de 04 e 05. As poses JSON de 04 e 05 compartilham o mesmo SHA Git no snapshot; isso é um dado de rastreabilidade, não demonstração de igualdade de todas as animações finais, que também dependem de scripts e fonte Blender.

Para o catálogo, usar [sync_animation_catalog.py](tools/character_pipeline/sync_animation_catalog.py): “--check” verifica sincronismo; “--import-motion” importa metadados reais; “--audit-request caminho” auxilia auditoria de cobertura. A [CHARACTER_ANIMATION_BIBLE.md](docs/CHARACTER_ANIMATION_BIBLE.md) é gerada do catálogo, não deve virar uma segunda base de status editada de modo contraditório.

### Catálogo: o que existe e o que está apenas planejado

A leitura do [catálogo fonte](art/animation-library/catalog.json) contabilizou exatamente **248 entradas: 234 PLANNED, 14 POLISH, zero BLOCKOUT e zero APPROVED**. A cópia pública [catalog.json](client/public/assets/characters/animation-library/catalog.json), quando comparada pela árvore, tem o mesmo blob fonte. As 14 entradas com asset são:

| ID exportado | Quadros | FPS autoral | Loop |
|---|---:|---:|---|
| ART_foundation01_idle | 16 | 8 | Sim |
| ART_foundation01_walk | 16 | 16 | Sim |
| ART_foundation01_run | 16 | 24 | Sim |
| ART_run_intense_v2 | 16 | 24 | Sim |
| ART_idle_base_v2 | 24 | 12 | Sim |
| ART_walk_v2 | 20 | 20 | Sim |
| ART_walk_start_v2 | 12 | 20 | Não |
| ART_walk_stop_v2 | 14 | 20 | Não |
| ART_run_start_v2 | 14 | 24 | Não |
| ART_run_stop_v2 | 20 | 24 | Não |
| ART_turn_180_v2 | 18 | 24 | Não |
| ART_quick_turn_v2 | 16 | 24 | Não |
| ART_run_heroic_v3 | 16 | 24 | Sim |
| ART_run_athletic_v4 | 16 | 24 | Sim |

Todos estão POLISH. A corrida v2 continua nesse estado técnico de exportação apesar de sua direção ter sido recusada pelo usuário. O featured atual é ART_run_athletic_v4. Os destinos canônicos genéricos do catálogo e seus candidatos ART_* são distintos; não contar um candidato exportado como implementação final de todos os destinos.

A Bíblia planeja salto separado em antecipação, decolagem, subida e ápice; queda normal/rápida; aterrissagens leve/média/pesada; dash start/dash/end; variações de dano, interação, morte, guardas e armas. O texto deixa aéreo/dash como WIP sem exports. Os dez conectores “transition_*” planejam base→equip, equip→stance, stance→run, run→attack, attack→recovery, recovery→stance, attack→dash, parry→recovery, hurt→idle e land→movement, todos PLANNED no snapshot. Orçamentos de seis quadros @24 FPS nesses conectores não criam permissões de cancelamento de gameplay.

Há dez famílias no catálogo: shortsword, sword, greatsword, katana, scythe, hammer, spear, daggers, pickaxe e shovel. A Bíblia propõe terminar a base corporal e o polimento de locomoção/transições antes de multiplicar ataques. Cada família depende de modelo real de arma para mãos, alcance visual, cabo, massa e trajetória. Clips listados para sprint, fast fall, revive, defesa sustentada, guard break, arremesso, push/pull, buff/comida ou ferramentas condicionais não autorizam implementar sistemas ausentes.

### Estratégia original por família e controles de qualidade

A [ANIMATION_PRODUCTION_STRATEGY.md](docs/ANIMATION_PRODUCTION_STRATEGY.md) estabelece pipeline híbrido. Bases de movimento, idle, hurt, stance e transições podem aproveitar rig, interpolação e bibliotecas reutilizáveis. Ataques no chão e no ar pedem poses-chave intencionais, timing e spacing revisados manualmente; uma curva suave uniforme não deve retirar antecipação, snap ou peso.

Uma família mantém repertório coerente reutilizável entre itens comuns; híbridos são exceções justificadas. O encadeamento proposto é carga corporal, hold curto quando necessário, liberação, poucas poses ativas fortes, impacto/overshoot, follow-through e recuperação. “Três a cinco poses fortes” é orientação inicial de criação, não contrato universal nem exigência de que todo ataque tenha a mesma contagem. Parry deve ser rápido, com preparação pequena, entrada legível e janela de gameplay independente.

A [CHARACTER_ARTICULATION_DIRECTION.md](docs/CHARACTER_ARTICULATION_DIRECTION.md) pede energia que percorra pés, joelhos, quadril, coluna, peito, clavículas/ombros, braços, punhos e arma, com pequenos atrasos, contraposição e retorno amortecido. A analogia com uma lâmina flexível descreve continuidade controlada, não corpo de borracha ou cópia de Fall Guys. O herói deve permanecer humano, articulado e anatomicamente convincente em todas as vistas; não deslocar ombros artificialmente só para favorecer a câmera.

O trabalho deve preservar:

- Grips reais, mãos percorrendo espaço, extensão de braços, participação do quadril, transferência de peso e recuperação do equilíbrio.
- Cabeça, tórax, abdome e membros como volumes de self-collision durante autoria. Cabo, arma, mão e membros não atravessam esses volumes; essas ferramentas não são hitboxes.
- Ataques distinguíveis em lateralidade e profundidade. Resolver interseção no 3D antes de exportar; nem efeito, roupa nem pixel grosso escondem falha.
- Inspeção do clip inteiro a 1x, frame stepping, silhueta sem VFX, vistas auxiliares e fonte 3D. Um único frame bonito ou um teste discreto sem colisão não demonstra todo o movimento contínuo.
- Os testes Proxy 04 registraram 21 volumes e 204 pares com exclusões explícitas de junções articulares; Proxy 05 registra 1797 amostras e 66 close passes revisados. Esses números são evidência histórica delimitada, não certificado geral de ausência de colisão para qualquer pose futura.

### NPCs: modularidade técnica sem perder identidade

O [NPC_VISUAL_SYSTEM.md](docs/NPC_VISUAL_SYSTEM.md) e o manifest do piloto descrevem corpo compartilhado com bases masculina/feminina, 25 ossos, 11 sockets, 33 módulos e seis composições: ferreiro Oren, comerciante Nália, guarda Íria, trabalhador Tavo, viajante Sera e civil Beren. Cabeças, cabelo, barba, roupas, botas, acessórios, paleta e pequenas variações controladas devem criar indivíduos reconhecíveis, não clones.

Os sockets incluem cabeça/cabelo/chapéu, torso, cintura, mãos, costas, laterais e ferramenta. A biblioteca autoral declara idle, shift, look, gesture, hand, wave, bow e walk, mas a galeria exporta três clips por composição: idle, gesture e walk. Não contar todos os nomes da biblioteca como conjuntos completos de export para cada NPC.

O piloto registra pesos, matrizes, escalas, fechamento de ciclos e apoio auditados; também explicita que não oferece prova contínua de auto-colisão de toda roupa. Máscaras internas ocultam corpo coberto por roupa; membros expostos continuam geometria ponderada. Cabelo/roupa usam ossos auxiliares, sem tecido físico nem rig facial. Não houve retarget automático para o player. Herói e NPC podem compartilhar aprendizado técnico sem adotar o mesmo design ou limitar o protagonista à expressividade econômica de civis.

## Animation Lab: funcionamento, controles e limites

### Arquitetura e dados

A cadeia local é seleção de fonte/animação → durações autorais → relógio único de preview → frame solicitado → loader/objeto Phaser → telemetria do frame realmente atribuído. Essa cadeia é ferramenta de revisão, não a autoridade de combate. Os arquivos centrais são [presentation-types.ts](client/src/presentation-types.ts), [animation-library.ts](client/src/animation-library.ts), [lab-clock.ts](client/src/game/lab-clock.ts), [foundation-preview.ts](client/src/game/foundation-preview.ts), [animation-library-preview.ts](client/src/game/animation-library-preview.ts) e a integração local em [WorldScene.ts](client/src/game/WorldScene.ts).

Os três modos são beta4, foundation01 e library. O modo Beta usa atlas/procedimento existente; Foundation compara as três bases; Library carrega apenas candidatos com manifest e textura válidos. Uma entrada PLANNED ou um export ausente deve exibir indisponibilidade explícita, sem usar a sprite antiga como falsa representação do novo clip. O comparador pode alinhar fases entre candidato, Foundation e Beta; isso é uma ferramenta de comparação, não equivalência de velocidade nativa.

Controles tipados: fonte, comparação, animação, arma, stance, direção ±1, reproduzir/pausar, velocidades 0,25/0,5/1/2, passo anterior/seguinte, reiniciar, recarregar Foundation/library, fechar. Há opções de visualizar hit/hurt/grips/pivôs/ponta/trails/normais, ângulo de luz, fundo, clima e preset. Esses overlays de revisão não transferem autoridade de dano ou colisão ao desenho. O Lab salva/restaura apresentação local; seus atores de preview não são novas entidades persistidas do servidor.

### Validações de carregamento

- O catálogo exige version 1, IDs válidos e únicos, frames de 1 a 64, FPS positivo finito até 120 e status reconhecido. Caminhos devem ficar sob /assets/characters/ sem travessia de diretório; PLANNED não pode fingir ter asset pronto.
- O loader Foundation exige células 64×80, 16 colunas, textura 1024×240, três sequências nas linhas correspondentes, startFrame correto, 16 quadros por sequência, FPS finito positivo, loop true, pivô finito e trilhas de 15 juntas com um valor por quadro.
- O loader Library aceita o agrupamento especial Foundation e a forma genérica de atlas com uma linha, largura frames×64 e altura 80. ID/FPS/frames/loop/status devem coincidir com o catálogo; pivô, joints e baseline são validados. O carregamento usa nearest, timeout e erro explícito, com possibilidade de retry.
- O pivô normaliza origin pela dimensão da célula; direção é espelhada uma vez. Não adicionar um segundo flip em grips ou arma que reverta a lateralidade duas vezes.
- As leituras de spriteFrame consultam Image.frame.name e a textura real, conferindo intervalo/startFrame. Não basta ecoar o índice que o relógio pediu.

### Relógio, fases e telemetria

As funções originais do projeto labFrameAt, advanceLabClock e stepLabClock trabalham em durações autorais. Export comum usa 1000/FPS; ataque Beta tem timing variável por fases de três poses de startup, três ativas e duas de recovery. Não apresentar um único FPS inventado para a sequência Beta variável.

O avanço utiliza delta em milissegundos multiplicado pela velocidade escolhida. O antigo corte de delta em 100 ms foi retirado porque descartava tempo. Loop usa módulo da duração total; one-shot segura o último quadro e pausa. Step pausa e posiciona no começo exato do quadro alvo; restart volta ao quadro zero sem impor reprodução automaticamente. Library respeita loop do manifest; a demonstração Beta historicamente cicla mesmo quando a ação de gameplay seria one-shot. Saltar intermediários num frame longo é consequência da apresentação, não autorização para perder ou inventar eventos de combate.

A correção de fronteira do Sol foi necessária porque subtrações acumuladas de floats podiam discordar da soma usada pelo step: step no quadro 3 a 30 FPS, elapsed=100 ms, seguido de resume com delta zero voltava indevidamente ao quadro 2; a fronteira de 500 ms a 24 FPS também falhava. [CLOCK_BOUNDARY_FIX](docs/ANIMATION_LAB_CLOCK_BOUNDARY_FIX_2026_10_26.md) registra a mudança para fronteiras cumulativas e tolerância restrita de arredondamento, sem mudar contrato de gameplay. Commits históricos: 1cfc55afc0de2e1ab2c0408bb4bcd75ba06037d9 e testes 57cfd0975852df2ebff8a4018473100968d5f2a1. O “pendente” desse documento é histórico; a evidência posterior da Validation 24 deve determinar G2/G3.

Telemetria separa frame solicitado, frame efetivamente atribuído, elapsed/duration, playing, FPS autoral, FPS observado do renderer, fase e disponibilidade de normals. Índices de contrato são zero-based; a interface mostra contagem humana a partir de um. Atualizar corretamente um objeto Phaser ainda não prova que todos os pixels finais foram apresentados; captura e inspeção complementam o readback.

### QA existente e como não falsificar o alcance dos testes

O [QA01](docs/ANIMATION_LAB_QA01_REPORT.md) registra 25 testes oficiais então existentes, typecheck/lint focal e 108 readbacks de browser: 8 idle +8 attack Beta, 3×16 Foundation, 16 run v4 +16 walk agrupada +12 walk_start v2. Foram exercitados pausa, passo ±1, reinício, velocidades e troca de modos, com Canvas headless, banco em memória e capturas desktop 1440×900/mobile 390×844. Sete imagens foram fisicamente abertas naquela auditoria, e houve inspeção interativa. O teste do browser não injetou por si delta de 250 contra 16 ms; essa comparação vinha do teste puro. Não chamar isso de benchmark universal de tempo real ou de validação WebGL/driver móvel completo.

A fixture é [tests/animation-lab-qa01.ts](tests/animation-lab-qa01.ts), incluindo modo “--review”. O [TIMING](docs/ANIMATION_LAB_TIMING_2026_10_19.md), QA01 e correção de fronteira são marcos diferentes, não estados atuais simultâneos. O erro global de lint citado em QA01 atingia um script ignorado de estudo em test-results; não deve ser generalizado como falha nova do código do relógio.

A retomada deve usar checkout íntegro e isolado, lockfile, dependências instaladas só nesse ambiente, DB em memória/fixtures próprias e testes oficiais atuais. Não executar reset-db ou a aplicação normal contra saves reais para obter uma captura. Não apagar temporários historicamente protegidos nem matar um PID antigo sem verificar sua identidade atual. Nesta transferência não foram repetidos testes; o relatório da Validation 24 é a fonte da execução final efetivamente comprovada.

## Apresentação do mundo, VFX, iluminação e interface

### O que GRAPHICS_SETTINGS descreve como implementado

[GRAPHICS_SETTINGS.md](docs/GRAPHICS_SETTINGS.md) documenta preferências locais, persistidas em narulem:preferences:v4, com migração e fallback de sessão se storage estiver bloqueado. Configuração gráfica não muda dano, clima autoritativo, quests ou simulação. HTML/CSS de interface e resolução interna do mundo têm escalas distintas; mira e coordenadas precisam preservar esse contrato.

| Ajuste | Baixo | Médio | Alto | Ultra |
|---|---:|---:|---:|---:|
| Resolução interna inicial | 75% | 100% | 100% | 125% |
| Limite FPS inicial | 60 | 60 | 60 | 60 |
| Orçamento de partículas | 36 | 72 | 128 | 208 |
| Foliagem/parallax | Não | Sim | Sim | Sim |
| Foreground | Não | Não | Sim | Sim |
| Água/ambiente e iluminação dinâmica | Não | Sim | Sim | Sim |
| Normals em WebGL | Não | Não | Sim | Sim |
| Raios de luz | Não | Suaves | Completos | Completos |

Custom permite resolução interna 50–150%, limites 30/60/120 FPS e partículas 24–256. O limitador de render preserva o delta omitido. Desligar animação ambiental congela detalhes como folhagem, água, fogo, chuva ambiente e idle de NPCs ambientais, sem parar animação de combate. As cues essenciais de gameplay e descoberta não devem desaparecer no preset baixo.

Canvas usa halos estilizados, movimento de copa em passos inteiros e rotas baratas. WebGL habilita Light2D e pool limitado de luzes, com reserva para combate; as normais cobrem herói/armas e nove materiais ambientais. São normais aproximadas de volume amplo, não prova de bake físico. Raios de Elyra são cones 2D segmentados modulados por copa/vento/clima, não ray tracing ou volumetria física. Água é ondulação visual; sombras são contato/altitude, não shadow maps completos. Não anunciar bloom, SSAO ou outras técnicas ausentes.

Partículas compartilham orçamento, com prioridade para ações críticas e pools pequenos separados de indicadores. Métricas de window.__NARULEM_METRICS__ incluem FPS realmente observado, renderer, preset, partículas, estimativa RGBA das texturas; drawCalls nulo não pode ser substituído por contagem de objetos. Heap de JavaScript não é VRAM. Os atlases ainda são pré-carregados mesmo no Baixo: carga sob demanda é proposta futura, não otimização já entregue.

O parâmetro renderer=canvas serve como fallback, com ausência esperada de normals e limitações específicas. Não tomar uma captura Canvas como validação das luzes WebGL. Baixo precisa continuar bonito e legível; “qualidade baixa” não autoriza descolar árvores do chão, alterar escala de montanhas ou eliminar sinais úteis.

### Visão de interface e ambientação: distinguir intenção de entrega

[BETA_0.4_VISION.md](docs/BETA_0.4_VISION.md) é uma visão histórica marcada como planejada, não certificado de execução integral. Descreve entrada Boot→Loading→MainMenu→sincronização→mundo; progresso real de assets separado de conexão, continuar condicionado a save válido, jogar/configurações/controles/créditos e saída quando a plataforma permitir. Também propõe feedback corporal, contato visual de armas, trilhas, vento/rajadas, água, névoa, bandeiras, foliage e composição por camadas. Usar implementações e relatórios específicos para afirmar o que efetivamente funciona.

A direção de UX é apresentar opções úteis ao jogador e resultado visual claro, sem despejar detalhes de implementação nos fluxos. A apresentação deve reagir a eventos e contratos autoritativos existentes; Claude pode cuidar de UI, arte, iluminação, câmera e ferramentas visuais, mas uma mudança de espaço de coordenadas, relógio, eventos, mira, desempenho de simulação ou contrato deve ser combinada com Codex antes de tocar no código compartilhado.

### FOREST01: entrega em revisão, não integrada

**[PR #6](https://github.com/theuzimn/NARULEM/pull/6): OPEN, DRAFT, não merged**, branch codex/scenery-forest01, head **3eaf5e19e2caba4e46167fa4403e78aa724a6343**, conferidos no GitHub nesta transferência. O [relatório nesse commit](https://github.com/theuzimn/NARULEM/blob/3eaf5e19e2caba4e46167fa4403e78aa724a6343/docs/SCENERY_FOREST01_REPORT.md) explica quatro sprites originais: raízes 128×44, samambaias 96×58, pedra com musgo 78×40 e serapilheira 112×16. São 49 instâncias determinísticas: 19 bases, 10 samambaias, cinco pedras e 15 coberturas, só na floresta. RNG separado preservou o posicionamento antigo de árvores; não foi uma alteração de câmera ou preset.

Solo de referência y=540 e bases y=542–544 sobrepõem 2–4 pixels para conexão visual. A colocação usa pivô inferior central, profundidades e escalas específicas, alfa 0/255 e nearest. Fontes no PR: scripts/art/environment.ts, preload em client/src/game/art.ts e placement em client/src/game/landscape.ts.

O relatório registra cinco testes de composição, typecheck/build/lint focal e oito capturas antes/depois em desktop e mobile, Baixo e Alto; CI limpo também foi registrado. **Persistiu um BLOCKER de posição das montanhas entre presets**: escala igual, posição diferente. No desktop, com worldview igual, as camadas scrollFactor 0,12 /0,22 /0,32 tiveram diferenças projetadas aproximadas de (+158,4,+99,73), (+140,4,+88,53) e (+122,4,+77,33) pixels. Interação entre zoom/origem/scrollFactor foi hipótese, não diagnóstico fechado. No mobile houve ainda diferença de arredondamento de worldview de uma unidade, impedindo equivalência estrita naquela amostra.

Historicamente o bloqueio foi encaminhado ao Sol e explicitamente excluído de HOUSE01. Pela nova divisão, a investigação técnica deve ser coordenada com Codex; a arte não deve “compensar” deslocando backgrounds diferentes em cada preset. O PR continua aguardando revisão estética; a existência de CI verde não resolve o bloqueio.

### INTERIOR HOUSE01: demo original isolada em draft

**[PR #7](https://github.com/theuzimn/NARULEM/pull/7): OPEN, DRAFT, não merged**, branch codex/interior-house01, head **8b2fd2a614de1609ff8097768b817ab36f78213f**. O [relatório nesse commit](https://github.com/theuzimn/NARULEM/blob/8b2fd2a614de1609ff8097768b817ab36f78213f/docs/INTERIOR_HOUSE01_REPORT.md) descreve a “Casa do Vale”: corte frontal de casa rústica, vigas, reboco, janela/cortina, piso de tábuas, porta, mesa, cadeira, cama, armário, lanterna, tapete, livros, quadro botânico e ervas, tudo original.

A receita scripts/art/interior-house01.ts gera oito PNGs, 12 frames, total registrado de 19098 bytes, sem assets externos ou novas dependências. Dimensões nativas: sala/exterior 480×272 em dois frames; porta 64×106 em dois; mesa 110×72; cadeira 38×56; cama 106×68; armário 78×100; lâmpada 34×50; proxy de personagem 32×84 em três poses. O manifest de assets contém pivôs, SHA e bytes.

A página client/public/art-review/interior-house01/index.html é demo independente: A/D ou setas movimentam proxy, E alterna entrada/saída dentro da distância de porta, controles touch, reinício e inspector de sete itens. Não entrega sistema de interiores de gameplay, colisão física, saves, mapas instanciados, rede, inventário ou quests. Móveis e proxy são compostos em planos distintos; ausência de colisão na demo não deve ser vendida como navegação pronta.

O Canvas interno mantém 480×272 nos dois modos visuais da demo; High adiciona luz e nove partículas sem mudar geometria/matrizes. Esses modos não alteram os presets do jogo nem corrigem montanhas. O relatório registra testes, typecheck/build/ESLint, Playwright desktop 1360×768/mobile 390×844, seis capturas e falha explícita no teste de PNG de porta ausente. Mobile físico não foi testado. A Foundation 02, o PR #6 e a câmera foram preservados. Aprovação para integração ao NARULEM continua pendente; D-016 já aprovou estilo/loop como referência para possível jogo de terror separado, sem merge ou lançamento.

## Retomada segura pelo responsável visual

1. Ler a decisão corporal e o estado de aprovação antes de reaproveitar rig ou iniciar novos combos. Fonte técnica reutilizável não torna o design atual aprovado.
2. Manter candidatos, versões e modelos existentes; abrir a fonte correta antes de reconstruir por receita. Exportar mantendo câmera, pivô, resolução e manifest compatíveis, ou negociar mudança de contrato.
3. Usar o catálogo como inventário verificável. Atualizar status somente por evidência e aprovação aplicável; não transformar 234 entradas planejadas em trabalho “concluído” por terem nome, FPS e número de quadros.
4. Separar QA estrutural, QA de reprodução, QA visual e decisão estética do usuário. Bugs em relógio, loader, gameplay, eventos ou coordenadas devem ser encaminhados ao responsável de engenharia.
5. Inspecionar personagem sem roupas que mascarem estrutura, ataques sem VFX e em 3D, e versões a 1x com passo a passo. Preservar offsets/grips e distinguir animação de root visual da movimentação autoritativa.
6. Continuar o polimento somente na missão aprovada. Proxy 05c, troca do herói no runtime, merge de PRs de cenário e novas famílias não decorrem automaticamente deste handoff.
7. Coordenar ownership por caminhos concretos no Brain Link antes de alterar arquivos compartilhados. Documento/galeria/art source podem ser da lane Claude; WorldScene, loaders, relógio e shared/ exigem delimitação conjunta quando houver intervenção visual. Não editar simultaneamente o mesmo arquivo em duas lanes.

---

## Transferência da pesquisa REA/HashLink e da validação artística

Esta seção foi consolidada dos 29 documentos de pesquisa listados no inventário de fontes, lidos na árvore GitHub `3e23c62e9de29d31ff179f5f685b48582d5f1c1d`. É transferência documental: nesta missão não foram executados Dead Cells, CrashLink, Blender, testes ou novas prévias. A observação visual e os testes descritos abaixo pertencem às sessões identificadas nos relatórios. A documentação original continua sendo a evidência detalhada, com índices, janelas, guardas e inventários completos.

Os relatórios antigos atribuem regras/servidor ao Sol e apresentação ao Codex. Na divisão de responsabilidades determinada agora pelo usuário, **Claude assume direção/produção visual e ferramentas artísticas; Codex assume engenharia, contratos, testes e integração técnica**. A autoria histórica “Sol” não deve ser apagada nem confundida com a responsabilidade atual.

### Como interpretar os resultados sem perder precisão

- **CONFIRMADO ESTÁTICO:** operações, tipos, escritas e chamadas efetivamente examinados, sob as guardas indicadas. Não significa que ocorreram numa partida.
- **CONDICIONAL:** depende de configuração, receptor concreto, preservação de referências, callbacks e chegada ao ramo.
- **OBSERVADO VISUALMENTE:** pixels realmente vistos na sessão histórica especificada. Um PNG aberto comprova aquela imagem, não playback contínuo ou segurança tridimensional.
- **TESTADO:** comando, ambiente, resultado e artefato de teste registrados. Testes históricos não são testes reexecutados nesta transferência.
- **PROPOSTO:** arquitetura, contrato, teste ou alteração artística ainda não implementados. Não usar estas propostas como APIs existentes.
- **DESCONHECIDO/PARCIAL:** ausência de evidência suficiente. Não transformar nome de variável, comentário, metadado ou contador em comportamento observado.

A campanha terminou com **100% operacional / 30 de 30 gates**, segundo sua régua de seis marcos de pesquisa. O ponto inicial de 40% era estimativa subjetiva. Os 30 critérios seguintes valiam dois pontos cada. Essa conta **não mede qualidade final da arte, cobertura do executável, aprovação do usuário, prontidão de todas as animações ou percentual do jogo pronto**. [Plano oficial](docs/research/ANIMATION_RESEARCH_40_TO_100_PLAN.md), [roteiro e histórico](docs/research/DEAD_CELLS_STUDY_ROADMAP.md).

### Ferramentas, procedência e limites autorais herdados

REA 6.7.0 com Ghidra 12.1.4 funcionou para o carregador nativo. CrashLink 0.0.9 com Python 3.12.14 interpretou o bytecode HLB v5. São coberturas diferentes: o provider x86 não expôs diretamente as rotinas de gameplay encapsuladas no recurso HLB; isso não representava falha geral da integração REA.

O exemplar pesquisado possuía 18.080.256 bytes, SHA-256 `3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`. O HLB incorporado, lido em memória, tinha 17.686.448 bytes, offset 388880, SHA-256 `09a74c75bb083aead0b12c18ecd16eb39fc18412db7e6bde84b3b3fcea644fdc`. Esses identificadores tornam as referências auditáveis; não autorizam redistribuição do exemplar.

A HashLink 06 inicialmente parou por procedência. A declaração do usuário de origem Steam e a comparação histórica entre instalação e cópia resolveram o bloqueio operacional da 06R. Metadados FileVersion/ProductVersion vazios não provaram o rótulo comercial “35.8”; o nome da pasta tampouco o prova. Após reinstalação do Windows, as missões 17–22 reconferiram o hash do arquivo recuperado. Não houve nova autenticação da licença em cada missão.

O parser foi usado com bytecode em RAM, sem inicializar globais nem executar VM/jogo/DLLs; restrições Python negavam escrita/rede/subprocessos. **Isso era uma restrição do processo, não uma sandbox garantida pelo sistema operacional.** O inventário de 37.529 funções, 477 nativas e 25.210 tipos não significa interpretação integral de todos os corpos. A indexação de referências também não equivale a análise semântica completa.

Preservar: nenhum executável, HLB, dump, projeto privado de análise, código, atlas, sprite, frame extraído ou asset proprietário deve entrar no NARULEM. O ganho transferível é princípio geral em palavras próprias, com especificação original. Não copiar poses, coreografias, curvas, coeficientes, timings, nomes de clips ou tabelas privadas. A pesquisa encerrada não é autorização para outra investigação.

### Catálogo crítico das missões, achados e fronteiras

| Missão / fonte | O que efetivamente foi estabelecido | Limite e aplicação autoral |
|---|---|---|
| [Piloto REA](docs/research/REA_DEAD_CELLS_PILOT_2026_10_19.md) e [REA Combat01](docs/research/DEAD_CELLS_REA_COMBAT01_REPORT.md) | REA/Ghidra abriu sessão estática; três rotinas nativas permitiram ligar recurso HLBOOT.DAT com cabeçalho HLB v5 ao carregamento pela VM. Inventário nativo de 265 procedimentos e 328 strings não revelou o fluxo de ataques. | Bloqueio de formato/camada, não “jogo sem animações” nem falha geral do REA. Uso original: separar intenção, autorização, apresentação e confirmação de resultado; propostas não implementadas. |
| [Follow-up de ferramentas](docs/research/DEAD_CELLS_HASHLINK_TOOLING_FOLLOWUP_2026_10_19.md) | Comparou candidatos públicos hlbc, CrashLink e HashLink oficial; registrou necessidade de fixture licenciada e verificação de HLB v5. | Documento anterior à instalação/teste posterior: sua frase “CrashLink não testado” é histórica, superada pela 02. Projetos comunitários de decompilação não fornecem licença para portar código ao NARULEM. |
| [HashLink02](docs/research/DEAD_CELLS_HASHLINK02_REPORT.md) | CrashLink validado em fixture pública MIT e no HLB v5. `Weapon.isPlayingAttackAnim f@1867` compara o grupo do sprite com animId dos registros strikeChain. | Predicado de identidade não prova animação avançando, ataque aceito ou dano. Não usar nome de função como oráculo de playback. |
| [HashLink03](docs/research/DEAD_CELLS_HASHLINK03_REPORT.md) | No recorte de Weapon não apareceu chamador resolvido de 1867. Rastro `dynOnAttackAnim1870 → play1182 → AnimInstance1215`; animId nulo evita o pedido. | Busca limitada e closures não resolvidas não provam função morta. Estabeleceu entrega do identificador, ainda sem seleção completa do golpe ou imagem. |
| [HashLink04](docs/research/DEAD_CELLS_HASHLINK04_REPORT.md) | `AnimManager.setFrame1178` seleciona instância, compara quadro, pode chamar o contrato virtual setFrame e grava lastFrame. | Guardas de destruição/pilha; receptor concreto ainda não resolvido. O slot virtual não é um endereço global de função. |
| [HashLink05](docs/research/DEAD_CELLS_HASHLINK05_REPORT.md) | `_update1210`: parâmetro F64, multiplicadores, acumulador, cursor, sequência de frames e pedido virtual quando necessário. | Não demonstrou unidade/FPS nem chamada 1210→1178. Ambos convergem para contrato equivalente; não inventar uma aresta direta. |
| [HashLink06](docs/research/DEAD_CELLS_HASHLINK06_REPORT.md) | Bloqueio de procedência registrado antes da análise; zero parsing/corpos. | Preservar bloqueio histórico, sem tratá-lo como resultado negativo de pesquisa. |
| [HashLink06R](docs/research/DEAD_CELLS_HASHLINK06R_REPORT.md) | `HSprite.sync1924` chama diretamente 1210; escolhe TMOD ou `RenderContext.elapsedTime × wantedFPS` quando TMOD é NaN, sob guardas. | Ocorrência do fallback em runtime e unidade do tempo não demonstradas. Autorização/procedência resolvidas no âmbito da missão. |
| [HashLink07](docs/research/DEAD_CELLS_HASHLINK07_REPORT.md) | `Game.postUpdate687` encaminha this.tmod a SpriteLib.TMOD após postUpdate da base. | Escrita local não estabelece cadência ou FPS. |
| [HashLink08](docs/research/DEAD_CELLS_HASHLINK08_REPORT.md) | tmod é herdado de libs.Process, não redeclarado em Game. `Process._update620` escreve argumento F64 × speedMod, passando guardas de pausa/destruição. | Compatibilidade de tipo não prova qual instância concreta percorreu o ramo. |
| [HashLink09](docs/research/DEAD_CELLS_HASHLINK09_REPORT.md) | `Process.updateAll617` entrega seu próprio argumento F64 a 620 com objeto Process. | Outro candidato direto foi apenas indexado; produtor/unidades ainda desconhecidos nessa etapa. |
| [HashLink10](docs/research/DEAD_CELLS_HASHLINK10_REPORT.md) | `Boot.update6131` fornece a 617 produto local de Timer.dt, wantedFPS, Boot.speed e fator final 1. | Constantes 0/2 anteriores eram sobrescritas, não fatores finais. Configuração nominal não mede frequência. |
| [HashLink11](docs/research/DEAD_CELLS_HASHLINK11_REPORT.md) | `Timer.update5996` copia currentDT para dt, sem transformação naquele trecho. | Ainda não explicava produção de currentDT; isso foi ampliado na 12. |
| [HashLink12 DEEP](docs/research/DEAD_CELLS_HASHLINK12_DEEP_REPORT.md) | Diferença de chamadas std.sys_time alimenta elapsedTime; ramo sob maxDeltaTime atualiza currentDT com histórico. Reset/skip, wantedFPS, Boot.speed e ordem local update/render foram seguidos. | Se delta ultrapassa o limite, currentDT é preservado e Timer.elapsedTime recebe recíproco de wantedFPS: **não é clamp de dt**. Não demonstrados unidade nativa, FPS real, política total de pausa ou eficácia global de slow motion. |
| [HashLink13](docs/research/DEAD_CELLS_HASHLINK13_RENDER_BRIDGE_REPORT.md) | Scene.setElapsedTime escreve no contexto; ponte 2D Scene.render→Scene.sync→Object.sync encaminha contexto ao slot virtual de HSprite.sync. | Contextos 2D/3D são objetos distintos; Boot.render examinado solicita 2D. Contador de sync não é frame de animação; cena vazia pode avançar contador sem desenho. |
| [HashLink14](docs/research/DEAD_CELLS_HASHLINK14_FALLBACK_FRAME_REPORT.md) | Pausa escreve TMOD=0; loading tem escritor condicionado. Binding local manager/HSprite e destino concreto setFrame1916 demonstrados; HSprite.draw solicita emitTile1408. | Zero não seleciona fallback NaN. Não apareceu elo 1210→1178. Frame lógico é gravado antes de algumas guardas/dados: quadro solicitado pode não resultar em novos pixels. |
| [HashLink15](docs/research/DEAD_CELLS_HASHLINK15_EMIT_TILE_REPORT.md) | emitTile→drawTile, guardas, callback beginDraw, preparação/reuso de buffer e Engine.renderBuffer→Driver.draw virtual. | Contador drawCalls não prova GPU/pixels; não foi demonstrado batch global. Aplicação: distinguir pedido, recurso, atribuição e apresentação. |
| [HashLink16 DEEP](docs/research/DEAD_CELLS_HASHLINK16_DRIVER_DISPATCH_REPORT.md) | Construção local Engine→DirectXDriver; draw com allowDraw, binding de índices e pedido directx.draw_indexed; present e laço local identificados. | Parcial, com parada preventiva de cota. Não prova sucesso da API, prontidão completa, upload de vértices ou pixels. |
| [HashLink17](docs/research/DEAD_CELLS_HASHLINK17_ALLOWDRAW_REPORT.md) | Construtor/reset desabilitam; selectMaterial grava resultado de Pass.culling diferente do global10911. Atalho quando quatro estados de cache coincidem preserva valor anterior. | Verdadeiro só supera guarda local no mesmo receptor com estado preservado; não é renderer universalmente pronto. Cache raster sozinho não pula o recálculo, mas o atalho completo pula. |
| [HashLink18](docs/research/DEAD_CELLS_HASHLINK18_GLOBAL10911_REPORT.md) | Global10911 tem tipo h3d.mat.Face; uma leitura/escrita direta no índice. EntryPoint atribui elemento3 de array cujo produtor explícito pede std.type_enum_values. | Parcial: ordem da tabela nativa e efeitos intermediários não demonstrados; **não chamar o elemento de “Both”**. Índice3 não é automaticamente variante nominal/valor escalar. Pouca utilidade marginal para a arte; não continuar DirectX por rotina. |
| [HashLink19](docs/research/DEAD_CELLS_HASHLINK19_ATTACK_INPUT_REPORT.md) | Percurso StartSword: slot/input→guardas→skill/registro capturado→pedido animId→instância/transição→grupo/quadro. Cinco gates: 40→50%. | Estático condicional; sem valor concreto de animId/dynamicCharge, input físico ou pixels. Detalhado abaixo. |
| [HashLink20](docs/research/DEAD_CELLS_HASHLINK20_COMBAT_PHASES_REPORT.md) | Mesma StartSword: preparação/carga/execução, tentativa de impacto→decisão do alvo→um caminho até escrita de life, cancelamento e expiração da chain. Cinco gates: 50→60%. | Não é geometria completa, janela ativa medida, parry integral ou dano runtime. Tentativa, aceite e feedback são canais distintos. |
| [HashLink21](docs/research/DEAD_CELLS_HASHLINK21_LOCOMOTION_REPORT.md) | Intenção/direção, reforço horizontal/atrito, salto, contato/aterrissagem, DodgeRoll, estados visuais prioritários e facing. Cinco gates: 60→70%. | Corrida e solucionador de colisão parcialmente cobertos; coyote time, invulnerabilidade total e clip idle universal não provados. |
| [HashLink22](docs/research/DEAD_CELLS_HASHLINK22_WEAPON_CLIPS_REPORT.md) | Contraste tipado StartSword versus StartBow/BaseBow: callback, IDs, carga, pilha, overlap, speed, reverse e término. Cinco gates: 70→80%. | Não é catálogo completo das famílias do jogo, nem extração de poses/timings. Matriz própria de famílias é proposta, não biblioteca já pronta. |
| [Study23](docs/research/NARULEM_ANIMATION_STUDY23_GAME_FEEL_REPORT.md) | Fontes públicas e diagnóstico original. Inicialmente 84% sem acesso aos pixels; complemento com cinco PNGs recuperados/íntegros encerrou cinco gates e 90%. | Diagnóstico visual completo no recorte não aprova os clips nem certifica clearance3D, contato mundial, fluidez contínua ou transições runtime. |
| [Validation24](docs/research/NARULEM_ANIMATION_VALIDATION24_FINAL_REPORT.md) | Inicialmente 96% por falha de fronteira e Lab bloqueado. Patch Sol revalidado com 61 Vitest; Lab real com 108 readbacks e sete capturas encerrou 100%. | Testes delimitados e pixels amostrados; nenhuma aprovação estética, cobertura total ou medição de timing do Dead Cells. |

### Síntese causal de ataque e impacto: o que o artista precisa preservar

Na HashLink19, o exemplo concreto é StartSword equipada no slot de arma do herói. O inventário/factory identifica a classe; a construção comum pareia skills[k] com strikeChain[k] e captura arma, skill e registro no callback. Não é uma busca global de clip pelo nome da arma a cada quadro. O setter de cycle possui alternativa por affix, portanto o ciclo inicial solicitado como zero não garante sempre o primeiro golpe.

O input consumidor usa weaponInputs do mesmo slot e bindings. A fronteira observada termina em estado de controlador/toggles; não no dispositivo físico. O sinal weaponButtonPressed pode ser emitido **antes** de autorização. RequireRelease, readiness, cooldown, controles, carga, cancelamento e locks do slot podem impedir o uso. O hook onWeaponUse também pode preceder uma rejeição posterior em prepare. O ramo manual detalhado exige dynamicCharge=0, sem afirmar que a tabela real da StartSword possua esse valor.

A skill aceita reinicia marcadores e entra em carga ou execução imediata. Durante carga, limiar pode marcar attackAnimDone e solicitar animação; execute contém oportunidade alternativa se o pedido ainda não ocorreu. O marcador é escrito antes do callback. **attackAnimDone não significa reprodução concluída e hitFrame não prova colisão, dano ou um frame efetivamente apresentado.**

O callback entrega animId a play. Grupo/anim inexistentes ou vazios podem rejeitar o pedido. A pilha pode inserir uma transição antes do ataque; o primeiro quadro solicitado pode pertencer a ela. Callback onEnterFrame pode interferir antes de set/setFrame. Havendo dados/receptor corretos, chega-se a HSprite.set1915/setFrame1916. Gravar um índice no sprite é um nível de prova diferente de exibir sua imagem.

A HashLink20 separou apresentação de resultado lógico. Execute pode iniciar cooldown antes do callback de execução. StartSword percorre adversários sob canHit; a tentativa produz AttackData e passa por rejeição antecipada, decisão de resultado, cálculo condicionado e aplicação. Um caminho tipado Mob→Entity chega à escrita de life, mas zero/absorção/guards/callbacks alteram o resultado. Som, impulso e câmera podem ser pedidos sem prova de dano positivo.

Cancelamento possui uma armadilha importante para testes próprios: uma rotina pode limpar a pilha visual e retornar true ao encaminhar interrupt, enquanto a rotina interna ainda pode rejeitar por ignoreInterrupt. Portanto, **pedido encaminhado, cancelamento aceito e remoção de apresentação não são o mesmo evento**. Recovery lógico envolve prontidão, locks, cooldown e timeout da chain; não é sinônimo de “clip idle terminou”. Chegar exatamente a zero no cooldown e ultrapassar zero também são caminhos diferentes nesse recorte.

Princípio original para NARULEM: correlacionar tentativa, ação aceita, arma/variante, revisão da ação, pedido visual, clip resolvido, término visual e impacto confirmado. As regras de autoridade pertencem à engenharia/Codex; Claude consome contratos aprovados e produz legibilidade. Não implementar dano, stamina, cancel windows, cooldown ou disponibilidade pela chegada do sprite a uma pose. As sugestões de IDs/eventos dos relatórios são **conceituais**, não schema já existente.

### Tempo, cursor e render: cadeia demonstrada, sem converter nomes em unidades

A cadeia estática útil foi fechada progressivamente: fonte nativa de tempo→Timer.currentDT/dt→Boot.update→Process.updateAll/_update→Game.tmod→SpriteLib.TMOD→HSprite.sync→AnimManager._update→cursor/sequência→pedido set/setFrame. Um caminho alternativo usa elapsedTime do contexto × wantedFPS quando TMOD é NaN. A ponte 2D do contexto e a solicitação gráfica foram estudadas separadamente.

No cursor, speed local e genSpeed participam do acumulador; o limiar examinado é estritamente maior que1. Duração opcional e cursor não usam necessariamente o mesmo produto de fatores. Stop-on-last, pause-on-last, contador de reproduções, loop, onEnd, remoção da pilha e overlap são estados distintos. Um overlap terminado pode restaurar a pilha subjacente, não obrigatoriamente idle. Stop da pilha não é, por si, clear de overlap.

A configuração wantedFPS=60 em trechos de inicialização não prova 60FPS reais. Diferentes valores de smoothFactor/maxDeltaTime foram encontrados em inicializações distintas, sem prova de todos os valores efetivos. O nome getBowElapsedChargeS e divisão por30 não autorizam afirmar segundos ou 30FPS; std.sys_time teve assinatura rastreada, não unidade nativa provada. A precisão do relógio próprio do NARULEM deve ser validada por seu contrato e testes, nunca pela importação dessas constantes.

Após o pedido de quadro, HSprite pode consultar dados/tile; emitTile passa por contexto, estado, buffer e driver. Draw/index binding/present são pedidos sob guardas. **Pedido→atribuição no objeto→pixels amostrados→apresentação física são níveis diferentes de evidência.** Essa distinção originou a telemetria útil do Animation Lab. Não reabrir as pesquisas DirectX para polir animações sem pergunta nova autorizada.

### Locomoção: física, postura e transições não são intercambiáveis

A HashLink21 demonstrou intenção horizontal reiniciada em preUpdate, guardas e direção, depois reforço de velocidade. Na ordem local estudada, a física base ocorre antes desse reforço. Não converter essa ordem em latência medida. Soltar input deixa de reforçar a velocidade naquele ramo; atrito e colisões podem desacelerar velocidade existente. Key-up não é parada física instantânea.

Salto exige input e elegibilidade; sinal de jump não é a própria escrita de dy. Predicados de chão/ar usam geometria/velocidade, não um frame de sprite. A integração condicionada chega ao contato, ajuste de altura, callbacks e zeragem de componentes verticais. Algumas condições limpam animações específicas ao pousar; não foi provado um clip universal de landing ou idle.

O contraste investigado foi **DodgeRoll**, não qualquer habilidade chamada Dash. Skill configurada, guards, concorrência e cooldown condicionam início. A esquiva pode ter movimento próprio, variantes solo/ar, término/extension e redução de dx. Pedido de interrupção não prova que todos os ataques pararam; affect numérico não prova invulnerabilidade integral. Ordem real de skills e dados configurados não foram extraídos.

Visualmente, candidatos de estado são avaliados por prioridade. Instância superior não pertencente a estado pode preservar um golpe/esquiva contra substituição automática. Foram fechados predicados aéreos/descida e esquiva explícita; o predicado de run foi apenas parcialmente aberto. Facing chega a scaleX usando dir e escala-base; reverse do tempo não equivale a flip espacial.

Para Claude: construir poses originais de impulso, voo, contato e absorção a partir dos estados confirmados pelo contrato; transicionar ao estado atual, não sempre a idle. Para Codex: separar solicitação/aceite de salto ou esquiva, preservar prioridade lógica, testar eventos tardios/repetidos e state transitions. COG, apoio e mecânica humana requerem rig/observação própria; não derivam automaticamente desse rastro estático.

### Armas: diferenças de política, não apenas troca de skin ou FPS

HashLink22 confirmou dois caminhos concretos. StartSword usa registro capturado por golpe, play na pilha, transição possível, stop-on-last, speed local dependente de animSpd/getCastSpeed e reverse se sinal negativo. StartBow mantém infraestrutura comum, mas substitui o callback comum de ataque por método vazio; instala callbacks de carga, monta IDs/variantes e usa overlap para disparo. Carga e disparo podem usar fatores de velocidade diferentes.

No arco, registro0 capturado e registro corrente coexistem. Tags/affects selecionam ramos sem sua semântica nominal ter sido demonstrada. Não chamar affect0 de “agachado” por intuição. Fallback de animId nulo é diferente de grupo ausente: um pode escolher identificador alternativo; outro pode retornar preservando apresentação anterior. group.frames e group.anim são campos diferentes. Restaurar ratio não prova manter o mesmo quadro, porque getter/setter examinados não são inversos exatos.

A proposta autoral já escrita é biblioteca canônica **por família**, com itens comuns reutilizando movimentos compatíveis e exceções justificadas por forma/função. Não aceitar reuso só por raridade/cor. A matriz inclui espada curta, espada, espadão, katana, foice, martelo, lança, adagas duplas, picareta e pá; ela **não afirma que todos os clips existam/aprovados**. A adaga simples de Proxy02 é caso de estudo, não nova família canônica autorizada.

Critérios de compatibilidade: base/rig, stance, grip, mão ativa e apoio, forma/alavanca, alcance visual, plano/direção, clearance e resolução. Espadão exige alavanca longa, contribuição de pernas/quadril/tronco/ombros, deslocamento real das mãos e frenagem corporal; pesado não é golpe leve com FPS menor. Foice/picareta/pá não devem herdar automaticamente lança ou martelo só por terem cabo. Variantes da mesma sequência precisam ser distinguíveis por intenção e trajetória, sem depender de trail.

Ainda propostas: chave de resolução por família/stance/ação/variante/revisão; fallback dentro da mesma intenção e família; placeholder identificado quando faltar substituto seguro; lifecycle separado para loop/hold/one-shot/camada. Nenhum novo contrato deve ser assumido por Claude sem coordenação com Codex.

### Study23: o que foi visto, o que foi medido e o que continua pendente

A entrega inicial leu receitas, manifests, catálogo, HTML e juntas2D, mas não conseguiu abrir PNGs privados. Erros UTF-8 do conector e Git sem autenticação foram bloqueios de acesso, não prova de corrupção/ausência dos assets. Somente G1 e G5 receberam pontos: 84%. O complemento recuperou Base64, validou assinatura PNG/IHDR, tamanho, blob Git e SHA-256, e inspecionou cinco originais. O complemento prevalece para o estado atual, preservando a honestidade do histórico.

| Material efetivamente inspecionado no complemento | Configuração / papel |
|---|---|
| `client/public/art-review/motion-v4/ART_run_athletic_v4/strip.png` |1024×80;16 quadros64×80,24FPS,loop; v4 |
| `client/public/art-review/motion-v4/references/heroic-v3.png` |1024×80;16 quadros64×80,24FPS,loop; comparação v3 |
| `client/public/assets/characters/motion-v2/ART_run_stop_v2.png` |1280×80;20 quadros64×80,24FPS,one-shot; candidato POLISH |
| `client/public/art-review/weapon-proxy02/dagger.png` |2304×128;attack_03 linha0,16 quadros144×128,30FPS |
| `client/public/art-review/weapon-proxy02/greatsword.png` |2304×640;attack_03 linha3,16 quadros144×128,18FPS |

O manifesto de corrida registra pivô32/76 e POLISH. O candidato stop existe; destino canônico run_stop PLANNED não significa ausência de todo material de parada. Atlas Proxy02 é histórico: a fonte atual do espadão recebeu revisões posteriores. Não regenerar em cima de .blend atual ou atribuir automaticamente defeitos desses pixels ao Proxy04/05. Também não colocar atlas144×128 no loader Library64×80 por suposição.

Inspeção histórica usou pixels originais, recortes determinísticos, miniatura1× e vista3× nearest; silhueta preta foi criada em canvas temporário sem alterar PNG. Corrida/stop tiveram grids e stepping, inclusive emenda15→0; armas tiveram amostras6–11 e15. Playback1×/0,5× foi acionado e amostrado. O inspetor limitava delta a0,1s: **não foi teste temporal do Lab, nem prova de três ciclos contínuos, ausência de dropped frames ou fluidez sustentada**. Capturas vistas nessa fase não foram persistidas como arquivos novos; os PNGs, hashes e procedimentos são sua evidência reexecutável.

**Corrida v3/v4:** ambas humanas e eretas nas amostras. A v4 mostrou mudança contida: cabeça/tronco mais estáveis e diferenças de recolhimento/alcance das pernas, não redesign radical. Na silhueta f1, joelho e antebraço frontais são legíveis; membro traseiro e quadril se fundem parcialmente. A emenda mantém massa principal/orientação sem teleporte global aparente. Isso não certifica contato3D nem elegância aprovada.

**Stop v2:** entrada visivelmente mais curvada e cabeça mais avançada que v4; f0→5 comprimem/reorganizam base, f10→19 elevam tronco e assentam braços/lenço. A diferença de postura é observação; um pop runtime v4→stop ainda é hipótese, pois a transição do jogo não foi executada. Não medir foot sliding sem root/chão/velocidade mundial. Pelve é marcador do rig, não COG por massa; footR/L da receita era ponta da canela, não sola.

**Adaga Proxy02 attack_03:** preparação compacta, extensão frontal em f5; f8–11 parecem retidos, compatíveis com hold indicado nas juntas. Em miniatura, mão/empunhadura/ponta têm separação fraca. Não foi demonstrada extensão completa dos braços. Revisar função do hold antes de removê-lo: pode organizar leitura ou tornar a ação parada; precisa autoria/teste.

**Espadão Proxy02 attack_03:** arco e escala distinguem família; f5/6 estão baixos/frente, f7 sobe/frente, f8/9 agrupam cabeça/mãos/cabo/lâmina, f15 retorna à guarda. É **trecho ascendente** evidente, não finisher descendente só porque outro documento pede isso. Passagem6→7 é grande; f6 sobrepõe projetadamente região frontal da perna. São sobreposições2D, não prova de interpenetração3D. Interpretação artística: corpo/base parecem contribuir menos que a lâmina; tornar transferência e absorção mais legíveis, sem inferir ausência de rotação3D pela projeção.

**Sem VFX:** checklist foi aplicado com achados, por isso G4 PASS. Não significa que todas as verificações de produção passaram. Mãos/arma e negativos têm ambiguidades; axila/costas/frente/clearance continuam não testados no3D. A forma do gesto pode ser reconhecida sem trail, mas isso não aprova impacto percebido, força ou qualidade.

Os cinco gates foram encerrados como **diagnósticos**, elevando90%. Nenhuma animação foi promovida a APPROVED.

### Princípios públicos já consultados e aplicação própria

Study23 registra leitura de cinco fontes em26/10/2026. Esta transferência reutiliza o registro; não afirma nova visita ou que vídeos incorporados foram assistidos.

- [Animation Mentor — Slow In and Slow Out](https://www.animationmentor.com/blog/slow-in-and-slow-out-the-12-basic-principles-of-animation/): texto e diagrama de spacing realmente vistos; iguais extremos/quantidade de amostras não determinam distribuição dos deslocamentos.
- [Animation Mentor — Timing](https://www.animationmentor.com/blog/timing-the-12-basic-principles-of-animation/): duração e permanência nas poses; não converter exemplos em timings de gameplay.
- [Animation Mentor — Building Appealing Character Poses](https://www.animationmentor.com/blog/tutorial-building-appealing-character-poses-for-animation/): resumo escrito de intenção, silhueta, linha de ação e peso; vídeo não assistido nessa missão.
- [Microsoft — Animation Principles](https://learn.microsoft.com/en-us/windows/win32/lwef/animation-principles): antecipação, staging, timing e continuidade; página conceitual de produto legado, não recomendação de ferramenta.
- [Cascadeur — Physics](https://cascadeur.com/help/animation/physics): texto sobre centro de massa e apoio; ferramenta não instalada/testada como parte do estudo.

Antecipação comunica esforço/direção sem atrasar arbitrariamente resposta. Spacing variável, holds e release concentrado podem ser mais expressivos que suavidade uniforme. Peso depende também de apoio, impulso e absorção, não de FPS baixo. Follow-through de cabelo/roupa acompanha ação principal, não compensa grip errado. COG não precisa ficar sempre dentro dos apoios durante corrida/voo. Silhueta e espaços negativos precisam funcionar no pixel alvo antes de VFX. Nenhuma dessas fontes fornece autorização para copiar poses ou frames.

### Validation24: estado final efetivo e como reproduzir o aceite

O relatório preserva dois momentos. Inicialmente, testes oficiais adaptados para node:test passaram, mas matriz adicional revelou erro real: step para frame3/elapsed100 a30FPS, retomar com delta0 retornava frame2;24FPS/500ms retornava11 em vez de12. Não era bug visual medido no Phaser. Checkout incompleto/dependências ausentes bloquearam G3. Foram concedidos somente G1/G4/G5:96%, com BLOCKER SOL para precisão.

O Sol publicou [correção1cfc55a](https://github.com/theuzimn/NARULEM/commit/1cfc55afc0de2e1ab2c0408bb4bcd75ba06037d9) e [regressões57cfd09](https://github.com/theuzimn/NARULEM/commit/57cfd0975852df2ebff8a4018473100968d5f2a1). A QA final executou árvore `0b18c04b3866878ec76b4322932e1795d23ae9a5`, sem reimplementar o relógio. O bloqueio histórico não permanece ativo depois dessa revalidação.

Foi criada exportação Git autenticada e isolada, **não clone com histórico**, de1.452 arquivos/74.548.686 bytes, todos conferidos por tamanho/blob. O checkout antigo ficou preservado. LFS do vídeo permaneceu ponteiro, sem hidratação, pois vídeo não era necessário. Ambiente registrado: Node24.22.1/npm11.19.1,Vitest4.1.11,TypeScript5.9.3,Vite7.3.6,Phaser3.90.0,Playwright1.63.0 e Chromium headless shell153.0.8010.12. Banco em memória, login efêmero, localhost; não saves reais.

**G2 passou com fonte de produção TypeScript real:**
- 28/28 testes oficiais: `tests/lab-clock.test.ts` e `tests/lab-clock-jules-qa02.test.ts`.
- 33/33 matriz adicional: `tests/animation-validation24-final.test.ts`.
- Fronteiras18/24/30/60FPS; step em ambos sentidos; delta0; pausa; speed0/0,5/1/2; loop/one-shot; antes/exato/depois das fronteiras; fim de ciclo versus último quadro; entradas inválidas; imutabilidade; durações variáveis;250ms único versus partições.
- Oráculos literais:18FPS/500ms→9;24FPS/250→6 e500→12;30FPS/100→3;60FPS/100→6 e250→15, índices base0. Caso histórico frame3/delta0 permaneceu3.
- Typecheck, build e lint passaram; aviso de bundle>500kB não fatal, sem otimização fora do escopo.

**G3 passou no Lab real Vite/Phaser/Playwright**, fixture nova `tests/animation-validation24-final-browser.ts`, mantendo QA01 intacta.108 correspondências solicitado/atribuído: Beta idle8, Beta attack1 8, Foundation idle/walk/run16cada, Library run_v4 16, walk agrupado16 e walk_start_v2 12. Incluiu pausa, stepping, restart, wrap/clamp, velocidades, one-shot, offsets de atlas, PLANNED sem sprite, export ausente deliberadamente abortado e recuperação por reload. Ao fechar, região/equipamento/x da fixture preservados.

Sete capturas atuais foram realmente abertas na sessão: ataque, Foundation, Library, one-shot, PLANNED desktop/mobile e Library mobile. Desktop1440×900, mobile emulado390×844, sem overflow horizontal; personagem pequeno no mobile limita julgamento fino. Zero pageerrors/consoleerrors inesperados; três ERR_FAILED esperados do teste negativo foram mantidos no JSON.

**Limites do aceite:**108 leituras de objetos Phaser não são108 comparações de pixels. Sete screenshots são amostras, não vídeo/fluidez de todos os clips. Não houve telefone físico, benchmark GPU/WebGL ou proporção exata de wall-clock por velocidade. Delta0 foi validado no módulo pelo Vitest, não injetado no loop Phaser. Pausa browser conferiu estabilidade de índice, enquanto Vitest cobriu estado temporal. Barra PLANNED cheia apesar de export indisponível foi detalhe visual registrado, não corrigido. Arte/clearance continuaram pendentes de avaliação própria.

Evidências em `test-results/animation-validation24-final/`: logs Vitest/typecheck/build/lint, `browser-results.json`, `browser-run.log`, `verification.json` e sete PNGs. [Entrega7d70abc](https://github.com/theuzimn/NARULEM/commit/7d70abc904a52c3703814011d26ac33bed2ca04a) foi confirmada:24arquivos,17textos iguais,7PNGs iguais por Base64 e24blobs iguais no remoto. Resultado final: Validation24 5/5, campanha30/30,100% operacional, lane IDLE.

O workspace temporário `C:/Users/mathe/AppData/Local/Temp/narulem-v24-final-2sXOMI` teve remoção rejeitada por revisão automática: **CreateProcess Rejected — blocked by policy**. Foi preservado; não contornar a rejeição nem alegar SSD limpo. Browser/Vite/servidor foram encerrados e não apareceram processos daquele workspace na checagem posterior. Existência atual do diretório/ferramentas precisa ser verificada antes de uso; este é registro histórico.

### Animation Lab: contrato técnico útil à nova dupla

Fluxo documentado: UI (`presentation-lab.ts`) emite configure/step/restart/speed→main→WorldScene→`lab-clock.ts`→quadro solicitado→atribuição Phaser→leitura independente frame/textura→telemetria UI. Não substituir Lab por canvas isolado e dizer que integração passou. labActor depende de player no snapshot.

Library/Foundation obtêm durações de1000/fps. Beta ataque compatível usa durações variáveis por fase do contrato existente, não FPS autoritativo de dano. Restart zera elapsed/frame, mas não força playing=true. Library respeita loop do manifesto; Beta/Foundation seguem contrato cíclico de preview. UI exibe quadros a partir de1, dados a partir de0. Barra por fração de quadros não é sempre fração de duração quando frames têm tempos diferentes.

Telemetria separa quadro solicitado, spriteFrame observado, autoriaFPS e renderFPS. PLANNED não deve fabricar sprite; export inválido/ausente precisa permanecer indisponível e recuperável. Abrir/fechar Lab não pode equipar itens, mover personagem ou alterar região/saves. Pause visual não é pausa do servidor, e stepping não concede hit/impulso/grounded/cooldown.

Claude assume ferramenta artística/interface/visualização respeitando esse contrato. Codex mantém precisão, invariantes, integração e testes técnicos. Qualquer necessidade de evento ou schema novo exige coordenação; os relatórios não autorizam mudar o relógio ou duplicar regras de combate no cliente.

### Pendências concretas a transferir, sem reabrir pesquisas concluídas

1. **Clearance/anatomia3D:** cabeça, torso, braços e pernas como volumes físicos de validação; mãos/cabo/arma/membros não atravessam. Revisar fontes correspondentes ao export, todas vistas e amostras intermediárias. Sobreposição2D não basta para aprovar ou reprovar interseção3D. Não são hitboxes de gameplay.
2. **Corrida v4→stop:** preservar direção humana e estabilidade; revisar entrada mais curvada do stop, ligação por apoio/fase e espaços negativos. Não atrasar comando para acomodar arte. Transição runtime e deslizamento ainda precisam teste próprio.
3. **Adaga de estudo:** melhorar leitura mão/ponta e avaliar hold8–11 antes de decidir alteração. Não promover o caso Proxy02 a família canônica sem decisão.
4. **Espadão:** conferir versão atual antes de agir; atlas02 mostra salto6→7 e aglomerado8/9. Corrigir percurso/anatomia3D, preservar hand travel/extensão real/participação corporal. Não substituir peso por slow playback ou esconder defeito com pixels/VFX.
5. **Produção por família:** biblioteca compatível com rig/stance/grip/formato; variantes com planos/direções diferentes; autoria pose-to-pose nos golpes, rig/interpolação+polimento em locomoção. Lista proposta não equivale a assets concluídos.
6. **QA artístico além da campanha:**1×/0,5×/stepping, tamanho nativo, silhueta, frente/3/4/lado/costas, masculino/feminino, apoio/absorção e transições; usuário decide estética.100% não dispensa esses gates.
7. **Integração original futura:** pedido rejeitado, evento duplicado/tardio, troca de arma/revisão, cancelamento aceito/negado, retorno ar/solo, clip ausente, camadas e término precisam contratos/testes próprios antes da implementação.
8. **Incógnitas Dead Cells conscientemente encerradas:** valores reais de clips/timings, significado de vários enums/affects, fluxo físico completo, parry, callbacks/reentrância global, native-time units, FPS/pixelsGPU e identidade nominal global10911 não foram demonstrados. Não são impedimento para produzir animação original e não autorizam nova missão.
9. **Infraestrutura:** checkout antigo incompleto não foi “restaurado” pela exportação de QA; ferramentas e caminhos herdados precisam conferência atual. Preservar temporários bloqueados e arquivos únicos. Não reinstalar REA só para abrir PNG.
10. **Aprovação:** pesquisa, teste funcional, estado POLISH, comparação visual e APPROVED são classificações diferentes. Nenhum relatório19–24 concedeu aprovação estética automática.

O próximo trabalho artístico deve começar por versões/fontes e decisões atuais, usar os achados como critérios e apresentar prévia para o usuário. A campanha encerrada fornece memória e instrumentos de QA; não obriga a repetir a engenharia reversa antes de criar.

---

## Checklist de entrega para a nova dupla

Esta lista é **procedimento proposto para próximas missões**, não conjunto de testes executados neste handoff.

| Gate | Evidência esperada | Quem decide/conduz |
|---|---|---|
| Referência e versão | Arquivo correto, identidade, licença/uso e commit-base; referência vista quando exigida | Claude; usuário para direção |
| Corpo | Quatro vistas neutras, proporções humanas, planos conectados, axila/clavícula legíveis | Claude produz; usuário aprova estética |
| Rig/retarget | Rest/eixos, comprimentos, pesos e sockets; stress poses, apoios e sem interseção escondida | Claude com contratos Codex |
| Performance | Carga/release/impacto/recovery próprios; hand travel; massa; direções realmente distintas | Claude |
| Export | Fonte editável, receita compatível, frames/FPS/pivô/câmera/paleta/alpha, manifesto e hashes | Claude produz; Codex integra |
| Preview | 1× e0,5×, pausa/step/restart, tamanho nativo, semVFX, comparação antes/depois identificada | Claude; QA técnico Codex |
| Runtime | Contratos/autoridade intactos, pedido/atribuição reais, render/performance/erro controlado | Codex |
| Aprovação | Usuário, versão/clip exato, finalidade e ressalvas registrados | Usuário |
| Publicação | Branch/commit verificável, fonte necessária recuperável, nenhuma referência privada redistribuída indevidamente | Integrador reservado |
| Encerramento | Relatório, task/estado, reservas próprias arquivadas, próxima missão explícita | Owner |

Entregar um pacote artístico com fonte + export + manifesto + preview + diagnóstico evita repetir a produção. Não basta um PNG sem pivô/FPS ou um .blend sem indicar qual export corresponde a ele. Não sobrescrever uma versão aprovada com um builder; preservar origem de cada export.

## Prioridades atuais e lacunas que não viram autorização automática

1. **Claude:** finalizar avaliação estética e de deformação do Blockout03 atual; não começar de zero ignorando v14/v15. O rig experimental v15 já existe segundo Claude; isso não aprova retarget, versão feminina ou export final.
2. **Anatomia e movimento:** resolver conexão de ombro/axila, espaços negativos, transições v4→stop, apoio e extensão sem perder energia; usar fonte correspondente, não só pixels.
3. **Espadão:** só retomar Proxy05c quando a missão ativa permitir; diferenciar carga, aceleração ativa, overshoot e absorção; preservar clearance e trajetórias do04. Não propagar antes do aceite.
4. **Biblioteca:** completar planejados por prioridade real, sem contabilizar recipes/poses como clips aprovados. Armas/inimigos/bosses ainda precisam produção própria além dos pilotos.
5. **Cenários:** revisão PR6/floresta e PR7/casa continua separada. O problema técnico de posição das montanhas deve ser coordenado com Codex; preservar identidade visual nos presets.
6. **Lab:** manter relógio corrigido, telemetria real e testes; melhorar legibilidade mobile e indicação PLANNED em missão própria se priorizado. A campanha encerrada não autoriza refatoração indiscriminada.
7. **Recuperação:** localização atual dos ZIPs84anexos não está comprovada. A referência corporal agora possui cópia local usada por Claude, segundo README; verificar proveniência/identidade antes de redistribuição. Vídeos com mesmo nome são arquivos diferentes.
8. **Aprovação:** atualizar cada resultado com tipo exato de aceite. Zero APPROVED no catálogo não apaga aceites de direção ou do protótipo da casa; esses aceites também não aprovam todo o jogo.

## Onde encontrar o que foi transferido

| Necessidade | Caminho/fonte |
|---|---|
| Contexto/estado/decisões | docs/AI_CONTEXT.md, docs/PROJECT_STATE.md, docs/DECISIONS.md |
| Direção visual e articulação | docs/ART_DIRECTION.md, docs/ART-DIRECTION.md, docs/CHARACTER_ARTICULATION_DIRECTION.md |
| Pipeline/bíblia/estratégia | docs/ART_PIPELINE.md, docs/ART_PIPELINE_LOCAL.md, docs/CHARACTER_3D_TO_PIXEL.md, docs/CHARACTER_ANIMATION_BIBLE.md, docs/ANIMATION_PRODUCTION_STRATEGY.md |
| Fontes e receitas | art/characters, art/weapons, art/animation-library/catalog.json, tools/character_pipeline |
| Exports/galerias | art/exports; client/public/assets/characters; client/public/art-review |
| Lab e testes | client/src/game/lab-clock.ts, WorldScene.ts; client/src/presentation-lab.ts; tests/lab-clock*.test.ts; tests/animation-lab-qa01.ts; tests/animation-validation24-final* |
| Evidências finais | test-results/animation-validation24-final e relatório Validation24 |
| Pesquisa encerrada | docs/research; links individuais nesta memória; plano40→100 e roadmap |
| Anexos/históricos | docs/chat-history; docs/handoffs; docs/LOCAL_CONTINUITY_2026_10_12.md |
| Original full-body LFS | docs/references/motion/full_body_action_shot_2026-10-16.mp4 e verification.json |
| Proxy05 oficial | docs/references/weapon_proxy05_motion_board.png; SVG corrompido não deve ser reintroduzido |
| Trabalho atual Claude | C:/Users/mathe/Documents/ChatGPT/Narulem/work/hero-body-blockout03 |
| Pasta incompleta preservada | C:/Users/mathe/Documents/ChatGPT/Narulem — não presumir clone íntegro |
| Ferramentas recuperadas historicamente | C:/Users/mathe/Tools/Narulem: crashlink-0.0.9, crashlink-venv, ghidra_12.1.4_PUBLIC, jdk-21.0.12.1+1, node-v24.22.1-win-x64, recovery-2026-10-24 |
| Blender atual informado por Claude | C:/Program Files/Blender Foundation/Blender 5.2/blender.exe — 5.2.3, relato do produtor; não usar Blender de outro projeto |
| Brain Link operacional | C:/Users/mathe/Documents/Codex/2026-11-15/quero-iniciar-um-projeto-comercial-de/BRAINLINK |
| Fonte desta consolidação | docs/handoffs/VISUAL_MASTER_HANDOFF_SOURCES_2026_12_03.json |

A presença das pastas de ferramentas foi conferida nesta transferência; sua execução/MCP não foi retestada, pois não era necessária. Não reinstalar, executar o jogo ou reanalisar binário para validar o recebimento desta memória.

## Confirmação de recebimento solicitada ao Claude

Após ler integralmente, responder por arquivo novo em INBOX/CODEX, referenciando o HANDOVER final. Confirmar:
1. Recebi o caminho/commit e li o documento completo.
2. Compreendi Claude visual/Codex engenharia e os arquivos compartilhados.
3. Foundation02 rejeitada, Blockout03 candidato, v4/Proxy05 sem aprovação final, campanha100% operacional.
4. Preservarei fontes/versões/arquivos locais únicos, autoria original e limites de contratos.
5. Minha tarefa atual e os caminhos que pretendo reservar; lacunas que precisam de esclarecimento.

Essa lista é pedido de confirmação, não resposta presumida. O registro de recebimento será atualizado somente com evidência real. Nenhum serviço ou automação foi criado; não há início automático de nova pesquisa ou produção.
