# LAB CLOCK QA04 — Encerramento / Jules + Sol

Status: **FINALIZADA PELA INTEGRAÇÃO SOL** (20/10/2026).

- Jules QA04 executou 23 testes na base sem fix usando Node 22, registrando a falha de regressão esperada (22 aprovados/1 falhou), não provou integração.
- Sol reuniu os testes QA02/QA03, correção de limite de loop, configuração lint e correção pontual do script de revisão no PR #4.
- GitHub Actions Node 24, run **39368071609** / job **118449378134**, resultado **success**: 25 testes, typecheck, lint e build aprovados.
- PR #4 mesclado na main como `3b2e7aec4cf99932a0b4a5896d2ea94b6988f649`. PRs #1/#2/#3 fechados sem merge individual para evitar duplicações.
- Não alterados gameplay, servidor, assets e arquivos locais pendentes da QA01 do Codex.
- Próxima revisão visual QA01 somente após Codex publicar seu estado sem descartar trabalho local.

## Texto completo da missão original
# JULES / LAB CLOCK QA04 — validação integrada final dos PRs #1 + #2

Data: 2026-10-20
Status: **AUTORIZADA PELO USUÁRIO — AGUARDANDO INÍCIO MANUAL NO GOOGLE JULES**
Owner: **JULES**
Prioridade: **ALTA — FECHAR A VALIDAÇÃO QUE FICOU PENDENTE NA QA03**
Lane: testes e validação isolados; **não implementar novas funcionalidades**.

## Estado real no momento da autorização

- Repositório: `theuzimn/NARULEM`; branch `main`.
- **PR #1** Jules, https://github.com/theuzimn/NARULEM/pull/1, branch `jules/lab-clock-qa02-13820821129281051465`, HEAD `95632f278ad322a9d1ee9ea4ef6ae40354f517b0` na última conferência. Contém 16 testes de estresse com expectativa corrigida para frame 0 e relatórios QA02/QA03.
- **PR #2** Sol, https://github.com/theuzimn/NARULEM/pull/2, branch `sol/lab-clock-loop-boundary-qa02`, HEAD `627b5b81f5377f77af1c4e0c6a17b4eda2851071` na última conferência. Contém correção do limite do loop e 2 testes adicionais.
- Histórico QA03 arquivado em `tasks/archive/2026-10-20-jules-lab-clock-qa03.md`. Resultado da QA03 foi **apenas** na base sem o fix: 7 testes originais passaram e 15 dos Jules passaram; 1 dos Jules falhou por detectar corretamente o bug antigo. Node 22.22.1, **não compatível com o requisito Node >=24**.
- **Não há prova publicada de 25/25 testes integrados passando.** Não declarar a correção aprovada antes de executar.
- **Codex QA01 continua separado**: tinha alterações locais de interface/prévia não publicadas; não editar seus arquivos, não inferir que Jules os possui.

## Objetivo único da QA04

**Demonstrar em ambiente compatível que o código final proposto pelo Sol no PR #2 passa com os 7 testes originais + 2 regressões do Sol + 16 testes do Jules no PR #1, totalizando 25 testes**, e que typecheck/lint não apresentam regressões. Caso não passe, registrar BLOCKER reproduzível e **parar**. Nenhum merge.

## Execução detalhada, sem conflito

1. Sincronize a versão atual do `main`; leia `AGENTS.md`, `docs/PROJECT_STATE.md`, `tasks/JULES_CURRENT_TASK.md`, `tasks/SOL_CURRENT_TASK.md`, `tasks/CODEX_CURRENT_TASK.md`, `package.json`, `client/src/game/lab-clock.ts`, os dois testes `tests/lab-clock.test.ts` e `tests/lab-clock-jules-qa02.test.ts`, e o relatório QA03. Confirmar estado e HEADs **atuais** dos PRs #1/#2 antes de atuar. Se houve merge, rebases ou alterações, registrar fatos e adaptar com cuidado; não usar SHAs antigas para sobrescrever novidades.
2. **Trabalhe somente em cópia descartável local, isolada**, que combine os HEADs remotos do `main`, PR #2 e PR #1 (via merge de teste sem push, ou montagem verificável de árvore equivalente). Conferir arquivos e hashes dos dois PRs incluídos. Não tocar no working tree do Codex. Não dar push da integração, nem abrir PR novo, nem alterar a branch Sol.
3. Obtenha Node.js **>=24** de fonte confiável, sem privilégio/bypass desnecessário. Confira `node -v`, `npm -v`. Execute `npm ci` com o lockfile; se indisponível ou bloqueado, documente BLOCKER — **não aceite Node 22 como cumprimento**.
4. Na árvore integrada efetiva, execute e registre saídas/códigos de retorno:
   - `npm run typecheck`;
   - `npx vitest run tests/lab-clock.test.ts tests/lab-clock-jules-qa02.test.ts` — **25 testes esperados** (7 + 2 + 16);
   - `npm run lint`;
   - `npm run build` somente se o ambiente e o tempo comportarem. Não relatar como executado caso não execute.
5. Inspecione especificamente o wrap a 30 FPS (frame 0 e tempo próximo de 0), o caso 60 FPS e entrada de delta único, e o contraexemplo de fim de loop legítimo (sem wrap precoce). Exercite os demais testes existentes de pausa, `delta=0`, `speed=0`, one-shot, stepping e durações variáveis. Não inventar captura de navegador/render real: esta missão é QA lógica.
6. Se qualquer teste integrado falhar, **NÃO edite `client/src/game/lab-clock.ts` nem `tests/lab-clock.test.ts`**. Registre erro com stack/linha, ambiente, HEADs e reprodução mínima para a lane Sol, e pare. Não mascarar bugs, enfraquecer expectativas, diminuir suíte ou mudar dependências para obter verde.
7. Se todos passarem, registre o resultado com distinção clara entre:
   - **código combinado validado em cópia temporária**;
   - **PRs ainda separados/sem merge**;
   - **QA01 do Codex ainda pendente**.
8. Atualize **somente** `docs/reviews/JULES_LAB_CLOCK_QA03_2026_10_20.md` com seção `## QA04 — validação integrada` contendo Node/npm, SHAs exatos, procedimento de combinação, contagens reais, comandos + exit codes, resultados, limites e eventual BLOCKER. Publique essa alteração **somente** na branch `jules/lab-clock-qa02-13820821129281051465`, atualizando o PR #1 sem rebase/force push nem incluir alteração do Sol. Se precisar de outro arquivo para evidência, descreva no relatório; não expandir escopo.
9. Relate links de PR #1 e PR #2, novo commit da branch Jules, resultados de QA04 e recomendação **de revisão humana** quanto à sequência (PR #2 primeiro; PR #1 depois), **sem executar merge ou aprovar estética**.

## Limites rígidos

- **Prazo máximo 30 minutos, single-agent**, sem subagentes ou nova pesquisa.
- **Publicação permitida apenas** de um adendo ao arquivo `docs/reviews/JULES_LAB_CLOCK_QA03_2026_10_20.md` na branch Jules original. Nunca enviar código Sol nesta branch.
- **Não alterar/publicar:** `client/src/game/lab-clock.ts`, `tests/lab-clock.test.ts`, `tests/lab-clock-jules-qa02.test.ts`, UI `client/src/game/WorldScene.ts`, `client/src/game/animation-library-preview.ts`, `client/src/game/foundation-preview.ts`, `client/src/presentation-lab.ts`, `client/src/presentation-types.ts`, `server/`, `shared/`, assets, arte, `docs/PROJECT_STATE.md`, arquivos de tasks/AGENTS, ou qualquer arquivo da QA01 do Codex.
- Não usar Dead Cells, REA, HashLink ou outros binários externos para esta tarefa.
- Se o ambiente não permitir obter Node24 ou testar a integração com segurança, registre o bloqueio no mesmo documento, **sem afirmar sucesso e sem fazer merge**.
- Após entrega, **parar** e aguardar instrução do usuário. Nenhuma QA05 automática.

## Critério de aceite

**Sucesso só se:** Node >=24 verificado; os **25 testes combinados passam de verdade**, typecheck e lint executados e aprovados; ambos HEADs confirmados; documento QA03 recebe relatório QA04 verificável; PR #1 atualizado **sem merge** e QA01 do Codex intacta.

Se um desses itens faltar, entregar diagnóstico **PENDENTE/BLOCKED**, não aprovação.
