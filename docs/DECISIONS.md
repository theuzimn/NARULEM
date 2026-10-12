# DECISIONS.md — Registro de decisões do NARULEM

Atualizado em 2026-10-12.

Este documento registra decisões que novos chats/agentes não devem rediscutir do zero sem motivo novo.

## D-001 — Browser-first

Status: ATIVA

Narulem é browser-first. Web/PWA é plataforma de primeira classe. Desktop launcher/wrappers mobile podem existir depois sem abandonar a base web.

## D-002 — Multiplayer persistente e servidor autoritativo

Status: ATIVA

Regras críticas de gameplay permanecem no servidor. Cliente não ganha autoridade de dano/inventário/progressão apenas por conveniência visual.

## D-003 — Divisão Sol ↔ Codex

Status: ATIVA

GPT-5.6 Sol é dono principal de lógica, arquitetura, sistemas, contratos e testes lógicos.
Codex é usado cirurgicamente para integração visual/interativa, assets, animação, UI, VFX, ambiente e tarefas que precisam ver o jogo rodando.

## D-004 — Codex econômico

Status: ATIVA

Codex recebe microtarefas, single-agent por padrão, leitura mínima necessária e condição clara de parada. Missões gigantes deixam de ser o padrão.

## D-005 — GitHub como cérebro persistente

Status: ATIVA

Novos chats não dependem do histórico da conversa. GitHub guarda regras, estado, tarefas, decisões e código. Linear funciona como planejamento/espelho/registro auxiliar.

## D-006 — Duas task lanes

Status: ATIVA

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

Status: ATIVA

Sol expõe IDs/eventos/estados claros. Codex consome esses contratos para apresentação. Se faltar contrato, Codex registra BLOCKER em vez de duplicar regra.

## Como adicionar decisão

Adicionar uma entrada `D-XXX` com:

- título;
- status;
- decisão;
- motivo curto quando necessário;
- impacto se relevante.

Não apagar decisões antigas; marcar como DEPRECADA/SUBSTITUÍDA e apontar para a nova.
