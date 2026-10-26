# CODEX — ACTIVE: Animation Study 23 | complemento visual usando a cota restante

**Ativação:** 26/10/2026 (BRT), pelo usuário, para aproveitar a **cota declarada como ~20% restante da janela de cinco horas**, antes da renovação informada para **15h48 BRT**.
**Status:** **ACTIVE — AUTORIZADA; execução local/da sessão Codex ainda não iniciada por esta alteração do GitHub.**
**Owner:** CODEX (lane VISUAL / REVISÃO ESTÉTICA E PESQUISA ORIGINAL).
**Tipo:** **RETOMADA DA MESMA STUDY 23**; não criar Study 25 ou iniciar Validation 24.
**Placar inicial:** **84% operacional**; G1 e G5 PASS, G2 e G3 BLOCKED, G4 INCONCLUSIVO. **Meta condicional:** até 90% se e somente se G2–G4 passarem com evidência visual real. A pontuação não mede cobertura ou qualidade das animações prontas.

## Ordem obrigatória de leitura (mínima)

1. Confirmar `main` e `tasks/SOL_CURRENT_TASK.md`; seguir `AGENTS.md`, `docs/CONCURRENCY_AND_SYNC.md` e limites das lanes.
2. [Relatório parcial da Study23](../docs/research/NARULEM_ANIMATION_STUDY23_GAME_FEEL_REPORT.md): aproveitar G1/G5 e toda análise documental prévia; **NÃO refazer pesquisa pública, inventário, métricas ou estudar o binário Dead Cells**.
3. [Método novo comprovado em outra sessão para ler PNGs privados](../docs/research/STUDY23_PNG_ACCESS_BASE64_2026_10_26.md): a ação GitHub `fetch_file` em `encoding: "base64"` conseguiu recuperar quatro PNGs na main sem autenticação Git local. **Verificar se esta capacidade está disponível neste ambiente Codex antes de assumir**; se não estiver, registrar erro exato rapidamente e usar apenas uma alternativa legítima pré-existente. Não gastar o saldo inteiro tentando autenticar o terminal/browser ou instalar recursos desnecessários.
4. Consultar a [régua por gate](../docs/research/ANIMATION_RESEARCH_40_TO_100_PLAN.md), `docs/ANIMATION_PRODUCTION_STRATEGY.md`, `docs/ATHLETIC_RUN_REVIEW.md` e `docs/ANIMATION_LAB_TIMING_2026_10_19.md` pontualmente.

## Autorização específica de consumo / cota

**O usuário deseja aproveitar o saldo próximo de 20% da janela atual antes do reset; priorizar trabalho útil em vez de economizar esse saldo por princípio.** Mas **20% é quota de mensagens/tokens computada pelo serviço, não 1 hora garantida nem tempo previsível.** Conferir quota efetiva de cinco horas **e semanal** na interface se disponível, sem inventar percentuais. Checar consumo a cada etapa relevante, não a cada microchamada. **Nenhuma tarefa pode controlar com precisão a porcentagem de créditos usada.**

Trabalhar intensamente **enquanto houver capacidade útil**, incluindo inspeção real e documentação, mas **não provocar falha intencional por cota zero**: quando a janela se aproximar do limite, ou ao detectar último saldo razoável (como ~3–5% indicativos, se interface fornecer), **reservar o restante para um checkpoint GitHub verificável**, publicar parcial, deixar lane IDLE e fornecer prompt específico de retomada pós-reset. Se mesmo assim a quota terminar sem publicação, apresentar o último checkpoint verificado e lacunas; não anunciar sucesso inexistente.

**A renovação informada é 26/10/2026 15h48 BRT.** Não configurar agendamento, não assumir início/continuação automática; o usuário acionará nova mensagem à sua escolha depois do reset. Se a cota semanal estiver esgotada, o reset de cinco horas **pode não liberar trabalho**; registrar condição e bloquear sem loops de chamadas.

## Tarefa na janela atual — evidência antes de mais teoria

**Etapa A — destravar assets, rápido:** testar acesso binário via conector com `encoding:"base64"` sem despejar base64 no contexto do chat nem no Git. Identidades comprovadas:
- `client/public/art-review/motion-v4/ART_run_athletic_v4/strip.png` (blob `09261e3a47a739307679e05c7826e4af46883f61`)
- `client/public/art-review/motion-v4/references/heroic-v3.png` (blob `230633d1c4180039c340a2d479993bf656106aeb`)
- `client/public/art-review/weapon-proxy02/dagger.png` (blob `398baddf439c5a7263c826e790d4218f8d849d18`)
- `client/public/art-review/weapon-proxy02/greatsword.png` (blob `878bdf50837244d1a36edb910c9b30c45849a76a`)

Base64 deve ser decodificado em bytes para visualização *original* (buffer/arquivo temporário de área autorizada). Conferir integridade, dimensões, layout atlas e mapeamento de frames usando dados das galerias. Remover apenas temporários próprios seguros depois que evidência essencial estiver publicada; preservar arquivos únicos e checkout incompleto.

**Etapa B — G2: corrida/stop/transition:** inspecionar pixels de v3 e `ART_run_athletic_v4` com quadros selecionados e, **se a ferramenta permitir**, reprodução 1×/0,5× e stepping; separar inspeção estática de teste temporal realmente executado. `ART_run_stop_v2` existe como POLISH, 20 quadros/24FPS; usar apenas se acesso ao seu atlas estiver disponível. Avaliar apoio, impulso, cabeça, tronco, centro de massa, silhueta e transição, registrando o que realmente foi observado.

**Etapa C — G3: arma rápida/pesada:** comparar **Proxy02 dagger `attack_03`** e **Proxy02 greatsword `attack_03`** em quadros equivalentes (windup/release/contato/recovery) e visualização temporal se possível. Avaliar poses/weight/spacing/clareza, sem presumir que versão Proxy02 coincide com o .blend atual do espadão.

**Etapa D — G4: silhueta/sem VFX:** aplicar o checklist do relatório aos frames *originais* observados; verificar legibilidade em resolução alvo sem VFX, orientações/contornos, sobreposição de arma/corpo, e persistência de pose. Julgar como `OBSERVADO` só com pixels efetivamente renderizados/inspecionados.

**Ponto crítico:** abrir PNG em base64 com assinatura correta comprova acesso aos dados, **não comprova inspeção visual ou playback**. Galeria HTML/metadados não são avaliação estética. `PASS` requer evidência suficiente ao gate descrito no plano; se faltarem testes temporais, marcar `PARCIAL/INCONCLUSIVO`. Não afirmar aprovação pelo usuário nem promover `POLISH → APPROVED`.

## Controle de escopo

- Não executar/analisar Dead Cells, VM, DLL ou HLB; não copiar clips/poses/frames de terceiros.
- Não modificar código NARULEM, `.blend`, animações, atlas, gameplay, servidor, contratos, `shared/`, PR #6/#7 ou outras lanes. Não restaurar checkout com comandos destrutivos, resetar Git, clonar repetidamente nem expor credenciais.
- Priorizar resultados concretos e checkpoints. Não gastar esforço com inventário de 248 entradas, nova pesquisa de fontes, redesign genérico ou propostas repetidas.

## Entregáveis parciais ou completos

1. **Atualizar** `docs/research/NARULEM_ANIMATION_STUDY23_GAME_FEEL_REPORT.md` adicionando seção de `COMPLEMENTO VISUAL — 26/10/2026`, com evidências de pixels/frames efetivamente vistos, método reproduzível, proveniência, limitações e G2/G3/G4 revistos gate a gate. Preservar claramente a distinção histórica entre a entrega anterior sem inspeção e esta sessão.
2. Atualizar `docs/research/ANIMATION_RESEARCH_40_TO_100_PLAN.md` só pelos novos gates `PASS` comprovados (84, 86, 88 ou 90% conforme os resultados; **sem arredondar a 90%**). Atualizar `docs/PROJECT_STATE.md` e `docs/research/DEAD_CELLS_STUDY_ROADMAP.md` conforme realmente ocorreu.
3. Arquivar esta extensão, inclusive caso parcial, em `tasks/archive/2026-10-26-codex-study23-visual-followup-limited-quota.md`; devolver `tasks/CODEX_CURRENT_TASK.md` ao estado **IDLE**. O total de seis documentos esperado no fechamento inclui relatório, placar, estado, roadmap, archive e task.
4. Publicar e verificar arquivos/SHAs/commit remoto antes de perder cota. Reportar cota inicial/final quando visível, grau de inspeção (imagem estática, sequência ou playback), quais materiais foram efetivamente vistos e pendências exatas para próxima janela.
5. **Não iniciar Validation 24 nem novo estudo automaticamente. Não configurar agendamentos.** Caso chegue a 90%, encerrar com IDLE e aguardar instrução; se não chegar, arquivar checkpoint e indicar só o que falta.
