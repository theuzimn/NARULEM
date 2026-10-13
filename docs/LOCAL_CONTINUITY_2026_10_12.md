# AGENTS.md — Continuidade e regras de NARULEM

**Arquivo histórico da continuidade local.** A pausa do GitHub descrita abaixo foi encerrada por pedido explícito do usuário em 12/10/2026. Após a importação, o checkout canônico é `outputs/narulem-github`; prevalecem o AGENTS.md da raiz, PROJECT_STATE e a task da lane visual. A pasta original foi preservada. Resultados antigos não significam testes repetidos nesta importação.

Este é o projeto EXISTENTE de longo prazo NARULEM. Preserve arquitetura, conteúdo e saves. Faça mudanças incrementais; não reescreva sistemas funcionais para retomar uma tarefa. Este arquivo reúne a Beta 0.4 consolidada e a continuidade artística Foundation 01 / Animation Bible / corrida heroica, em 05/10/2026.

## 1. Pedido e ponto de continuidade

O usuário autorizou **implementar a Beta 0.4** a partir de `C:/Users/jessi/Downloads/NARULEM_BETA_0.4_CODEX_PACKAGE.zip`, um prompt trazido de outra conversa. Mensagens “continue” significam prosseguir na mesma implementação, não iniciar uma versão nova. Em 04/10, pediu consolidar este AGENTS.md e continuar exatamente do ponto alcançado, sem recomeçar/refazer trabalho concluído.

Raiz real do projeto: `outputs/narulem/`, relativa à pasta de trabalho Codex. Pasta atual absoluta conhecida: `C:/Users/jessi/Documents/Codex/2026-09-30/files-pasted-by-the-user-quero/outputs/narulem`. `work/` e `outputs/` ficam na pasta de trabalho superior. A especificação extraída está em `work/beta4-input/NARULEM_BETA_0.4_MASTER_PROMPT.md` e a referência em `narulem_3d_pixel_reference.png` da mesma pasta. Esses caminhos locais não são dependências de execução do jogo.

**Estado atual:** Beta 0.4 jogável preservada. Foundation 01 é a base técnica real em Blender; a Animation Bible cataloga a produção gradual. O usuário recusou a corrida intensa v2 por aparência curvada/animalesca. A candidata atual é `ART_run_heroic_v3`, humana, atlética e mais ereta, sem aprovação estética automática. Ver seções 14–15 e `docs/HEROIC_RUN_REVIEW.md`. Não repetir a campanha histórica nem promover um conjunto parcial ao gameplay.

## 2. Produto e escopo

- Action RPG original em plataforma 2D, cooperativo, até oito jogadores em um mesmo mundo. Guardião pensado para grupos humanos de 2–4.
- Vale do Início, Bosque do Orvalho, Ruínas de Aural, Caverna e arena do Guardião formam o conteúdo do Vale; Bosque de Elyra é uma cena adicional extensa.
- Atlas de 12 macro-regiões: duas com conteúdo jogável, dez planejadas. Não confundir macro-regiões com as seis cenas do servidor.
- Elyra tem 3.600 unidades, nove plataformas, Flora, três criaturas regionais, três totens, flor condicionada ao clima, segredo elevado e mini-quest Memória das Raízes.
- São 30 armas de catálogo em dez categorias, mais a espada inicial legada. Existem 53 tipos de item e 48 espaços de inventário. Recompensas únicas excedentes ficam pendentes.
- A Beta 0.4 é uma reforma da fundação de personagem/animação/apresentação/gráficos. Não expandir massivamente o mundo nem acrescentar monetização, marketplace, PvP, crafting ou infraestrutura distribuída fora do pedido.
- Conteúdo, arte, texto e áudio devem ser originais ou licenciados; nunca extrair sprites/animações/música de outros jogos. Dependências e fontes externas ficam em `THIRD_PARTY.md`.

## 3. Stack e execução

- Node.js 24 ou superior, TypeScript estrito, Phaser 3.90, Vite 7.3.6, ws 8, SQLite nativo do Node. Versões resolvidas no `package-lock.json`.
- Versão do pacote/health: `0.4.0`.
- `npm install` e `npm run dev`: Vite em 5173, servidor em 2567; Vite encaminha `/ws` à mesma origem.
- `npm run build`: typecheck, cliente em `dist/client/`, servidor em `dist/server/`. `npm start` serve build e WebSocket em 2567. `/health` é diagnóstico HTTP.
- `INICIAR.cmd` é o atalho Windows. `?renderer=canvas` força compatibilidade; `&audio=off` desativa áudio.
- Para laboratório: variável explícita `NARULEM_DEV=1`, fora de produção, conexão loopback. O cliente não pode se autoconceder DEV. `NODE_ENV=production` recusa DEV mesmo se a variável estiver ligada.
- Não expor servidor DEV à internet. Servidor de jogo e cliente usam a mesma origem inclusive em LAN; preserve os guardas para clientes atrás do proxy Vite.
- Não foi encontrado repositório Git neste workspace; não inventar commits/PRs. Trabalhos anteriores estão preservados como arquivos/documentação.

## 4. Estrutura e responsabilidades

| Local | Responsabilidade |
|---|---|
| `client/src/main.ts` | Boot real, Phaser, rede/UI/áudio, escala e limite de frames |
| `client/src/network.ts` | WebSocket, credencial local, estágios, prazo, retry e geração de socket |
| `client/src/input.ts`, `prediction.ts` | Input e predição/reconciliação visual |
| `client/src/ui.ts` | HUD, inventário, diálogo, chat, atalhos e coordenação da apresentação |
| `presentation-flow.ts`, `boot-flow.ts` | Menu, carregamento, conexão, erro e transição ao mundo |
| `presentation-settings.ts`, `settings.ts` | Opções, perfis, validação/migração/persistência local |
| `presentation-lab.ts`, `presentation-types.ts` | Controles e contratos do Animation Lab |
| `game/WorldScene.ts` | Cena, snapshots, câmera, ator de prévia, luz e métricas |
| `game/actors.ts`, `animation-state.ts`, `weapon-visual.ts` | Corpo, máquina de animação, mãos, arma e ponta |
| `game/landscape.ts`, `atmosphere.ts`, `wind.ts` | Mundo visual, culling, clima e vento coerente |
| `game/lighting.ts`, `normal-assets.ts`, `graphics-budget.ts` | Light2D/fallback, materiais e orçamento |
| `game/effects.ts`, `audio.ts` | Pools de VFX e áudio original sincronizado |
| `world-map.ts`, `atlas.css` | Atlas mundial e mapa local |
| `server/src/world.ts` | Orquestração da simulação autoritativa e fila de ataques |
| `server/src/network.ts`, `auth.ts`, `index.ts` | Validação de protocolo, sessões, origem, limites e transporte |
| `weapon-combat.ts`, `combat.ts`, `enemies.ts` | Janelas/contatos, dano, IA e boss |
| `inventory.ts`, `quest.ts`, `elyra.ts`, `environment.ts` | Progressão, recursos, quests e clima |
| `server/src/repository.ts` | PlayerRepository e SQLite transacional |
| `shared/` | Tipos/protocolo, física, mapas, balanceamento, armas, animações e superfícies |
| `scripts/art/`, `scripts/generate-assets.ts` | Receitas editáveis originais e geração de PNGs |
| `tools/character_pipeline/` | Pipeline legado preservado; `foundation01.py`, `export_foundation01.py`, `pack_foundation01.py` e galeria ART 01 |
| `art/characters/foundation01/`, `art/exports/foundation01/` | Fonte Blender real, renders, juntas projetadas e atlas candidato |
| `tests/`, `test-results/` | Testes e evidências; separar histórico de resultados atuais |
| `docs/` | Bíblia, arsenal, direção artística, pipeline, ajustes e revisão |

## 5. Regras de autoridade e persistência

- Cliente apresenta input, animação, UI, áudio, interpolação e predição. **Servidor decide movimento, dano, stamina, cooldown, itens, moeda, drops, NPCs, quests, boss e recompensas.**
- Nunca aceitar posição, dano, inventário ou conclusão de objetivo enviados como decisão do cliente. Novas mensagens precisam de validação explícita no servidor.
- Passo fixo 30 Hz; snapshots 15 Hz; limite oito jogadores; save periódico 5 s. Hitstop/desaceleração visual pertencem ao cliente e não congelam a simulação.
- Balanceamento em `shared/config.ts`, definições das armas em `shared/weapons.ts`, mapas em `shared/world.ts`, atlas em `shared/world-atlas.ts`.
- Gameplay usa PlayerRepository. Não espalhar SQL nos sistemas. Preservar transações, unicidade de primeira recompensa e migrações aditivas.
- Save real: `server/data/narulem.sqlite`, mais WAL/SHM. **Não apagar, resetar, substituir, incorporar ao ZIP ou usar em testes.** Testes usam `:memory:` ou diretórios temporários isolados.
- Credencial fica em `narulem:token:<nome normalizado>` e `narulem:last-name`; não expor token em logs/docs. Não há recuperação de credencial ou reconexão automática nesta beta.
- Menus, diálogos e laboratório não pausam o mundo multiplayer. A cópia visual do Lab não concede itens, muda posição real ou aplica dano. Comandos antigos de concessão/teleporte seguem DEV autorizado no servidor.

## 6. Mecânicas e contratos preservados

- A/D ou setas movem; Ctrl caminha; Espaço pula; Shift dá dash; mouse esquerdo ataca; direito faz parry; Q habilidade; E interage; R poção; I/Tab inventário; M mapa; Enter chat; Esc menu.
- Corrida padrão 235, caminhada 135, HP 120, stamina 100. Coyote 95 ms, buffer de pulo 100 ms. Configuração, não este documento, é a fonte dos valores vigentes.
- Armas têm preparação, janela ativa e recuperação. Geometria autoritativa distingue arco e estocada. Adagas podem ter dois contatos; hit por alvo é limitado.
- Buffer de ataque da Beta 0.4: um pedido por até 140 ms perto do fim. Custo acontece ao iniciar, não ao enfileirar. Dano, equipamento, teleporte, dash/parry descartam fila quando necessário.
- Cancelamentos usam proporções na definição do ataque: dash em fases permitidas; parry tardio na recuperação. Janela ativa não é livremente cancelável. Parry preserva cooldown original.
- Eventos têm tempo do servidor; consumir, abrir e ativar são eventos próprios. Pouso inclui velocidade/intensidade.
- Clima é autoritativo e determinístico, ciclo 60 s; override DEV temporário 120 s. Desligar efeito visual não muda condição da flor/quest.
- Guardião tem três fases (65%/30%), primeira vitória única, 100 moedas e registro persistido. Quest/segredos/recompensas persistem, estado momentâneo dos monstros reinicia com o processo.

## 7. Arte e animação: decisões importantes

- **Blender validado em 05/10/2026:** 5.2.2 LTS em `C:/Program Files/Blender Foundation/Blender 5.2/blender.exe`, fora do PATH. Versão, execução, salvar/reabrir `.blend` e render real passaram. ART 01 é candidato separado no Lab; gameplay Beta 0.4 continua com sprites TypeScript.
- Produção REAL da Beta 0.4 jogável: `characterPose`/rig articulado TypeScript → rasterização original de pixels → atlas albedo → normais 2.5D aproximadas → Phaser.
- `build_character.py` prepara blockout, rig de segmentos/pesos rígidos, 51 actions, câmera ortográfica e render offline Blender 4.x. Foi validado sintaticamente, não artisticamente ou no Blender.
- `pack_sheets.py` lê renders candidatos, reduz de 256×320 para 64×80 por nearest-neighbor, quantiza apenas albedo a 32 cores e não sobrescreve runtime automaticamente. Validar convenção Y das normais antes de uma integração futura.
- Herói 64×80; oito colunas; 51 faixas, incluindo dez guardas. Atlas principal 512×4080 (<4096). Dez atlas de combate 512×720 (nove linhas). Albedo e normal devem ter dimensões/alpha correspondentes.
- `shared/animation-data.ts` é a fonte comum de juntas, poses, guarda, inclinação da arma e pontos de mão. Sete famílias de ataque: attack1/2/3, Thrust, Slam, Sweep, Double.
- Corpo deve conduzir a arma: quadril, tronco, pés e braços variam. Não retornar ao corpo estático acompanhado por um arco luminoso genérico.
- Ataques usam 3 poses de preparação, 3 de atividade e 2 de recuperação, com duração mapeada à arma/servidor. Faixas livres usam FPS de autoria.
- `handAttachment` liga a mão principal ao cabo; segundo apoio é resolvido sobre o cabo com tolerância de até 1,5 px. Espelhar uma vez. Dedos sobrepõem o cabo no ator. Trilha vem da ponta renderizada, máximo sete amostras na fase ativa.
- Armas são separadas, fontes 96×96, pivô padrão (24,72), escala/ponta por definição. Adagas têm duas lâminas.
- Cadeia AFK natural e variantes são interrompidas por ação/movimento. Pose de morte/aterrissagem não pode criar braços soltos. Revisar quadro a quadro, não só idle.
- Limite conhecido: mira vertical do servidor é livre, mas poses são laterais sem variante corporal para ângulos extremos. Não esconder a divergência ou afirmar IK vertical completo.
- Revisão: nove pranchas de 41 faixas, duas pranchas de dez famílias, tiras individuais e GIF de 17 famílias. `docs/MOTION_REVIEW.md` registra o que foi inspecionado e corrigido.
- Ao mudar animação/arte, regenere `npm run assets`, `npm run assets:review`, pranchas Python e build somente quando necessário. Não sobrescrever fontes por imagens fechadas sem manter a reprodução.

## 8. Gráficos, câmera e desempenho

| Perfil | Escala interna | Partículas | Principais escolhas |
|---|---:|---:|---|
| Low | 0,75 | 36 | sem normais/luz dinâmica/folhagem; fundo e VFX reduzidos |
| Medium | 1 | 72 | ambiente/parallax/água, luz simples, feixes suaves, sem normais |
| High | 1 | 128 | normais WebGL, primeiro plano e contato detalhado |
| Ultra | 1,25 | 208 | maior densidade e até oito luzes/nove feixes antes do culling |

- Custom surge de edição manual. Auto recomenda uma vez, considerando renderer/recursos; não sobrescreve escolha explícita continuamente. Preferências v4 migram v2 preservando conforto/volumes.
- Limites: escala 0,5–1,5; 30/60/120 FPS; partículas 24–256. 120 não implica 120 reais em qualquer monitor.
- Interface HTML em pixels CSS; mundo interno escalado. Mira converte CSS para escala. Preservar enquadramento de chão e plataformas em retrato/paisagem.
- Limitador envolve callback público do loop Phaser e acumula delta omitido. Não usar estimativa da RAF como FPS de render sem distinguir.
- `window.__NARULEM_METRICS__` é diagnóstico somente leitura: FPS real de atualizações, renderer, perfil, escala, partículas, objetos, luzes, normais, textura estimada e heap. `drawCalls:null` significa não medido. Não equiparar objetos a draw calls.
- Budget reparte combate, clima, ambiente/folhas. Indicadores críticos têm prioridade; pools separados de anéis/legendas/pós-imagens são pequenos e limitados.
- Cenário estático é rasterizado uma vez; destruir texturas de cenário na troca de região. Culling manual contempla scroll factors; Canvas não oculta tudo fora da câmera automaticamente.
- **Não reintroduzir rotação das grandes copas no Canvas.** A medição isolou custo alto. Canvas usa offsets inteiros sutis, WebGL mantém rotação. Gramíneas/bandeiras seguem o vento em uma camada limitada.
- Normal maps são relevo aproximado 2.5D de albedo/máscara, não bake físico. Herói, armas e nove props têm pares preparados. Canvas é fallback sem Light2D; a UI deve informar isso.
- Light2D: maxTextures 8/maxLights 8 no Phaser, pools 5/8. Reservar contato para VFX. Luz perto de lanternas foi reduzida na revisão para evitar saturação do herói.
- Feixes são cones segmentados 2D em Elyra, não ray tracing/bloom/volumetria física. Sombras são contato/altitude.
- Vento comum determinístico alimenta folhagem, clima, água e feixes. Evitar milhares de tweens/efeitos por quadro.
- Todos os atlas ainda são carregados inclusive Low: estimativa RGBA ~122–130 MiB. Heap ~10 MiB não inclui texels/driver. Carregar sob demanda é prioridade futura.
- Benchmark local (i5-3230M, 12 GB, Canvas1440×900, sem áudio): mediana Low60; Medium52–55; High44–50; Ultra34–38. Valores não são promessa para outras máquinas. Arquivos registram metodologia e variabilidade.

## 9. Entrada, UI, Lab e áudio

- Boot avança por conclusão real: 80% assets, 10% fontes, 10% scene. Sem temporizador de progresso fictício. HUD exige welcome + snapshot contendo jogador.
- Erros de asset não devem liberar um mundo vazio. Carga sem avanço em 30 s oferece reload/Canvas. Conexão sem primeiro snapshot em 18 s falha com retry/volta ao menu. Não travar o usuário sem saída.
- Continuar requer nome válido/credencial local. `network.ts` ignora sockets antigos e trata armazenamento bloqueado sem perder a sessão.
- Cinco categorias: gráficos, áudio, controles, jogabilidade, acessibilidade. Toda opção visível precisa atuar; não expor bloom/SSAO fictício ou remapeamento inexistente.
- Esc e foco devem funcionar antes e após login. Não interceptar input de jogo enquanto o usuário digita ou usa laboratório/modal.
- Lab: 51 faixas, 31 opções de arma contando espada inicial, dez guardas, direção, play/pause/restart/passo, 0,25×/0,5×/1×/2×, tempo, mãos/pivôs/ponta/trilha/hit/hurt/normal, seis cenários, quatro climas, perfis e ângulo de luz.
- Prévia clona ator e restaura mundo/configuração ao fechar. Não usa comandos DEV de equipamento reais. Posicionar ator sem prompt de NPC sobre o rosto; ocultar HUD de jogo durante revisão.
- Touch: joystick + seis ações, alvos >=44 px, sem overflow horizontal a 390×844/844×390. Diário/chat recolhíveis, opacidade e escala ajustáveis. Emulação não é telefone físico.
- Passos acompanham contatos de frames (walk/run) e superfície; whoosh usa fase ativa do ataque/evento autoritativo e é descartado ao cancelar. Áudio sintetizado original; máximo24vozes, três buses. Não alegar audição física a partir de um teste silenciado.

## 10. Verificação e evidências

Escolha testes pertinentes à alteração. Para gameplay/rede: typecheck, unidade e integração. Para visual: build e navegador/inspeção. Não escrever testes redundantes que só espelhem mudanças triviais, nem repetir suítes aprovadas sem motivo.

| Comando | Finalidade / resultado conhecido |
|---|---|
| `npm test` | 80 testes / nove arquivos passaram |
| `npm run lint` | Sem erros/avisos |
| `npm run build` | TS/Vite/servidor passaram; aviso conhecido bundle1,43MB/411kBgzip |
| `npm run test:multiplayer` | Oito sessões, nona recusada, combate, boss, quest, SQLite reaberto passaram |
| `npm run test:production` | Build/health/WS e recusa DEV em produção passaram |
| `npm run test:browser` | Dez categorias equipadas pela UI e hits reais na fase ativa, base do mundo e touch passaram |
| `npm run test:beta3` | Regressão Elyra: AFK, atlas, NPC, totens, flor/clima, elite HP cheio, quest/reconexão passou |
| `npm run test:beta4` | Menu/configuração/Lab/perfis/credencial/touch passou, capturas atualizadas |
| `npm run test:recovery4` | Falha de asset, recusa/retry e deadline do snapshot passaram |
| `npm run test:audio` | AudioContext + sete osciladores, silenciado; passou |
| `npm run test:webgl` | Mundo e Lab em Light2D por software passaram, sem erros JS |
| `npx tsx tests/beta4-light2d-fixture.ts` | Albedo/normal real do herói/pedra respondem a luz móvel |
| `npm run test:benchmark4` | 17casos: quatro perfis/quatro cenas + limite30FPS |
| `npm run test:performance` | Oito cenários de grupo/combate/touch, uma página renderizando |

- Em E2E, fixtures posicionam jogadores, controlam clima, imobilizam inimigos ou repõem stamina. Inputs e regras reais continuam exercitados. Não apresentar isso como playtest humano ou medida de dificuldade.
- Para verificar startup/contato em navegador lento, observar relógio autoritativo no hit; não inferir fase a partir da demora do comando Playwright.
- Fechar contextos de teste já concluídos antes de abrir o próximo laboratório; uma falha DEV por esgotamento de recursos não autoriza enfraquecer o guarda DEV.
- WebGL completo usa SwiftShader e `--disable-gpu-compositing`: mantém Light2D, faz composição da página por CPU. Sem essa opção, composição por software foi extremamente lenta na carga. Não confundir isso com GPU física ou afirmar shader quebrado sem evidência. Amostra funcional ~7FPS não é benchmark aceitável de hardware.
- Uma execução unitária expirou durante salto de tempo de ~26min; repetição integral passou em3,53s sem mudar limite/asserção. Não elevar timeout para esconder regressão real.
- Resultado atual: `test-results/beta4/`, subpastas `regression/`, `elyra-regression/`, `motion/`. Histórico Beta3 preservado. Não misturar dados de FPS do teste com screenshots com a matriz dedicada.
- Perf anterior à correção: `performance-before-canvas-fix.json`; isolamento: `canvas-profile.json`; matriz final: `performance.json`; grupo/combate: `test-results/performance-beta-0.4.json`.
- `scripts/build-qa-gallery.py` gera HTML offline a partir de arquivos existentes. Verificar links locais e abrir capturas, não confiar só na execução do script.

## 11. Documentação, entrega e limites

- Atualizar README, CHANGELOG, VALIDACAO e limites quando comportamento muda. Referências de produção: `docs/ART_PIPELINE.md`, `CHARACTER_3D_TO_PIXEL.md`, `GRAPHICS_SETTINGS.md`, `MOTION_REVIEW.md`.
- `RELATORIO-BETA-0.4.md` contém os 35 pontos solicitados: visão/comparação, arte/pipeline, animação/armas, menu/loading/settings, gráficos/ambiente/luz, câmera/áudio/mobile, testes/performance, capturas/revisão, bugs/limites/prioridades.
- Changelog0.4 tem Added, Changed, Fixed, Character, Animation, Combat, Presentation, Graphics, Environment, UI, Performance, Mobile, Known Issues. Preservar histórico0.2/0.3.
- Produzir ZIP em `outputs/narulem-beta-0.4.zip`, junto a manifesto de tamanho/contagem/SHA256. Incluir fonte, lockfile, build, assets, documentos e evidências úteis. **Excluir node_modules, saves reais/WAL/SHM, .env, logs e lixo temporário.** Verificar CRC e inventário, não apenas existência do ZIP.
- `narulem-beta-0.3-package.json` histórico existe; o ZIP0.3 não foi localizado no levantamento atual. Não afirmar que ele existe ou foi recriado.
- Arquivos reais devem ser ligados por caminho absoluto na entrega. Link de jogo local não substitui o ZIP/projeto.
- Próximas prioridades: avaliação/refino artístico da fundação Blender ART 01; GPU/celular físicos; mira vertical/empunhaduras; streaming de atlas/bundle; playtest humano/grupo com latência e áudio.
- Sem alegar teste físico de GPU/mobile/áudio, longa sessão de oito renderizadores, cenário futuro já jogável ou qualidade artística final. A validação do `.blend` ART 01 está documentada; não a extrapolar ao script Blender legado.

## 12. Ambiente de trabalho e operação segura

- Ambiente Windows PowerShell. Usar `rg` para busca. Python disponível em `C:/Users/jessi/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/python.exe`; `-X utf8` e leitura `utf-8-sig` evitam BOM/codificação ao passar por PowerShell.
- Não compor remoções/moves entre shells; usar caminhos literais e verificar alvo antes de ação recursiva. Não mexer em aplicações/navegadores do usuário para melhorar benchmark.
- Serviços auxiliares em background no Windows usam `Start-Process -WindowStyle Hidden`. Não encerrar processos indiscriminadamente. Conferir porta/processo antes de iniciar duplicata.
- Não imprimir credenciais/dados de saves. Arquivos temporários e bancos de teste separados do save real.
- O trabalho dos agentes scene/server/ui da Beta 0.4 está integrado. Novos auxiliares podem auditar subtarefas delimitadas; não recomeçar tarefas concluídas.
- Comunicar em português, com atualizações curtas e conclusão verificável. Usuário já autorizou implementação; não pedir confirmação repetida para tarefas reversíveis necessárias.

## 13. Fechamento da Beta 0.4 e próxima continuidade

Concluídos: núcleo0.4, assets/movimentos, otimização Canvas medida, 80unidades, build/lint, multiplayer/base/Elyra/recuperação/áudio/produção, suiteBeta4 final, WebGL final após ajuste de intensidade, inspeção visual, relatório35pontos e validação. A galeria reúne48artefatos; links e imagens carregam, e o filtro Movimento mostra12pranchas/GIF. Saves reais permanecem fora dos testes e pacotes.

O script `scripts/package-release.py` produz `../narulem-beta-0.4.zip` e `../narulem-beta-0.4-package.json`, com CRC verificado, contagem, tamanho e SHA256. O manifesto externo é a referência para conferir o arquivo distribuído. O ZIP histórico inclui o guia e os arquivos da entrega Beta 0.4 de 04/10. Ele não foi reempacotado na missão ART 01; os novos arquivos estão na mesma raiz de trabalho.

Na sessão de fechamento, os serviços locais foram iniciados em5173/2567, com DEV explícito para revisão por loopback e Canvas recomendado nesta máquina. Processos podem parar fora da sessão: conferir `/health` e portas antes de iniciar duplicatas. Logs de desenvolvimento ficam em `work/beta4-dev.log` e `beta4-dev-error.log` fora do pacote.

Próxima continuidade deve partir do feedback do usuário e da Beta0.4 existente. Não recomeçar o jogo, a reforma ou a campanha de testes. Consultar as cinco prioridades/limitações antes de prometer execução Blender, hardware físico, mira vertical completa ou nova expansão.

## 14. NARULEM ART — Character Foundation 01 (05/10/2026)

- Arte e Game compartilham esta raiz. Arte cuida de personagem/assets/apresentação; alterações grandes de gameplay são documentadas para o agente Game. Não criar cópia paralela do jogo. Git foi reavaliado e continua ausente.
- **Concluído tecnicamente:** fonte Blender original salva e reaberta, 24 ossos, 74 malhas/3.540 vértices, três actions (idle/walk/run), 48 renders reais e quatro vistas do modelo. Aprovação estética do usuário **pendente**; não declarar o patamar artístico final aprovado por testes.
- Fonte oficial: `art/characters/foundation01/narulem_foundation01.blend`. Construtor: `tools/character_pipeline/foundation01.py`. Para preservar edição manual do artista, usar `export_foundation01.py` sobre o `.blend` salvo; o construtor reconstrói a cena.
- Renders em `art/characters/foundation01/frames/`; juntas reais do arquivo reaberto em `projection.json`. Cycles CPU, materiais cel com luz fixa calculada pelas normais, RGBA256×320; a luz de área é referência de edição. Não alegar render físico, bake de normais ou runtime3D.
- `pack_foundation01.py`: nearest64×80, alpha binário, paleta única32cores, sem dithering/recentralização. Atlas1024×240 (16colunas/3linhas), pivot(32,76); idle16f/8fps, walk16f/16fps, run16f/24fps. Chave17 fecha cada ciclo e não é exportada.
- Exports em `art/exports/foundation01/` e `client/public/assets/characters/foundation01/`; nunca sobrescrever o `player.png` legado com somente três faixas. `npm run assets` permanece o gerador legado.
- Animation Lab: seletor Beta/Foundation, comparação por fase com albedo neutro, juntas Blender, pause/anterior/próximo/velocidades/espelho; Foundation carrega sob demanda e recupera export ausente. Beta mantém51faixas e gameplay original. Código visual em `game/foundation-preview.ts`, `art.ts`, `WorldScene.ts`, `presentation-lab.ts/types.ts`.
- Evidências: `test-results/art-foundation01/index.html` (galeria offline), pranchas16poses, trêsGIFs, quatrovistas, `blender-validation.json`, `export-validation.json`, `review-validation.json`; teste do Lab/capturas em `test-results/foundation01/`.
- Validações passaram: reabertura/render/pesos/fechamento de malhas(erro0); dimensões/alpha/margens/paleta/juntas/GIFs; galeria; typecheck/build/lint; `npm run test:art01` com banco em memória, falha/retry,48quadros, controles, modo Beta e isolamento de posição/equipamento/região. O enquadramento do Lab foi corrigido ao redimensionar. Não repetida a bateria histórica.
- Revisão visual inspecionou todos os quadros das três faixas, vistas do modelo e capturas. Ajustados cabelo/margens, postura, separação tonal de membros, gola e rosto distante. Legado conservado (SHA256 do atlas: `0F4A68B97E9DEA7E7B92815419912D20A69B04C68EFB05C32579C8015AA450EB`). Saves não usados pelos testes.
- Limites: rig por segmentos/pesos rígidos; solução de pernas gravada em poses, sem controladores IK de artista; sem normal map novo, dedos individuais, piscar, armas, transições ou avaliação física de hardware. Não promover estas três faixas ao gameplay misturando corpos.
- Relatório com os14pontos e reprodução: `docs/CHARACTER_FOUNDATION_01.md`. README/CHANGELOG/VALIDACAO/documentos de arte distinguem histórico Beta0.4 e ART01 atual.
- Continuidade ART01 foi ampliada pelo pedido Animation Bible; seguir agora a seção 15, preservando este histórico e as três fontes originais.
- Ao encerrar cada missão, atualizar este guia com fontes, resultado real, limitações, validações e continuidade. Manter `../AGENTS.md` sincronizado. Caminhos absolutos de ambiente são observações da sessão, não dependências permanentes.


## 15. Animation Bible e corrida heroica — continuidade atual

- Pedido artístico atual: catálogo completo, produção gradual, corpo inteiro em movimento. A arte segue Blender → render real → pixelização → atlas; o runtime TypeScript antigo permanece somente no jogo/histórico. Nenhuma mudança de gameplay/servidor foi autorizada nesta missão artística.
- **Direção do usuário:** v2 intensa ficou animalesca, curvada, cabeça projetada e braços recolhidos. Não usar essa silhueta como alvo. A corrida deve ser **humana, atlética, heroica e elegante**, com energia na passada, coluna menos curvada, quadril alto, cabeça sobre o tronco e braços naturais. `ART_run_intense_v2` fica preservada como comparação recusada; `ART_run_heroic_v3` é a candidata atual, ainda POLISH e sem aprovação estética.
- Fonte v3: `art/characters/motion-v3/narulem_motion_v3.blend`; receita `motion_v3.py` + `motion_rig.py` em `tools/character_pipeline/`. Preserva fonte v2/Foundation, inclui as actions anteriores e exporta somente a nova corrida. 16f/24fps iguais à v2, câmera fixa, nenhuma aceleração artificial do playback.
- Rig derivado tem 30 ossos: torso com pesos entre lombar/tórax, pescoço, dois controles de cabelo solto e bolsa, além dos segmentos anteriores. Solver preserva roll de repouso para evitar inversão do rosto em direções verticais; v3 mantém quaternions no mesmo hemisfério entre chaves. Ainda sem controladores IK completos para artista/dedos individuais/normais novas.
- `motion_v2.py` exportou nove clips /154 quadros: run intenso, idle base, walk, walk start/stop, run start/stop, turn180, quick turn. Existem 11 receitas aéreo/dash WIP, apenas optativas por `--include-drafts`; **não foram renderizadas/exportadas**, não são conclusão do Pass1. Rever sua direção após a v3. Nunca substituir o atlas Beta por este conjunto parcial.
- Catálogo fonte: `art/animation-library/catalog.json`; sincronizador `sync_animation_catalog.py`; documento `docs/CHARACTER_ANIMATION_BIBLE.md`; cópia pública em `assets/characters/animation-library/catalog.json`. São247 entradas:224 IDs solicitados+10 transições+3 referências Foundation+10 candidatos. 234 PLANNED,13 POLISH,zero APPROVED. Não confundir destinos/candidatos com quantidade produzida. `coverage-audit.json` confere IDs literais do pedido. `--import-motion` lê pasta versionada, valida os exports e nunca aprova. Feedback explícito fica em `reviewNotes`/`reviewCondition`; `featuredId` aponta v3.
- Lab inclui Biblioteca,14 categorias,status, propósito,timing e condições. PLANNED mostra SEM EXPORT, sem corpo falso. Exports carregam sob demanda; referências Foundation usam atlas agrupado; candidatos usam perclip. Comparação de três corpos, espelho,juntas,velocidades e one-shots segurando última pose; fundo neutro evita sobreposição com NPC. Código em `animation-library.ts`, `game/animation-library-preview.ts`, `WorldScene.ts`, `presentation-lab.ts/types.ts` e CSS correspondente.
- Exports v3: `art/exports/motion-v3/` + `client/public/assets/characters/motion-v3/`. Packer versionado por argumentos de `pack_motion_v2.py`:nearest64×80,alpha binário,32cores,pivô32/76,sem recentralizar. Para edição manual, abrir fonte salva e usar `export_motion_v2.py --source art/characters/motion-v3/narulem_motion_v3.blend --render`; não rodar construtor sobre edição manual sem backup.
- Revisão: `test-results/art-motion-v3/index.html`; `review_heroic_run.py` gera comparação v2/v3 a1×/0,5× e publica galeria independente em `client/public/art-review/motion-v3/index.html`. Acesso no Vite: **http://localhost:5173/art-review/motion-v3/index.html**. O `index.html` é obrigatório: URL só com a pasta retorna o jogo pelo fallback do Vite. `VER_ANIMACOES.cmd` abre HTML offline sem login/servidor. Não iniciar servidor extra de preview.
- Auditoria Blender v3 reabriu fonte: pesos,30 ossos,curvas,comprimentos de pernas,juntas projetadas,fechamento,enquadramento passaram sem erros/avisos. Pixel/GIF/alpha/paleta passaram; todas as 16 poses v3 inspecionadas. Evidências em `test-results/art-motion-v3/`; relatório `docs/HEROIC_RUN_REVIEW.md`. Revalidar apenas mudanças pertinentes; aprovação estética continua humana.
- Verificação final desta etapa: `npm run build` e `npm run test:motion-v2` passaram; typecheck/lint sem erros. O teste usa SQLite em memória, percorre filtros, erros/retry, seleção durante carga,16 quadros v3,referências Foundation,one-shot,galerias9+1,link HTTP correto e isolamento do jogador. Resultados em `test-results/motion-v2-lab/browser-results.json`; comparativos/capturas abertos. Bundle mantém aviso conhecido (~1,46MB). Hashes de fonte Foundation,v2 e atlas Beta/Foundation foram conferidos; nada de saves no teste.
- Próximo ponto: receber/revisar feedback da v3; levar direção humana aceita a run start/stop/quick turn e continuar Pass1 com jump/fall/land/dash. Depois estados; depois espada com modelo real; demais famílias uma por vez. Não tratar os rascunhos ou a aprovação técnica como aprovação estética/final de biblioteca.

## 16. Estudo de referência Dead Cells — 12/10/2026

- Pedido subsequente: estudar minuciosamente o vídeo fornecido, protagonista e demais figuras, para criar animações próprias reimaginadas. Preservar a identidade NARULEM e o feedback de corrida humana/atlética/heroica; nenhuma cópia de sprites, rig, áudio ou clips da referência.
- Relatório atual: `docs/REFERENCE_VIDEO_STUDY.md`; análise das nove imagens estáticas em `docs/REFERENCE_DIRECTION_2026_10_05.md`. Nenhum modelo/clip v4 foi produzido nesta etapa. V3 permanece POLISH, sem aprovação estética; não chamar o estudo de nova animação pronta.
- Fonte registrada na extração anterior: `C:/Users/jessi/Downloads/videoplayback.mp4`, 297.198.156 bytes, vídeo65:12,533,640×360,30fps de captura,117.376 quadros; SHA256 `ad5640fb8b3278a88a4d5f7e8053f4ecb7b7520b5778b615da0c3bd30a74b18a`. **MP4 ausente nesse caminho na retomada de12/10**, não localizado por busca dirigida; usuário consultado sobre localização. Hash/metadata vêm do índice anterior, não de releitura do arquivo ausente.
- Material privado preservado fora da raiz do jogo em `../../work/dead-cells-study/`:13 trechos/356 capturas, mais panorama196capturas a20s. Total552arquivos/538instantes distintos,41pranchas. Intervalos selecionados somam118,4s, mas são AMOSTRADOS (cinco a0,1s,sete a0,5s,um a1s), não playback contínuo. Não alegar exame integral do vídeo, FPS de autoria, hitstop, janelas internas ou ciclos completos a partir deles.
- Todos os trechos foram revisados nas pranchas e quadros/ampliações selecionados. `episodes-early/middle/late.json`, `middle-analysis.md` e `late-analysis.md` registram evidência, limites e propostas. O nome `late-scout-npc` é histórico: trecho mostra comentarista e humanoide cujo papel não foi confirmado. Corte em26:01,1 divide a interação; não tratar como transição corporal. Câmera/zoom e oclusões não são root motion/poses.
- As nove imagens estáticas originais ainda estavam disponíveis; copiadas com hashes conferidos para `static-references/ref-01..09.png` e manifesto privado. São7únicas,PNG RGB1quadro. Corrigida a indicação anterior de uma pasta `art/references/` que não tinha sido criada. Capturas e leitor ficam fora do runtime e do ZIP do jogo; crédito/uso em `THIRD_PARTY.md`.
- Scripts: `tools/character_pipeline/study_reference_video.py` (extração, exige fonte) e `build_reference_review.py` (reconstrói HTML/manifesto de arquivos existentes). PyAV19.0.1 instalado só em `../../work/video-analysis-deps/`. Não depende do ambiente de execução do jogo.
- Leitor offline `../../work/dead-cells-study/index.html`, atalho `VER_ESTUDO_REFERENCIAS.cmd`, sem servidor/login:seleção13trechos+panorama,avanço por amostra,timestamps,0,5×/1×,ampliação,pranchas e notas. Playwright porfile:// validou593imagens,controles,13notas,desktop/mobile390semoverflow; evidências/screenshots junto ao HTML. Não apresentar reprodução amostrada como vídeo original.
- Bible/catálogo tiveram notas e continuidade atualizadas; receita da Bible corrigida para colocar v3 na direção de produção em vez de recomendar v2 recusada.247entradas intactas,234PLANNED/13POLISH/0APPROVED. Paridade conferida pelo sincronizador; nenhuma bateria de gameplay repetida, nenhum save usado.
- Próxima autoria usa brief original do relatório:quadril alto,cabeça alinhada,braços humanos,compressão breve,contraste apoio/voo/retorno,arma conduzida pelo corpo e personalidade própria de NPCs. Comparar futura corrida mantendo inicialmente16f/24fps,câmera/pivô/escala iguais à v3. Produção gradual e fontes versionadas; não promover conjunto parcial ao gameplay.
- Quando o MP4 voltar, conferir hash/origem e extrair capturas consecutivas apenas de trechos úteis para completar estudo de corrida/caminhada, golpes limpos, pouso/virada e gestos de NPC sem edição. Não depender desse arquivo privado no jogo nem afirmar que a análise temporal fina já terminou.

## 17. Corrida atlética v4 e pausa do GitHub — 12/10/2026

- Usuário pediu pausar a sincronização GitHub e retomar arte, preocupado com consumo de créditos. **Não retomar GitHub nesta missão.** Evitar novas análises amplas/agentes; manter entrega visual delimitada.
- Conexão Git já autenticada pelo Git Credential Manager; clone separado em `../narulem-github`, branch `codex/bootstrap-local-beta04`, base `3f2b649731a287c41cbe47497b929754ef976dc3`. Importação640arquivos copiada e docs parcialmente reconciliados, npm ci concluído; **nenhum commit ou push feito**. Não tratar clone como fonte atual: v4 foi criada depois na pasta original `narulem`.
- Backup anterior à cópia em `../../work/github-import/narulem-local-before-sync-2026-10-12.zip`,CRC/hash conferidos,sem saves/segredos/dependências. Manifesto registra hashes/mapeamento de colisões. Cérebro remoto preservado; AGENTS local foi arquivado no clone como docs/LOCAL_CONTINUITY_2026_10_12.md,README local como README_GAME.md e pipeline local como ART_PIPELINE_LOCAL.md. Não perder as mudanças artísticas posteriores ao retomar sincronização.
- Orientação permanente do usuário: este chat é artes visuais; futuramente ler GitHub `theuzimn/NARULEM`,AGENTS.md,docs/AI_CONTEXT.md,docs/PROJECT_STATE.md e tasks/CODEX_CURRENT_TASK.md; registrar alterações/preservações/pendências. Lane Sol é programação. Isso não autoriza vigilância automática nem altera a pausa atual. O remoto possui cérebro baseado na Beta0.3; tarefa bootstrap ainda não foi concluída.
- Retomada artística produziu **ART_run_athletic_v4**, derivada da fonte v3 preservada: melhor contraste contato/propulsão/recuperação do calcanhar,quadril alto,tronco moderado e braços humanos. Mesmos16quadros/24fps,câmera/pivô. Candidata POLISH,sem aprovação estética ou troca do gameplay.
- Fonte `art/characters/motion-v4/narulem_motion_v4.blend`; receitas `motion_v4.py` e `review_athletic_run.py`; exports/atlas em pastas motion-v4. Catálogo248entradas,234PLANNED/14POLISH/0APPROVED,destaquev4. `docs/ATHLETIC_RUN_REVIEW.md` registra escopo/reprodução.
- `VER_ANIMACOES.cmd` agora abre `client/public/art-review/motion-v4/index.html`:comparação v3/v4,1×/0,5×,passo/juntas/espelho. HTML offline sem servidor. Auditoria Blender PASS sem erros/avisos,pack/prancha16poses/leitor Chromium/build passaram. Evidências em `test-results/art-motion-v4/`; sem repetição da suíte histórica. Próximo ponto: revisão visual da corrida e então ajustes graduais das transições/aéreo, sem voltar à silhueta feral recusada.
