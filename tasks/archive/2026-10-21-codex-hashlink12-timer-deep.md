# Encerramento — HashLink 12 DEEP

**21/10/2026 — CONCLUÍDA.** Lane Codex **IDLE**. [Relatório aprofundado](../../docs/research/DEAD_CELLS_HASHLINK12_DEEP_REPORT.md).

Três escritores tipados de `currentDT` examinados; reconstruída origem imediata na importação `std.sys_time`, diferença entre leituras e tratamento condicionado. Investigados reset, configuração de `wantedFPS`/suavização/limite, ordem local update/render, retomada e escrita/restauração de `Boot.speed`. Unidade nativa, valores runtime, política completa de pausa e ponte ao contexto de render explicitamente não comprovados.

Um agente; uma desserialização; 11 corpos inéditos e uma ampliação necessária de função anterior; 232 posições exibidas. SHA256 antes/depois igual, processo encerrado normalmente, sem executar o jogo. Somente os cinco documentos previstos publicados; código/assets/gameplay, outras lanes, PR #6/#7, interiores e temporários bloqueados preservados. Prompt abaixo mantido integralmente, inclusive status original de autorização, como histórico.

Validação documental, commit/push e conferência remota no fechamento. Nenhum novo BLOCKER; nenhuma limpeza tentada. **Não iniciar HashLink 13 automaticamente.**

## Prompt integral recebido

# CODEX / HASHLINK 12 — investigação aprofundada do relógio e currentDT

Data: 2026-10-21
Status: **AUTORIZADA PELO USUÁRIO — AGUARDANDO DISPARO MANUAL**
Owner: CODEX · lane: análise estática / documentação

## Pedido do usuário e mudança de estratégia
O usuário quer **pesquisa abrangente da cadeia causal**, e não uma parada automática no primeiro escritor de `currentDT`. Assim que esse escritor for identificado, **seguir e investigar os arredores relevantes**: produtores, chamadas, transformações e proteções, em uma única execução organizada. Não produzir uma sequência de microtarefas artificiais de um elo.

## Base
HashLink 11: em `hxd.$Timer.update` (`f@5996`), `dt` (global 573, tipo 1152, campo 11) recebe diretamente `currentDT` (campo 12). HashLink 10: `Boot.update` passa produto `dt × wantedFPS × Boot.speed × F64(1)` a `Process.updateAll`. HashLinks 09/08/07 estabelecem a propagação a `tmod` / `SpriteLib.TMOD`. Todos os nomes e tipos temporais **não comprovam a unidade**. Ler relatórios prévios, não reinterpretar provas além do necessário.

## Objetivos por prioridade
A. Localizar **todos os escritores tipados detectáveis** de `Timer.currentDT` (campo 12 da instância em global 573), separar inicialização, reset, atualização recorrente, mutações indiretas e escrita de outros objetos homônimos. Reconstruir pelo menos um **fluxo causal desde fonte de relógio até currentDT**, se as evidências permitirem.
B. **Continuar além do primeiro elo** para os cálculos anteriores, possíveis fontes de relógio, conversões, clamp/cap, smoothing, aceleração, pausa, time scale, ordenação entre `update` e `Boot.update`, diferenças entre atualização e render; estabelecer o que for efetivamente comprovável.
C. Mapear os efeitos relacionados próximos que influenciem a cadeia `currentDT → dt → updateAll → tmod`, incluindo `wantedFPS` e `Boot.speed` **se e quando** forem necessários para explicar significado e propagação. Não expandir para combate/hitboxes/IA apenas por proximidade no grafo.
D. Montar diagrama causal original de alto nível, tabela de evidências com referência a função/campo/posição e separar **comprovado / inferido / desconhecido**. Se unidades ou relógio real permanecerem incertos, declarar.

## Método e limites
1. Sincronizar main e ler AGENTS.md, docs relevantes, tarefas/concorrência e relatório HashLink 11. Confirmar lane disponível e alterações concorrentes antes de escrever.
2. Usar apenas **cópia autorizada de deadcells.exe** já documentada, leitura estática em memória com CrashLink existente. Hash SHA256 antes/depois. Não executar game, VM ou DLL, não modificar/extrair assets, não patchar, não tentar bypass, não acessar binário original Steam; não instalar ferramentas.
3. Pode indexar referências pelo conjunto elegível de metadados/operadores para achar candidatos de escrita/leitura/chamada. **Até 12 corpos inéditos efetivamente interpretados**, em ordem de causalidade; no máximo 2 desserializações para verificações independentes quando necessário. Reutilizar um parse e dados temporários em RAM. Evitar reabrir os 12 corpos da cadeia HashLink 01–11, salvo metadados/trechos já registrados e estritamente necessários, e distinguir indexação de interpretação.
4. **Até 2 horas de uma sessão**, single-agent, sem subagentes. Checkpoint textual a cada bloco de até 3 corpos; se evidência suficiente aparecer, concluir antes do limite. Não presumir que múltiplas funções equivalem a cobertura completa; registrar truncamento, aliases e limites de análise estática.
5. Não divulgar bytecode, dumps, pseudocódigo derivado substancial, assets ou lógica expressiva proprietária. Somente descrições factuais curtas, nomes/índices relevantes e diagrama causal autoral para entendimento de temporização. Evitar reproduzir implementação original.
6. Se ferramenta não conseguir inspecionar com segurança, integridade não bater, memória crescer excessivamente (>2 GiB observado), autorização ficar incerta ou surgir bloqueio de política, parar com relatório, sem contornar.
7. Não mexer em código, runtime, gameplay, saves, assets, PR #6/#7, interiores, pasta `sprites de textura`, trabalhos das outras lanes nem temporários com limpeza bloqueada.

## Entrega
Publicar `docs/research/DEAD_CELLS_HASHLINK12_DEEP_REPORT.md`: metodologia real, inventário de candidatos, cadeia estendida, contexto de Timer, cálculo/ordem de atualização quando demonstrados, tabela de certezas, desconhecidos e implicações **genéricas/originais** para arquitetura temporal de NARULEM, sem copiar código.
Atualizar resumo de `docs/PROJECT_STATE.md` e roteiro de pesquisa pertinente. Arquivar **prompt integral** em `tasks/archive/2026-10-21-codex-hashlink12-timer-deep.md`; devolver `tasks/CODEX_CURRENT_TASK.md` para IDLE. Commit/push exclusivamente desses cinco documentos na `main`, com confirmação remota e resolução segura de conflitos. Não iniciar HashLink 13 automaticamente.
