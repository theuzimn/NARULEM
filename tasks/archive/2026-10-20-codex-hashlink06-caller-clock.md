# Arquivamento — HashLink 06

Encerrada em **20/10/2026**, com **BLOCKER DE PROCEDÊNCIA**, antes de acessar o executável. A autorização da tarefa foi confirmada; a procedência legítima do exemplar não foi comprovada pelos registros disponíveis. Zero candidatos, funções inéditas ou desserializações. Lane Codex **IDLE**, sem outra missão iniciada.

[Relatório](../../docs/research/DEAD_CELLS_HASHLINK06_REPORT.md). Somente documentação; gameplay/assets, PR #6 e PR #7 preservados. Retomada exige resolver a condição de procedência e nova missão explícita. Não iniciar HashLink 07 automaticamente.

## Prompt original preservado abaixo — histórico, não tarefa ativa

# CODEX — HashLink 06 / Origem do parâmetro de avanço da animação

Status: **AUTORIZADA PELO USUÁRIO — AGUARDANDO EXECUÇÃO MANUAL, CONDICIONADA À PROCEDÊNCIA LEGÍTIMA DO EXEMPLAR**
Proposta: 20/10/2026
Owner futuro: **CODEX (pesquisa estática local, execução somente após nova liberação)**
Escopo: pesquisa original documentada de Dead Cells; **não** é tarefa de implementação do NARULEM.

## Por que esta pesquisa

A [HashLink 05](../../docs/research/DEAD_CELLS_HASHLINK05_REPORT.md) encontrou em `libs.heaps.slib.AnimManager._update`, `f@1210`, um caminho local fundamentado:

**parâmetro F64 → progresso acumulado → cursor de animação → escolha de quadro → interface visual `setFrame`.**

Mas **não identificou quem fornece esse parâmetro**, sua unidade, relógio produtor ou duração real. HashLink 04 / `f@1178` descreveu outra solicitação à mesma interface virtual; **não foi demonstrada chamada direta `f@1210 → f@1178`**. Não transformar essa hipótese em fato.

**Pergunta exclusiva da HashLink 06:** existe um **chamador estático verificável de `f@1210`** em que seja possível seguir o valor passado até uma fonte temporal localmente demonstrável, sem inferir que delta está em segundos ou que houve renderização real?

## Antes de começar — gate de concorrência / contexto reconciliado

**INTERIOR HOUSE01 já está publicada para revisão no [PR #7](https://github.com/theuzimn/NARULEM/pull/7), branch `codex/interior-house01`, draft e sem merge.** A branch confirmou que a missão HOUSE01 foi finalizada e sua lane está IDLE. Em `main`, a task antiga ficou desatualizada porque o PR #7 não foi mesclado. Esta pesquisa HashLink 06 foi agora autorizada diretamente pelo usuário e registrada como próxima missão canônica; **não altera nem mescla arquivos do PR #7**, tampouco o PR #6. Antes de iniciar, verificar que não há outra execução Codex simultânea; se houver, parar.

Conferir `AGENTS.md`, `docs/AI_CONTEXT.md`, `docs/PROJECT_STATE.md`, `docs/DECISIONS.md`, `docs/CONCURRENCY_AND_SYNC.md`, `tasks/SOL_CURRENT_TASK.md`, `tasks/CODEX_CURRENT_TASK.md` e [relatório 05](../../docs/research/DEAD_CELLS_HASHLINK05_REPORT.md).

**Gate de procedência:** o relatório REA01 anotou que o exemplar histórico do executável não tem procedência oficial autenticada. Antes de operar, confirme que a análise usa uma cópia legítima e autorizada, sem bypass de DRM/proteções. **Se não for possível verificar, pare com BLOCKER e limite a pesquisa a fontes públicas e aos relatórios já salvos.**

## Roteiro de investigação limitado

1. Reaproveitar ferramentas e leituras já validadas; **não reinstalar dependências** nem voltar ao carregador Ghidra/REA01. Conferir hashes de integridade **antes e depois** sem alterar o arquivo. Exemplar previamente relatado: `deadcells.exe`, SHA256 `3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`. Se o exemplar não corresponder, **parar e informar**, nunca pesquisar outro binário sem autorização.
2. Somente leitura, uma desserialização em memória do módulo HLB v5, sob os mesmos limites de recursos anteriores. Não persistir bytecode, listar todos os símbolos, copiar funções para documentação, produzir pseudocódigo traduzido, extrair sprites/áudio/mapas ou executar Dead Cells. Não usar patches, hooks de execução, bypass de proteção/DRM, rede do jogo nem injetar no processo.
3. Buscar **referências estáticas a `f@1210`** (índice global), inicialmente via metadados/referências de chamada, **sem abrir corpos antigos**. Preferir funções da camada de animação/loop; examinar **até dois chamadores candidatos**, no máximo **três corpos inéditos**. Evitar varredura ampla de `tool.Weapon`, engine inteira ou pacotes alheios.
4. Em **um caminho curto** de um chamador, rastrear o argumento numérico que chega a `f@1210`: ele vem de um parâmetro anterior, campo, expressão, constante ou chamada de tempo? Se vier de outro parâmetro/campo ainda desconhecido, documentar o elo e **parar**, sem expandir indefinidamente.
5. Se possível e dentro do limite, distinguir atualização por delta (quantidade por chamada) de posição absoluta de tempo. **Não atribuir unidade** (segundos, ms, frames) sem evidência explícita; um tipo F64 isoladamente não prova isso. Nem assinaturas nem nomes como `tick`/ `dt` provam comportamento. Não inferir FPS, animação do golpe específico, hitbox, dano, playback executado ou pixels exibidos.
6. Parar no **primeiro elo causal novo verificável**, mesmo que seja apenas `chamador → argumento → f@1210`. Se não houver referência resolvida, registrar busca negativa no recorte e limites; não reivindicar ausência global de chamadores.

## Orçamento e regras

- **Um agente, até 45 min**, sem subagentes, sem outras tarefas, sem HashLink 07 automática.
- Pesquisa **somente documental e estática**, separada do código original do NARULEM; nenhum ajuste em gameplay, animações, arte, UX, servidor, save ou assets.
- Evitar copiar qualquer código, dados originais, arquivo do jogo, estruturas literais longas ou material protegido no GitHub. Relatar observações **em palavras próprias**, com localizações/índices, método, confiança e lacunas; ideias para NARULEM devem ser implementações **independentes**.
- Respeitar **`BLOCKED BY POLICY`** sobre limpeza dos temporários anteriores. Não tentar remover, alterar permissões ou contornar aprovação. Não mexer nas sessões/arquivos de HOUSE01 nem Forest01.
- Uso do binário somente se o usuário tiver acesso legítimo e o estudo for compatível com as permissões aplicáveis; se isso for incerto, permanecer nos relatórios de pesquisa já publicados, sem operar o arquivo.

## Entregáveis quando a missão for ativada e executada

- `docs/research/DEAD_CELLS_HASHLINK06_REPORT.md`: pergunta, resultado positivo/negativo, evidências localizadas, incertezas, limites, custos e integridade verificada. Não incluir bytes, dumps, código proprietário, assets ou material para distribuição.
- Resumo mínimo em `docs/PROJECT_STATE.md`, missão arquivada e lane Codex IDLE após publicação.
- GitHub commit e validação dos blobs; nenhum merge automático de código.
- Declaração explícita se não se comprovou relógio, unidade, FPS, renderização ou vínculo a `f@1178`.

**Situação presente: AUTORIZADA, MAS AINDA NÃO EXECUTADA. Requer invocação manual do Codex e verificação do gate de procedência acima.**
