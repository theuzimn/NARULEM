# DECISIONS.md — Registro de decisões do NARULEM

Atualizado em 2026-10-20.

Este documento registra decisões que novos chats/agentes não devem rediscutir do zero sem motivo novo.

## D-001 — Browser-first

Status: ATIVA

Narulem é browser-first. Web/PWA é plataforma de primeira classe. Desktop launcher/wrappers mobile podem existir depois sem abandonar a base web.

## D-002 — Multiplayer persistente e servidor autoritativo

Status: ATIVA

Regras críticas de gameplay permanecem no servidor. Cliente não ganha autoridade de dano/inventário/progressão apenas por conveniência visual.

## D-003 — Divisão Sol ↔ Codex

Status: SUBSTITUÍDA por D-018 quanto à divisão de responsabilidades/lanes; conteúdo histórico preservado.

GPT-5.6 Sol é dono principal de lógica, arquitetura, sistemas, contratos e testes lógicos.
Codex é usado cirurgicamente para integração visual/interativa, assets, animação, UI, VFX, ambiente e tarefas que precisam ver o jogo rodando.

## D-004 — Codex econômico

Status: ATIVA

Codex recebe microtarefas, single-agent por padrão, leitura mínima necessária e condição clara de parada. Missões gigantes deixam de ser o padrão.

## D-005 — GitHub como cérebro persistente

Status: ATIVA

Novos chats não dependem do histórico da conversa. GitHub guarda regras, estado, tarefas, decisões e código. Linear funciona como planejamento/espelho/registro auxiliar.

## D-006 — Duas task lanes

Status: SUBSTITUÍDA por D-018 quanto à divisão de responsabilidades/lanes; conteúdo histórico preservado.

- `tasks/SOL_CURRENT_TASK.md`: programação/lógica.
- `tasks/CODEX_CURRENT_TASK.md`: visual/integração.

`tasks/CURRENT_TASK.md` é apenas ponteiro/compatibilidade e não deve concentrar duas missões completas misturadas.

## D-007 — Não reconstruir do zero

Status: ATIVA

Mudanças são incrementais e preservam sistemas funcionais não relacionados.

## D-008 — Direção visual por princípios, não cópia

Status: ATIVA

Dead Cells e Castlevania: Symphony of the Night são benchmarks de qualidade. Não copiar conteúdo protegido, frames, personagens, UI, armas, mapas, VFX ou assets.

## D-009 — Pipeline artístico 3D -> pixel

Status: PLANEJADA/ATIVA COMO DIREÇÃO

Pipeline preferido para personagem/animações: modelo 3D original -> rig -> animação -> render low-res -> pixelização controlada -> sprites/atlases 2D. O runtime permanece 2D salvo decisão futura explícita.

## D-010 — Beta 0.4 não é uma missão única

Status: ATIVA

A visão Beta 0.4 é um conjunto de objetivos. Deve ser quebrada em várias tarefas Sol/Codex pequenas, com verificação entre etapas.

## D-011 — Múltiplos chats não compartilham memória implícita

Status: ATIVA

Todo chat/agente deve consultar o cérebro persistente. Trabalho simultâneo na mesma área precisa de coordenação/branch/owner para não sobrescrever alterações.

## D-012 — Handoff por contratos

Status: SUBSTITUÍDA por D-018 quanto à divisão de responsabilidades/lanes; conteúdo histórico preservado.

Sol expõe IDs/eventos/estados claros. Codex consome esses contratos para apresentação. Se faltar contrato, Codex registra BLOCKER em vez de duplicar regra.

## D-013 — Pipeline híbrido de animação: ataques pose-to-pose por família

Status: ATIVA

Movimentos básicos continuam usando o pipeline 3D/rig/interpolação com polimento quando necessário. Ataques terrestres e aéreos do personagem, inimigos e bosses passam a ser tratados como pose-to-pose/quadro por quadro na fase final de autoria, com controle manual de key poses, spacing e timing.

Cada família de arma recebe uma biblioteca canônica de ataques reutilizada pelas armas normais daquela família. Armas híbridas ou realmente especiais podem ganhar clips próprios quando sua forma/função exigir outra leitura.

NPCs comuns permanecem econômicos, usando idles e gestos reutilizáveis. Bosses recebem atenção extra e podem ter ataques específicos com mais polimento manual.

Parry/guard permanece como movimento funcional de resposta rápida e não exige frame-by-frame universal; pode usar poucos key poses/stepped keys para obter snap. Gameplay e timing lógico continuam separados da apresentação visual.

Detalhes operacionais: `docs/ANIMATION_PRODUCTION_STRATEGY.md`.

## D-014 — Corpo-base full-scale facetado, não chibi

Status: ATIVA

O personagem-base do Narulem usa proporções humanas estilizadas completas durante a autoria 3D. Ele não deve ser chibi nem construído visualmente como uma soma evidente de cilindros/esferas/blocos simples.

A direção é um corpo original com volumes anatômicos simplificados em planos/facetas suaves, silhueta limpa e articulações legíveis. O modelo pode permanecer relativamente grande e detalhado no 3D; a escala percebida no jogo será reduzida por câmera/render/sprite, preservando a leitura do corpo em vez de deformar suas proporções para caber na tela.

O mesmo princípio vale para bases masculina e feminina. Referências de animação 3D cinematográfica podem orientar acabamento e construção de formas, sem copiar personagens existentes.

Detalhes: `docs/ART_DIRECTION.md`.

## D-015 — NPCs modulares sobre bases compartilhadas

Status: ATIVA

NPCs comuns devem reutilizar corpo-base, rig e biblioteca de movimentos sempre que possível. A identidade de cada NPC vem principalmente de módulos de cabeça/rosto, cabelo/pelos faciais, roupa, calçado, acessórios, ferramentas, materiais, paleta e pequenas variações controladas de postura/escala compatíveis com o mesmo esqueleto.

O objetivo é permitir muitos NPCs visualmente distintos sem criar um corpo, rig e conjunto de animações do zero para cada personagem. NPCs narrativos ou muito importantes podem receber peças e animações exclusivas quando isso trouxer identidade real.

Detalhes operacionais: `docs/NPC_VISUAL_SYSTEM.md`.

## D-016 — Preservar a Casa do Vale como referência para um futuro jogo de terror

Status: **APROVAÇÃO DO ESTILO E DO LOOP DEMONSTRATIVO COMO REFERÊNCIA**, não aprovação de lançamento nem de merge.

O protótipo original `INTERIOR HOUSE01` do Codex — arte pixelada em corte frontal, casa/móveis, andar lateralmente por A/D/setas, `E` perto da porta para interação e botões touch — deve ser **preservado em código-fonte e assets originais** como ponto de partida para um **futuro jogo de terror 2D separado do NARULEM**, sem iniciar sua produção agora.

O usuário aprovou a estética e deseja reaproveitar essas mecânicas do **nosso próprio protótipo**, não reproduzir conteúdo de jogos de terceiros. Fonte atual na branch `codex/interior-house01`, [PR #7](https://github.com/theuzimn/NARULEM/pull/7), draft e sem merge. **Não excluir a branch/PR sem backup/fonte acessível**. [Documento de preservação](concepts/HORROR_2D_INTERIOR_REFERENCE.md).

## D-017 — Protagonista 3D convertido em pixel art nos interiores reais

Status: **DIREÇÃO FUTURA**, não implementação aprovada neste momento.

Em interiores definitivos do NARULEM, **o personagem humano genérico da prévia não é o herói final**: será substituído pelo **protagonista original do NARULEM**, modelado e animado em 3D e apresentado no runtime 2D por sprites/atlases conforme o pipeline híbrido D-009. A estética do personagem deve ser aprovada antes da integração; a Foundation02 rejeitada não é uma aprovação implícita.

A `Casa do Vale` atual permanece intacta como protótipo isolado e como referência do jogo de terror futuro. Interiores de gameplay reais, entradas, navegação, colisões e sincronização multiplayer requerem contratos e implementação da lane Sol, seguidos de integração visual delimitada do Codex. Não alterar o proxy na branch de referência apenas por essa decisão.

## D-018 — Claude visual, Codex engenharia e Brain Link

Status: ATIVA — decisão explícita do usuário, registrada em 03/12/2026.

Claude Code assume direção artística, identidade, sprites/pixel art, animações, cenários, UI/HUD, VFX/iluminação/câmeras, polimento e ferramentas artísticas/Animation Lab. Codex assume arquitetura, gameplay/combate, servidor/multiplayer, persistência, IA, economia/progressão, otimização, segurança, testes e integração técnica.

Substitui a distribuição Sol/lógica ↔ Codex/visual de D-003/D-006/D-012. Sol e Jules permanecem como autoria/QA históricos, sem fila concorrente automática. Não reimplementar sistemas existentes por causa da mudança.

Memória central: NARULEM_VISUAL_MASTER_HANDOFF.md. Filas: tasks/CLAUDE_CURRENT_TASK.md e tasks/CODEX_CURRENT_TASK.md. Brain Link existente é reutilizado com namespace NARULEM e reservas por recurso; não misturar regras do Brainrot Inc. Integração/publicação e arquivo misto têm um owner por vez.

Preservar arte e fontes. Aprovação técnica/100% operacional não é aprovação estética. D-016/D-017 permanecem válidas; suas menções anteriores Sol/Codex são históricas: futuros contratos cabem ao Codex e produção visual ao Claude.

## D-019 — Fundação incremental do Living World no servidor existente

Status: **IMPLEMENTADA/TESTADA na branch `codex/living-world-v1`, para integração**, 03/12/2026. Escopo autorizado pelo usuário: somente Fase 1, preservando arte e sistemas existentes. Escolhas técnicas do Codex detalhadas no [relatório](LIVING_WORLD_V1_PHASE1_REPORT.md).

Reutilizar quatro NPCs reais, identidade autenticada do jogador e SQLite existente. Perfis originais/versionados; memória e relações inicialmente vazias, fatos com origem autoritativa, relações direcionais e decisão determinística. Sem histórias fictícias ou LLM, sem duplicar quest/recompensa. NPC–NPC começa pelo contrato servidor testado; encontros e rotinas ficam para missão posterior.

Dedupe e mutações sociais atômicos por NPC; 128 memórias recentes, receipts duráveis, sem política de poda de receipts ainda. Conversa dá familiaridade limitada e não confiança. Falha social é registrada e não bloqueia regras legadas; recuperação durável ainda pendente. Nenhuma aprovação de arte, alteração de contrato visual ou autorização de Fase 2 é inferida.

## Como adicionar decisão

Adicionar uma entrada `D-XXX` com:

- título;
- status;
- decisão;
- motivo curto quando necessário;
- impacto se relevante.

Não apagar decisões antigas; marcar como DEPRECADA/SUBSTITUÍDA e apontar para a nova.
