# CODEX / HASHLINK 16 — despacho virtual Driver.draw e implementação concreta

Data: 2026-10-21
Status: AUTORIZADA PELO USUÁRIO — AGUARDANDO EXECUÇÃO MANUAL DO CODEX
Owner: CODEX · lane: pesquisa estática / somente documentação

## Problema delimitado
HashLink 15 confirmou o caminho estático `Drawable.emitTile → RenderContext.drawTile → Engine.renderBuffer → chamada virtual Driver.draw`, com guardas. A implementação concreta do slot virtual e a passagem a APIs gráficas continuam não comprovadas.

## Objetivo
Identificar, por metadados tipados de herança/slots e chamadas estáticas, **quais implementações concretas são candidatas a atender Driver.draw** e examinar um caminho de despacho plausível até a próxima fronteira gráfica comprovável. Distinguir **classe/slot compatível**, **instância concreta efetivamente usada**, **função chamada**, **chamada nativa/importação gráfica** e **execução real**. Não concluir GPU, rasterização ou pixels por existência de uma interface.

## Plano
1. Sincronizar `main` e ler `AGENTS.md`, `docs/AI_CONTEXT.md` (relevante), `docs/PROJECT_STATE.md`, `docs/DECISIONS.md`, `docs/CONCURRENCY_AND_SYNC.md`, `docs/CHAT_LANES.md`, `tasks/SOL_CURRENT_TASK.md`, `tasks/CODEX_CURRENT_TASK.md` e relatório HashLink 15. Verificar conflitos de lane antes de gravar documentos.
2. Reconfirmar hash SHA256 da **cópia autorizada do executável** antes e depois. Usar CrashLink/Python existentes e análise HLB v5 somente leitura em RAM, sem executar jogo/VM/DLL, sem instalar ou alterar ferramentas, patches, bypass, dumps, extração de assets ou pseudocódigo proprietário publicado.
3. Começar pelo metadado exato de `Driver.draw` e do local virtual de `Engine.renderBuffer` documentado na 15. Enumerar tipos que implementam/sobrescrevem o slot e suas referências de inicialização/construção pertinentes. **Não abrir novamente** corpos anteriores, salvo consulta dos registros documentados.
4. Abrir **até 6 corpos inéditos** e janelas mínimas, escolhidos por evidência causal para `Driver.draw` e suas primeiras saídas até o limite de chamada gráfica. Se não for possível determinar a instância concreta de driver no programa, listar candidatos sem escolher um arbitrariamente. Não analisar shaders em profundidade, driver de sistema, OpenGL/DirectX completos, combate ou gameplay.
5. Produzir diagrama autoral com rótulos de `confirmado`, `candidato` e `desconhecido`; indicar onde está a fronteira entre operação HLB e chamada externa. Sem extrapolar para draw call real ou pixels. Limite **75 minutos**, single-agent, **no máximo 2 desserializações (preferir uma)**, 6 corpos inéditos, parada se memória observada ultrapassar 2 GiB, hash divergente, conflito ou barreira de política.

## Preservação e entrega
Somente documentação do NARULEM pode mudar. Preservar executável, projetos, clientes, servidor, código, assets, saves, PR #6/#7, interiores, `sprites de textura`, seis atlas antigos, ferramentas e temporários bloqueados.

Criar `docs/research/DEAD_CELLS_HASHLINK16_DRIVER_DISPATCH_REPORT.md` incluindo candidatos, evidência de resolução tipada, função/campo/índices realmente vistos, fronteira externa, certezas/lacunas, diagrama, hash antes/depois, custos e limites. Atualizar minimamente `docs/PROJECT_STATE.md` e `docs/research/DEAD_CELLS_STUDY_ROADMAP.md`; arquivar prompt integral em `tasks/archive/2026-10-21-codex-hashlink16-driver-dispatch.md`; devolver `tasks/CODEX_CURRENT_TASK.md` a IDLE. Publicar exclusivamente cinco documentos na `main`, verificando commits/blobs remotos e conflitos; não iniciar HashLink 17 automaticamente.
