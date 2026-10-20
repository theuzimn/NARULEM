# Jules LAB CLOCK QA03 — encerramento e handoff

Status: **CONCLUÍDA PARCIALMENTE QUANTO À VALIDAÇÃO INTEGRADA**.
- PR #1 recebeu teste atualizado (passa a exigir frame 0 a 30 FPS após 10 loops), SHA remoto `95632f278ad322a9d1ee9ea4ef6ae40354f517b0`.
- Relatório QA03 publicado no PR #1 em `docs/reviews/JULES_LAB_CLOCK_QA03_2026_10_20.md`.
- Na base sem fix: typecheck reportado OK, 7 testes originais passaram; suíte Jules: 15 passaram e 1 falhou de propósito (teste agora detecta bug antigo).
- **Não foi demonstrada execução integrada PR #1 + PR #2.** Ambiente reportado: Node v22.22.1, aquém de Node >=24 exigido no projeto.
- PR #1 adicionou um terceiro arquivo de relatório, além dos dois inicialmente permitidos na QA03; não mexeu nos arquivos de UI/servidor. Nenhum merge feito.
- QA04 autorizada em seguida exclusivamente para fechar integração e compatibilidade de ambiente, sem alterar código.

## Missão QA03 original (preservada)

# JULES / LAB CLOCK QA03 — reconciliar testes Jules e correção Sol

Data: **2026-10-20**
Status: **AUTORIZADA PELO USUÁRIO — AGUARDANDO DISPARO MANUAL NO GOOGLE JULES**
Owner: **JULES (Google)**
Escopo: validar correção de precisão do Sol (**PR #2**) e atualizar expectativas de regressão da suíte Jules (**PR #1**).
Trabalho separado da missão visual do Codex **QA01**, que permanece não publicada no GitHub.

## Estado verificado e fontes

- `main` na criação desta tarefa: `d119a0b7955e30ddd9d61c48c93badc113db71f0` (commit apenas documental da tarefa arquivada).
- **PR #1 — Jules QA02:** https://github.com/theuzimn/NARULEM/pull/1 — **aberto, sem merge**; branch real **`jules/lab-clock-qa02-13820821129281051465`**.
- **PR #2 — Sol fix:** https://github.com/theuzimn/NARULEM/pull/2 — **aberto, draft, sem merge**; branch **`sol/lab-clock-loop-boundary-qa02`**, HEAD verificado anteriormente `627b5b81f5377f77af1c4e0c6a17b4eda2851071`.
- **PR #1** tem `tests/lab-clock-jules-qa02.test.ts` (16 testes) e `docs/reviews/JULES_LAB_CLOCK_QA02_2026_10_20.md`.
- **PR #2** altera somente `client/src/game/lab-clock.ts` e `tests/lab-clock.test.ts`, com normalização de erro de ponto flutuante no limite do loop.
- **Codex QA01** relatou 108 comparações de quadros e revisão mobile, mas teve limite de uso antes de publicar ~6 arquivos locais. Não alterar nem alegar possuir esses arquivos.

## Objetivo único

Revisar e testar **juntas** a alteração de relógio do Sol e a suíte de QA02 do Jules, corrigindo o teste que aceita o bug de 30 FPS, de modo que a suíte passe apenas se o comportamento correto for preservado. **Não implementar outra correção de relógio; se falhar, registrar BLOCKER para Sol.**

## Procedimento

1. Sincronize o repositório `theuzimn/NARULEM`; leia `AGENTS.md`, `docs/AI_CONTEXT.md`, `docs/PROJECT_STATE.md`, `tasks/SOL_CURRENT_TASK.md`, `tasks/CODEX_CURRENT_TASK.md`, esta task, e o relatório QA02. Não vasculhe o projeto inteiro. Confira estado atual dos PRs #1 e #2; se mudaram ou já foram mesclados, ajuste o procedimento sem sobrescrever commits remotos.
2. Trabalhe na **branch já existente do Jules**, `jules/lab-clock-qa02-13820821129281051465`, para **atualizar o PR #1**. Não criar um novo PR redundante. Nunca fazer push direto na `main`, nunca fazer merge de PRs por conta própria e não dar force-push.
3. Em `tests/lab-clock-jules-qa02.test.ts`, corrija a expectativa do caso sobre 30 FPS que hoje afirma `expect(state30.frame).toBe(4)` — isso atualmente testa a presença do defeito. Troque por expectativas **de comportamento desejado**: quadro inicial `0` após ciclos completos, `elapsed` próximo a zero e equivalência entre 30 FPS, 60 FPS e um delta único, com tolerância numérica adequada. Preserve os 15 outros testes. Adicione caso de limite legítimo próximo de 500ms apenas se houver lacuna; **não enfraquecer teste para forçar verde**.
4. Valide a **integração dos dois PRs em checkout/branch TEMPORÁRIO LOCAL não publicado**: use o estado da branch do Sol (`sol/lab-clock-loop-boundary-qa02`) e incorpore só os dois arquivos de QA02 atualizados do Jules nessa cópia de teste, sem enviar arquivos do Sol à branch do Jules. Pode usar worktree, mas sem remover worktree compartilhado, alterar permissões ou afetar mudanças locais do Codex.
5. Repositório exige **Node.js >=24** (`package.json`), enquanto o primeiro relatório Jules usou Node 22. Tente um ambiente Node >=24 de fonte confiável. Execute `npm ci`, `npm run typecheck`, `npx vitest run tests/lab-clock.test.ts tests/lab-clock-jules-qa02.test.ts` e `npm run lint` no estado combinado. Se Node24 não estiver disponível com segurança, reporte o limite exato; não chame testes com Node22 de validação completa dos requisitos.
6. Observe também se o PR #2 criou comportamento indesejado perto do fim de loops reais (sem snap prematuro) e se `speed=0`, pausa, one-shot, step manual e durações variáveis permanecem corretos. Não alegar FPS do navegador/renderização real: é **QA lógica sem browser**.
7. Atualize somente `docs/reviews/JULES_LAB_CLOCK_QA02_2026_10_20.md` com seção datada **QA03**: testes executados e resultados medidos, commit exato do Sol testado, ambiente, diagnóstico da correção, mudança de expectativa e riscos. Diferenciar **resultado comprovado no checkout combinado** de código ainda não mesclado em `main`. Se falhar, escrever passos de reprodução e BLOCKER para Sol.
8. Commit/push **apenas os dois arquivos do Jules** à mesma branch já vinculada ao PR #1; conferir hashes/HEAD e atualizar o PR #1 automaticamente pela branch. Não tocar em `client/src/game/lab-clock.ts` nem `tests/lab-clock.test.ts` na branch Jules; a correção nesses arquivos pertence à Sol/PR #2.
9. Finalize informando o resultado e **ordem proposta de integração, sem executar merge**: primeiro validar/mesclar PR #2 pela revisão responsável; depois integrar PR #1 já corrigido e revalidar a suite na `main`. Se conflito, parar e documentar.

## Arquivos que podem ser publicados pelo Jules

**Somente:**
- `tests/lab-clock-jules-qa02.test.ts`
- `docs/reviews/JULES_LAB_CLOCK_QA02_2026_10_20.md`

**PROIBIDO ALTERAR/PUBLICAR:** `tasks/CODEX_CURRENT_TASK.md`, `tasks/SOL_CURRENT_TASK.md`, `tasks/JULES_CURRENT_TASK.md`, `docs/PROJECT_STATE.md`, `AGENTS.md`, `client/src/game/lab-clock.ts`, `tests/lab-clock.test.ts`, `client/src/game/WorldScene.ts`, `client/src/game/animation-library-preview.ts`, `client/src/game/foundation-preview.ts`, `client/src/presentation-lab.ts`, `client/src/presentation-types.ts`, `server/`, `shared/`, código de combate, arte ou assets.

**Limite:** até 30 minutos; single-agent; sem subagentes; sem outra missão, sem HashLink/REA e sem execução de Dead Cells. Se não puder testar a integração sem invadir o escopo, registre BLOCKER e pare.

## Entrega

PR #1 atualizado, 16 testes de Jules preservados com expectativa correta para o bug, relatório QA03 adicionado ao documento da QA02 e links de commit/testes. PR #2 fica sob responsabilidade da Sol, **ambos sem merge automático**. A QA01 do Codex permanece aguardando finalização/publicação separada.
