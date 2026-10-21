# CODEX — HASHLINK 15 / EMIT TILE

Data: 21/10/2026
Status: **AUTORIZADA PELO USUÁRIO — AGUARDANDO EXECUÇÃO MANUAL NO CODEX**
Owner: CODEX
Lane: PESQUISA ESTÁTICA / SOMENTE DOCUMENTAÇÃO

## Missão ativa
Execute **apenas** [HashLink 15 — Drawable.emitTile até fronteira do renderer](pending/2026-10-21-codex-hashlink15-emit-tile.md).

**Objetivo:** inspecionar a implementação de `Drawable.emitTile` (`f@1408`) chamada por `HSprite.draw` e rastrear o pedido até a próxima fronteira comprovável de batch/render, sem confundir preparação de geometria com pixels exibidos.

Limites: um agente, 75 minutos, até 6 corpos inéditos, até 2 desserializações HLB (preferir uma); executável read-only com hash antes/depois. Sem execução do jogo, sem alteração no código/assets/gameplay NARULEM, sem reabrir corpos já estudados desnecessariamente. Preservar PR #6/#7, interiores, `sprites de textura` e arquivos protegidos.

Encerramento: produzir relatório 15, atualizar estado e roteiro, arquivar este prompt e devolver lane a IDLE; publicar **somente cinco documentos** na `main`, conferir SHA/blobs no GitHub. Não iniciar HashLink 16 automaticamente.

[Relatório HashLink 14](../docs/research/DEAD_CELLS_HASHLINK14_FALLBACK_FRAME_REPORT.md).
