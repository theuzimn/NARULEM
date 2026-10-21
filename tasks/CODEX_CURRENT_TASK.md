# CODEX — HASHLINK 11

Data: 21/10/2026
Status: **AUTORIZADA PELO USUÁRIO — AGUARDANDO DISPARO MANUAL NO CODEX**
Owner: CODEX
Lane: PESQUISA ESTÁTICA LOCAL / SOMENTE DOCUMENTAÇÃO

## Tarefa ativa
Leia e execute exclusivamente [HashLink 11 — origem de hxd.Timer.dt](pending/2026-10-21-codex-hashlink11-timer-dt.md).

Objetivo: localizar **um escritor tipado** do campo `hxd.Timer.dt` (global 573, campo 11) e provar a origem imediata de seu valor; sem investigar `wantedFPS` e `Boot.speed`.

Limites: single-agent, 45 minutos, uma desserialização HLB, um único corpo inédito; executável read-only, sem executar o jogo, somente documentos alterados. Conferir SHA antes/depois, arquivar prompt integral, publicar relatório e os cinco documentos na main, verificar o remoto e devolver lane a IDLE.

HashLink 10 concluída: [relatório](../docs/research/DEAD_CELLS_HASHLINK10_REPORT.md). Não reabrir corpos anteriores. Preservar código, arte, PR #6/#7, pasta `sprites de textura` e arquivos bloqueados. Não iniciar HashLink 12 automaticamente.
