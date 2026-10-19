# HashLink 04 — encerrada com elo de solicitação visual e escrita de estado

Status: **CONCLUÍDA NO ESCOPO DELIMITADO / PARADA NO PRIMEIRO ELO NOVO**.

Em `f@1178`, `AnimManager.setFrame`, confirmado caminho local de comparação do quadro do sprite, solicitação por interface virtual e escrita em `AnimInstance.lastFrame`. Um novo corpo examinado; não comprovados avanço temporal, execução de playback, alvo concreto do despacho ou efeito final na renderização.

[Relatório técnico](../../docs/research/DEAD_CELLS_HASHLINK04_REPORT.md). CrashLink existente conferido e reutilizado, uma desserialização em memória, hash original preservado e leitor encerrado. Sem execução/modificação do jogo, publicação de conteúdo proprietário, novos temporários de análise ou alteração de gameplay/assets do NARULEM. Bloqueios de limpeza respeitados.

Lane Codex **IDLE**. Foundation02 reprovada preservada; Body Blockout03 e Proxy05c não iniciados. **Parar; nenhuma continuação automática.**

---

## Prompt original preservado

# CODEX / HashLink 04 — atualização de instância e avanço visual

Data: 2026-10-19
Status: **AUTORIZADA COMO PRÓXIMA PESQUISA — AGUARDANDO DISPARO MANUAL DO CODEX**
Owner: **CODEX**
Lane: **PESQUISA ESTÁTICA DELIMITADA** (não é uma missão de implementação)
Base documental: `docs/research/DEAD_CELLS_HASHLINK03_REPORT.md`

## Pergunta única

**Há evidência estática localizada de que uma `AnimInstance` ativa atualiza estado/quadros ou encaminha uma mudança visual ao sprite, além de simplesmente armazenar `group` e consultar `SpriteLib.groups`?**

Objetivo: fechar no máximo **um elo novo** após HashLink 03. Não reconstituir o motor de combate nem afirmar playback em execução sem observá-lo.

## Evidência já confirmada — NÃO repetir

- REA 01: carregador nativo com módulo HLB v5, não a lógica completa.
- HashLink 02: `f@1867` / `tool.Weapon.isPlayingAttackAnim` compara `wInfos.strikeChain[*].animId` com `owner.spr.groupName`.
- HashLink 03: `f@1870` / `tool.Weapon.dynOnAttackAnim` encaminha `animId` para `f@1182` / `AnimManager.play`; esse caminho chama `f@1215`, construtor de `AnimInstance`, que armazena `group` e consulta `SpriteLib.groups`. Nenhuma escrita final em sprite, avanço de quadros, input, dano ou playback dinâmico foi comprovada.
- Nenhum chamador resolvido de `f@1867` foi identificado no recorte de métodos `tool.Weapon`. **Não repetir a busca de chamadores**, nem percorrer todos os 37.529 corpos.

## Execução permitida

1. Sincronize `theuzimn/NARULEM` / `main`. Leia `AGENTS.md`, `docs/PROJECT_STATE.md`, `tasks/SOL_CURRENT_TASK.md`, esta task e o relatório HashLink 03. Se houver outra missão ativa/conflito, PARE.
2. Antes de qualquer análise, confira o SHA-256 do mesmo `deadcells.exe`: `3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`. Procedência oficial **não comprovada**: NÃO execute o jogo, sua VM, DLLs nem instaladores. Se o alvo mudou, PARE e registre BLOCKER; não procure nova cópia na internet.
3. Reutilize CrashLink 0.0.9 / Python 3.12 da HashLink 02/03 somente se integridade e isolamento estiverem intactos. Ambiente `.hl02-work-20261019-0632` possui **BLOCKED BY POLICY para limpeza** (~18 MB): não remover, contornar, mudar permissões nem reinstalar desnecessariamente. Caso não seja seguro reutilizar, registre BLOCKER.
4. Faça **no máximo uma** desserialização em memória, read-only, do HLB v5. Limite memória e processos conforme relatório 03 (pico anterior ~1,59 GiB), sem extração de bytecode. Sem dumps, persistência do HLB, escrita no alvo, rede, patch, novas ferramentas ou execução dinâmica.
5. Pesquise **apenas metadados e referências pontuais** nos tipos/classes já identificados `libs.heaps.slib.AnimManager` e `libs.heaps.slib._AnimManager.$AnimInstance`, começando por funções com papéis observáveis de update/avanço/aplicação visual. Inspecione **até 4 novos corpos de função**, com preferência por **até 2 caminhos candidatos**. Não iniciar varredura global, call graph completo, análise de todas as classes nem reabrir em detalhe `f@1867`, `f@1870`, `f@1182` ou `f@1215`.
6. Para cada candidato, informe índice `f@...`, tipo, referência/operação pontual e condição observada. Procure um elo verificável de **atualização temporal**, avanço/seleção de frame ou atribuição a estado visual do sprite. Distinguir leitura de escrita, identificação de clip de execução efetiva, e método nominal de comportamento comprovado.
7. **Pare na primeira relação nova sustentada** entre instância/gerenciador e estado visual ou avanço, ou assim que alcançar limites/impasse. Não perseguir input, impacto, hitbox, dano, DRM, anti-cheat ou cadeia inteira.
8. Registre `docs/research/DEAD_CELLS_HASHLINK04_REPORT.md` com: pergunta, resumo fiel dos relatórios anteriores, evidência estática por função/índices e confiança, caminho comprovado e lacunas, integridade antes/depois, consumo de memória/tempo, o que não foi executado, e **até 2 implicações arquiteturais originais** para revisão visual no NARULEM. Não incluir pseudocódigo proprietário, bytecode, dumps, strings/asset lists do jogo, prints extraídos ou ferramentas copiadas.
9. Entrega **somente documental**. Faça commit/push, verifique remotamente o resultado, atualize `docs/PROJECT_STATE.md` com adendo mínimo, arquive esta task em `tasks/archive/`, e deixe `tasks/CODEX_CURRENT_TASK.md` = **IDLE**. Se impedido, documente BLOCKER e pare; não inicie HashLink 05 automaticamente.

## Regras de escopo e parada

- **Até 60 minutos**, single-agent, sem subagentes. Interrompa antes se houver novo elo bem sustentado; não preencha o tempo com exploração.
- Nunca executar/modificar Dead Cells, burlar proteções, extrair assets, copiar conteúdo protegido ou publicar material proprietário.
- Não alterar `server/`, `shared/`, cliente/runtime, gameplay, personagens, armas, sprites ou contratos do NARULEM; nem produzir animações.
- Preservar Foundation02 como **REPROVADA ESTETICAMENTE**; Hero Body Blockout03 e `tasks/pending/weapon-proxy05c.md` não autorizados por esta missão.
- Respeitar todas as limpezas anteriores `blocked by policy`. Se temporários novos ficarem bloqueados, registrar sem contorno; saves/arquivos únicos ficam preservados.
- **Parada obrigatória após entrega; aguardar orientação do usuário.**
