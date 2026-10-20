# Jules QA02 — concluída, PR publicado e revisão pendente

**Status:** execução finalizada pelo Jules; PR #1 aberto na branch `jules/lab-clock-qa02-13820821129281051465`, sem merge.

**Resultados reportados e verificados no GitHub:** 16 testes novos, total 23/23 passando como diagnóstico e `npm run typecheck` sem erros no ambiente Node 22.22.1. O teste 30 FPS **reproduz intencionalmente o defeito**, não sua correção. Reportado BLOCKER para a lane Sol.

**Correção pela Sol:** PR #2 em `sol/lab-clock-loop-boundary-qa02`, DRAFT e sem merge, normaliza erro de ponto flutuante próximo ao limite de loop; requer validação integrada. QA03 foi autorizada para reconciliar a expectativa no PR #1 e validar a combinação, sem usar os arquivos locais não publicados do Codex.

---

## Missão original preservada integralmente

# JULES / LAB CLOCK QA02 — regressões independentes sem conflito com Codex

Data: **2026-10-20**
Status: **AUTORIZADA PELO USUÁRIO / AGUARDANDO INÍCIO MANUAL NO JULES**
Owner: **JULES (Google)**
Trabalho: QA lógico e testes adicionais **isolados**, sobre a versão GitHub atual.
Branch de entrega sugerida: **`jules/lab-clock-qa02`**, a partir de `main`. Publicar PR; **não dar merge** automaticamente.

## Por que esta tarefa é separada

A missão Codex `Animation Lab QA01` foi interrompida por limite de uso durante a revisão visual. No ambiente local do Codex existiam **6 arquivos modificados, aparentemente ainda não publicados**; o usuário relatou comparações de **108 quadros solicitados/atribuídos**, controles em três modos, one-shot e capturas em **390 px**. Esses relatos **não são evidência no remoto até o commit ser verificado**.

No momento da criação desta task, `main` estava em `96d38d3cd68539db6de93c675b0cdaf02c5b728b`, e `tasks/CODEX_CURRENT_TASK.md` ainda descrevia QA01. O Jules clona **somente o GitHub**, não tem acesso automático ao working tree local do Codex. **Não assumir que os seis arquivos ou as capturas estão no GitHub.**

**Não terminar/recriar QA01.** Trabalho concorrente apenas em arquivos novos exclusivos do Jules, preservando o trabalho do Codex e a responsabilidade da Sol.

## Objetivo único

Executar uma verificação independente do relógio puro de prévia já implementado por Sol em `client/src/game/lab-clock.ts`, ampliando a cobertura de **casos extremos de cadência** sem copiar implementação do jogo estudado, sem alterar gameplay e sem refazer o painel de UI do Codex.

## Leitura inicial mínima

1. Sincronizar `theuzimn/NARULEM`, branch `main`; ler `AGENTS.md`, `docs/AI_CONTEXT.md`, `docs/PROJECT_STATE.md`, `tasks/SOL_CURRENT_TASK.md`, `tasks/CODEX_CURRENT_TASK.md`, esta task e `docs/ANIMATION_LAB_TIMING_2026_10_19.md`.
2. Abrir apenas `client/src/game/lab-clock.ts`, `tests/lab-clock.test.ts`, `client/src/presentation-types.ts` e, se necessário para contexto, seções de `WorldScene.ts` relacionadas ao Lab. Nenhuma varredura global.
3. Conferir status remoto da QA01: se já publicada e afetar contratos relevantes, registrar conflito/BLOCKER em vez de sobrescrever arquivos.

## Execução permitida

- No ambiente isolado do Jules, instalar dependências conforme `package-lock.json`, usando Node >=24 e `npm ci` se possível. Registrar versões de ferramentas e comandos.
- Executar `npm run typecheck`, `npx vitest run tests/lab-clock.test.ts` e `npm run lint` quando as dependências estiverem disponíveis. Se não, registrar exatamente o motivo.
- Criar **somente um arquivo novo de testes** `tests/lab-clock-jules-qa02.test.ts`, cobrindo casos NOVOS, não duplicando literalmente os sete já existentes. Exemplos de invariantes:
  1. Chegar à mesma posição temporal em prévias loop por intervalos 60 FPS vs 30 FPS com mesmo tempo total, usando tolerância numérica apropriada;
  2. Avanço cruzando múltiplas voltas de loop e início perto do final;
  3. Repetir comando com `delta=0`, pausa e stepping sem alterar estado indevidamente;
  4. One-shot que recebe delta suficiente para o fim deve permanecer no quadro final;
  5. Tempos por quadro variáveis e limites exatos em transições, inclusive se `speed=0`.
- Se encontrar um BUG real na implementação do relógio, escrever uma reprodução mínima como teste falhando (se útil), **não editar `lab-clock.ts`** nem ajustar testes para esconder erro. Registrar BLOCKER para o Sol no relatório.
- Salvar um relatório curto **somente em arquivo novo** `docs/reviews/JULES_LAB_CLOCK_QA02_2026_10_20.md`. Se `docs/reviews/` não existir, pode criar essa pasta; resumir versões, testes aprovados/falhos, regressões, riscos e limites. Não afirmar revisão visual, simulação de navegador, capturas ou sucesso sem execução.

## Restrições de concorrência

**Somente novos arquivos do Jules:** `tests/lab-clock-jules-qa02.test.ts` e `docs/reviews/JULES_LAB_CLOCK_QA02_2026_10_20.md`.

**PROIBIDO EDITAR:** `client/src/game/WorldScene.ts`, `client/src/game/animation-library-preview.ts`, `client/src/game/foundation-preview.ts`, `client/src/presentation-lab.ts`, estilos do Lab, `client/src/presentation-types.ts`, `client/src/game/lab-clock.ts`, `tests/lab-clock.test.ts`, `tasks/CODEX_CURRENT_TASK.md`, `tasks/SOL_CURRENT_TASK.md`, `docs/PROJECT_STATE.md`, `AGENTS.md`, `server/`, `shared/`, gameplay, combate, persistência, assets e fontes Blender.

Não fazer commit/push em `main`. Criar **branch própria** e abrir Pull Request (ou publicar branch se não puder abrir PR); **não realizar merge**. Não fazer cherry-pick dos arquivos locais do Codex, não sobrescrever trabalho pendente. Se conflito: parar e reportar, sem contorno.

Não usar Dead Cells, REA, CrashLink nem HashLink. Não acessar executáveis ou conteúdos proprietários. Não iniciar outras tarefas.

## Critérios e parada

- Entrega comprovável = PR/branch Jules com dois arquivos novos, testes documentados e logs honestos. Se o ambiente bloquear, relatório de BLOCKER sem falsificação.
- Single-agent. Preferir pouco trabalho concentrado; **até 30 minutos**, parar antes se concluir.
- Terminada a execução, apresentar link do PR/branch e seu commit. Aguardar revisão de Sol e conclusão da QA01 do Codex para integrar; **não merge automaticamente**.
