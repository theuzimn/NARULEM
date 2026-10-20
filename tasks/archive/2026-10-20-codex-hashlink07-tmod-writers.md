# Arquivamento — HashLink 07

**CONCLUÍDA em 20/10/2026; lane Codex IDLE.** Uma desserialização, um escritor/corpo inédito examinado, somente índices 0–3 de `pr.Game.postUpdate` (`f@687`). Confirmada a leitura do campo de instância `tmod` e atribuição direta a `SpriteLib.TMOD` (global 94, tipo 586, campo 5), sem cálculo/conversão entre ambas.

Quem alimenta `tmod`, unidade, relógio produtor, política de pausa, FPS e renderização permanecem não comprovados. Seis candidatos tipados na triagem, só um interpretado. Parada no primeiro elo novo; nenhum segundo caminho investigado.

[Relatório 07](../../docs/research/DEAD_CELLS_HASHLINK07_REPORT.md). Hash da cópia igual antes/depois, jogo não executado e nenhum gameplay/asset alterado. Relatórios anteriores, PR #6/#7 e temporários bloqueados preservados. **Não iniciar HashLink 08 ou outra missão automaticamente.**

## Prompt original preservado abaixo — histórico, não tarefa ativa

# CODEX — HashLink 07 / origem de escrita de SpriteLib.TMOD

Data: **2026-10-20**
Status: **AUTORIZADA PELO USUÁRIO ("sinbora"), AGUARDANDO EXECUÇÃO MANUAL**
Owner: **CODEX**
Lane: **PESQUISA ESTÁTICA LOCAL, SOMENTE DOCUMENTAL**
Base GitHub de preparação: `fae4c6a135c5e00ff1ec5231835777892693ca1d`
Timebox: **até 45 minutos / um agente / sem subagentes**

## Pergunta única e condição de parada

**Qual função inicializa ou escreve o campo estático `libs.heaps.slib.SpriteLib.TMOD` e de onde recebe seu valor imediato?** Investigar no máximo um elo novo comprovável entre *escritor → valor gravado em TMOD*; **não** tentar resolver todos os relógios da engine nesta tarefa.

A HashLink 06R ([relatório](../../docs/research/DEAD_CELLS_HASHLINK06R_REPORT.md)) confirmou que `libs.heaps.slib.HSprite.sync` (`f@1924`) passa a `AnimManager._update` (`f@1210`) um valor escolhido entre `SpriteLib.TMOD` e `RenderContext.elapsedTime × hxd.Timer.wantedFPS`. A escolha depende de `std.math_isnan` aplicado a `TMOD`, e a chamada está guardada por `needUpdates` e condições anteriores. Esse é o ponto de partida **já documentado**, não uma função a reanalisar.

**Sem escritores resolvíveis?** Relatar apenas o escopo e método de busca, e **parar**. Não ampliar automaticamente para `elapsedTime`, `wantedFPS`, HUD, hitboxes ou gameplay.

## Preparação obrigatória

1. Sincronizar `main`, ler `AGENTS.md` → `docs/AI_CONTEXT.md` → `docs/PROJECT_STATE.md` → `docs/DECISIONS.md` → `docs/CHAT_LANES.md` → `docs/CONCURRENCY_AND_SYNC.md` → `tasks/SOL_CURRENT_TASK.md` / `tasks/CODEX_CURRENT_TASK.md` → relatório 06R e esta task. Verificar concorrência. **Não há autorização para mexer no PR #6/PR #7.**
2. Procedência informada pelo usuário: Dead Cells obtido via Steam; cópia de pasta feita para preservar instalação original. Na verificação anterior, Steam/cópia de `deadcells.exe` tinham SHA256 idêntico `3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`. Tratar isso como histórico, **reconfirmar a identidade da cópia exata** antes/depois desta leitura; respeitar permissões aplicáveis. Nada de bypass de DRM, locks ou proteções, e **nunca modificar jogo original ou cópia**. `deadcells_gl.exe` não é alvo.
3. Reutilizar o leitor CrashLink/Haxe bytecode HLB v5 e Python já auditados, com execução local de ferramenta em modo seguro, somente leitura. Evitar reinstall, REA/Ghidra, execução de Dead Cells, geração de dumps/recursos proprietários e exploração de arquivos não relacionados.

## Recorte e orçamento técnico

- Uma desserialização do HLB incorporado, exclusivamente em memória.
- Usar a identificação exata da **classe estática `libs.heaps.slib.$SpriteLib` (global 94) e campo `TMOD`** documentados na 06R; indexar acessos de escrita associados àquele campo, não meras ocorrências de string `TMOD`.
- Triagem rápida de referências/atribuições tipadas e inicialização estática. Examinar **no máximo 2 candidatos escritores, no máximo 3 corpos de função novos**. Não reabrir corpos já estudados (`f@1924`, `f@1210` e os de HashLink 02–05).
- Para o primeiro escritor identificável, verificar localmente a atribuição, eventual condição do caminho e origem imediata do valor no corpo. Se a escrita não for resolvida estaticamente ou for só inicializador sem escritor posterior, distinguir **CONFIRMADO / NÃO ENCONTRADO NO FILTRO / NÃO INVESTIGADO**.
- **Não deduzir** que `TMOD` seja multiplicador de tempo real, delta em segundos, controle global de pausas ou equivalente a FPS sem prova de fluxo. Não fazer inferências sobre campo `elapsedTime` ou `wantedFPS` só pelos nomes.
- Parar ao encontrar um **novo elo causal fundamentado**, mesmo que sobre tempo, unidades e loop da engine ainda reste incerteza. Sem iniciar HashLink 08 automaticamente.

## Entrega e integridade

- Relatório **novo** `docs/research/DEAD_CELLS_HASHLINK07_REPORT.md` com contexto mínimo, observação da pesquisa, evidência resumida **em palavras próprias**, índices/nomes úteis, confiança, lacunas, hashes antes/depois, tempo e limites. **Não** publicar bytecode, dumps, pseudocódigo proprietário, assets, trechos de programa extraídos ou arte.
- Atualizar resumidamente `docs/PROJECT_STATE.md`, mover esta task para `tasks/archive/`, deixar `tasks/CODEX_CURRENT_TASK.md` **IDLE**, fazer commit/push e conferir resultado remoto. Documentar STOP/BLOCKER se segurança/identidade/conflito falhar. Respeitar arquivos temporários bloqueados; não tentar limpeza perigosa.
- Não modificar o jogo NARULEM (código, assets, servidor, save, UI ou arquitetura) nesta missão. PR #6, PR #7 e seus assets intactos. Aplicações práticas à animação do NARULEM só após pesquisa e nova aprovação.

**Esta task é uma autorização de pesquisa, não a afirmação de que o Codex já a executou.**
