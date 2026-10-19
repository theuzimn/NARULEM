# Codex — tarefa atual

Status: **PRONTA PARA EXECUÇÃO / HASHLINK 03**
Owner: **CODEX**
Lane: **PESQUISA TÉCNICA ISOLADA / HASHLINK / DEAD CELLS**

**MISSÃO ATIVA AUTORIZADA PELO USUÁRIO:** `tasks/research/2026-10-19-codex-hashlink03-animation-callers.md`. Ler por inteiro após sincronizar GitHub. Investigar com CrashLink 0.0.9 **quem consulta `tool.Weapon.isPlayingAttackAnim` (`f@1867`) e onde um identificador de animação de golpe pode ser selecionado/atribuído**. Máximo 60 minutos, até quatro funções lidas em detalhe, uma desserialização v5, sem modificação de jogos. Entregar relatório original, commit/push e verificação remota, arquivar missão, retornar IDLE e parar. Em caso de ausência de evidência, documentar BLOCKER; não inventar resultados.

**ESTADO ANTERIOR CONFIRMADO:** HashLink 02 concluída, commits `7759f7e`, `f88a798`; relatório `docs/research/DEAD_CELLS_HASHLINK02_REPORT.md`. CrashLink leu o bytecode v5 e identificou um predicado entre strikeChain.animId e owner.spr.groupName; NÃO foi identificado início de ataque, timing, hitbox ou machine states completos.

**ATENÇÃO A LIMPEZA ANTERIOR:** `.hl02-work-20261019-0632` ~18 MB temporários tem limpeza **BLOCKED BY POLICY**; NÃO repetir, contornar ou apagar. Apenas reutilizar se íntegro/seguro e dentro da missão. Outros artefatos antigos não rastreados ficam preservados.

**PRESERVAR / NÃO EXECUTAR:** Hero Character Foundation02 foi REPROVADA ESTETICAMENTE pelo usuário, apesar de produzida tecnicamente; reconstrução da base masculina é missão futura separada. `tasks/pending/weapon-proxy05c.md` continua pendente. Não substituir herói nem alterar combate, servidor, multiplayer, client core ou assets do NARULEM.

**Somente esta missão é ativa. Não iniciar tarefas adicionais depois.**
