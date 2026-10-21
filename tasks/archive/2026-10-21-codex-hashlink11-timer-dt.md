# Encerramento — HashLink 11

**21/10/2026 — CONCLUÍDA.** `hxd.$Timer.update` (`f@5996`, índice 38) copia diretamente o F64 de `currentDT` (campo 12) para `dt` (campo 11) do global 573 / tipo 1152. Um corpo novo, somente índices 35–38, uma desserialização, SHA antes/depois igual. Produtor de `currentDT`, unidades e execução real não comprovados; outros fatores não investigados. [Relatório](../../docs/research/DEAD_CELLS_HASHLINK11_REPORT.md).

Somente documentação; relatórios anteriores, código/arte/gameplay, PR #6/#7, interiores e temporários bloqueados intactos. Lane Codex **IDLE**. **Não iniciar HashLink 12 automaticamente.**

---

## Prompt original preservado

# CODEX / HASHLINK 11 — escritor e origem imediata de hxd.Timer.dt

Data: 2026-10-21
Status: AUTORIZADA PELO USUÁRIO — AGUARDANDO DISPARO MANUAL
Owner: CODEX · lane: pesquisa estática local / somente documentação

## Pergunta única
Qual é o primeiro escritor tipado comprovável do campo F64 `hxd.Timer.dt` (global 573, tipo `hxd.$Timer`, campo 11), e de onde vem imediatamente o valor atribuído? **Não investigar wantedFPS nem Boot.speed nesta missão.**

## Base factual
HashLink 10 (docs/research/DEAD_CELLS_HASHLINK10_REPORT.md): `Boot.update` (`f@6131`) chama `libs.$Process.updateAll` (`f@617`) com produto de leituras `Timer.dt × Timer.wantedFPS × Boot.speed × F64(1)`. HashLinks 09/08/07 detalham encaminhamento a `_update`, `Process.tmod` e `SpriteLib.TMOD`. **As fontes e unidades dos fatores e a semântica real do tempo não foram comprovadas.**

## Preparação
Sincronizar `main`; ler AGENTS, AI_CONTEXT (relevante), PROJECT_STATE, DECISIONS, CHAT_LANES, CONCURRENCY_AND_SYNC, tarefas Sol/Codex e relatório HashLink 10, respeitando conflitos e autoria. Verificar hash da **cópia** de deadcells.exe antes e após a sessão; original Steam fora de escopo. Se integridade, origem autorizada ou condições de leitura não forem verificáveis, encerrar com BLOCKER e sem abrir o alvo.

## Método estritamente restrito
1. Reusar o CrashLink 0.0.9 / Python 3.12 e a infraestrutura read-only já verificada. Somente uma desserialização HLB em memória, sem gravação, patch, extração de assets, execução de jogo, VM ou DLL. Não instalar dependências nem produzir bytecode/pseudocódigo proprietário.
2. Indexar **somente metadados e instruções de referência tipada** que escrevam exatamente o campo 11 de `hxd.$Timer` no global 573: distinguir SetGlobal/SetField/SetThis e eventuais instâncias/homônimos. Ser claro sobre cobertura de aliases, referências indiretas e outros tipos; não declarar busca exaustiva.
3. Escolher e abrir **no máximo um corpo inédito de escritor**, com maior evidência de relação direta ao global/campo, e apenas sua janela mínima para reconstruir a origem local do valor gravado, sem rastrear cadeia adicional. Se não existir candidato tipado inequívoco, registrar INCONCLUSIVO com as contagens reais e parar.
4. Parar **no primeiro elo causal novo demonstrado**. Não reabrir corpos de HashLink 01–10; nomes/tipos ou constantes não bastam para declarar segundos, milissegundos, frames, deltaTime ou FPS. Não inspecionar `wantedFPS`, `Boot.speed`, combate, física, animações, hitboxes nem renderer.
5. Limites: um agente, **45 minutos**, no máximo 1 desserialização, **1 corpo inédito**, sem subagentes, clones, ZIPs ou scripts persistentes. Registrar limites/ambiguidades.

## Preservação e publicação
Executável original/cópia inalterados; preservar toda arte/código/gameplay/saves NARULEM, relatórios anteriores, PR #6/#7, interiores, `sprites de textura`, ferramentas e temporários com limpeza bloqueada. Não mexer em branches de outras lanes. Somente documentação.
Produzir `docs/research/DEAD_CELLS_HASHLINK11_REPORT.md` com: filtro e cobertura, candidatos e corpo examinado, janela/evidência de escrita, fonte imediata, limites e hipóteses separadas, SHA antes/depois, custo medido, conclusão e próximo elo não investigado. Atualizar minimamente `docs/PROJECT_STATE.md` e roteiro da pesquisa; arquivar este prompt integral em `tasks/archive/2026-10-21-codex-hashlink11-timer-dt.md`; devolver lane Codex IDLE. Commit/push dos cinco documentos à `main`, com reconferência remota após publicar; em conflito não sobrescrever trabalho alheio. **Não iniciar HashLink 12 automaticamente.**
