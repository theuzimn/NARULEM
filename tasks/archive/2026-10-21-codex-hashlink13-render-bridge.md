# Encerramento — HashLink 13 / Render Bridge

**21/10/2026 — CONCLUÍDA.** Lane Codex **IDLE**. [Relatório, evidências e limites](../../docs/research/DEAD_CELLS_HASHLINK13_RENDER_BRIDGE_REPORT.md).

Setters 2D/3D copiam o argumento para o campo herdado `ctx.elapsedTime`. Demonstrada a ponte estática 2D pela travessia Scene/Object.sync até o slot virtual de HSprite, sob condições de despacho/guardas. Ativação real do fallback e exibição de pixels inconclusivas; ponte 3D → HSprite não demonstrada. Valores/unidades/FPS reais não comprovados.

Um agente, uma desserialização, oito corpos inéditos / 174 posições exibidas, nenhum corpo anterior reaberto. SHA256 antes/depois igual, processo encerrado normalmente e jogo não executado. Somente os cinco documentos previstos publicados, com conferência remota no fechamento. Código/assets/gameplay/saves, outras lanes, PR #6/#7 e temporários protegidos preservados. Nenhuma limpeza tentada, sem novo BLOCKER técnico.

Prompt abaixo preservado integralmente, inclusive seu status original de autorização, como histórico. **Não iniciar HashLink 14 automaticamente.**

## Prompt integral recebido

# CODEX / HASHLINK 13 — ponte entre tempo da cena, RenderContext e avanço visual

Data: 2026-10-21
Status: AUTORIZADA PELO USUÁRIO — AGUARDANDO DISPARO MANUAL
Owner: CODEX · lane: pesquisa estática / documentação

## Pergunta principal
Na cadeia de animação investigada até HashLink 12, **de onde vem o `RenderContext.elapsedTime` consumido no caminho alternativo por `HSprite.sync`**, e como se relaciona com as chamadas `h2d.Scene.setElapsedTime` / `h3d.scene.Scene.setElapsedTime` observadas no `hxd.App.mainLoop`? Identificar ponte causal **real**, se demonstrável. Não assumir equivalência por semelhança de nomes.

## Contexto comprovado
HashLink 12 DEEP: importação `std.sys_time`, diferença e suavização condicionada alimentam `Timer.currentDT`, depois `dt`. `hxd.App.mainLoop` envia `dt` para métodos `Scene.setElapsedTime` e depois requisita render. HashLink 06R: `HSprite.sync` pode escolher entre `SpriteLib.TMOD` e `RenderContext.elapsedTime × Timer.wantedFPS` segundo teste local/needUpdates. HashLinks 07–10 documentam outro ramo de tmod. **Falta a ligação comprovada entre setters de cena, RenderContext e consumo efetivo, bem como execução em uma sessão concreta.**

## Plano de pesquisa
1. Sincronizar `main`; ler AGENTS, tarefas ativas, contexto/estado/decisões/sincronização e relatórios HashLink 06R, 12 e relevantes. Confirmar exclusividade da lane e preservar alterações concorrentes. Usar **somente a cópia autorizada** do executável, reconferindo SHA256 antes/depois.
2. Reutilizar CrashLink 0.0.9/Python e parser HLB v5 **em RAM e somente leitura**, sem instalar, executar o jogo/VM/DLLs, modificar binário, patchar, extrair assets ou publicar trechos extensos de código proprietário.
3. Começar por **referências tipadas** ao campo `RenderContext.elapsedTime` e aos métodos de cena `setElapsedTime`, separando escritores, leitores, encaminhamentos e candidatos indiretos. Reusar provas anteriores sem reabrir corpos já interpretados, salvo consulta mínima de metadados. Conferir tipos e índices antes de estabelecer vínculo.
4. Examinar causalmente até **8 corpos inéditos** (ou menos, se a evidência bastar) em janelas locais curtas, seguindo escritores e chamadores do campo até conseguir vínculo demonstrável com o relógio da cena ou parar num limite real. Não abrir funções alheias ao tempo/render nem ampliar para hitboxes, combate, IA ou jogo inteiro. No máximo **2 desserializações**, preferir 1.
5. Como resultado secundário, distinguir `update`, `request render`, tempo do render e avanço solicitado de sprite. **Não afirmar FPS real, frame exibido, duração nativa ou execução concreta** apenas com referências estáticas. Se elo não for comprovado, apresentar um grafo com linhas sólidas/pontilhadas e INCONCLUSIVO.
6. Limite: **single-agent, até 90 minutos, até 8 corpos inéditos**, memória monitorada com parada acima de 2 GiB observados. Respeitar bloqueios ambientais e permissões. Não gerar ZIP, clones nem dumps persistentes.

## Preservação
Somente documentação pode mudar. Não alterar jogo, gameplay, código, assets, saves, ferramenta, PR #6/#7, `sprites de textura`, interiores, outras lanes, nem temporários com limpeza bloqueada. Não inferir que mecanismo encontrado de Dead Cells deve ser copiado no NARULEM.

## Entregáveis
`docs/research/DEAD_CELLS_HASHLINK13_RENDER_BRIDGE_REPORT.md` com filtro/candidatos, índices relevantes, corpos/janelas realmente vistos, diagrama causal **autoral**, fatos/hipóteses/desconhecidos, custo/limites e hashes antes/depois. Atualizar mínimo necessário em `docs/PROJECT_STATE.md` e roteiro pertinente; arquivar o prompt integral em `tasks/archive/2026-10-21-codex-hashlink13-render-bridge.md`; devolver `tasks/CODEX_CURRENT_TASK.md` a IDLE.

Publicar **somente cinco documentos** na `main`, após verificar alterações concorrentes; confirmar cada documento no GitHub e SHA remoto. **Não iniciar HashLink 14 automaticamente.**
