# CODEX — HashLink 08: origem de pr.Game.tmod

Data: **20/10/2026**
Status: **AUTORIZADA, AGUARDANDO EXECUÇÃO MANUAL**
Owner: **CODEX**
Lane: **PESQUISA ESTÁTICA LOCAL / SOMENTE DOCUMENTAÇÃO**

## Tarefa atual

**Executar exclusivamente:** [HashLink 08 — escritor de tmod na instância](pending/2026-10-20-codex-hashlink08-game-tmod-producer.md).

O usuário autorizou após a conclusão da [HashLink 07](../docs/research/DEAD_CELLS_HASHLINK07_REPORT.md) com resposta **"sim"**. A publicação desta tarefa **não inicia automaticamente** a análise local.

**Pergunta:** quem escreve o campo `tmod` que `pr.Game.postUpdate` (`f@687`) lê, e qual é a origem imediata do valor escrito? Primeiro distinguir se campo é declarado em `pr.Game` ou herdado; usar metadados tipados, não somente nomes.

**Protocolo:** um agente, até 45 min, uma desserialização read-only HLB v5 em memória, no máximo 2 candidatos escritores/3 funções novas; parar no primeiro elo comprovado. Usar a **cópia Steam verificada** (`deadcells.exe`, SHA-256 histórico `3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`) e conferir integridade antes/depois; sem execução do jogo, DRM bypass, modificação de executáveis ou publicação de código/assets proprietários. Respeitar permissões aplicáveis.

**Contexto anterior:** na 07 foi comprovado `pr.Game.tmod` lido em `f@687` e encaminhado a `SpriteLib.TMOD`. A 06R confirmou `HSprite.sync` → `AnimManager._update`, com escolha entre TMOD e `elapsedTime × wantedFPS`. **Não foram comprovados o escritor da instância, relógio, unidade, FPS real ou comportamento runtime.** Não reabrir funções examinadas antes; sem investigar outros campos, dano/hitboxes ou REA 01.

**Coordenação:** Sol estava IDLE na verificação documental; verificar novamente no início. PR #6 e #7 não fundidos e fora do escopo; Casa do Vale/futuro terror preservados. Nenhuma mudança em código, assets, gameplay, servidor ou testes NARULEM; temporários com limpeza bloqueada preservados.

## Entrega

`docs/research/DEAD_CELLS_HASHLINK08_REPORT.md` novo; resumo em `docs/PROJECT_STATE.md`, arquivo histórico da tarefa, Codex **IDLE**, commit/push e checagem remota. Se análise ficar bloqueada, documentar e parar. **Sem HashLink 09 automática.**

**AGUARDAR comando manual ao Codex.**
