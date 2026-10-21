# Encerramento — HashLink 15

**CONCLUÍDA em 21/10/2026. Lane Codex IDLE.** Um agente, uma desserialização, seis corpos inéditos e 558 posições exibidas; nenhum corpo anterior reaberto. Executável íntegro e jogo não executado.

Demonstrados encaminhamento emitTile → drawTile, preparação de estado e buffer, pedido a buffer gerenciado e à engine, até chamada virtual à interface Driver.draw sob guardas. Implementação concreta do driver, comando GPU, execução, pixels e batch global não comprovados. [Relatório com evidências, diagrama, hashes, recursos e limitações](../../docs/research/DEAD_CELLS_HASHLINK15_EMIT_TILE_REPORT.md).

Entrega somente documental em cinco arquivos; código/assets/gameplay/saves, outras lanes, PR #6/#7, interiores, sprites de textura e temporários bloqueados preservados. Não iniciar HashLink 16 automaticamente.

## Prompt original integral

O texto abaixo preserva o status e as instruções da autorização. O status vigente é o encerramento acima.

---

# CODEX / HASHLINK 15 — destino de Drawable.emitTile e fronteira do renderer

Data: 2026-10-21
Status: AUTORIZADA PELO USUÁRIO — AGUARDANDO EXECUÇÃO MANUAL
Owner: CODEX · Lane: pesquisa estática em cópia autorizada / somente documentação

## Pergunta central
`HSprite.draw` (f@1923) solicita `Drawable.emitTile` (f@1408), segundo HashLink 14. **O que `Drawable.emitTile` faz imediatamente com tile, contexto e destino de desenho?** Até que ponto é possível comprovar por análise estática a entrega do pedido a estruturas de batch, buffer ou interface de renderização? Não chamar isso de comando GPU, quadro apresentado ou pixel exibido sem prova.

## Fontes de verdade
- `docs/research/DEAD_CELLS_HASHLINK14_FALLBACK_FRAME_REPORT.md`: chamada em `1923:136` com contexto encaminhado; corpo `f@1408` não aberto, desenho efetivo não observado.
- HashLinks 13, 12, 06R e 05, apenas como contratos/evidências já registrados. `f@1210` e `f@1178` convergem no contrato virtual `setFrame`; **não há chamada direta comprovada** entre eles.
- Evitar reabrir corpos previamente interpretados. Não presumir vínculo entre dados de um objeto concreto e emissão de pixels pela simples sequência de nomes.

## Escopo
1. Sincronizar `main`, ler `AGENTS.md`, tarefa ativa, estado/contexto/decisões/sincronização e relatório 14. Confirmar Sol IDLE e ausência de concorrência relevante antes de começar.
2. Verificar hash SHA256 da **cópia autorizada** do executável antes e depois; não tocar no original Steam. CrashLink/Python existentes; apenas leitura estática do HLB v5 em RAM, sem executar jogo/VM/DLL, patches, hooks do jogo, bypass, assets extraídos, bytecode ou pseudocódigo proprietário publicado.
3. Primeiro analisar `Drawable.emitTile` (`f@1408`) como **corpo prioritário inédito**; inspecionar assinatura e janela mínima. Caso a função seja indireta/virtual ou a referência anterior não seja inequívoca, esclarecer pelo metadado, sem inventar elo.
4. Seguir **até 5 outros corpos inéditos**, selecionados somente se contribuírem diretamente para a fronteira de submit de tile/batch/contexto. Indexar candidatos por referências tipadas, separar dados preparados, enfileiramento, chamada a engine/render e efeitos indeterminados. Não entrar em shaders completos, OpenGL/DirectX, driver, personagens, hitboxes, combate, IA ou exploração de outras cenas.
5. Construir diagrama autoral com nível de certeza: `HSprite.draw → emitTile → [destino demonstrado]`. Setas condicionais para despacho/callbacks e elos não provados. Explicitar o que **não** pode ser demonstrado por análise estática de um exe sem executar. Se limite vier antes da API/engine, parar honestamente na fronteira.
6. Limites: **single-agent, até 75 minutos, 1 desserialização preferencial (no máximo 2 se justificadas), no máximo 6 corpos inéditos incluindo f@1408**; parada diante de autorização/hash divergentes, conflito, ferramenta indisponível ou memória observada acima de 2 GiB. Não acumular temporários, novas instalações, dumps ou ZIPs.

## Preservação e saída
Somente documentação em NARULEM. Não alterar jogo, cliente, servidor, assets, saves, PR #6/#7, interiores, pasta `sprites de textura`, outras lanes, relatórios anteriores ou temporários com limpeza bloqueada.

Publicar `docs/research/DEAD_CELLS_HASHLINK15_EMIT_TILE_REPORT.md` com evidências localizadas, corpos/posições examinados, fronteira do draw e pipeline comprovável, lacunas, diagrama, hash antes/depois, recursos/custos reais.
Atualizar minimamente `docs/PROJECT_STATE.md` e `docs/research/DEAD_CELLS_STUDY_ROADMAP.md`; arquivar prompt integral em `tasks/archive/2026-10-21-codex-hashlink15-emit-tile.md`; retornar `tasks/CODEX_CURRENT_TASK.md` a IDLE. Fazer commit/push de **somente cinco documentos** na `main`, após conferir conflitos e hashes remotos. **Não iniciar HashLink 16 automaticamente.**
