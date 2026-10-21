# Encerramento — HashLink 08

**21/10/2026 — CONCLUÍDA.** Declaração de `tmod` herdada de `libs.Process`; escrita tipada por `libs.$Process._update` (`f@620`) com produto do parâmetro F64 por `speedMod` da instância e guardas locais. Um escritor/corpo inédito examinado, uma desserialização, hash da cópia preservado antes/depois. Origem anterior, unidade e execução runtime não comprovadas. [Relatório](../../docs/research/DEAD_CELLS_HASHLINK08_REPORT.md).

Somente documentação; relatórios anteriores, código/assets/gameplay, PR #6/#7 e temporários bloqueados preservados. Lane Codex **IDLE**. **Não iniciar HashLink 09 automaticamente.**

---

## Prompt original preservado

# CODEX — HashLink 08 / quem escreve tmod na instância de pr.Game?

**Data:** 20/10/2026
**Status:** AUTORIZADA PELO USUÁRIO ("sim"), AGUARDANDO EXECUÇÃO MANUAL DO CODEX
**Owner:** CODEX — pesquisa estática local; documentação somente
**Base ao preparar:** `main` em `5a9ae868469e767b252c26145aac4a6525ca7048`
**Orçamento:** até 45 min · um agente · até 2 escritores candidatos / 3 corpos inéditos

## Pergunta única

**Quem atribui o campo de instância `tmod` que `pr.Game.postUpdate` (`f@687`) lê, e de onde vem imediatamente o valor atribuído?**

A [HashLink 07](../../docs/research/DEAD_CELLS_HASHLINK07_REPORT.md) comprovou, nos índices 1–3 de `f@687`, que o valor de `tmod` lido do receptor é gravado diretamente no campo estático `SpriteLib.TMOD` (global 94, tipo 586, campo 5, F64). Isso **não prova que `tmod` seja campo declarado por `pr.Game`**: pode ser herdado ou exposto por tipo-base. **Primeiro resolver dono/tipo/índice do campo por metadados tipados.** Não começar por busca textual ampla de `tmod` ou pressupor que `pr.Game` é o único escritor.

## Passos delimitados

1. Sincronizar `main`; consultar `AGENTS.md`, `docs/AI_CONTEXT.md`, `docs/PROJECT_STATE.md`, `docs/DECISIONS.md`, `docs/CHAT_LANES.md`, `docs/CONCURRENCY_AND_SYNC.md`, ambas as lanes, relatório HashLink 07 e este prompt. Verificar que não existe tarefa concorrente. Não reabrir corpos já interpretados em 02–07.
2. Confirmar que está usando a **cópia do executável obtido da Steam**, não a instalação original: SHA-256 histórico de `deadcells.exe` `3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`. Verificar hash da cópia antes/depois; cumprir licenças/permissões aplicáveis e interromper se houver dúvidas ou necessidade de contornar DRM/proteções. Não modificar nem executar jogo/VM/DLL, não tocar no `deadcells_gl.exe`.
3. Reutilizar CrashLink 0.0.9/Python 3.12 já testados e leitor HLB v5 em memória, **uma desserialização**. Com metadados de classe/herança/campos, localizar identidade real do campo `tmod` observado no receptor da `f@687`, inclusive se herdado. Índice global, dono, tipo e índice do campo importam: não confundir homônimos.
4. Filtrar acessos de **escrita** ao campo identificado (`SetField`/`SetThis` equivalentes ou inicializador comprovado), cobrindo receptor com tipo compatível; tratar referências dinâmicas/aliases como lacuna. Examinar no máximo **dois escritores candidatos** e **três corpos novos**, com janelas locais mínimas. Escolher um candidato mais diretamente relevante ao fluxo do objeto de jogo.
5. No primeiro escritor comprovado, rastrear **só a origem imediata do valor atribuído** (registrador, campo, parâmetro ou expressão local) e eventuais guardas relevantes. Parar no primeiro elo causal novo. Não concluir relógio real, unidades de segundo/ms, FPS, pausa ou multiplicador temporal sem evidência.
6. Se nenhum escritor estático confiável aparecer, registrar precisamente o escopo do filtro e parar; não explorar outras classes/loops indiscriminadamente. Não repetir REA 01; não investigar `RenderContext.elapsedTime`, `Timer.wantedFPS`, hitboxes, dano ou combate nesta missão.

## Entrega

- Criar `docs/research/DEAD_CELLS_HASHLINK08_REPORT.md` com evidência localizada **descrita em palavras próprias**, confiança, limites, distinção entre campo declarado/herdado, hash antes/depois, processo e custo/tempo. Nunca publicar dumps, bytecode, pseudocódigo ou assets proprietários.
- Resumir resultado em `docs/PROJECT_STATE.md`; arquivar esta tarefa em `tasks/archive/` preservando o prompt; retornar `tasks/CODEX_CURRENT_TASK.md` a **IDLE**; commit/push e conferir arquivos no GitHub.
- Nenhuma alteração no NARULEM (código/arte/gameplay/servidor/testes/saves); preservar PR #6 (FOREST01) e PR #7 (INTERIOR HOUSE01) sem merge, e temporários cuja limpeza foi bloqueada.
- Em falha de identidade, permissão ou concorrência: **BLOCKER e parar**. **Não iniciar HashLink 09 automaticamente.**

**Preparar a tarefa não executa o Codex.**
