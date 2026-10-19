# HashLink 03 — pesquisa encerrada com elo visual e limite de chamadores

Status: **CONCLUÍDA NO ESCOPO DELIMITADO / PARADA NO PRIMEIRO ELO NOVO**.

Busca de referências limitada aos métodos de `tool.Weapon`: nenhum chamador resolvido para `f@1867`; closures e classes externas não resolvidas. Pesquisa adicional demonstrou encaminhamento de `animId` em `f@1870` para `f@1182` e armazenamento/consulta do grupo em `f@1215`. Não comprovadas escrita final em `spr.groupName`, execução de playback ou cadeia completa de combate.

[Relatório técnico](../../docs/research/DEAD_CELLS_HASHLINK03_REPORT.md). CrashLink existente conferido e reutilizado; uma desserialização em memória, três funções examinadas, hash original preservado. Nenhuma execução/modificação do jogo, conteúdo proprietário publicado ou alteração de gameplay/assets do NARULEM. Bloqueio anterior de limpeza respeitado; nenhum novo temporário de análise no disco.

Lane Codex **IDLE**. Foundation02 e Proxy05c não retomados. **Parar; não iniciar outra missão.**

---

## Prompt original preservado

# CODEX / HashLink 03 — Chamadores e seleção da animação de ataque

Data: 2026-10-19
Status: **AUTORIZADA PELO USUÁRIO — AGUARDANDO DISPARO DO CODEX**
Owner: CODEX
Lane: pesquisa técnica isolada (NÃO implementar gameplay)

## Referência e objetivo

HashLink 02: commits `7759f7efd148b9c26bd6e2b0ec98d3dd46dcb051` e `f88a798d128bb6b02d32cd3ddcc394e533083aa6`. O parser **CrashLink 0.0.9** leu com sucesso bytecode HashLink v5 e examinou `f@1867` / `tool.Weapon.isPlayingAttackAnim`. Confirmou um predicado booleano que percorre `wInfos.strikeChain` e compara `animId` de golpes com `owner.spr.groupName`. Não comprovou quem inicia uma ação, quem escolhe a animação, o papel desse predicado no estado de combate, hits ou timing. Ver `docs/research/DEAD_CELLS_HASHLINK02_REPORT.md`.

**Pergunta única desta missão:** Quem consulta `tool.Weapon.isPlayingAttackAnim` e há um caminho diretamente evidenciável que define/seleciona `groupName` ou clip de um golpe? Não assumir que o simples nome de um método prova comportamento em execução.

## Execução — o usuário autorizou a próxima tarefa

1. Sincronize `theuzimn/NARULEM`, branch `main`. Leia `AGENTS.md`, `docs/AI_CONTEXT.md`, `docs/PROJECT_STATE.md`, `tasks/CODEX_CURRENT_TASK.md`, o relatório da HashLink 02 e este documento. Não escaneie todo o repositório do NARULEM.
2. Garanta que o Codex está no computador LOCAL com o alvo já reconhecido. Confira SHA-256 **`3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`** do `deadcells.exe` antes e depois. O nome da pasta não prova procedência oficial; não execute o jogo, a VM nem suas DLLs.
3. Reutilize **somente se estiver íntegro e acessível** o ambiente isolado CrashLink 0.0.9 da HashLink 02. Na missão anterior, `.hl02-work-20261019-0632` ficou com ~18 MB temporários e a limpeza foi **BLOCKED BY POLICY**. **Não tente apagar, contornar, alterar permissões nem limpar esse diretório.** Não reinstale pacotes sem motivo. Se faltar ambiente seguro, declare BLOCKER.
4. Confirme integridade do exemplar e leia **somente uma vez** o HLB v5 embutido, em memória local, em modo read-only, com limites de processo equivalentes aos usados na HashLink 02. O parser anterior atingiu ~**1,59 GiB RAM**, então registre pico aproximado e evite múltiplas instâncias, indexação ampla e repetição de desserialização. Pare diante de degradação severa de memória, erro de parser ou necessidade de privilégio.
5. Parta de **`f@1867`** e da classe `tool.Weapon`: investigue seus metadados de método, índices/campos e **referências de chamada diretamente relacionadas**. Chamadas via despacho virtual podem não ter xrefs diretas; diferencie `CallMethod`, `CallThis`, campo de closure ou indícios semânticos, conforme as operações reais. Não invente xrefs. Busque no máximo **3 candidatos de chamador** e leia no máximo **4 funções** em detalhe no total, preferindo um predicado do estado de ataque ou rotina de seleção visual.
6. Se não identificar nenhum chamador direto, faça **uma** pesquisa adicional pontual sobre quem escreve/seleciona `owner.spr.groupName` (ou equivalentes comprovados por tipo/campo), limitada à mesma família de classes ou objeto de apresentação. Não varrer/decompilar 37.529 funções, não elaborar call graph total. Se o método de busca requerer varredura global exaustiva, documente o limite e pare.
7. Para cada elo: registre identificador HLB `f@...`, índice de operação, campo/tipo relacionado, condição observada, inferência e nível de confiança. Diferencie: **CONFIRMADO** por referências e operações; **SUGERIDO** por metadados; **NÃO COMPROVADO** quanto a comportamento dinâmico. Não reproduzir pseudocódigo longo ou código proprietário.
8. Entregue `docs/research/DEAD_CELLS_HASHLINK03_REPORT.md` com pergunta, método, evidências de no máximo 4 funções, mapa enxuto de relações comprovadas vs desconhecidas, limites, recursos, tempo, hashes, e no máximo duas ideias **originais** para o Animation Lab/combate visual do NARULEM sem alterar contratos. Não transformar os achados em código do NARULEM.
9. Publique **apenas documentos originais**. Commit/push remoto, confira SHA/arquivos retornados pelo GitHub, arquive a missão em `tasks/archive/`, atualize `docs/PROJECT_STATE.md` com resumo mínimo e retorne `tasks/CODEX_CURRENT_TASK.md` a **IDLE**. Se bloqueado, produzir relatório de bloqueio e parar. Não iniciar outra missão.

## Autonomia e limites

- **Até 60 minutos de trabalho efetivo**, single-agent, sem subagentes ou implementação.
- Não pedir perguntas intermediárias; se surgir necessidade fora do escopo, registrar BLOCKER.
- Nenhum arquivo proprietário, bytecode, HLB extraído, dump, imagens, assets ou fontes de terceiros no GitHub, chat ou servidores externos.
- Nada de execução/modificação/patch do Dead Cells, bypass DRM, anti-cheat ou proteção, download de distribuição suspeita, exploit ou rede do jogo.
- Nada de modificações no `server/`, `shared/`, cliente/runtime, código de combate, personagens, sprites, vídeo, arte, spritesheets ou gameplay do NARULEM.
- Foundation02 permanece **reprovada esteticamente** e Proxy05c pendente. Não retomar.
- Não limpar temporários da missão anterior bloqueados por política; não remover arquivos únicos ou não rastreados de outra missão. Se algum novo temporário criado nesta missão exigir limpeza e a política negar, registrar exatamente o que ficou, sem contorno.
- **Parar assim que houver um elo novo bem sustentado, ou bloqueio honesto.** O objetivo não é reconstituir o jogo nem suas implementações protegidas.
