# Encerramento — HashLink 14

**CONCLUÍDA em 21/10/2026. Lane Codex IDLE.** Um agente, uma desserialização, seis corpos inéditos; executável íntegro e jogo não executado. Predicado do fallback consolidado; relação 1210/1178 resolvida como convergência no contrato virtual, sem chamada direta comprovada. Rastreados binding local, escrita lógica do quadro e pedido a emitTile; limites de identidade, despacho e execução mantidos.

[Relatório com evidências, diagrama, hashes, tempo e limitações](../../docs/research/DEAD_CELLS_HASHLINK14_FALLBACK_FRAME_REPORT.md). Entrega apenas documental em cinco arquivos; código/assets/saves, outras lanes, PR #6/#7 e temporários bloqueados preservados. Não iniciar HashLink 15 automaticamente.

## Prompt original integral

O texto abaixo preserva o status e as instruções no momento da autorização; o status vigente é o encerramento acima.

---

# CODEX / HASHLINK 14 — seleção do fallback e cadeia de solicitação de quadro

Data: 2026-10-21
Status: AUTORIZADA PELO USUÁRIO — AGUARDANDO EXECUÇÃO MANUAL
Owner: CODEX; lane: pesquisa estática / apenas documentação

## Perguntas
1. Quais condições tipadas selecionam o caminho `RenderContext.elapsedTime × Timer.wantedFPS` em `HSprite.sync` em oposição a `SpriteLib.TMOD`, e como se relacionam com `needUpdates`, estados do objeto e despacho virtual?
2. Do valor encaminhado a `f@1210` (AnimManager._update, conforme pesquisas anteriores), até qual ponto é possível comprovar a **seleção/solicitação de quadro** sem executar o jogo? Priorizar a ligação anteriormente inconclusiva entre `f@1210` e `f@1178` quando houver referência tipada inequívoca.

## Base confiável
HashLink 13 documentou a cadeia estática 2D: `Scene.setElapsedTime → ctx.elapsedTime → Scene.render/sync → Object.sync → slot virtual HSprite.sync`, condicionada à instância e guardas. O contexto 3D não foi ligado a HSprite. HashLink 06R documentou seleção local entre `SpriteLib.TMOD` e `ctx.elapsedTime × Timer.wantedFPS` em `HSprite.sync`. HashLink 12 estudou o produtor temporal. Nenhum relatório comprovou execução concreta, fallback efetivamente escolhido ou pixels exibidos. **Não reinterpretar observação estática como resultado em runtime.**

## Plano controlado
1. Sincronizar `main`, ler AGENTS.md, tarefas, contexto/decisões/concorrência, relatórios HashLink 06R, 12, 13 e outros estritamente necessários. Confirmar lane exclusiva, preservar alterações concorrentes.
2. Usar somente **cópia autorizada** de deadcells.exe com hash SHA256 antes/depois. CrashLink/Python existentes, leitura estática em RAM, sem executar jogo/VM/DLL, modificar executável, extrair assets, fazer dump de bytecode, divulgar pseudocódigo proprietário ou instalar ferramentas.
3. Primeiro consolidar, a partir das **janelas já documentadas**, o predicado de escolha e os requisitos de sincronização; identificar quais valores concretos ainda faltariam para afirmar ativação. Não reabrir corpos cobertos só para reformular o que já foi comprovado.
4. Indexar referências tipadas diretas/virtuais para a chamada de atualização de animação e os próximos métodos de solicitação de quadro. Examinar **até 6 corpos inéditos** curtos que esclareçam esse caminho, evitando caça ampla a subsistemas alheios. Se algum corpo antigo for indispensável, consultar só o registro e metadados; justificar qualquer ampliação de janela.
5. Traçar grafo autoral com setas sólidas para chamadas/encaminhamentos comprovados e pontilhadas para condições não resolvidas. Separar seleção do quadro lógico, emissão de comando ao renderer, renderização e **pixels realmente exibidos**. Não afirmar nenhum passo posterior sem prova.
6. Parar se houver bloqueio de integridade, autorização, ferramenta, concorrência ou memória observada >2 GiB; não tentar burlar controles. Até **75 minutos**, single-agent, **1 desserialização** (segunda apenas se estritamente necessária e documentada), máximo **6 corpos inéditos**.

## Entregáveis
Produzir `docs/research/DEAD_CELLS_HASHLINK14_FALLBACK_FRAME_REPORT.md` com resultados comprovados/inconclusivos, tabela dos candidatos realmente vistos, predicados/condições, diagrama, hashes, tempo e limites. Atualizar minimamente `docs/PROJECT_STATE.md` e roteiro da pesquisa, arquivar prompt integral em `tasks/archive/2026-10-21-codex-hashlink14-fallback-frame.md`, devolver lane Codex IDLE. Commit/push de **somente esses cinco documentos** na `main`; conferir blobs remotos; se houver conflito, não sobrescrever.

Preservar código, jogo, assets, saves, PR #6/#7, interiores, pasta `sprites de textura`, ferramentas e temporários bloqueados. Não iniciar HashLink 15 automaticamente.
