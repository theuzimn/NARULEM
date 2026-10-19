# NARULEM — Passagem integral de contexto para novo chat

**Data da migração:** 2026-10-19
**Origem:** conversa longa do projeto Narulem, encerrada por limite de contexto conforme pedido do usuário.
**Finalidade:** continuidade sem depender da memória do chat antigo.
**Natureza:** RECONSTRUÇÃO FIEL DO CONTEXTO DISPONÍVEL, não transcrição literal de todas as mensagens. As mensagens e anexos brutos não foram exportados pelo ChatGPT nesta operação.

> Regra superior: código atual + documentação específica do GitHub prevalecem sobre este registro histórico. Não criar tarefas, executar ferramentas locais ou modificar gameplay apenas por ler este arquivo.

## 1. Leitura obrigatória e divisão de trabalho

Repositório privado: `theuzimn/NARULEM`, branch canônica `main`.

Ordem de leitura em novo chat:
1. `AGENTS.md`;
2. `docs/AI_CONTEXT.md`;
3. `docs/PROJECT_STATE.md`;
4. `docs/DECISIONS.md`;
5. `docs/CHAT_LANES.md`;
6. `docs/CONCURRENCY_AND_SYNC.md`;
7. a tarefa ativa da lane (`tasks/SOL_CURRENT_TASK.md` ou `tasks/CODEX_CURRENT_TASK.md`);
8. **este handoff**, para detalhes de conversa, preferências e continuidade histórica; depois, somente relatórios específicos citados.

**Sol / agente de lógica:** servidor, multiplayer, persistência, IA, combate autoritativo, eventos, contratos, testes; quando o usuário solicitar uma implementação, Sol começa pelo lado lógico e entrega ao Codex apenas o que exige integração visual.

**Codex / agente visual:** modelos, Blender, personagens, armas, animação, mapas, HUD/UI, VFX, browser/mobile, capturas e revisões visuais; em tarefas de pesquisa técnica pode atuar se missão explícita. Não alterar contratos lógicos do Sol unilateralmente.

GitHub é o cérebro persistente; Linear é suporte e planejamento. Registrar missão, owner, aceite/negação, evidências, commit/push VERIFICADO, bloqueadores e condição de parada. Single-agent por padrão para economizar créditos. Nunca começar outra missão automaticamente porque a anterior terminou. Se a revisão visual reprovar um trabalho tecnicamente correto, ele continua REPROVADO até nova aprovação estética.

## 2. Visão do NARULEM

Jogo de ação 2D pixel art online (Action MMORPG), navegador/PWA prioritário, PC/mobile, multiplayer persistente, mundo com exploração e descoberta, bosses mundiais, quests, mineração, diversidade de armas, parry, dash e árvores de evolução. Monetização futura sem pay-to-win, foco possível em cosméticos, sempre preservando identidade própria.

**Estado técnico confirmado pelos documentos:** cliente TypeScript/Phaser 3.90/Vite 7; servidor Node 24+/TypeScript/WebSocket `ws` 8, SQLite via repositório; **NÃO presumir Colyseus** (texto histórico em AI_CONTEXT foi atualizado para especificar implementação atual). Regras críticas de dano/colisão de combate/inventário/progressão mantêm servidor autoritativo. Não refazer do zero nem promover mocks visuais a gameplay.

Estágios históricos disponibilizados no chat: `narulem-v0.1.zip`, `narulem-beta-0.2.zip`, `narulem-beta-0.3.zip` e materiais de planejamento/prompt da Beta 0.4. São snapshots de referência do chat, NÃO substituem o checkout atual do GitHub. Testes visuais geraram imagens de vila, floresta, ruínas, arena, inventário, combate, parry, Elyra, boss intro e mobile, entre outros. Os arquivos/artefatos úteis efetivamente versionados devem ser localizados no repositório atual.

## 3. Direção de arte e animação — decisões essenciais

**3D -> rig -> animação -> render low-res -> pixel controlado para runtime 2D.** Dead Cells, Castlevania SOTN e outros conteúdos enviados no chat são referências de princípios (ritmo, antecipação, follow-through, silhouette, clareza), **não** de cópia de sprites, frames, personagens, poses reconhecíveis ou código.

A direção do usuário é **humano adulto estilizado em proporções completas**, não chibi, não boneco de cilindros, peças soltas, esfera nos ombros ou tubos separados. Volume anatômico contínuo, silhueta limpa, planos/facetas suaves, boa conexão entre ombro, braço, tronco, quadril e pernas, articulações convincentes. Modelo pode ser detalhado no Blender e reduzido apenas na renderização para os pixels finais. Masc/fem compatíveis com o sistema modular.

Animação: base 3D/rig para locomoção; refinamento pose-to-pose/quadro a quadro na fase final de **ataques** por família de arma (espada curta, espada, espadão, katana, foice, martelo, machado, manoplas, cajado, ferramentas etc.). Parry deve ter resposta rápida; bosses mais únicos; NPCs comuns reutilizam corpo, rig e bibliotecas. Corrida deve ter linha de ação, variação de passada, transferência de peso e follow-through; animação rígida ou sprite inteiro apenas deformado/rotacionado é inadequada. Trabalho visual exige revisão em tamanho real de jogo, vista 3/4, lado, frente, costas e contato real de pés, sem mascarar anatomia com VFX.

Vídeos/imagens de motion, espadas, esporte, golpes, animação em quadros e referências de personagens foram discutidos extensamente. Algumas planilhas de contato/quadros foram geradas no chat. Uma referência de vídeo longa de Blender de aproximadamente 126,9 MB foi versionada por Codex via Git LFS em `docs/references/motion/full_body_action_shot_2026_10_16.mp4`; ver documentação/verificação do próprio repositório. Não assumir que todos os demais MP4s, GIFs, PNGs e ZIPs estão versionados.

### História do personagem e reprovação que NÃO pode ser esquecida

- `Foundation01`: candidato visual anterior; modelo/rig/arte tecnicamente produzidos; não confundir com aprovação estética do jogador final. Corrida `ART_run_athletic_v4` teve evolução visual em relação à v2 recusada. Conferir relatórios versionados.
- `Hero Character Foundation02`: Codex entregou fonte `art/characters/hero-foundation02/narulem_hero_foundation02.blend`, página de avaliação `client/public/art-review/hero-foundation02/index.html` e relatórios (`docs/HERO_CHARACTER_FOUNDATION_02_REVIEW.md`). Houve grande quantidade de testes/poses/renders e compatibilidade técnica.
- **USUÁRIO REPROVOU ESTETICAMENTE A FOUNDATION02:** braços/ombros pareciam peças circulares destacadas, tronco/quadril não humano, articulação e anatomia frágeis. O Codex havia adaptado a malha do NPC Modular01, em vez de construir a silhueta nova esperada a partir da referência visual escolhida. PASSOU tecnicamente ≠ aprovado pelo usuário.
- Referência original decisiva: anexo **`image(6).png`**, imagem de corpo masculino humano facetado de múltiplas vistas, selecionada pelo usuário. Foi disponível no contexto do chat, mas **a cópia binária desse PNG no GitHub ainda não foi confirmada**; precisa ser migrada separadamente se não estiver no repositório. NÃO afirmar que basta saber o nome do arquivo para poder recuperá-lo.
- Próxima tarefa visual DESEJADA, mas NÃO autorizada para execução pela simples leitura deste histórico: **Hero Body Blockout03**: reconstruir corpo MASCULINO neutro do zero conforme referência, ainda sem roupa/female/rig/pixel/200 renders; mostrar front/3⁄4/side/back estáticos; PARAR para aprovação estética ANTES de rig, animação ou derivar personagem feminino.
- `tasks/pending/weapon-proxy05c.md` continua pendente, NÃO executar automaticamente nem antecipar novos grips/armas. Não substituir personagem jogável antigo até aprovação do novo.

## 4. Ferramentas locais e contexto da pesquisa REA/Dead Cells

Usuário queria que o Codex aproveitasse seu próprio exemplar de Dead Cells, localmente, para investigar de forma limitada como padrões técnicos de combate/animação se relacionam, apenas para orientar uma arquitetura e animação ORIGINAL no NARULEM. Não copiar assets, código, frames, áudio, dados proprietários ou burlar DRM; não importar executável do jogo para repositório.

Conversa de configuração:
- PowerShell bloqueava `npm.ps1` por execution policy; solução não intrusiva: usar `npm.cmd` e `npx.cmd`, sem enfraquecer política do Windows.
- `rea-agents@6.7.0` instalado/configurado com `setup --client codex`, skill `reverse-engineer-anything` v42, MCP registrado em config TOML do Codex.
- `java` e `javac` inicialmente ausentes; usuário instalou Temurin JDK 21 (verificação 21.0.12.1) e Ghidra 12.1.4 em Windows x64. Provider `ghidra` foi configurado via `GHIDRA_INSTALL_DIR`; `doctor --provider ghidra --json` reportou `healthy: true`, `environment_healthy: true`, `configured: true`, `available: true`, incluindo headless/decompilador.
- Codex testou `binary_session`: REA MCP 6.7.0 realmente conectado, Ghidra 12.1.4 disponível. Antes de abrir alvo, `target_required` era esperado. Windows Ghidra P0 oferece apenas certas operações read-only; não tentar writeback/renomeações em banco sem suporte.
- O usuário autorizou missões delimitadas e pediu execução sem perguntar durante a madrugada. Nunca prometer que o ChatGPT inicia Codex autonomamente: o **usuário envia a mensagem ao Codex**.

### REA 01 — exploração nativa do carregador (CONCLUÍDA, parcial)

Relatório: `docs/research/DEAD_CELLS_REA_COMBAT01_REPORT.md`; entrega verificada no commit `f253d8f3ab3d48564b82635458c966e12e0d7efa`. Tempo ativo cerca de 15 min.

Ghidra/REA examinou 3 rotinas nativas x86, confirmou recurso `HLBOOT.DAT` embutindo **HashLink HLB v5** (~17,69 MB) e chamada do carregador para a VM. Não demonstrou cadeia input -> estado -> animação -> impacto. Esse é bloqueio de **cobertura de bytecode**, não erro de instalação do REA. EXE inalterado segundo hash antes/depois; jogo não executado. A procedência do exemplar NÃO foi autenticada por nome de diretório; evitar executar binário de fonte incerta.

### HashLink 02 — primeiro vínculo técnico (CONCLUÍDA)

Relatório: `docs/research/DEAD_CELLS_HASHLINK02_REPORT.md`; commits `7759f7efd148b9c26bd6e2b0ec98d3dd46dcb051` e `f88a798d128bb6b02d32cd3ddcc394e533083aa6`.

CrashLink 0.0.9, Python 3.12, instalado em venv isolada, testado primeiro em fixture livre HLB v4. Interpretou o **HLB v5** do alvo em memória: 37.529 funções de bytecode, 25.210 tipos, 45.297 strings. **Uma função** inspecionada em detalhe:
`tool.Weapon.isPlayingAttackAnim`, índice `f@1867`: percorre `wInfos.strikeChain`, obtém `animId` dos golpes e compara ao `groupName` de `owner.spr`, retornando valor booleano. Este vínculo estático entre ID de ataque e nome de animação foi confirmado. **NÃO** comprovou início da entrada, despacho do clip, duração, impacto, dano, cancelamento ou full state machine.

Parser consumiu ~1,59 GiB RAM do processo no notebook. Não executou Dead Cells nem exportou bytecode. A limpeza de sua venv/temporários `.hl02-work-20261019-0632` foi **BLOCKED BY POLICY** na revisão automática, antes de executar; relatados 1.035 arquivos / 18.078.928 bytes, **sem bytecode do jogo**; zero removido. NÃO repetir nem contornar bloqueio e não confundir com problema da instalação REA.

### HashLink 03 — progresso MAIS RECENTE (CONCLUÍDA)

Relatório atual: `docs/research/DEAD_CELLS_HASHLINK03_REPORT.md`. Ver `docs/PROJECT_STATE.md`, `tasks/CODEX_CURRENT_TASK.md` e `tasks/archive/2026-10-19-codex-hashlink03-animation-callers.md`.

Pesquisa de chamadas à `f@1867` dentro da classe `tool.Weapon`: **nenhum chamador resolvido no recorte**, não implica método não utilizado globalmente.

Novidade confirmada em três funções:
- `f@1870` `tool.Weapon.dynOnAttackAnim` lê/encaminha `animId` ao gerenciador.
- `f@1182` `libs.heaps.slib.AnimManager.play` cria `AnimInstance` usando nome de grupo.
- `f@1215` construtor `AnimInstance` salva o grupo visual e consulta a tabela `SpriteLib.groups`.

Portanto, foi demonstrado um **caminho parcial de encaminhamento do identificador de animação e consulta/armazenamento de grupo visual**. Não comprovada escrita final no sprite, playback efetivo, frames, timing, hits/dano, input ou cadeia completa. O trabalho parou ao obter nova evidência; nenhum gameplay do NARULEM foi alterado. Venv da HashLink 02 foi reutilizada sem nova limpeza nem novos temporários. O relatório registra aproximadamente 1,59 GiB pico RAM novamente.

**Estado ao encerrar esta conversa:** `tasks/CODEX_CURRENT_TASK.md` = **IDLE** após HashLink 03; `tasks/SOL_CURRENT_TASK.md` = **IDLE**. Próxima missão precisa ser escolhida e registrada; **não** reabrir HashLink 04 nem personagem automaticamente.

### Aplicação potencial em NARULEM

Os relatórios sugerem, como PROPOSTA não implementada, que o Animation Lab mostre:
- intenção/instância de ação;
- estado/fase lógica validada por servidor;
- clip, grupo visual e quadro efetivamente avançando;
- marcadores de divergência, impacto confirmado pelo servidor e animação pausada/ativa.

Um nome de grupo presente não equivale a playback observável. Essas ideias devem ser comparadas com contratos já existentes; não criar segunda arquitetura de combate paralela nem copiar o desenho interno de Dead Cells.

## 5. Fluxo de GitHub e preservação local

- Usar GitHub-first; trabalho útil precisa ser versionado com fontes editáveis e provas, não ficar somente no notebook. `commit` + `push` + verificação do remoto; não declarar upload sem evidência.
- Local pode executar Blender/testes/render/scripts e instalar dependências justificadas; objetivo é evitar SSD enchendo com duplicatas, NÃO proibir trabalho local.
- Limpar só caches/temporários reproduzíveis da própria missão quando seguro e remoto conferido. Nunca apagar saves, credenciais, fontes únicas, arquivos de outra missão ou materiais não rastreados. Se policy bloquear, registrar e PARAR.
- O usuário valoriza prompts prontos e curtos para Codex e tarefas que prosseguem autonomamente dentro de orçamento definido; longas investigações só com autorização específica. Limites de Codex são motivo para não fazer loops/subagentes sem necessidade.
- Não fazer publicação externa das informações do usuário. Repositório é privado; ainda assim não copiar para lá dados pessoais, segredos, tokens nem material proprietário alheio.

## 6. Anexos, imagens, vídeos e o limite de preservação

Durante o chat houve muitos anexos (imagens, MP4, GIFs, ZIPs de versões, transcripts, pranchas de contatos, modelos de personagem e armas, referência selecionada `image(6).png`). Seus **nomes e a existência no chat não implicam presença dos bytes no GitHub**. Foram identificados **157 registros de mídia/arquivos** na listagem da conversa. Parte são gerações/intermediários duplicados. Um inventário anexo deve registrar nomes e origem sem publicar identificadores opacos privados da plataforma.

**Esta migração NÃO significa backup completo dos 157 binários.** O ChatGPT não forneceu exportação literal de toda a conversa nem remessa binária em massa dos anexos para o GitHub. A transcrição integral depende da função de exportação de dados do produto; mídias originais pendentes precisam ser baixadas/materializadas e enviadas por uma rotina Git/Git LFS autorizada. NÃO afirmar que todas as fotos/vídeos foram migrados até verificar cada hash remoto.

Itens particularmente críticos: referência `image(6).png` do corpo faceted, documentos de animação e fontes `.blend` finais (estas últimas têm versões no GitHub), alguns vídeos de motion e as capturas de revisão do herói. Ver `docs/HERO_CHARACTER_FOUNDATION_02_REVIEW.md`, `docs/ANIMATION_PRODUCTION_STRATEGY.md`, `docs/ART_DIRECTION.md`, `docs/NPC_VISUAL_SYSTEM.md` e documentação Git LFS para arquivos efetivamente preservados.

## 7. Histórico resumido de solicitações e desfechos

- Usuário promoveu GitHub como cérebro e exigiu leitura de AGENTS/AI_CONTEXT/PROJECT_STATE/DECISIONS/CHAT_LANES/CONCURRENCY_AND_SYNC/tarefa.
- Organização Sol-first para lógica, Codex-cirúrgico para visual, prompts em tasks no GitHub; duas lanes sem sobrescrever.
- Beta 0.1/0.2/0.3 foram inspecionadas em etapas com prints/capturas; Beta 0.4 virou direção de polimento e sistema de animação, não missão de construir tudo de uma vez.
- Usuário analisou referências de animação (vídeos, quadros densos, motion sports) e pediu personagem humano facetado, não chibi; movimento expressivo e pixel profissional.
- Foundation02 foi testada mas REPROVADA esteticamente; voltar ao blockout original masculino com avaliação estática antes de continuar.
- Usuário quis REA para investigação legítima de Dead Cells no próprio computador, configurou Java, Ghidra, MCP, e depois solicitou missões autônomas curtas no Codex durante a madrugada.
- REA01 encontrou HashLink; HashLink02 abriu bytecode e encontrou um predicado arma/animação; HashLink03 encontrou caminho adicional de encaminhamento de ID de animação. Todas reportaram limites; não houve aplicação automática no jogo.
- Em 19/10 o usuário pediu explicitamente salvar todo o aprendizado e arquivos antes de trocar de chat por limite de contexto. Este arquivo é a resposta persistente da parte textual/operacional do pedido.

## 8. Ponto de retomada sem inventar tarefa

**Antes de agir:** leia `tasks/CODEX_CURRENT_TASK.md` e `tasks/SOL_CURRENT_TASK.md` novamente no GitHub; ambos estavam IDLE no momento do handoff.

Se o usuário quiser continuar pesquisa de engenharia: peça objetivo preciso (por ex. um novo elo estático de animação, ou estudo arquitetural original via fontes abertas), desenhe tarefa focada com teto de memória/tempo e respeito à origem/privacidade.

Se quiser avançar arte: preparar uma nova missão separada **Hero Body Blockout03** com uso explícito da referência `image(6).png` e aprovação de quatro vistas do masculino ANTES de rig/frames. Sem referência original binária, declarar bloqueio e solicitá-la; não improvisar referência substituta.

Se quiser começar implementação lógica: conferir código real, contratos existentes, branch e lane Sol; proposta de Animation Lab não está aprovada nem implementada por este chat.

**O próximo chat deve começar por confirmar GitHub acessível, último commit/status e qual missão o usuário quer priorizar, sem obrigá-lo a recontar todo o projeto.**
