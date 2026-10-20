# Animation Lab QA01 — encerramento em 20/10/2026

Status: **CONCLUÍDA — QA FUNCIONAL E INTEGRAÇÃO VISUAL, COM RESSALVA DE LINT LOCAL**. Lane Codex **IDLE**. O lint global encontrou quatro `no-undef` em script antigo e ignorado de `test-results`, fora desta entrega; triagem registrada no relatório para o Sol, sem corrigir configuração ou lógica por conta própria.

Quadro solicitado e frame atribuído ao objeto Phaser observados independentemente nos três modos. UI distingue autoria, FPS da cena, duração de quadro e tempo da prévia; ataques Beta informam duração variável por fase. Relógio e combate preservados. Base final `35f1ed8`, com correção do Sol integrada após a pausa da sessão; 25 testes aprovados e 108 comparações de quadros no navegador. [Relatório, evidências e limites](../../docs/ANIMATION_LAB_QA01_REPORT.md).

Revisão desktop/mobile, one-shot e placeholder realizadas. Não aprova arte Foundation02. Temporários bloqueados preservados; encerramento do servidor interativo também bloqueado por política de aprovação, sem contorno. Nenhuma outra missão autorizada. Prompt original integral abaixo.

---

# CODEX / Animation Lab QA01 — inspeção visual do relógio de prévia

Data: 2026-10-19
Status: **AUTORIZADA NA CONTINUAÇÃO PELO USUÁRIO — AGUARDANDO DISPARO MANUAL DO CODEX**
Owner: **CODEX**
Lane: **INTEGRAÇÃO VISUAL + QA LOCAL**
Sol: **IDLE**, lógica/contratos já publicados. Esta missão não é HashLink 06.

## Contexto exato

Leia em ordem: `AGENTS.md`, `docs/AI_CONTEXT.md`, `docs/PROJECT_STATE.md`, `tasks/SOL_CURRENT_TASK.md`, esta tarefa e **`docs/ANIMATION_LAB_TIMING_2026_10_19.md`**. Sincronize `theuzimn/NARULEM` / `main` **antes de editar**. Não vasculhe todo o jogo nem reanalise Dead Cells.

**Sol já implementou (não duplicar):**
- `client/src/game/lab-clock.ts`: relógio puro local em ms, com loop, one-shot, pausa e stepping.
- `client/src/game/WorldScene.ts`: integração nos três modos de prévia e retirada do cap de 100 ms de delta.
- `tests/lab-clock.test.ts`: testes novos (ainda não executados no chat Sol).
- `client/src/presentation-types.ts`: campos opcionais de telemetria `spriteFrame`, `authoredFps`, `renderFps`. O campo `frame` já existente é o **quadro solicitado**; `spriteFrame` representa o índice zero-based **atribuído ao objeto Phaser**, nunca confirmação do pixel exibido.

**Pergunta prática:** após aplicar quadro ao objeto de prévia, conseguimos inspecionar honestamente o quadro nele atribuído e mostrar isso ao usuário junto de FPS de autoria, FPS renderizado e tempo decorrido, sem duplicar regras?

## Passos e resultado esperado

1. Primeiro **validar o trabalho do Sol no computador local**, com dependências já instaladas se possível: `npm run typecheck`; `npx vitest run tests/lab-clock.test.ts`; lint focalizado ou `npm run lint` quando pertinente. Se falhar por regressão do relógio ou contrato, informe **BLOCKER PARA SOL** com comando, erro e arquivos; **não altere `lab-clock.ts` nem reimplemente temporização**.
2. Se base validar, implementar no inspetor do Animation Lab uma apresentação pequena e legível (desktop/mobile): **quadro solicitado**, **quadro atribuído ao objeto Phaser** (ou “indisponível”), **FPS de autoria** (quando disponível), **FPS de render** e tempo da prévia em milissegundos. Mostrar explicitamente que objeto atualizado ≠ pixels na tela confirmados. Evitar sobrecarregar o painel.
3. Preencher os campos opcionais de `AnimationLabTelemetry` a partir de dados reais, sem valores supostos: em `WorldScene` é possível consultar os objetos de prévia **após** aplicar o quadro; para classes de preview visual, expor getter pequeno de **frame efetivamente atribuído ao Phaser.Image** quando necessário. Se não puder resolver conversão de frame do atlas para índice local com confiança, informar “indisponível” e descrever o limite. Não inferir frame pelos mesmos cálculos que o geraram: a checagem deve ser independente da variável `labFrame`.
4. Usar FPS reais disponíveis da cena para render e metadados existentes para autoria. A Beta 0.4 pode usar **durações variáveis por fase de golpe**, mesmo que `ANIMATIONS` declare FPS base; não apresentar FPS base como única duração efetiva.
5. Conferir manualmente Beta 0.4, Foundation01 e Library **com export existente** nos comandos: Reproduzir/Pausar, 0.5×/1×/2×, Quadro anterior/próximo, Reiniciar, loops e one-shot. Conferir ainda placeholder de biblioteca PLANNED/sem export. Validar desktop e viewport mobile (p.ex. 390 px).
6. Se houver modo de teste/captura existente, comparar progresso após 250 ms de delta com vários deltas menores de soma equivalente, sem manipular o servidor. Não criar simulações que alterem multiplayer. Diferenciar teste unitário de observação do navegador.
7. Não mudar relógio, tipos centrais além dos campos já acordados, combate, armas, server, shared, saves, autoria 3D/2D, assets existentes nem aprovar Fundação02. **Não fabricar nova arte.**

## Arquivos de escopo

Preferidos: `client/src/presentation-lab.ts`, estilos específicos do Lab em `client/src/style.css` / `presentation.css`, `client/src/game/animation-library-preview.ts`, `client/src/game/foundation-preview.ts` e **exclusivamente telemetria visual** no `client/src/game/WorldScene.ts`. `actors.ts` só para leitura/pequeno getter visual, se realmente necessário. `presentation-types.ts` não precisa de alteração.

**Não editar:** `client/src/game/lab-clock.ts`, `tests/lab-clock.test.ts`, `server/`, `shared/`, código de combate, assets, `docs/research/`, ou outras tasks ativas.

## Aceitação / parada

- Quadro solicitado e quadro no sprite são valores distintos/independentes quando medidos; estados não disponíveis são explicitados, sem mentir que houve GPU/pixels confirmados.
- FPS de autoria, velocidade de prévia, frameDuration (ms) e FPS de renderização não são confundidos.
- Controles existentes preservados; one-shot para no último quadro, loop reinicia; mobile sem overflow; nenhuma substituição de personagem/arma.
- Registrar comandos efetivamente executados, resultados e limitações, incluindo se nenhum browser local estava disponível. Falha de testes => BLOCKER, não prometer sucesso.
- **Até 60 minutos, single-agent**, sem subagentes, sem branches paralelas desnecessárias. Parar quando os critérios mínimos estiverem documentados ou houver bloqueio.
- Publicar código de UI/telemetria, relatório curto em `docs/ANIMATION_LAB_QA01_REPORT.md`, resumo mínimo em PROJECT_STATE, arquivar este prompt em `tasks/archive/2026-10-19-codex-animation-lab-qa01.md`, retornar a task Codex para **IDLE**, confirmar hashes/blobs remotos. Não apagar temporários com limpeza bloqueada.
- **Nenhuma HashLink 06, trabalho do personagem, Proxy05c ou outra missão depois.**
