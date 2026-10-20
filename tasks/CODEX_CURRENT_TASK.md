# CODEX / HASHLINK 06 — identificar chamador e origem do avanço do AnimManager

Data: **2026-10-20**
Status: **AUTORIZADA PELO USUÁRIO — AGUARDANDO DISPARO MANUAL / GATE DE PROCEDÊNCIA LEGÍTIMA**
Owner: **CODEX**
Lane: **PESQUISA ESTÁTICA LOCAL — SOMENTE DOCUMENTAÇÃO**

## Missão ativa

**Executar apenas a tarefa detalhada:** [HashLink 06 — origem do parâmetro de avanço](pending/2026-10-20-codex-hashlink06-caller-clock.md).

- Última pesquisa: [HashLink 05](../docs/research/DEAD_CELLS_HASHLINK05_REPORT.md). Já confirmado `f@1210`: valor de avanço → progresso → cursor → quadro → solicitação virtual ao sprite. **Ainda não demonstrados chamador, unidade do tempo ou renderização.**
- Novo objetivo único: identificar até dois chamadores candidatos da função `f@1210`, rastrear **uma** origem do argumento até o primeiro elo novo sustentado, no máximo três funções inéditas e **até 45 minutos, single-agent**.
- **Antes de operar o binário**, verificar a procedência legítima/autorizada do exemplar; não contornar proteção, DRM ou aprovação. Se incerto, parar com BLOCKER e fazer somente pesquisa pública/documental.
- REA/Ghidra continua útil para o carregador nativo, mas já encontrou limite de cobertura quanto ao bytecode HashLink. **Não refazer REA 01**; HashLink/CrashLink é o foco desta etapa, com ferramentas previamente verificadas.
- Nenhum código, sprite, atlas, dump ou pseudocódigo proprietário de Dead Cells pode ser publicado ou copiado para NARULEM. **Nenhuma alteração no gameplay, arte, servidor ou assets.**
- Não limpar temporários antes bloqueados por política; não mexer nos arquivos locais de outras missões, PR #6 ou PR #7. Não iniciar HashLink 07 automaticamente.
- Entregar relatório conciso em `docs/research/DEAD_CELLS_HASHLINK06_REPORT.md`, validar integridade/hash, arquivar missão e retornar a lane IDLE ao encerrar, atualizando estado sem sobrescrever trabalho alheio.

## Entrega anterior preservada (INTERIOR HOUSE01)

`INTERIOR HOUSE01` foi concluída na branch `codex/interior-house01` e publicada no [PR #7](https://github.com/theuzimn/NARULEM/pull/7), **draft e sem merge**, com fontes editáveis, demonstração 2D, oito sprites e capturas. A branch está IDLE. O estado antigo da task em `main` estava desatualizado por falta de merge; **não executar a casa novamente** e não sobrescrever conteúdo do PR #7.

**Nova decisão do usuário:** estilo e microgameplay da casa foram aprovados como **referência para um futuro jogo de terror separado** (não autorização de merge); preservar o proxy no protótipo. Para interiores reais do NARULEM, usar o protagonista original de pipeline 3D→sprite 2D apenas depois da aprovação estética. Ver [documento](../docs/concepts/HORROR_2D_INTERIOR_REFERENCE.md) e decisões D-016/D-017.

**Concorrência:** antes de executar confirmar que não existe outra missão Codex em curso. A PR #7 altera sua cópia antiga deste arquivo em outra branch; no futuro merge, **reconciliar a lane com o estado mais recente de main**, sem restaurar a task HOUSE01 antiga.

**PARAR após a HashLink 06.**
