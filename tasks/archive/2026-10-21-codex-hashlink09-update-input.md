# Encerramento — HashLink 09

**21/10/2026 — CONCLUÍDA.** Chamada direta de `libs.$Process.updateAll` (`f@617`, índice 18) para `f@620`, com encaminhamento do próprio parâmetro F64 e objeto tipado `libs.Process`. Um corpo novo examinado, uma desserialização; hash preservado antes/depois. Origem anterior, unidade e execução runtime com Game concreto não comprovadas. [Relatório](../../docs/research/DEAD_CELLS_HASHLINK09_REPORT.md).

Somente documentação; relatórios anteriores, código/arte/gameplay, PR #6/#7 e temporários bloqueados intactos. Lane Codex **IDLE**. **Não iniciar HashLink 10 automaticamente.**

---

## Prompt original preservado

# CODEX / HASHLINK 09 — origem imediata do argumento de Process._update
Data: 2026-10-21
Status: AUTORIZADA PELO USUÁRIO — AGUARDANDO DISPARO MANUAL DO CODEX
Owner: CODEX · Lane: pesquisa estática / documentação · prioridade: investigação curta

## Pergunta
Qual função chama `libs.$Process._update` (`f@620`) e qual é a origem imediata do argumento F64 passado? A unidade (segundos, ms, frames) só poderá ser declarada se houver evidência tipada explícita; nomes e valores sugeridos não bastam.

## Base comprovada
HashLink 08: `pr.Game.tmod` é campo F64 herdado de `libs.Process`, índice 7. Em `f@620`, parâmetro F64 multiplicado por `speedMod` da instância; produto gravado em `tmod`. Paused/destroyed são guardas locais. Não foi comprovado chamador de `f@620` executando uma instância `pr.Game`, produtor/unidade do argumento, relógio ou FPS.
Leia `docs/research/DEAD_CELLS_HASHLINK08_REPORT.md`, HashLink 07, o estado atual, AGENTS, decisões, sincronização/concorrência e lane antes da inspeção. Não reexaminar corpos já cobertos.

## Escopo mínimo e regra de parada
1. Sincronize `main`, confirme exclusividade da lane e ausência de trabalho concorrente. Reconferir SHA256 da **cópia** do executável antes/depois; não acessar o original Steam nesta missão.
2. Usar somente a infraestrutura existente de análise **estática/read-only em memória** (CrashLink 0.0.9 e Python, quando disponível e confiável), sem rede, subprocessos, execução do jogo, patch, dump de bytecode ou exportação de material proprietário. Se a verificação de procedência/hash falhar, **BLOCKER e parar**.
3. Fazer **uma desserialização HLB no máximo**. Identificar chamadas tipadas diretas a `f@620` por índice e, se aplicável, despacho virtual que resolva esse método: diferenciar referência nominal, candidato virtual e chamada comprovada. Não afirmar que cobertura dinâmica/reflexiva seja exaustiva.
4. Examinar **no máximo um corpo inédito de chamador** (preferir primeira chamada tipada e causalmente clara). Mostrar apenas a menor janela local necessária em termos descritivos, sem reproduzir instruções proprietárias. Reconstruir exclusivamente a origem **imediata** do argumento F64 no local da chamada e o tipo do receptor; se necessário ir além de um corpo, registrar próximo elo como desconhecido.
5. Parar no **primeiro elo causal novo demonstrado**. Se nenhum chamador inequívoco surgir, declarar **INCONCLUSIVO**, com escopo real da busca e candidatos sem adivinhar. Não derivar unidades/FPS/tempo real apenas de nomenclatura. Não examinar `f@620` outra vez nem `libs.Process.init` (`f@597`) salvo metadados necessários para identificar referências; não investigar combate, animação ou outros sistemas.
6. Limites: **single-agent; até 45 minutos; 1 desserialização; 1 corpo inédito**. Se ambiente, autorização ou recurso exceder limite, parar com relatório honesto. Não instalar dependências, não criar clones/dumps/ZIPs.

## Segurança e fronteiras
Preservar binários, hashes, assets, saves, runtime, cliente, servidor, ferramentas e arte do NARULEM sem alterações. PR #6/#7 abertos permanecem sem merge e sem alterações. Não alterar a pasta `sprites de textura`, projetos de interiores nem limpar temporários previamente bloqueados. Não iniciar HashLink 10 nem outra missão automaticamente.

## Saída/documentação
Criar `docs/research/DEAD_CELLS_HASHLINK09_REPORT.md` com: fonte e verificação, método, contagem de candidatos, corpo/janela efetivamente examinados, argumento/receptor identificados, evidência comprovada vs hipótese vs não comprovado, integridade antes/depois, ferramentas e limites, próximos elos e custos medidos (sem inventar).
Atualizar mínimo de `docs/PROJECT_STATE.md` e roteiro pertinente; arquivar prompt integral em `tasks/archive/2026-10-21-codex-hashlink09-update-input.md`; retornar `tasks/CODEX_CURRENT_TASK.md` a IDLE. **Somente documentação** em commit/push para `main`, após conferir que nenhuma edição concorrente aconteceu; revalidar os cinco documentos no GitHub. Não fazer alterações se houver conflito; relatar bloqueio.
