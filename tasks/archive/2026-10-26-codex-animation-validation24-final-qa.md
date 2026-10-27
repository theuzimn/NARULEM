# Arquivo — Animation Validation24 QA final

**Encerrada em26/10/2026 BRT: G2/G3 PASS,100% operacional,30/30; Codex IDLE.** 28 testes oficiais +33 matriz,108frames no Lab,7capturas atuais,typecheck/build/lint PASS. Fonte real0b18c04, exportação isolada integral, nenhuma alteração de produção ou aprovação estética. [Relatório e evidências](../../docs/research/NARULEM_ANIMATION_VALIDATION24_FINAL_REPORT.md#qa-final-g2-e-g3--26102026-brt).

## Tarefa autorizada integral — registro histórico

# CODEX — ACTIVE: Animation Validation 24 FINAL | G2 + G3

**Autorizada:** 26/10/2026, BRT, pelo usuário: "agora a vez do codex".
**Status:** **ACTIVE — missão registrada; execução pelo aplicativo Codex ainda não disparada pela edição do GitHub.**
**Owner:** **CODEX (integração visual, QA e revisão das evidências)**.
**Última base controlada:** `main` após missão Sol, `6e08051584f04b96900e731bb2d04119817e31b2`.
**Placar da campanha:** **96% operacional, 28/30 gates PASS**. Esta tarefa visa apenas **Validation24-G2** (relógio, até +2) e **Validation24-G3** (Animation Lab real, até +2). **100% é meta condicionada**, não resultado. Os estudos 19–23 e G1/G4/G5 da24 estão encerrados e NÃO devem ser repetidos.

## Ordem de leitura enxuta e sincronização

1. `AGENTS.md`; `docs/AI_CONTEXT.md`; `docs/PROJECT_STATE.md`; `docs/DECISIONS.md`; `docs/CHAT_LANES.md`; `docs/CONCURRENCY_AND_SYNC.md`, `tasks/SOL_CURRENT_TASK.md`. Revalidar `main`, conflitos, PRs #6/#7 e ownership. Não sobrescrever lane Sol.
2. `docs/research/NARULEM_ANIMATION_VALIDATION24_FINAL_REPORT.md`: evidência e critérios G2/G3; `docs/research/ANIMATION_RESEARCH_40_TO_100_PLAN.md` PROMPT6; `docs/ANIMATION_LAB_CLOCK_BOUNDARY_FIX_2026_10_26.md`: patch Sol e limites reais. Distinguir achados históricos de testes novos.
3. Código/fonte verdadeira da `main`: `client/src/game/lab-clock.ts` corrigido; `tests/lab-clock.test.ts` ampliado e `tests/lab-clock-jules-qa02.test.ts`; `client/src/game/WorldScene.ts`, `client/src/presentation-lab.ts`, `client/src/presentation-types.ts`; `tests/animation-lab-qa01.ts`; `docs/ANIMATION_LAB_QA01_REPORT.md` e `package.json` da RAIZ (não `client/package.json`).
4. Registros de HashLink, assets de Dead Cells, os 248 catálogos e fontes públicas de game feel NÃO precisam ser reabertos.

## Regra crítica: ambiente seguro

A máquina do usuário foi reinstalada; checkout em `C:\Users\mathe\Documents\ChatGPT\Narulem` foi reportado **somente com .git vazio, sem remoto/commits/dependências**. **NÃO resetar, apagar, limpar, reinstalar por cima, recuperar no mesmo diretório, dar `git clean` ou `git reset --hard`, clonar repetidamente nem sobrescrever quaisquer arquivos únicos/temporários/projetos.** Não inventar checkout íntegro.

1. Verificar, **sem alterações**, se já existe outro checkout íntegro/repositório autorizado e ferramentas Node/npm/navegador/Playwright disponíveis. Se houver, comparar remoto+branch+commit e estado de arquivos; preservar mudanças não commitadas. Não operar ali sem entender o estado.
2. Se necessário e possível com acesso autorizado existente, criar **uma única cópia descartável em novo diretório isolado** (fora da pasta incompleta), por checkout autenticado normal do GitHub. Não solicitar/expor PAT no chat/logs; não modificar credenciais do sistema sem autorização. Alternativa aceitável: workspace efêmero íntegro já fornecido pelo serviço ou cópia autenticada/exportação integral do repositório por ferramenta autorizada — verificar conteudos/hash; *não* reconstruir apenas alguns PNGs e fingir que o Lab inteiro está presente.
3. Se a autenticação privada impede checkout, registrar BLOCKER específico e pedir intervenção mínima do usuário para autenticar o GitHub na ferramenta; **não ficar em loop de tentativas**, nem instalar pacotes/recriar repositório sem fonte verificada.
4. Se conseguir cópia íntegra e `package-lock.json` presente, `npm ci` **somente no workspace descartável** para dependências declaradas; `node >=24`. Se não houver lock, registrar e usar o procedimento autorizado apropriado sem modificar repositório fonte. Instalação do navegador Playwright somente se necessária e possível em área isolada, sem privilégios administrativos não consentidos. Preservar limites de cota.
5. A fixture existente usa servidor em `:memory:` e porta local, não operar contra contas/servidores de produção, nem saves reais. Usar `127.0.0.1`. Não executar Dead Cells, HLB, DLLs, nem manipular DRM/arquivos de terceiro.

## FASE 1 — Revalidar G2: relógio corrigido do Sol

**Falha histórica:** a 30FPS, `stepLabClock` selecionou frame3/elapsed100 e `advanceLabClock` com delta0 retornou frame2. Antes do patch de `labFrameAt`, similar 24FPS/500ms dava quadro11 em vez de12.

A Sol corrigiu `labFrameAt` com fronteiras cumulativas/tolerância limitada; publicou `client/src/game/lab-clock.ts` e **três regressões** em `tests/lab-clock.test.ts`. Teste anterior em **cópia JS isolada**, ainda **não teste oficial Vitest**. Não reabrir nem reescrever o relógio por iniciativa própria.

Executar no checkout íntegro (ou adaptar o mínimo necessário para testar exatamente o código da main, registrando rigorosamente a limitação):

- `npm run typecheck`;
- `npx --no-install vitest run tests/lab-clock.test.ts tests/lab-clock-jules-qa02.test.ts`;
- `npm run lint` ou ESLint focalizado com ressalvas documentadas. Se lint global falhar por `test-results/...study-video.mjs` legado, **registrar** e não apagar/editar o artefato para mascarar falhas.
- Reexecutar a **matriz adicional que encontrou FAIL**, com `step → resume(delta0)`, 18/24/30/60FPS, near-boundary, pause, 0,5×/1×/2×, avanço 250ms único vs particionado, variáveis, one-shot, loop. Conferir qual módulo realmente foi importado. Registrar contagens/logs e comparação **antes (histórico) vs depois (atual)**.
- Se tests ou clock ainda falharem: G2 continua `FAIL`, documentar reprodução/ambiente, registrar `BLOCKER SOL`, **não editar `lab-clock.ts`** sem handoff; pode seguir com G3 se independente.
- Se a precisão e cobertura exigidas forem comprovadas, G2 pode virar `PASS` (+2), com fonte exata do teste e limites. Os testes de Node espelhados anteriores **não são prova suficiente**.

## FASE 2 — Revalidar G3: Animation Lab INTEGRADO, não galerias isoladas

Com checkout íntegro/deps/browser reais e isolados, executar preferencialmente:
`npx --no-install tsx tests/animation-lab-qa01.ts`
(reprodução real do client Vite/Phaser, servidor local em memória, browser Playwright headless), conforme `docs/ANIMATION_LAB_QA01_REPORT.md`. Se apropriado executar `npm run build` (sem reescrever artefatos monitorados) e outros checks focados. Pode usar `--review` apenas quando houver interface funcional; não deixar servidor aberto após.

**Aceitação G3 exige evidências atuais**, e não apenas screenshots de 20/10 nem PNGs vistos no Study23. Usar no próprio Lab um caso de **locomoção** e um de **ataque**, em `1×`, `0,5×`, pausa, passo frente/trás, reinício, loops e término conforme tipos disponíveis, enquadramento desktop/mobile, placeholder planejado e telemetria frame solicitado vs atribuído/tempo/autoria/render. Testar a recuperação do bug Sol em situação integrada quando possível (step→reproduzir/delta0), mas não alegar que cronômetro na UI é servidor de combate. Capturas atuais de browser da **arte original NARULEM**, resultados/console sem erros JS e oráculos explícitos devem sustentar o PASS; se fixture não cobre algum requisito, estender apenas teste de QA visual dentro da autorização, sem alterar código de produção nem garantir coisa que não observou. Não confundir frame atribuído com prova de pixels na tela.

**Se checkout/browser/instalações bloquearem**, G3 permanece `BLOCKED` e sem pontos; registrar motivo e o comando/ação exatos para destravar. Não executar somente uma animação estática e chamá-la de Lab integrado.

## Publicação e encerramento

- Atualizar com **apêndice factual** `docs/research/NARULEM_ANIMATION_VALIDATION24_FINAL_REPORT.md` (preservar falha histórica com rótulo histórico) ou relatório complementar vinculado; documentar novos logs, commit testado, screenshots originais se produzidos, limitações, decisão G2/G3. Não apagar evidências antigas.
- Atualizar `docs/research/ANIMATION_RESEARCH_40_TO_100_PLAN.md`, `docs/PROJECT_STATE.md`, `docs/research/DEAD_CELLS_STUDY_ROADMAP.md`, e arquivar tarefa integral em `tasks/archive/2026-10-26-codex-animation-validation24-final-qa.md`. Retornar `tasks/CODEX_CURRENT_TASK.md` a **IDLE** no fechamento, inclusive com bloqueio. Conferir conteúdo/blobs/commit `main` depois da publicação; diferenciar sucesso local e remoto.
- **Régua:** 96% inicial; G2 PASS sozinho →98%; G3 PASS sozinho →98%; dois PASS →100% (30/30). G2 FAIL ou G3 BLOCKED → não pontuar. *100% significa somente critérios da campanha investigativa, não todas as animações finalizadas nem aprovação estética.*
- Se detectar regressão no relógio, abrir `BLOCKER SOL`, não editar `tasks/SOL_CURRENT_TASK.md` nem `shared/`, `server/`, lógica de gameplay/combate, rigs, sprites/atlases ou dados reais.
- Economia: tarefa única de QA final; não repetir HashLink19–22 nem Study23. Checar limite de uso e reservar cota para publicar. Não criar automações/agendamentos, nem alegar trabalho após o fim desta sessão.
- **PARAR** após documento final, commit remoto verificado e lane IDLE. Não iniciar novo estudo, episódio de conteúdo ou lançamento de produto automaticamente.
