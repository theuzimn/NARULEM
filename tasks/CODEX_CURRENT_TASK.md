# CODEX — HASHLINK 09

Data: 21/10/2026
Status: **AUTORIZADA PELO USUÁRIO — AGUARDANDO DISPARO MANUAL NO CODEX**
Owner: CODEX
Lane: PESQUISA ESTÁTICA LOCAL / SOMENTE DOCUMENTAÇÃO

## Tarefa
Execute **somente** o documento [HashLink 09](pending/2026-10-21-codex-hashlink09-update-input.md).

Investigar um único elo causal novo: **quem chama `libs.$Process._update` (`f@620`) e de onde vem imediatamente o argumento F64**. Não supor unidade, FPS, relógio ou execução com `pr.Game` sem prova.

Limites: 1 desserialização HLB, 1 corpo inédito, 45 minutos, um agente, sem executar/alterar jogo. Integridade do binário antes/depois. Publicar só documentação, depois voltar a IDLE; não iniciar HashLink 10.

HashLink 08 encerrada e [relatório publicado](../docs/research/DEAD_CELLS_HASHLINK08_REPORT.md). Não refazer o corpo `f@620`. Não mexer em arte, gameplay ou PR #6/#7.
