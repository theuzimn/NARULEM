# Estado Atual do Narulem

## Living World V1 / Fase 1 — 03/12/2026

**Implementação testada na branch `codex/living-world-v1`, candidata à integração; sem merge/deploy automático. Codex IDLE ao encerrar.** [Relatório completo](LIVING_WORLD_V1_PHASE1_REPORT.md) · [Missão arquivada](../tasks/archive/2026-12-03-codex-living-world-v1-phase1.md).

Entrega publicada no [PR #8](https://github.com/theuzimn/NARULEM/pull/8), código/testes `7c2454c`, 18/18 hashes de arquivos conferidos pela API GitHub. Limpeza de `node_modules`/`dist` desta missão bloqueada por revisão automática (`blocked by policy`); ~305 MiB permanecem, sem contorno do bloqueio. Detalhes no relatório.

Quatro NPCs reais usam identidade, personalidade, memória e relações direcionais persistentes no SQLite existente. Contatos válidos produzem reconhecimento individual; perigo próximo afeta a abordagem do diálogo. Relações NPC–NPC têm API validada, sem encontros/rotinas autônomos nem memórias fictícias. Quests/recompensas/combate preservados; nenhum asset, animação, cliente ou arquivo do Claude alterado.

QA: 182/182 Vitest (36 novos), 11/11 checks HTTP/ws/SQLite real com reinício, regressão multiplayer, typecheck/build/lint e revisão independente PASS. Limites: distância sem oclusão, retenção futura de receipts, sem replay de escrita malsucedida, sem atomicidade entre memória e recompensa. Sem QA visual nesta missão.

Git de terminal autenticado conferido. Novo checkout íntegro isolado em `work/codex-living-world-v1`; a pasta original incompleta e arquivos únicos permanecem preservados. Isso não repara/substitui o checkout anterior. Dependências somente na área isolada; LFS de vídeo não hidratado.

**Atualização de coordenação que supera os estados históricos abaixo:** Claude confirmou leitura integral do master (`071420Z-0b5f`, correção `071434Z-c6bd`). Informou Hero Foundation03 candidata em `claude/hero-foundation03`; ref `2a5c72b5503d0f49300dc6492d65b25201cd6ca4` conferida. Não houve inspeção artística ou merge pelo Codex. Brain Link contém reservas, comunicação e fechamento da missão de engenharia. Não iniciar Fase 2 automaticamente.

## Transferência visual Claude/Codex — 03/12/2026

**Atualização posterior recebida durante o fechamento:** Claude comunicou Blockout03v15 com rig experimental79ossos/74deformantes e três poses testadas por ele; README aponta axila/joelho/dedos ainda problemáticos. Candidato local, incompatível automaticamente com rigs antigos; sem integração/aprovação estética/publicação comunicada. Codex somente leu mensagem/README, sem testar a malha. Este adendo supera v14 como versão local mais recente informada. Ver master, seção v15.


A pedido explícito do usuário, Claude Code assume direção artística e visual; Codex assume engenharia, contratos, testes e integração técnica. [Memória visual central](../NARULEM_VISUAL_MASTER_HANDOFF.md) · [Brain Link](BRAIN_LINK_NARULEM.md) · [D-018](DECISIONS.md#d-018--claude-visual-codex-engenharia-e-brain-link). Esta entrega é documental; nenhuma animação, asset ou gameplay foi alterado.

A base remota examinada foi `3e23c62e9de29d31ff179f5f685b48582d5f1c1d`. Validation24 permanece 100% operacional/30 gates: não é aprovação estética. Foundation02 foi rejeitada esteticamente; catálogo com 248 entradas/234 PLANNED/14 POLISH/0 APPROVED; corrida v4 é candidata. PR6/7 continuam drafts abertos, sem merge.

**Atualização fora da main histórica:** Claude comunicou pelo Brain Link o Hero Body Blockout03 v14, candidato local em `C:/Users/mathe/Documents/ChatGPT/Narulem/work/hero-body-blockout03/`. README e mensagens d612/c58d consultados: sem rig/textura/sprites/integração, sem commit/push informado, aguardando aprovação estética. Dados de medidas/Blender são relato do produtor; não houve inspeção geométrica ou visual nova por Codex. Este estado supera “Blockout03 não iniciado” nos históricos de outubro. Arquivos do Claude foram preservados.

A pasta local continua sem checkout íntegro; agora contém contexto/work do Claude. Sua existência não prova restauração. Claude informou acesso Git de terminal restaurado em sua sessão; esta entrega usa o conector autorizado, sem testar nem alterar credenciais. Limpeza anteriormente bloqueada continua respeitada.

Codex: IDLE após entrega documental. Claude: Blockout03 em revisão estética, mais leitura integral/ACK do master solicitado pelo Brain Link; não substituímos sua missão. A mensagem anterior do Claude confirma a divisão, mas não é confirmação de leitura deste master ainda inexistente naquele momento.


## Animation Validation24 — QA final concluída (26/10/2026 BRT)

**100% operacional,30/30 gates. Codex IDLE. G2 e G3 PASS.** [Relatório e limites](research/NARULEM_ANIMATION_VALIDATION24_FINAL_REPORT.md#qa-final-g2-e-g3--26102026-brt) · [Placar](research/ANIMATION_RESEARCH_40_TO_100_PLAN.md) · [Arquivo da missão](../tasks/archive/2026-10-26-codex-animation-validation24-final-qa.md).

Patch Sol validado no módulo real:28 testes Vitest oficiais +33 da matriz, incluindo18/24/30/60FPS,step→resume/delta0,fronteiras,pausa,loop/one-shot e velocidades. Typecheck,build e lint passaram. Lab Vite/Phaser/Playwright real:108 quadros solicitado/atribuído,locomoção e ataque,0,5/1/2×,controles,7capturas atuais desktop/mobile; sem pageerrors/consoleerrors inesperados. Três erros de rede deliberados no teste de export ausente estão registrados.

Única exportação integral isolada autenticada da main0b18c04:1.452blobs/74.548.686bytes verificados; nenhum original modificado após os testes. Não é recuperação do checkout antigo nem clone do histórico. C:/Users/mathe/Documents/ChatGPT/Narulem e temporários protegidos intactos. Servidor em memória; fontes QA e evidências publicadas, nenhum gameplay/asset/contrato/clock alterado. 100% mede gates da campanha, não arte final ou aprovação estética; Canvas/software e mobile emulado. Lane Sol e PR6/7 preservados; sem automações ou missão seguinte.

## Histórico anterior — não representa o estado vigente

## Animation Validation24 — QA final autorizada ao Codex (26/10/2026)

**TASK CODEx ACTIVE, execução ainda não iniciada apenas pela edição do GitHub.** [Missão específica G2/G3](../tasks/CODEX_CURRENT_TASK.md) · [Placar](research/ANIMATION_RESEARCH_40_TO_100_PLAN.md) · [Relatório histórico de bloqueios](research/NARULEM_ANIMATION_VALIDATION24_FINAL_REPORT.md). Após [patch Sol](ANIMATION_LAB_CLOCK_BOUNDARY_FIX_2026_10_26.md), o usuário autorizou Codex a revalidar **G2** com Vitest oficial/near-boundary e **G3** com o Animation Lab Vite/Phaser em navegador real num workspace seguro. Checkout incompleto antigo protegido, sem limpeza/restauração destrutiva. A execução atual de Vitest, build e Lab **ainda não foi comprovada**; não reciclar screenshots históricos como QA atual. Placar **96% operacional (28/30)** até testes verificados, sem aprovação estética nem mudança de contratos/combate.

## Sol — patch do relógio local Animation Lab (26/10/2026)

**CORREÇÃO IMPLEMENTADA NA MAIN; validação formal ainda pendente.** [Relatório técnico do Sol](ANIMATION_LAB_CLOCK_BOUNDARY_FIX_2026_10_26.md) · [Função corrigida](../client/src/game/lab-clock.ts) · [Regressões versionadas](../tests/lab-clock.test.ts).

Corrigido o caso `step frame3/elapsed100` a 30FPS que retornava frame2 ao retomar com delta0. `labFrameAt` agora usa fronteiras cumulativas na mesma ordem do step e tolerância limitada a arredondamento. Adicionados três testes ao arquivo Vitest para 18/24/30/60FPS, step→resume, near-boundary e24FPS/500ms. Módulo isolado espelhando as três funções foi testado em Node22.16.0:10/10 grupos PASS, sem alegar execução do código remoto no Vitest ou Phaser. Não houve mudança no servidor/combate/assets, nem aprovação visual.

**O placar fica em 96% (28/30)** porque Validation24-G2 ainda exige execução da suíte oficial e aceite do bugfix, e G3 requer Lab integrado em browser após recuperar checkout/dependências. Não pontuar antecipadamente. [Relatório anterior Validation24 com a falha histórica](research/NARULEM_ANIMATION_VALIDATION24_FINAL_REPORT.md). Codex não executado por esta publicação.

## Animation Validation24 — encerramento parcial (26/10/2026)

**96% operacional; 28/30 gates. Codex IDLE.** Study23 concluída como diagnóstico e verificada no commit `ea48dfa`; Validation24 iniciada depois, em `2b130c2`. G1/G4/G5 da24: PASS. G2: FAIL / BLOCKER SOL. G3: BLOCKED por ambiente. [Relatório, reproduções, fontes e limites](research/NARULEM_ANIMATION_VALIDATION24_FINAL_REPORT.md) · [Arquivo](../tasks/archive/2026-10-26-codex-animation-validation24.md).

Os 25 corpos de testes versionados passaram via adaptador Node24.22.1 (9+16), sem Vitest instalado. Matriz adicional:20 casos,19PASS/1FAIL, incluindo um caso apenas de emissão. **BLOCKER SOL:** step a30FPS seleciona frame3/elapsed100; retomar com delta0 retorna frame2. Reproduzido na função pura, não no Phaser. Codex não alterou o relógio. A equivalência de delta250 versus particionado passou, mas não elimina o problema de fronteira.

Checkout local continua apenas com .git, sem remoto/dependências. Lab completo atual, typecheck, lint e build não foram executados. Duas capturas QA01 históricas abertas agora mostram corrida/ataque, mas não foram contadas como execução atual. Para100% faltam decisão/correção Sol e revalidação G2, mais execução Lab G3. Nenhuma aprovação estética, alteração de assets/gameplay/servidor/contratos, instalação, automação ou execução de Dead Cells. Não iniciar outra tarefa. As seções seguintes conservam o histórico.

## Checkpoint visual Study23 — 26/10/2026

**Study23:5/5 gates de diagnóstico;90% operacional.** Base64 funcionou e cinco PNGs foram conferidos por hash/dimensão e vistos: corrida v3/v4, stopv2, adaga/espadão Proxy02 attack_03. Playback1×/0,5× amostrado, stepping, miniaturas nativas e silhueta; nenhum certificado de fluidez contínua ou clearance3D. Achados: entrada do stop mais curvada quev4; hold visual adaga8–11; arco espadão6→7 e aglomerado arma/mãos/cabeça8–9. [Relatório e provas](research/NARULEM_ANIMATION_STUDY23_GAME_FEEL_REPORT.md#complemento-visual--26102026).

Sem modificar assets,catálogo,gameplay,servidor ou contratos. Sem aprovação estética. [Complemento arquivado](../tasks/archive/2026-10-26-codex-study23-visual-followup-limited-quota.md). **Validation24 autorizada em sequência após verificação deste checkpoint;0/5 antes da fase B.** Registros abaixo são históricos, incluindo o bloqueio de PNGs da entrega inicial, agora superado neste conector.


## Autorização sequencial Study23 → Animation Validation24 (26/10/2026)

**SOLICITAÇÃO AUTORIZADA, EXECUÇÃO CODEx AINDA NÃO COMPROVADA.** Depois do consumo reportado dos últimos ~20% da janela de 5h, usuário autorizou continuar o complemento visual Study23 **e seguir à próxima missão Animation Validation24**, na mesma solicitação ao Codex, com checkpoints GitHub entre fases. Na verificação antes da edição, nenhum novo commit de resultados da retomada apareceu na main; a ausência de commit não descarta trabalho não publicado na sessão Codex. Último placar demonstrado **84% operacional**: Study23 G1/G5 PASS; G2/G3 BLOCKED; G4 INCONCLUSIVO; Validation24 0/5 PASS e **ainda não iniciada**.

[Tarefa sequencial ativa](../tasks/CODEX_CURRENT_TASK.md) · [Plano e placar](research/ANIMATION_RESEARCH_40_TO_100_PLAN.md) · [Roadmap](research/DEAD_CELLS_STUDY_ROADMAP.md). A Study23 deve ser fechada e seu checkpoint remoto confirmado antes de transicionar a lane para Validation24 ACTIVE. Se gates23 não forem resolvidos, registrar parcial sem impedir prosseguimento à 24; **100% apenas se 30/30 critérios forem comprovados**, sem aprovar arte ou editar gameplay/contratos automaticamente. Não houve agendamento nem execução disparada por esta atualização documental.

## Animation Study 23 — princípios e diagnóstico parcial (26/10/2026)

**ENTREGA PARCIAL COM BLOQUEIO DE INSPEÇÃO VISUAL. G1/G5 PASS; G2/G3 BLOCKED; G4 INCONCLUSIVO. +4 pontos:80→84% operacional;90% não atingido.** Nenhum pixel/clip do NARULEM foi inspecionado nesta sessão; não há aprovação estética.

Cinco fontes públicas consultadas e um diagrama de spacing realmente visto. Diagnóstico documental/numérico de três casos originais: corrida v4 versus v3, adaga Proxy02 attack_03 e espadão Proxy02 attack_03. Metadados/juntas/receitas confirmam diferenças de configuração e trajetórias projetadas; não comprovam fluidez, peso percebido, clearance ou playback. O stop não é ausente: run_stop canônico PLANNED, candidato ART_run_stop_v2 POLISH20f/24FPS, manifesto encontrado.

[Relatório completo: fontes, bloqueios, métricas, briefs, checklist e QA](research/NARULEM_ANIMATION_STUDY23_GAME_FEEL_REPORT.md) · [Placar por gate](research/ANIMATION_RESEARCH_40_TO_100_PLAN.md) · [Prompt integral arquivado](../tasks/archive/2026-10-26-codex-animation-study23-game-feel.md).

Bloqueio: conector GitHub aceita texto e falha em PNG com UnicodeDecodeError/erroUTF-8; Git HTTPS sem autenticação e navegador interno sem sessão privada. Assets localizados por árvore/SHA, não declarados ausentes/corrompidos. Galerias,Blender,Lab,1×/0,5×,stepping e checklist sem VFX NÃO TESTADOS. Navegador funcionou para referência pública. Checkout incompleto preservado.

Brief e QA são PROPOSTOS e condicionados à recuperação dos pixels. Sem alteração de animações,assets,catálogo,gameplay,servidor ou contratos; nenhuma pesquisa HLB/DirectX, execução de Dead Cells, reinstalação,limpeza ou automação. Somente seis documentos; Sol IDLE reconferido. Cota0→37→54% até o checkpoint documental, com reserva para publicação.

**Codex IDLE.** Retomada dos gates2/3/4 pertence a complemento autorizado da Study23. **Validation24 PLANNED; não iniciar automaticamente.** Seções seguintes preservam o histórico.

## HashLink 22 DEEP — armas, seleção e reprodução de clips (26/10/2026)

**CONCLUÍDA NO RECORTE ESTÁTICO CONDICIONAL; cinco gates PASS, +10 pontos: 70→80% operacional.** O placar mede objetivos da campanha, não cobertura de Dead Cells ou validação runtime. StartSword e StartBow/BaseBow têm diferença técnica comprovada: callback comum do registro/ciclo → pilha, versus listas de carga/disparo, callbacks substituídos e canal separado de sobreposição.

Identidade/lookup/skills reusados da19; novo ramo tipado e construtores do arco confirmados. Fallback por animId nulo não garante asset existente. Ausência de grupo pode retornar sem instalar nova sobreposição; frames gráficos válidos não garantem sequência anim válida. Speed, reverse temporal, facing espacial e duração são distintos. A sobreposição pode terminar e solicitar o frame subjacente; interrupção do arco pode pedir disparo antes da base sob condições. Não afirmar idle universal, cancelamento aceito, munição/configuração concreta, FPS ou pixels.

[Relatório, evidências, comparação, diagramas e matriz original](research/DEAD_CELLS_HASHLINK22_WEAPON_CLIPS_REPORT.md) · [Placar](research/ANIMATION_RESEARCH_40_TO_100_PLAN.md) · [Prompt integral arquivado](../tasks/archive/2026-10-26-codex-hashlink22-weapon-clips.md).

Uma desserialização em RAM;35 funções por janelas,29 novas nesta investigação e6 ampliações justificadas;2.193 posições,27 corpos integrais e8 parciais. Índice inicial corrigido e reaplicado no mesmo objeto, sem novo parsing; índice final sem erros. Leitor279,735s, exit0; SHA256 do EXE igual antes/depois. Cota compartilhada0→52% nos checkpoints da análise e61% no início do fechamento documental, com reserva para publicação. Não foi necessário consumir4h.

Biblioteca por família e QA são **PROPOSTOS**, alinhados ao pipeline híbrido/ataques pose-to-pose. Nenhum teste visual/runtime executado; nenhum schema, contrato, gameplay, servidor, asset ou relógio Sol alterado. Checkout incompleto e arquivos únicos preservados, entrega pela conexão GitHub; Sol IDLE reconferido. Nenhuma limpeza, reinstalação ou automação.

**Codex IDLE. Study23 e Validation24 PLANNED; não iniciar automaticamente.** As seções seguintes mantêm o histórico dos encerramentos anteriores.

## HashLink 21 DEEP — locomoção, salto, esquiva e apresentação (25/10/2026)

**CONCLUÍDA NO RECORTE ESTÁTICO CONDICIONAL; cinco gates PASS, +10 pontos: 60→70% operacional.** Não é cobertura do jogo nem validação runtime. Percurso Beheaded configurado: comando horizontal e guardas → intenção/direção/reforço de dx; salto preparado → dy; física → contato/onLand. Contraste DodgeRoll: elegibilidade, concorrência de skills, velocidade própria, término/cancelamento condicionado.

A atualização física base precede o reforço horizontal no método examinado; não afirmar deslocamento dessa aceleração na integração anterior. Contato físico ajusta yr e zera dy/bdy antes dos sinais. Predicados aéreos/descendentes e esquiva explícita chegam a grupo/instância/pedido de quadro sob guardas; prioridade visual não é prioridade de gameplay. Pedido de cancelamento não certifica interrupção aceita.

[Relatório, evidências, diagramas, inventário e QA proposto](research/DEAD_CELLS_HASHLINK21_LOCOMOTION_REPORT.md) · [Placar](research/ANIMATION_RESEARCH_40_TO_100_PLAN.md) · [Prompt integral arquivado](../tasks/archive/2026-10-25-codex-hashlink21-locomotion.md).

Uma desserialização, 66 funções com janelas / 5.131 posições (47 corpos integrais e 19 parciais), mais metadados dirigidos; nenhum corpo da lista anterior protegida reaberto. Leitor572,391s, exit0; SHA256 canônico do EXE igual antes/depois. Cota compartilhada0→58% nos checkpoints da análise, com reserva para entrega. Não foi necessário usar o teto de4h; nenhum agendamento.

Limites: tabela/ordem runtime de skills, política completa de corrida23254, solucionador integral de colisões, unidade/duração, pixels e efeitos globais de callbacks desconhecidos. Não chamar cooldown de coyote time sem prova. Testes NARULEM apenas propostos; contratos novos são responsabilidade Sol. Nenhum gameplay/asset/servidor implementado ou modificado.

Checkout incompleto e arquivos únicos preservados; entrega pela conexão GitHub. Sol IDLE reconferido, somente seis documentos, sem PRs/merges ou limpeza de temporários protegidos. **Codex IDLE; HashLink22–24 PLANNED, sem início automático.** Seções seguintes registram os encerramentos históricos.

## HashLink 20 DEEP — fases, impacto e recuperação (25/10/2026)

**CONCLUÍDA NO RECORTE ESTÁTICO CONDICIONAL:** continuação da StartSword/strikeChain[k] da19. Preparação/carga → execução lógica → avaliação do alvo → recuperação/cycle; um caminho condicionado MobAttackTarget → Mob.applyAttackResult → Entity.applyAttackResult chega à escrita de life. Marcadores/pedidos visuais e FX não confirmam colisão ou dano.

**Cinco gates PASS; +10 pontos, de50% para60% operacional** da campanha. Não é cobertura do jogo nem execução runtime. Cancelamento encaminhado pode limpar a pilha visual e retornar true mesmo quando interrupt recusa; cooldown exatamente zero pode permitir readiness sem o callback reservado a valor negativo; feedback de tentativa não comprova dano. Receptor, overrides, guarda e identidade/cycle entre callbacks estão explicitados.

[Relatório aprofundado, evidências, timeline e testes propostos](research/DEAD_CELLS_HASHLINK20_COMBAT_PHASES_REPORT.md) · [Placar](research/ANIMATION_RESEARCH_40_TO_100_PLAN.md) · [Prompt integral arquivado](../tasks/archive/2026-10-24-codex-hashlink20-combat-phases.md).

Uma desserialização;40 corpos novos nesta investigação e uma ampliação dirigida de1525;1.900 posições únicas em janelas. Leitor398,234s, exit0, executável com SHA256 canônico igual antes/depois. Cota compartilhada0→50% na investigação; reserva preservada para entrega. Análise efetiva25/10, aproximadamente10:22–10:30 BRT, sem confundir o horário01:27 do disparo agendado com início observado. Um leitor do alvo e revisão auxiliar somente documental.

Sem conhecimento de valores reais de clip/duração/dano, parry completo, geometria completa, clip idle final, pixels ou interação global dos callbacks. Os testes NARULEM são propostas; dependência de novos contratos exige handoff ao Sol. Nenhuma implementação de gameplay/assets/servidor.

Checkout local incompleto preservado; publicação pela conexão GitHub. Apenas seis documentos; Sol IDLE reconferido; PR #6/#7, arquivos únicos e temporários bloqueados preservados. **Lane Codex IDLE; HashLink21–24 PLANNED, sem execução automática.** Seções abaixo mantêm o estado histórico de cada encerramento.

## HashLink 19 DEEP — input, arma e pedido de animação (24/10/2026)

**CONCLUÍDA NO RECORTE ESTÁTICO CONDICIONAL:** percurso StartSword equipada / slot / cycle, da consulta imediata de input às guardas, preparação da skill e callback visual. Registro da strikeChain capturado → animId → AnimManager.play → instância/pilha → grupo/quadro solicitado. Transição opcional pode preceder o ataque; pedido ou marcador lógico não provam pixels, dano ou reprodução.

**Cinco gates PASS; +10 pontos: baseline40% estimado →50% operacional da campanha.** Valores runtime, literal do clip configurado, configuração dynamicCharge da StartSword, dispositivo físico e política integral de cancelamento continuam desconhecidos. O ramo manual detalhado é condicionado a dynamicCharge=0, sem afirmar esse valor como observado nos dados.

[Relatório aprofundado, evidências, grafo e limites](research/DEAD_CELLS_HASHLINK19_ATTACK_INPUT_REPORT.md) · [Placar](research/ANIMATION_RESEARCH_40_TO_100_PLAN.md) · [Prompt integral arquivado](../tasks/archive/2026-10-24-codex-hashlink19-attack-input.md).

Uma desserialização;39 corpos novos na investigação e3 ampliações dirigidas;2.644 posições. Leitor406,171s, exit0, SHA256 antes/depois igual ao canônico. Cota compartilhada73% ao encerrar análise,82% durante documentação; preservada margem para publicação. Não consumiu o teto de4h. Um leitor do alvo e revisão auxiliar somente documental. Nenhuma nova pesquisa DirectX.

Checkout Git incompleto preservado; entrega pela conexão GitHub autorizada. Só seis documentos, sem gameplay/assets/servidor, outras lanes, PR #6/#7 ou limpeza de temporários. Sol IDLE reconferido. Lane Codex **IDLE**. **HashLink20 permanece PLANNED; não iniciar automaticamente.**

## HashLink 18 — tipo e produtor local do global 10911 (24/10/2026)

**ENCERRADA COM RESULTADO PARCIAL:** global 10911 declarado como `h3d.mat.Face` (enum 242). Uma leitura direta em f@30743:348 e uma escrita direta em f@37994:7877 no módulo. A janela do entrypoint atribui elemento de índice 3 de array após cast para Face; a fonte explícita observada no produtor f@8643 passa por `std.type_enum_values` e campo 6 de hl.Enum. Efeitos intermediários e ordenação nativa não comprovados; **não afirmar variante “Both”**.

[Relatório, evidências e limitações](research/DEAD_CELLS_HASHLINK18_GLOBAL10911_REPORT.md). Nomes/parâmetros dos quatro construtores não ficaram expandidos em evidência retida; isso não é ausência de metadados no HLB. Sem nova prova de execução da inicialização, culling real, GPU ou pixels.

Uma desserialização, dois corpos inéditos / 75 posições; leitor por 167,640 segundos. Cota compartilhada chegou a 76% na janela / 36% semanal, motivando parada com margem. SHA256 esperado da cópia recuperada igual antes/depois; jogo não executado. [Prompt integral arquivado](../tasks/archive/2026-10-24-codex-hashlink18-global10911.md), lane Codex **IDLE**.

Checkout Git vazio preservado; main consultada/publicada pela conexão GitHub, sem alegar recuperação local completa. Apenas cinco documentos, sem alteração de gameplay/assets, outras lanes, PR #6/#7 ou temporários bloqueados. **Não iniciar HashLink 19 automaticamente.**

## HashLink 17 — condição local de allowDraw esclarecida (24/10/2026)

**CONCLUÍDA NO RECORTE ESTÁTICO:** reset escreve falso; selectMaterial, quando alcança a escrita, grava o resultado de `Pass.culling != global 10911` (mesmo tipo enum). O retorno antecipado por quatro estados/cache iguais preserva allowDraw anterior. Cache raster não evita o recálculo no caminho de atualização. O construtor falso e a guarda de draw foram reaproveitados da 16, sem reabrir seus corpos.

Isso resolve o produtor/predicado local, **não comprova a identidade nominal do global, sequência real no mesmo receptor, sucesso de recursos, desenho aceito, GPU ou pixels**. [Relatório, matriz e diagrama](research/DEAD_CELLS_HASHLINK17_ALLOWDRAW_REPORT.md).

Após reinstalação, a cópia informada foi encontrada e conferida: 18.080.256 bytes, SHA256 esperado igual antes/depois. CrashLink 0.0.9/Python restaurados; 69 arquivos iguais ao wheel. Um agente, uma desserialização, **dois corpos novos / 222 posições em janelas**, mais inventário de controle do mesmo método; leitor por 158,828 segundos, encerrado. Nenhum jogo/VM/DLL executado.

O diretório local era Git vazio, sem remoto/commits/arquivos únicos; autenticação HTTPS do terminal ausente. Main consultada e entrega documental encaminhada pela conexão GitHub, preservando o diretório: **não alegar restauração de checkout Git completo**. [Prompt integral arquivado](../tasks/archive/2026-10-24-codex-hashlink17-allowdraw.md); lane Codex **IDLE**. Apenas cinco documentos; gameplay/assets, outras lanes, PR #6/#7 e limpezas bloqueadas preservados. **Não iniciar HashLink 18 automaticamente.**

## HashLink 16 DEEP — driver concreto e importações gráficas (21/10/2026)

**ENCERRADA COM RESULTADO PARCIAL:** herança/slot e construção local ligam Engine a DirectXDriver. Sob guardas, draw solicita as importações `directx.ia_set_index_buffer` e `directx.draw_indexed`; System.mainLoop solicita apresentação da engine CURRENT pronta, e DirectXDriver.present solicita `directx.present`. Isso comprova encaminhamento estático até importações, sem execução gráfica, GPU ou pixels. Prontidão completa, liberação de allowDraw, upload de vértices e identidade do callback do loop continuam pendentes. [Relatório, diagrama e evidências](research/DEAD_CELLS_HASHLINK16_DRIVER_DISPATCH_REPORT.md).

Parada preventiva quando o medidor compartilhado mostrou **97% semanal / 29% na janela de cinco horas**. Cinco horas são teto, não meta; restante reservado para publicar/verificar. Um agente, uma desserialização, sete corpos inéditos / 169 posições, nenhum corpo anterior reaberto. SHA256 da cópia igual antes/depois; jogo não executado. [Prompt integral arquivado](../tasks/archive/2026-10-21-codex-hashlink16-driver-dispatch.md), lane Codex **IDLE**. Somente cinco documentos; código/assets/gameplay/saves, outras lanes, PR #6/#7, interiores e temporários protegidos preservados. **Não iniciar HashLink 17 automaticamente.** Histórico abaixo preserva os limites conhecidos ao fim de cada missão.

## HashLink 15 — encaminhamento até a interface de renderização (21/10/2026)

**CONCLUÍDA:** `Drawable.emitTile` chama diretamente `RenderContext.drawTile`. Rastreados textura/objeto/contexto, veto por callback, preparação de estado visual, criação/upload condicionado de `fixedBuffer` e reutilização quando o teste de descarte retorna falso. O caminho solicita `ManagedBuffer.uploadVertexBuffer` e `Engine.renderBuffer`; este pode chamar o slot virtual `Driver.draw`, sob guardas de índices, intervalo e seleção do buffer.

Fronteira demonstrada: **chamada à interface do driver**, sem resolver implementação concreta, comando GPU, execução ou pixels. Retorno verdadeiro de drawTile e contadores da engine não comprovam apresentação. Não demonstrada fila/batch de múltiplos tiles nesse recorte. [Relatório, evidências e diagrama](research/DEAD_CELLS_HASHLINK15_EMIT_TILE_REPORT.md).

Um agente, uma desserialização, **seis corpos inéditos / 558 posições exibidas**, nenhum corpo anterior reaberto. Leitor encerrado, SHA256 da cópia igual antes/depois; jogo não executado. [Prompt integral arquivado](../tasks/archive/2026-10-21-codex-hashlink15-emit-tile.md), lane Codex **IDLE**. Somente cinco documentos; código/assets/gameplay/saves, outras lanes, PR #6/#7, interiores e temporários protegidos preservados. **Não iniciar HashLink 16 automaticamente.** Estados históricos abaixo mantidos no contexto de suas missões.

## HashLink 14 — fallback consolidado e solicitação visual rastreada (21/10/2026)

**CONCLUÍDA:** predicado de `HSprite.sync` consolidado dos registros: teste NaN verdadeiro em TMOD escolhe `ctx.elapsedTime × wantedFPS`; guardas anteriores e `needUpdates` ainda condicionam a chamada a `f@1210`. Novos escritores próximos: `Game.pause` grava zero; `Loading.sync` pode gravar `Timer.dt × wantedFPS` antes da sincronização base. Não demonstrada ocorrência real do fallback ou origem concreta de NaN.

Não encontrada chamada resolvida `f@1210 → f@1178`: ambos solicitam o contrato virtual `setFrame(I32)`. Demonstrados binding local HSprite → gerenciador, escrita de `HSprite.frame` antes das guardas, consulta de dados do quadro e pedido `HSprite.draw → Drawable.emitTile`. Identidade do receptor da instância de animação, despacho/execução concreta, comando GPU e pixels continuam condicionados ou inconclusivos. [Relatório, evidências e diagrama](research/DEAD_CELLS_HASHLINK14_FALLBACK_FRAME_REPORT.md).

Um agente, uma desserialização, **seis corpos inéditos / 225 posições exibidas**, nenhum corpo anterior reaberto. Leitor encerrado, SHA256 da cópia igual antes/depois; jogo não executado. [Prompt integral arquivado](../tasks/archive/2026-10-21-codex-hashlink14-fallback-frame.md), lane Codex **IDLE**. Somente cinco documentos; código/assets/gameplay/saves, outras lanes, PR #6/#7 e temporários protegidos preservados. **Não iniciar HashLink 15 automaticamente.** As lacunas dos estados históricos abaixo permanecem registradas no contexto de cada missão.

## HashLink 13 — ponte estática do contexto 2D demonstrada (21/10/2026)

**CONCLUÍDA:** `Scene.setElapsedTime` copia o argumento diretamente para `ctx.elapsedTime`, campo herdado de `h3d.impl.RenderContext`. No caminho 2D, `Scene.render → Scene.sync → Object.sync` encaminha o contexto aos filhos pelo slot virtual de sincronização. Os metadados de HSprite ligam esse slot ao consumidor do fallback já estudado. Também confirmados a guarda de `Engine.render`, o pedido de render 2D em `Boot.render` e a distinção entre contador de sincronização e quadro de animação.

Ponte estática demonstrada **sob condições de despacho/guardas**; ativação real do fallback e exibição de pixels **INCONCLUSIVAS**. Setter 3D escreve em seu próprio contexto; nenhuma ponte 3D → HSprite demonstrada. Valores/unidades reais, efeitos indiretos e árvore concreta não observados. [Relatório, diagrama e limites](research/DEAD_CELLS_HASHLINK13_RENDER_BRIDGE_REPORT.md).

Um agente, uma desserialização, **oito corpos inéditos / 174 posições exibidas**, nenhum corpo anterior reaberto. SHA256 da cópia igual antes/depois, leitor encerrado, jogo não executado. [Prompt integral arquivado](../tasks/archive/2026-10-21-codex-hashlink13-render-bridge.md), lane Codex **IDLE**. Somente cinco documentos; código/assets/gameplay/saves, outras lanes, PR #6/#7 e temporários protegidos preservados. **Não iniciar HashLink 14 automaticamente.** A lacuna da ponte 2D nos estados históricos abaixo é ampliada por esta missão.

## HashLink 12 DEEP — cadeia temporal ampliada (21/10/2026)

**CONCLUÍDA:** três escritores tipados de `Timer.currentDT` examinados. Fonte imediata: importação nativa `std.sys_time`, diferença para `lastTimeStamp` e combinação condicionada com histórico. Quando a comparação com `maxDeltaTime` não é satisfeita, `currentDT` é preservado; o valor de referência é escrito em `Timer.elapsedTime`, outro campo. Reset usa `1 / wantedFPS`. `Boot.init` escreve configuração 60 / 0,1 / 0 para `wantedFPS` / limite / suavização; constantes não comprovam FPS real ou unidade.

Confirmados ordem local Timer → update virtual → pedidos de cena/render, caminho distinto de `forceRender`, reset em `Level.resume` e atribuição/restauração de `Boot.speed`. Cadeia anterior até o avanço de animação reaproveitada com suas guardas e lacunas. Implementação/unidade do relógio nativo, política completa de pausa, ponte até `RenderContext.elapsedTime` e execução real permanecem desconhecidas. [Relatório aprofundado, diagrama e evidências](research/DEAD_CELLS_HASHLINK12_DEEP_REPORT.md).

Um agente, uma desserialização, **11 corpos inéditos + uma ampliação necessária**, 232 posições exibidas. Hash da cópia igual antes/depois; processo encerrado, jogo não executado. [Prompt integral arquivado](../tasks/archive/2026-10-21-codex-hashlink12-timer-deep.md), lane Codex **IDLE**. Sol IDLE confirmado; somente cinco documentos na entrega. Relatórios anteriores, gameplay/código/assets/saves, PR #6/#7, interiores e temporários bloqueados preservados. **Não iniciar HashLink 13 automaticamente.** Os estados de desconhecimento abaixo pertencem às etapas históricas e são ampliados por este relatório.

## HashLink 11 — escritor de Timer.dt confirmado (21/10/2026)

**CONCLUÍDA:** `hxd.$Timer.update` (`f@5996`, índice 38) escreve `dt` (campo 11 do global 573, tipo 1152), copiando diretamente o F64 lido de `currentDT` (campo 12 do mesmo global). Três candidatos tipados indexados; um corpo novo, apenas índices 35–38, e uma desserialização. Produtor de `currentDT`, unidade, relógio/FPS e execução real continuam não comprovados; `wantedFPS` e `Boot.speed` não investigados. [Relatório e limites](research/DEAD_CELLS_HASHLINK11_REPORT.md).

Hash da cópia preservado antes/depois; jogo não executado. [Prompt integral arquivado](../tasks/archive/2026-10-21-codex-hashlink11-timer-dt.md), lane Codex **IDLE**. Sol IDLE confirmado; relatórios anteriores, código/arte/gameplay, PR #6/#7, interiores e temporários bloqueados preservados. **Não iniciar HashLink 12 automaticamente.**

## HashLink 10 — argumento de updateAll formado em Boot.update (21/10/2026)

**CONCLUÍDA:** `Boot.update` (`f@6131`, índice 71) chama diretamente `f@617`. O argumento F64 é formado localmente pelo produto de `hxd.Timer.dt`, `hxd.Timer.wantedFPS` e `Boot.speed`, seguido de multiplicação por 1 convertido para F64. Uma fonte direta encontrada no filtro; um corpo novo e uma desserialização. Escritores/valores dos campos, unidades, relógio/FPS real e execução concreta continuam não comprovados. [Relatório e limites](research/DEAD_CELLS_HASHLINK10_REPORT.md).

Hash da cópia preservado antes/depois; jogo não executado. [Prompt integral arquivado](../tasks/archive/2026-10-21-codex-hashlink10-updateall-input.md), lane Codex **IDLE**. Sol IDLE confirmado; relatórios anteriores, código/gameplay/assets, PR #6/#7, interiores e temporários bloqueados preservados. **Não iniciar HashLink 11 automaticamente.**

## HashLink 09 — chamador de Process._update confirmado (21/10/2026)

**CONCLUÍDA:** `libs.$Process.updateAll` (`f@617`) chama diretamente `f@620` no índice 18, encaminhando seu próprio parâmetro F64 e um objeto tipado `libs.Process`. Zero redefinições explícitas do registrador numérico no corpo; isso não prova unidade/relógio, produtor anterior nem execução com uma instância concreta de `pr.Game`. Duas fontes de chamadas diretas indexadas; somente um corpo examinado, uma desserialização. [Relatório e limites](research/DEAD_CELLS_HASHLINK09_REPORT.md).

Hash da cópia preservado antes/depois; jogo não executado. [Prompt integral arquivado](../tasks/archive/2026-10-21-codex-hashlink09-update-input.md), lane Codex **IDLE**. Sol IDLE confirmado; relatórios anteriores, código/gameplay/assets, PR #6/#7, interiores e temporários bloqueados preservados. **Não iniciar HashLink 10 automaticamente.**

## HashLink 08 — tmod herdado e escritor confirmados (21/10/2026)

**CONCLUÍDA:** `pr.Game` (tipo 146) herda de `libs.Process` (tipo 121) o campo F64 `tmod`, índice 7. `libs.$Process._update` (`f@620`) escreve nele o produto do parâmetro F64 recebido por `speedMod` da mesma instância. Guardas locais `paused`/`destroyed` antecedem a escrita. Dois candidatos tipados encontrados; somente um escritor/corpo examinado, uma desserialização. Não comprovados o chamador com uma instância concreta de Game, produtor/unidade do parâmetro, valores runtime, relógio/FPS ou política global de pausa. [Relatório e limites](research/DEAD_CELLS_HASHLINK08_REPORT.md).

Hash da cópia preservado antes/depois; jogo não executado. [Missão arquivada](../tasks/archive/2026-10-20-codex-hashlink08-game-tmod-producer.md), [lane Codex](../tasks/CODEX_CURRENT_TASK.md) **IDLE**. Sol IDLE confirmado; relatórios anteriores, código/gameplay/assets, PR #6/#7 e temporários bloqueados intactos. **Não iniciar HashLink 09 automaticamente.**

## HashLink 07 — escritor de TMOD e origem imediata confirmados (20/10/2026)

**CONCLUÍDA:** uma desserialização e um escritor/corpo inédito examinado. Nos índices 0–3 de `pr.Game.postUpdate` (`f@687`), confirmado o encaminhamento do campo de instância `tmod` (F64) para `SpriteLib.TMOD` (global 94, tipo 586, campo 5), sem cálculo/conversão entre leitura e escrita. Seis candidatos tipados localizados; apenas um interpretado. Quem preenche `tmod`, relógio produtor, unidade, pausa global, FPS e renderização continuam não comprovados. [Relatório e limites](research/DEAD_CELLS_HASHLINK07_REPORT.md).

Hash da cópia preservado antes/depois; jogo não executado. [Missão arquivada](../tasks/archive/2026-10-20-codex-hashlink07-tmod-writers.md), lane Codex **IDLE**. Sol IDLE confirmado; relatórios anteriores, código/gameplay/assets, PR #6/#7 e temporários bloqueados intactos. **Não iniciar HashLink 08 automaticamente.**

## HashLink 06R — chamador e origem imediata do avanço confirmados (20/10/2026)

**Verificação relatada pelo Codex e fornecida pelo usuário:** o usuário declarou obter Dead Cells pela Steam e duplicar a pasta para análise sem alterar o original. A comparação read-only reportou SHA-256 idênticos original/cópia: `deadcells.exe` `3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025` (igual ao histórico HashLink 02–05) e `deadcells_gl.exe` `06489415f452556dd2fd6e211924934a6d94b440e92afd2add0720d1763c1e4a`. Os campos `FileVersion`/`ProductVersion` estão vazios: **rótulo comercial 35.8 não comprovado**. Identidade comprovada para os arquivos comparados; permissões aplicáveis permanecem requisito. Esta verificação **não incluiu nova análise HashLink**.

**RETOMADA CONCLUÍDA:** uma desserialização e um único corpo novo, `HSprite.sync` (`f@1924`). Confirmada chamada direta a `f@1210`, com argumento escolhido entre `SpriteLib.TMOD` e o produto de `RenderContext.elapsedTime` por `Timer.wantedFPS`, conforme o teste NaN local e a guarda `needUpdates`. Escritores dos campos, relógio produtor, unidade/FPS, renderização e ligação direta `f@1210 → f@1178` continuam não comprovados. [Relatório 06R e limites](research/DEAD_CELLS_HASHLINK06R_REPORT.md). Hash da cópia preservado antes/depois; nenhum código ou asset proprietário publicado.

Missão [arquivada](../tasks/archive/2026-10-20-codex-hashlink06r-resume.md), Codex **IDLE**. A [HashLink 06 original](research/DEAD_CELLS_HASHLINK06_REPORT.md) permanece inalterada com BLOCKER **historicamente correto**, anterior à conferência Steam/cópia e à retomada. Gameplay/arte/runtime, PR #6/#7 e limpezas bloqueadas preservados. **Não iniciar HashLink 07 automaticamente.**

## HashLink 06 — bloqueio de procedência; encerramento documental (20/10/2026)

**BLOCKER antes de acessar o binário.** A missão foi autorizada com a condição de confirmar a procedência legítima do exemplar. REA 01 e HashLink 05 mantêm essa procedência não autenticada; os registros consultados não resolveram a condição. Zero chamadores examinados, zero funções inéditas, zero desserializações; não é uma busca negativa de referências. Origem do argumento de `f@1210`, relógio/unidade/FPS, renderização e ligação direta a `f@1178` permanecem não comprovados. [Relatório e limites](research/DEAD_CELLS_HASHLINK06_REPORT.md).

Sol IDLE e nenhum outro trabalho NARULEM ativo identificado nos inventários disponíveis. Missão [arquivada com bloqueio](../tasks/archive/2026-10-20-codex-hashlink06-caller-clock.md); lane Codex **IDLE**. Somente documentação alterada; gameplay/assets, PR #6, PR #7 e temporários antes bloqueados preservados. Não iniciar HashLink 07 nem retomar a análise sem resolver a procedência e receber nova missão explícita.

## Cenário — composição estável entre níveis gráficos (20/10/2026)

**SOL / CORREÇÃO DE CÓDIGO INTEGRADA.** A pedido do usuário, o [PR #5](https://github.com/theuzimn/NARULEM/pull/5) foi mesclado na `main` como `58d7ac4578dd47a132d2b7f024349263a46bcd3e`. Antes, os presets Baixo/Médio mudavam parallax/foreground e `Landscape.update()` escondia objetos persistentes do fundo conforme `backgroundQuality`; isso alterava a composição percebida ao mudar a qualidade. Agora os presets preservam parallax e camadas de primeiro plano, a qualidade não elimina imagens permanentes de fundo, e perfis salvos não customizados são atualizados para a nova configuração, mantendo volumes e ajustes pessoais independentes. O perfil Custom mantém overrides explícitos. Resolução, efeitos, partículas e iluminação continuam ajustáveis.

**CI NODE24 REAL (run `39399551895`) — SUCCESS:** 30/30 testes Vitest (25 existentes + 5 novos), typecheck, lint e build de produção aprovados. **Limite:** ainda falta comparar imagens do mesmo lugar/câmera/viewport em Baixo e Alto para confirmar que o problema visual relatado das montanhas desapareceu. Correção focalizada de política de camadas, não demonstração completa de equivalência pixel a pixel. Assets/sprites de floresta gerados em conversa são **estudos visuais, não importados no jogo**; recorte/alpha/escala/pipeline e integração visual ainda pendentes. Sem alterações de gameplay, servidor, hitbox, multiplayer ou personagem. **QA01 Animation Lab permanece encerrada e Codex IDLE.**

## Animation Lab QA01 — integração visual concluída (20/10/2026)

Ressalva de ambiente: lint completo local encontrou quatro `no-undef` em script antigo ignorado de `test-results/motion-reference-2026-10-16`, fora da missão; triagem registrada para Sol. Não implica falha dos 25 testes nem aprovação do lint global local.

Inspetor separa quadro solicitado e frame lido do objeto Phaser após atribuição, autoria, cadência da cena e tempo da prévia. Timing Beta por fase e dados indisponíveis explicitados; sem alegar confirmação de pixels/GPU. Base final sincronizada `35f1ed8`; 25 testes do relógio aprovados, 108 comparações no navegador e revisão desktop/mobile documentadas. [Relatório, reprodução e limites](ANIMATION_LAB_QA01_REPORT.md). Relógio/combate/assets não editados pelo Codex; Foundation02 continua reprovada. Missão arquivada, Codex **IDLE**. Aba de revisão fechada; encerramento do servidor temporário via terminal **BLOCKED** por aprovação indisponível, sem contorno. Não iniciar outra missão.

## Animation Lab — correção lógica integrada e CI aprovado (20/10/2026)

**CONCLUÍDO — CAMADA LÓGICA DO RELÓGIO E LINT.** O PR [#4](https://github.com/theuzimn/NARULEM/pull/4) integrou na `main` (`3b2e7aec4cf99932a0b4a5896d2ea94b6988f649`) o fix do limite de loop a 30 FPS, os 9 testes do Sol, os 16 testes do Jules, correções pontuais da configuração ESLint e de um script de revisão Playwright. O GitHub Actions em **Node 24**, run `39368071609`, concluiu **SUCCESS** (job `118449378134`): **25/25 Vitest**, typecheck, lint completo e build de produção **aprovados**. Isso substitui os resultados inconclusivos de QA03/QA04 na base Node22. Os antigos PRs #1, #2 e #3 foram **fechados sem merge individual**, pois suas alterações foram consolidadas no PR #4. Lane **Jules IDLE**, **Sol IDLE**.

**HISTÓRICO DA PENDÊNCIA — CODEX QA01 VISUAL:** os arquivos visuais locais não foram incluídos no PR #4 nem descartados. Essa entrega foi retomada e concluída na QA01 acima, com a base lógica atual sincronizada e nova validação. Aprovação funcional do inspetor não é aprovação estética dos personagens. Nenhum gameplay, servidor, multiplayer ou asset foi alterado na integração.

## Animation Lab — relógio de prévia Sol (19/10/2026)

**LÓGICA PUBLICADA; NÃO TESTADA EM CHECKOUT/REVISÃO VISUAL NESTA ENTREGA.** `client/src/game/lab-clock.ts` centraliza avanço em milissegundos, com loop, one-shot, pausa e stepping; `WorldScene.updateLab` passa a reutilizar esse relógio em Beta 0.4 / Foundation01 / Library, removendo o descarte de deltas acima de 100 ms. Testes de regressão adicionados em `tests/lab-clock.test.ts` e telemetria opcional estendida em `presentation-types.ts` (sem preencher novos campos ainda). [Auditoria, contratos e QA pendente](ANIMATION_LAB_TIMING_2026_10_19.md). Sol arquivado, gameplay/servidor/shared/assets intactos. Próxima integração visual via Codex exige testes locais e confirmação estética/funcional; **não declarar APROVADO** antes disso.


## HashLink 05 — progresso até solicitação de quadro (19/10/2026)

Uma desserialização e um corpo inédito: `f@1210` / `AnimManager._update`. Confirmada dependência local de parâmetro F64 → progresso acumulado → cursor → quadro da sequência → solicitação virtual ao sprite. Origem/unidade do tempo, playback real e chamada direta a `f@1178` **não comprovados**; observada a mesma interface visual. [Relatório e limites](research/DEAD_CELLS_HASHLINK05_REPORT.md). EXE inalterado, jogo não executado, gameplay/assets intactos. Limpezas bloqueadas respeitadas, sem novos temporários de análise. Missão arquivada; Codex **IDLE**. Sequência planejada encerrada; não iniciar HashLink 06, Body Blockout03 ou Proxy05c automaticamente.

## HashLink 04 — solicitação de quadro e estado da instância (19/10/2026)

Uma desserialização read-only e um corpo novo: `f@1178` / `AnimManager.setFrame`. Confirmado caminho local que compara `spr.frame`, encaminha solicitação à interface `setFrame` do sprite quando diferente e grava `AnimInstance.lastFrame`. Avanço temporal, execução de playback e efeito final no sprite **não comprovados**. [Relatório e limites](research/DEAD_CELLS_HASHLINK04_REPORT.md). Hash do EXE preservado; jogo não executado; gameplay/assets intactos. Limpezas bloqueadas respeitadas, sem novos temporários de análise. Missão arquivada; Codex **IDLE**. Foundation02 reprovada preservada; Body Blockout03 e Proxy05c não iniciados.

## HashLink 03 — encaminhamento de animação demonstrado (19/10/2026)

CrashLink existente reutilizado; uma desserialização e três funções examinadas. Nenhum chamador resolvido de `f@1867` no recorte `tool.Weapon`; demonstrado `animId` → chamada ao gerenciador → armazenamento/consulta de grupo visual. Escrita final no sprite, playback e fluxo completo de combate **não comprovados**. [Relatório e limites](research/DEAD_CELLS_HASHLINK03_REPORT.md). Hash do EXE preservado; jogo não executado; gameplay/assets intactos. Bloqueio anterior de limpeza respeitado, sem novos temporários de análise. Missão arquivada; lane Codex **IDLE**; Foundation02 e Proxy05c não retomados.

## HashLink 02 — primeiro elo estático demonstrado (19/10/2026)

CrashLink 0.0.9 validado em fixture livre e no HLB v5 local: parsing completo, uma função examinada, vínculo entre identificadores da cadeia de golpes da arma e grupo de animação do sprite. Input, impacto, timing e máquina de estados completa **não comprovados**. [Relatório e limites](research/DEAD_CELLS_HASHLINK02_REPORT.md). EXE inalterado; jogo não executado; bytecode somente em memória; nenhum conteúdo proprietário publicado. Entrega documental verificada no GitHub (`7759f7e`), gameplay/assets preservados. Limpeza desta missão **BLOCKED** antes da execução: zero removido; 1.035 temporários reproduzíveis / 18.078.928 bytes permanecem fora do checkout, sem bytecode do jogo. Missão arquivada, lane Codex **IDLE**; Foundation02 e Proxy05c não retomados.

## REA 01 — pesquisa encerrada com limite de cobertura (19/10/2026)

REA 6.7.0 / Ghidra 12.1.4 analisaram passivamente um executável local e três rotinas do carregador; módulo HashLink v5 embutido confirmado por recurso, referências e cabeçalho. A cadeia ataque → estado → animação → impacto **não foi resolvida** pelo provider nativo. [Relatório, evidências, limitações e proposta original](research/DEAD_CELLS_REA_COMBAT01_REPORT.md). Sessão fechada, sem limpeza pendente; hash do executável preservado. Entrega somente documental; runtime/gameplay/assets intactos. Missão arquivada, lane Codex IDLE; Foundation02 e Proxy05c não retomados.

## Hero Character Foundation 02 — candidata para avaliação (16/10/2026)

**CONFIRMADO:** bases masculina/feminina adultas facetadas, material neutro sem roupa/cabelo final, superfície corporal compartilhada de 2930 vértices/5168 polígonos, rig independente de 23 ossos e dois sockets. Fonte `art/characters/hero-foundation02/narulem_hero_foundation02.blend`. Topologia/cadeia NPC adaptadas com novos planos, forma feminina, pesos e corretivos; fonte NPC intacta. Rig de 24/30 ossos anterior exige retarget offline, ainda não executado.

Adendo de estudo cumprido: cinco leituras integrais; vídeo coberto visualmente em toda a duração por amostragem e análise densa dos playbacks finais, comparados ao transcript. Original de 126.904.855 bytes em Git LFS, enviado no commit `a64a886`; pointer e conteúdo remoto completo conferidos por SHA256 `c3edea8817ca552c440a514dd6c3485b0816341ec53b85bde1be2bfa31779d41`. Evidência: `docs/references/motion/full_body_action_shot_2026-10-16.verification.json`. Não copiada a coreografia/personagem ou a translação agressiva dos ombros.

Aplicação: braços neutros baixados, planos dos cotovelos revistos, clavículas ancoradas ao tórax com comprimentos preservados. Dez poses extremas em frente/3⁄4/lado/costas; idle e exercício original de compressão/extensão/recovery, 24 quadros/12 fps cada. Estimativa geométrica do centro corporal dentro do apoio das solas; densidade uniforme é aproximação, não simulação biomecânica.

Validação 3D: 122 amostras das duas bases, sem interseções não adjacentes ou cruzamentos com a cabeça fora da junção do pescoço. Apoio, ligações, escala óssea e fechamento passaram. Pixel: 200 renders de fontes reabertas, 64×80 vs 56×70, paleta comum de 31 cores, alpha binário. Navegador: 80 poses/vistas, 96 quadros, 384 comparações exatas de pixels, 1×/0,5×/pausa/stepping, offline e HTTP200, desktop/390 px sem overflow ou erros JS.

Prévia: `client/public/art-review/hero-foundation02/index.html`. [Revisão e limites](HERO_CHARACTER_FOUNDATION_02_REVIEW.md); [compatibilidade](HERO_FOUNDATION_02_RIG_COMPATIBILITY.md); [missão arquivada](../tasks/archive/2026-10-16-codex-hero-foundation02.md). **POLISH / aprovação estética pendente. Lane Codex IDLE. PARAR.** Proxy05c preservado e não executado; nenhum gameplay, servidor, combate, save, quest, NPC ou personagem de runtime alterado.

**Entrega confirmada em `main` e `codex/hero-foundation02`:** produção `46b7101`, ajuste de integridade portátil/receita de estudo `d1cd8a1cfaeefdde3320d3079c0dd3add6b77e74`. Oito arquivos críticos foram relidos do GitHub e comparados por SHA256, incluindo `.blend`, prévia, manifestos e task. Texto comparado com a normalização LF do Git; binários byte a byte. Evidência: `art/characters/hero-foundation02/remote-verification.json`. Fonte final SHA256 `787db580a271a0c658816a287d82b13474aff36ce32120dce19f7ecb93e67c86`.

**Fechamento 17/10 — limpeza BLOCKED:** a revisão automática recusou o comando antes da execução (`blocked by policy`, sem motivo adicional). Nenhum arquivo removido, 0 bytes liberados. Permanecem 295 arquivos/162.546.222 bytes entre renders/capturas temporárias, backup, seis atlas antigos não publicados, caches Python e cache LFS; a cópia de trabalho do vídeo (126.904.855 bytes) também continua hidratada. A troca dessa cópia por pointer não ocorreu. Detalhes em `art/characters/hero-foundation02/cleanup.json`. Nenhuma tentativa por outro meio e nenhuma limpeza antiga bloqueada foi repetida. Fonte original do usuário, saves e entregas preservados.

## NPC modular 01 — piloto visual para aprovação (16/10/2026)

Missão explícita do usuário substituiu a prioridade do espadão 05c; seu prompt foi preservado em `tasks/pending/weapon-proxy05c.md`, sem execução. Sol permanece IDLE. Piloto isolado, sem substituir NPCs do jogo.

CONFIRMADO: uma malha corporal facetada com variantes masculina/feminina na mesma topologia; rig compartilhado de 25 ossos, 11 sockets, 33 módulos e nove materiais reutilizados. Seis composições originais: ferreiro, comerciante, guarda, trabalhador, viajante e civil. Fonte `art/characters/npc-modular01/narulem_npc_modular01.blend`, SHA256 `6ddbb4c4e32c40060ce89dc6f2b7ac46d5f6d49c8bd7a524861f2725a9daf680`.

Oito actions comuns na fonte; três renderizadas para todos os seis NPCs: idle/gesto a 12 fps e caminhada a 24 fps, 24 quadros cada, total432 quadros/18 atlas 96×128. Prévia `client/public/art-review/npc-modular01/index.html` mostra seis lado a lado, bases M/F, quatro vistas, catálogo real de peças, 1×/0,5× e stepping. Proporção adulta preservada; saída pixelada candidata, escala de gameplay ainda não integrada.

Reabertura/pesos/escala/fechamento em 2.352 amostras passaram. Auditoria adicional de 864 amostras: sockets com erro máximo 0,000061 mm, continuidade dos membros com erro máximo 0,001325 mm, punhos fora do envelope do torso e apoio consistente. Um excesso de alcance das pernas foi corrigido na autoria, sem relaxar a validação. Máscara interna de roupas ajustada para preservar canelas sob saia/calça curta. Não é prova contínua de todas as colisões de tecido. Limites: rosto/mãos simples, marcha econômica, sem simulação de roupa e cinco actions ainda sem revisão pixelada completa.

Gameplay, servidor, IA, diálogo, quests, mapas, saves, herói, arsenal e combate intactos. **POLISH, aprovação estética pendente. Parar nos seis NPCs.** Processo/reprodução: [NPC_MODULAR_01_REVIEW.md](NPC_MODULAR_01_REVIEW.md). Não promover automaticamente ao runtime nem expandir população. Navegador final: 432 quadros percorridos, controles 1×/0,5×/stepping, 390 px e desktop sem overflow, HTTP200 e zero erros JS. Export final com 61 cores globais e alpha binário.

**Entrega NPC01 verificada:** commit de produção `f46acff`, 142 arquivos/124 binários conferidos em `main`. **Limpeza BLOCKED:** revisão automática recusou antes da execução (`blocked by policy`, sem motivo adicional); zero arquivos removidos/zero bytes liberados. Permanecem 519 arquivos/18.413.387 bytes de temporários, logs, cache e backup reproduzível. Não contornar a recusa. Lane Codex IDLE, aprovação estética pendente.

## Weapon Proxy 05 — piloto renderizado; aprovação estética pendente (15/10/2026)

Bloqueio resolvido: SVG corrompido removido e substituído por `docs/references/weapon_proxy05_motion_board.png` válido (1448×1086), aberto e conferido visualmente antes da autoria. Desbloqueio confirmado em `main`, commit `b3e9739`. Escopo técnico da missão preservado.

Somente os três ataques do espadão foram reautorados: carga sustentada, aceleração tardia, pelve antecipada, plantio antes da descarga e absorção lombar/tórax/cabeça. Arcos lateral, ascendente oblíquo e descendente diagonal mantidos. Mãos conservam amplitude em 401 fases equivalentes. Fonte `art/weapons/proxy01/greatsword.blend`, SHA256 `f813b12135a757a2e9786fe6a171c7cccde8833961f2ac2fad29960c02f9ef96`; cinco clips/228 quadros em `client/public/art-review/weapon-proxy05/index.html`. Prévia04/05 por ataque,1×/0,5×, pausa/stepping/pranchas/curvas de velocidade.

Fonte reaberta passou em 1.797 amostras a 1/8 de quadro, mais 66 a 1/64 nas passagens próximas, sem colisões reprovadas. Mesmos 21 volumes/204 pares e costuras anatômicas locais do04; não é prova matemática contínua. Malhas, rig de 30 ossos, materiais, câmera, guarda/defesa e outras oito fontes preservados. Nenhuma mudança de gameplay, servidor, dano, stamina, hitboxes, combo, saves ou catálogo. Sem VFX ou propagação.

Pranchas pixeladas e diagnóstico 3D inspecionados; navegador validou196 quadros do04 + 228 quadros do05, controles,1×/0,5×, hashes e 390 px sem erros JS/overflow. [Revisão e reprodução](WEAPON_PROXY_05_REVIEW.md). **POLISH, aguardando aprovação estética; parar no piloto.** Entrega confirmada em `main` e `codex/weapon-proxy05`, commit `864554e`; 40 arquivos (18 binários) conferidos com o remoto. Lane Codex IDLE.

**Fechamento 16/10 — limpeza local BLOCKED:** revisão automática recusou a exclusão antes de executar (`blocked by policy`, sem motivo adicional). Nenhum arquivo removido, 0 bytes liberados. Restam 313 arquivos / 42.793.979 bytes entre temporários05, nove logs e um cache. Caminho conferido dentro do checkout, sem reparse points; não contornar a recusa. Preview/fontes/saves preservados. Pendências antigas 01/02/03/04 não foram repetidas.

## Weapon Proxy 04 — espadão validado; aprovação estética pendente (15/10/2026)

Somente o piloto do espadão foi alterado: ataque 01 lateral, 02 ascendente oblíquo, 03 descendente diagonal, com recuperação por fora do corpo. Guarda e defesa usam a mesma base baixa lateral. Amplitude 3D das mãos relativa ao peito preservada/ampliada; braços, ombros, quadril, tronco e apoios acompanham. Não houve propagação para outras famílias ou integração ao gameplay.

Fonte editável `art/weapons/proxy01/greatsword.blend`; cinco atlas/196 quadros e player com cinco painéis independentes, reprodução 1×, stepping, pranchas e GIFs em `client/public/art-review/weapon-proxy04/`. Fonte salva/reaberta passou em 1.541 amostras a cada 1/8 de quadro, mais 66 amostras locais a 1/64, sem colisões reprovadas. Detector passou em 228 casos adversariais. Os volumes são ferramentas de autoria, com costuras anatômicas locais explícitas; não são hitboxes do jogo nem prova matemática de colisão contínua.

Malhas/pesos, materiais, câmera, ossos de repouso e outras oito fontes preservados. Pranchas pixeladas e diagnóstico 3D inspecionados; Chromium percorreu 196 quadros e validou controles/1×/390 px sem erros JS. Gameplay, servidor, dano, stamina, hitboxes, combo, saves e catálogo intactos. [Revisão e evidências](WEAPON_PROXY_04_REVIEW.md), [missão arquivada](../tasks/archive/2026-10-15-codex-weapon-proxy04.md). **POLISH: parar no piloto e aguardar aprovação estética.**

Branch de produção `codex/weapon-proxy04`, base `132acb9`; entrega integrada a `main` no commit `3f0bd3b57191daf5257f3300e2c78841648fcd85`. HEAD remoto e os hashes dos 17 binários conferidos após o push. Lane Codex IDLE.

**Limpeza local BLOCKED:** revisão automática recusou a remoção antes de executar, com `blocked by policy`, sem motivo adicional. Restam **539 arquivos / 20.808.032 bytes**: temporários 439 / 20.521.042 bytes, logs 98 / 235.222 bytes e caches 2 / 51.768 bytes. Nenhuma limpeza realizada; 0 bytes liberados. Dois logs do preview ativo foram preservados fora dessa contagem. Não contornar a recusa. As pendências antigas 01/02/03 abaixo permanecem separadas e não foram repetidas.

## Weapon Proxy 03 — entregue; aprovação estética pendente; limpeza bloqueada (13/10/2026)

Resposta ao feedback de mãos comprimidas perto do peito: guarda baixa, trajetórias amplas das mãos e extensão real dos braços. Somente o espadão foi alterado, incluindo stance_idle, attack_01/02/03 e defesa coerente com a nova guarda. Ataques de 1,67–1,83 s com preparação e recuperação maiores; tempos apenas visuais. **POLISH, aprovação estética pendente. Parar no piloto.**

Fonte editável `art/weapons/proxy01/greatsword.blend`; cinco atlas/184 quadros, GIFs comparativos e player offline em `client/public/art-review/weapon-proxy03/`. A comparação usa Proxy02 como antes e diferencia tempo real de inspeção por fase. Amplitude horizontal da mão relativa ao peito: 9,72→22,41 px, 4,99→19,44 px e 8,24→27,43 px nos ataques 01/02/03. Cotovelo direito chega a 157,7–162,2°.

Fonte reaberta, estrutura, grips, comprimentos, contatos e fechamento passaram. Outras oito fontes byte a byte idênticas. Atlas/pranchas inspecionados; Chromium offline percorreu 184 quadros, controles e ambos os modos, com 390 px sem overflow e sem erros JS. Servidor, gameplay, saves, catálogo e assets jogáveis preservados. Limites visuais: segundo grip se sobrepõe em algumas poses altas; ataques 01/03 compartilham finalização semelhante. [Revisão completa](WEAPON_PROXY_03_REVIEW.md), [missão arquivada](../tasks/archive/2026-10-13-codex-weapon-proxy03.md). Lane Codex IDLE; propagação exige aprovação e missão posterior.

Branch `codex/weapon-proxy03`, base `10385b9`. Entrega integrada a `main` no commit `12d3defbdfd6cec9168bbbf3706accf5a2264100`; HEAD remoto e hashes dos 16 binários (fonte/atlas/GIFs/pranchas) conferidos após o push.

**Pendência operacional / BLOCKED — limpeza local:** revisão automática recusou a remoção antes da execução com `blocked by policy`, sem motivo adicional. Permanecem 188 arquivos / 7.194.487 bytes em `test-results/weapon-proxy03`, seis logs / 57.148 bytes e cache da receita / 21.371 bytes: total **7.273.006 bytes**. Nenhuma limpeza realizada; 0 bytes liberados. Não contornar a recusa por outra ferramenta. Pendências das missões 01/02 continuam separadas.

## Weapon Proxy 02 — entregue no GitHub; limpeza local bloqueada (13/10/2026)

Missão visual: 22 clips revisados nas nove famílias, incluindo todos os attack_03, doze secundários e a guarda do espadão. Outros 23 clips preservados com curvas idênticas à entrega 01. Fontes editadas incrementalmente em `art/weapons/proxy01/`; geometria, rig, materiais, câmera e bindings conservados. Personagem inteiro participa da preparação, transferência e recuperação; manoplas incluem impulso pelo calcanhar traseiro com ponta apoiada.

Comparação pixelada em `client/public/art-review/weapon-proxy02/index.html`, com 352 quadros novos e referência direta aos exports anteriores para os clips preservados/antes. Mesmos FPS, 16 quadros e paleta de 32 cores. Estado artístico **POLISH, aprovação estética pendente**, sem integração ao gameplay. Processo/limites: [WEAPON_PROXY_02_REVIEW.md](WEAPON_PROXY_02_REVIEW.md).

Validação passou: fontes reabertas e comparadas ao commit `805279a`; 720 quadros avaliados, grips com erro máximo de 0,244 mm, ponta do pé traseiro com deslocamento máximo de 0,0003 mm; pranchas antes/depois inspecionadas. Player offline percorreu 720 pares, reproduziu attack_03 a 1×/0,5×, verificou controles/filtros/pose final e viewport 390 px, sem erros JavaScript. Não foi repetida a bateria histórica do jogo.

Servidor, arsenal, combate, inventário, mapa, menu/HUD e assets jogáveis permanecem iguais. Branch de produção `codex/weapon-proxy02`, base `3120879`, integrada a `main` no commit `df815a895e2b3d82e8cf664244828dbd37f2f4b8`. Envio remoto e hashes das fontes/atlas conferidos. [Missão arquivada](../tasks/archive/2026-10-13-codex-weapon-proxy02.md); lane Codex IDLE para produção.

**Pendência operacional / BLOCKED da missão 02:** remoção automática recusada antes da execução com `blocked by policy`, sem motivo adicional. Permanecem 387 arquivos / 14.324.272 bytes em `test-results/weapon-proxy02`, mais oito logs da missão e um cache da receita (150.483 bytes), total **14.474.755 bytes**. Nenhuma limpeza executada, 0 bytes liberados. Não contornar a recusa por outra ferramenta. A pendência antiga da missão 01 continua separada, conforme o registro abaixo.

## Weapon Proxy 01 — entrega no GitHub; limpeza local bloqueada (13/10/2026)

Missão da lane Codex: nove proxies graybox originais e 45 clips de corpo + arma, total de 720 quadros. Fontes editáveis em `art/weapons/proxy01/`; galeria pixelada em `client/public/art-review/weapon-proxy01/index.html`; processo e limitações em `docs/WEAPON_PROXY_01_REVIEW.md`. Fontes reabertas no Blender, grips/alpha/paleta/enquadramento conferidos, pranchas inspecionadas e player offline testado. Aprovação estética pendente: BLOCKOUT, sem promoção ao gameplay.

Entrega confirmada em `main`, commit `805279a21ffd05574c2639c21552d322976fbdf9`; HEAD remoto e hashes de fontes/atlas conferidos depois do envio. Missão e resultado em [tasks/archive/2026-10-13-codex-weapon-proxy01.md](../tasks/archive/2026-10-13-codex-weapon-proxy01.md). Lane Codex IDLE para produção, aguardando feedback estético ou nova missão.

**Pendência operacional / BLOCKED:** a ferramenta recusou a limpeza automática com `blocked by policy`, sem motivo adicional, inclusive na tentativa simplificada por caminho literal. Permanecem 773 arquivos / 27.514.783 bytes em `test-results/weapon-proxy01` e dois caches identificados (46.268 bytes). Alvo local conferido dentro do checkout, ignorado pelo Git e sem reparse points. Nenhuma limpeza executada: 0 bytes liberados. Não contornar a recusa por outra ferramenta. Esta pendência não exige refazer os assets já entregues.

Servidor, regras, arsenal e arte jogável preservados. As nove famílias desta missão não alteram o catálogo canônico; a corrida v4 e o catálogo de 248 entradas anteriores permanecem iguais. As seções seguintes registram o histórico anterior.

## Fluxo vigente — execução local sem acúmulo no SSD (12/10/2026)

O usuário esclareceu a preferência: o notebook está autorizado para programação, edição, testes e renderização. A orientação anterior de trabalho exclusivamente remoto foi substituída. Ao encerrar cada missão, enviar o resultado ao GitHub, verificar o envio e limpar os temporários, caches, artefatos reproduzíveis e cópias redundantes que possam ser removidos com segurança. Manter somente a cópia de trabalho necessária, sem acumular pacotes/exportações a cada versão.

AGENTS.md registra a regra permanente e os critérios de limpeza. Prévia no chat para aprovação; ZIPs/downloads não são a entrega padrão. Saves e arquivos únicos não enviados continuam protegidos e fora do Git quando privados. A liberação de espaço depende da verificação de cada alvo, não de apagar indiscriminadamente a pasta do jogo.

Nesta correção foram atualizadas somente as instruções. Nenhuma limpeza de arquivos antigos ou renderização foi executada; não há espaço liberado a declarar. Gameplay e arte permanecem iguais, candidata v4 ainda POLISH e lane Codex IDLE. Não é necessário configurar execução em nuvem para continuar usando o pipeline local já validado.

## CONFIRMADO — importação do snapshot local Beta 0.4 em 12/10/2026

Este adendo substitui como estado operacional as seções históricas Beta0.3/PLANEJADO abaixo; elas foram mantidas como histórico, não como trabalho a refazer. Base remota anterior: `3f2b649731a287c41cbe47497b929754ef976dc3`. Snapshot local importado sem mudanças de gameplay:683 arquivos / 26.553.531 bytes, com manifesto e backup privados; os hashes de código/assets foram comparados na cópia.

- Versão real do pacote:0.4.0. Cliente Phaser3.90/TypeScript/Vite; servidor Node24+,ws8,SQLite nativo em PlayerRepository. Código em client/src,server/src,shared; assets em client/public/assets.
- Menu, carregamento, configurações/perfis, Animation Lab, ambiente/luz e51faixas legadas já implementados. Conteúdo Vale/Elyra, dez categorias/30armas mais espada legada, inventário, quests e autoridade preservados.
- Fontes reais Blender Foundation01, motion-v2, motion-v3 e motion-v4 importadas. Foundation tem3ciclos; motion-v2 tem9clips; v3 acrescenta corrida humana/heroica; v4 refina apoio, propulsão e recuperação do calcanhar, com os mesmos 16 quadros/24 fps. Candidatos separados do corpo jogável, sem aprovação estética. Receitas aéreo/dash WIP não equivalem a exports.
- Catálogo: 248 entradas, 234 PLANNED, 14 POLISH, 0 APPROVED; destaque ART_run_athletic_v4. Não produzir a biblioteca toda numa missão nem promover conjunto parcial ao jogo.
- Estudo de referência12/10:13trechos/356capturas amostradas, relatório e receita do leitor versionados. Capturas/MP4 ficam fora do repo; MP4 ausente no caminho original. V4 foi produzida na missão artística anterior; a importação conserva os assets sem alterar a animação.
- Validação histórica em VALIDACAO.md; somente a validação mínima da importação é nova nesta missão. Não alegar nova campanha completa ou teste físico.
- Saves reais,dependências,builds,test-results,caches,.env e backups Blender excluídos do Git. A fonte local original permanece preservada fora deste checkout. Não copiar saves para testar.

Próxima continuidade visual: ler task Codex, revisar a candidata v4 com o usuário e o brief do estudo; limites em ATHLETIC_RUN_REVIEW.md, HEROIC_RUN_REVIEW.md e REFERENCE_VIDEO_STUDY.md. A lane Codex fica IDLE após concluir o bootstrap. Nenhuma feature nova autorizada pela tarefa de bootstrap.

Validação do bootstrap: `npm run build` e catálogo `--check` passaram. Código/assets conferidos por SHA256; saves e segredos conhecidos excluídos. Lane Codex IDLE; resultado em [tasks/archive/2026-10-12-codex-bootstrap-sync.md](../tasks/archive/2026-10-12-codex-bootstrap-sync.md). Checkout de trabalho: `outputs/narulem-github`, branch `main`; uso local novamente autorizado conforme o esclarecimento acima.

Última atualização deste cérebro: **2026-10-15**.

## Regra de confiança

Este documento descreve o último estado **confirmado por inspeção do snapshot Beta 0.3** e decisões posteriores de planejamento. Depois que o código atual for sincronizado com o GitHub, o repositório passa a prevalecer sobre esta fotografia histórica.

## CONFIRMADO — versão inspecionada

Última versão inspecionada pelo chat principal: **Beta 0.3**.

### Fundação técnica conhecida

- jogo 2D online, browser-first;
- arquitetura separada em cliente/servidor/shared;
- cliente baseado em TypeScript + Phaser + Vite;
- servidor Node.js + TypeScript com comunicação multiplayer em tempo real/Colyseus na fundação usada nas versões iniciais;
- persistência inicial local com abstração planejada para migração futura a PostgreSQL;
- servidor autoritativo para regras importantes;
- suporte pensado para PC/web/mobile e evolução para PWA/wrappers instaláveis.

A estrutura exata deve ser reconfirmada quando o código for importado para este repositório.

## CONFIRMADO — gameplay e conteúdo

- Vale de Narulem como região inicial existente;
- Bosque de Elyra como segunda região jogável significativa;
- clima sincronizado com estados como céu aberto, chuva, névoa e vento;
- mapa mundi com 12 macro-regiões planejadas;
- mapa local;
- multiplayer funcional como pilar do projeto;
- inventário, drops, coleta/mineração e interações básicas;
- quests e segredos;
- Guardião do Vale como boss existente;
- elite/inimigos próprios em Elyra;
- parry e perfect parry;
- dash;
- stamina;
- categorias variadas de armas;
- HUD e controles mobile em evolução.

## CONFIRMADO — arsenal

A Beta 0.2/0.3 consolidou 10 famílias de arma como referência atual:

1. espada curta;
2. espada;
3. espadão;
4. katana;
5. foice;
6. martelo;
7. lança;
8. adagas duplas;
9. picareta;
10. pá.

A Beta 0.2 possuía pelo menos 30 armas novas, além de arma de teste/legado. Os IDs e números exatos devem ser lidos do código quando sincronizado.

## CONFIRMADO — animação da Beta 0.3

A infraestrutura foi ampliada para cerca de 40 tracks/faixas de animação, incluindo locomotion, long idles, ações e stances por categoria de arma.

Porém, a avaliação visual concluiu que **quantidade de tracks não resolveu a qualidade de animação**.

Problemas ainda observados:

- personagem rígido;
- silhueta variando pouco entre poses;
- tronco excessivamente vertical;
- leitura fraca dos dois braços e duas pernas em várias ações;
- arma nem sempre parece realmente segurada;
- ataques ainda dependem demais de arco/VFX em vez de corpo conduzindo a arma;
- animações precisam de anticipation, weight, follow-through, center of mass e secondary motion melhores.

## CONFIRMADO — Elyra

Elyra foi um salto visual importante e possui identidade própria com floresta, água, ruínas, névoa, vegetação, NPC/interações, inimigos e elementos condicionados ao clima.

Problemas observados:

- repetição perceptível de árvores/assets;
- plataformas/geometria ainda muito visíveis como construção de fase;
- cenário em alguns pontos parece mais sofisticado que o personagem.

## PLANEJADO — mundo macro

O mapa mundi trabalha com as seguintes regiões de referência:

- Vale de Narulem;
- Bosque de Elyra;
- Escarpas de Ferro;
- Profundezas de Noctel;
- Pântano do Crepúsculo;
- Deserto de Solvar;
- Cordilheira Celeste;
- Ilhas Partidas / Mar das Ilhas Partidas;
- Ruínas de Asterion;
- Terras Quebradas;
- Submundo/Camadas Profundas de Ildra;
- Além do Véu / região secreta futura.

Nomes e fronteiras podem evoluir. Estar no mapa não significa estar jogável.

## PLANEJADO — Beta 0.4

A Beta 0.4 foi definida como um grande **Animation & Presentation Overhaul**. Ela ainda não deve ser considerada implementada sem código/capturas que provem isso.

Prioridades:

- personagem melhor definido;
- pipeline original 3D → rig → animação → render low-res → pixel sprite;
- animações de alta qualidade em vez de apenas mais frames;
- overhaul de ataques/espada/stances/grip;
- main menu de jogo real;
- loading screen real;
- fluxo boot → loading → menu → conexão → mundo;
- settings com Low/Medium/High/Ultra/Custom;
- ambiente animado;
- vento/foliage;
- iluminação dinâmica 2D;
- light shafts/god rays;
- normal maps seletivos;
- melhor câmera, VFX, áudio e integração visual;
- Animation Lab para revisão quadro a quadro.

Leia `docs/BETA_0.4_VISION.md` para detalhes.

## Estado do repositório

No momento da criação deste cérebro, o repositório GitHub foi criado primeiro como **cérebro/documentação**. O snapshot local completo do jogo ainda precisa ser sincronizado aqui.

Até essa importação ocorrer:

- não invente caminhos de código como se fossem confirmados;
- não considere este repositório uma cópia completa da Beta 0.3;
- a primeira tarefa operacional é conectar/importar a pasta local preservando este cérebro.
