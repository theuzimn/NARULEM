# CODEX — HashLink 07 / origem do SpriteLib.TMOD

Data: **2026-10-20**
Status: **AUTORIZADA PELO USUÁRIO; AGUARDANDO INÍCIO MANUAL DO CODEX**
Owner: **CODEX**
Lane: **PESQUISA ESTÁTICA LOCAL / SOMENTE DOCUMENTAÇÃO**

## Tarefa atual (única)

**Leia e execute, após sincronizar `main`:** [HashLink 07 — origem das escritas em `SpriteLib.TMOD`](pending/2026-10-20-codex-hashlink07-tmod-writers.md).

O usuário respondeu **"sinbora"** à proposta de prosseguir à HashLink 07 para investigar os escritores de `SpriteLib.TMOD` e o avanço das animações. Autorização de pesquisa **não é início da execução local**.

**Pergunta única:** quem escreve/inicializa `libs.heaps.slib.SpriteLib.TMOD`, e qual é a origem imediata do valor escrito? Priorize um único elo local comprovável. **Limites rígidos:** 45 minutos, um agente, uma desserialização estática HLB v5 em memória, máximo 2 candidatos escritores/3 novos corpos. Sem REA 01 novamente; não ampliar para `elapsedTime`/`wantedFPS`, hitboxes, dano ou o sistema inteiro.

**Identidade e segurança:** usuário declarou origem Steam, duplicação da instalação e renomeação da cópia; Codex informou anteriormente hashes iguais de Steam e cópia de `deadcells.exe` (`3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`), mesmo de 02–06R. Revalidar hash da cópia antes/depois, observar permissões aplicáveis, não modificar original/cópia, sem DRM bypass ou distribuição de código/assets privados. Se identidade/permissões/conflito falharem, STOP/BLOCKER.

**Base técnica já comprovada:** [HashLink 06R](../docs/research/DEAD_CELLS_HASHLINK06R_REPORT.md) — `HSprite.sync` (`f@1924`) chama `AnimManager._update` (`f@1210`), selecionando argumento entre `SpriteLib.TMOD` e `RenderContext.elapsedTime × Timer.wantedFPS` conforme NaN e `needUpdates`. O **escritor de TMOD, produtores, unidades, FPS real e runtime não foram demonstrados**. Não reabrir o corpo 1924 nem repetir 02–06R.

**Preservação:** não alterar código, assets, testes ou servidor do NARULEM. Sol continua IDLE segundo a verificação anterior; confirmar novamente no início. PR #6 (FOREST01) e PR #7 (INTERIOR HOUSE01), drafts sem merge, intactos. Casa do Vale é referência autoral para futuro jogo de terror 2D; não integrar nem alterar seu proxy nesta missão. Não apagar temporários com limpeza bloqueada.

## Saída

Novo relatório `docs/research/DEAD_CELLS_HASHLINK07_REPORT.md`, resumo curto em `docs/PROJECT_STATE.md`, arquivar task, lane Codex **IDLE**; verificar commit/blobs no GitHub. Se não houver elo comprovado, registrar limites e parar. **Não iniciar HashLink 08 automaticamente.**

**AGUARDAR comando manual enviado ao Codex; não afirmar pesquisa executada.**
