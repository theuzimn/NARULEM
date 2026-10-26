# Arquivo — Study23, complemento visual

26/10/2026. Owner CODEX. **CONCLUÍDO COMO DIAGNÓSTICO;5/5 gates;84→90% operacional.** Nenhum asset aprovado. [Relatório](../../docs/research/NARULEM_ANIMATION_STUDY23_GAME_FEEL_REPORT.md#complemento-visual--26102026).

Cinco PNGs viaBase64 recuperados e hashes/dimensões conferidos; inspeção real de v3/v4/stop, adaga/espadão attack_03, semVFX. Registros de frames/ações/limitações estão no relatório. Checkout incompleto e temporários únicos preservados; nenhuma instalação, HLB, alteração de gameplay/assets ou automação. Auxiliar somente audita critérios, sem editar ou inspecionar pixels. Publicação exclusivamente documental.

A autorização sequencial mais recente substituiu a parada obrigatória anterior: verificar este checkpoint, então transicionar lane para Validation24. Não iniciar fase B antes dessa verificação. Cota observada89% antes de renovação;1% após solicitação sequencial, semanal16%. Não confundir saldo com horas garantidas.

## Missão de retomada original preservada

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


## Autorização sequencial superveniente

# CODEX — ACTIVE: finalizar Study 23 → executar Animation Validation 24

**Autorização mais recente do usuário:** 26/10/2026, ~16h10 BRT: “Ele usou todo os 20% mas não concluiu; fala pra ele continuar e já passar pro próximo, tarefa”.
**Status:** **ACTIVE — duas fases sequenciais expressamente autorizadas; nenhuma execução foi lançada por esta edição remota.**
**Owner:** **CODEX**, apresentação/animação/pesquisa original.
**Régua atual comprovada na `main`: 84% operacional**, G1/G5 da Study23 PASS; G2/G3 BLOCKED, G4 INCONCLUSIVO na última publicação verificável. Não há checkpoint remoto novo da tentativa que consumiu os últimos 20%; **antes de reiniciar, preservar e reconciliar o progresso já existente na sessão Codex** (logs, screenshots, trabalho ainda não enviado, temporários autorizados e commits recentes).

## Regra principal — execução sequencial, não paralela

**FASE A — concluir ou fechar honestamente a Study23, com checkpoint publicado.** Somente depois, **FASE B — executar a Animation Validation 24**, conforme `PROMPT 6` do plano canônico. Esta nova autorização **substitui apenas a proibição anterior de iniciar a Validation24 automaticamente ao final da Study23**. Todas as regras de segurança, autoria, outras lanes, status dos gates, preservação de dados e publicação continuam vigentes.

A operação não fica refém do 90%: se G2/G3/G4 não puderem ser confirmados após uma tentativa dirigida, arquive `PARCIAL/BLOCKED` com evidências e **siga para a fase B mesmo assim**, mantendo 84/86/88% conforme os gates realmente PASS. A Validation24 poderá chegar até cinco novos PASS, porém **não se pode anunciar 100% da campanha com gates da Study23 abertos**. A fórmula canônica é `40 + 2 × total_de_gates_PASS_nas_missões_19_a_24` (baseline estimado de 40%). Escrever resultados por gate, sem arredondar ou inferir qualidade estética.

## Início e reconciliação — sem perder o trabalho dos 20%

1. Abrir `AGENTS.md`, `docs/AI_CONTEXT.md`, `docs/PROJECT_STATE.md`, `docs/DECISIONS.md`, `docs/CHAT_LANES.md`, `docs/CONCURRENCY_AND_SYNC.md`, `tasks/SOL_CURRENT_TASK.md` e o estado remoto real de `main` **no começo da execução**.
2. Investigar primeiro **o que a tentativa que consumiu os 20% já produziu nesta mesma conversa/sessão**. O GitHub ainda mostra o estado anterior: isso **não prova que nada tenha sido produzido localmente**. Reusar qualquer prova própria efetivamente inspecionada e preservada; não recomeçar do zero por padrão. Se houve dados não publicados, guardar referências e fazer checkpoint.
3. Reutilizar `docs/research/NARULEM_ANIMATION_STUDY23_GAME_FEEL_REPORT.md` e `docs/research/STUDY23_PNG_ACCESS_BASE64_2026_10_26.md`. O acesso `GitHub.fetch_file({encoding:"base64"})` recuperou quatro PNGs nesta conexão, **mas Codex precisa confirmar a mesma capacidade em seu ambiente**. Não converter base64 em texto UTF-8, despejar bytes no prompt, inventar imagens renderizadas ou usar links públicos para um repositório privado.
4. Consultar o uso atual da janela de 5 horas e **limite semanal** quando a UI os expuser; o usuário relatou renovação prevista para 15h48 BRT e saldo de 20% consumido. **Não pressupor que toda quota foi restaurada**; não criar automações nem gastar mais cota tentando criá-las. Fazer checkpoints GitHub antes da exaustão, com margem final suficiente.

## FASE A — Study23, três gates pendentes

**Objetivo:** avaliar visualmente os assets originais e publicar resultados, sem duplicar G1/G5 já PASS.

- **G2:** corrida v3/v4, apoio e transferência de peso, stop v2 se disponível, comparação visual de frames e, se factível, playback 1×/0,5× e stepping. Separar foto estática de teste temporal.
- **G3:** comparar `weapon-proxy02/dagger.png` versus `greatsword.png`, ambos `attack_03`; conferir mapeamento do atlas, windup, release, acento, recuperação e peso percebido. Não presumir que o atlas histórico corresponde à versão Blender atual.
- **G4:** aplicar realmente checklist de silhueta sem VFX à resolução do jogo, com imagens próprias inspecionadas; registrar resultados observados e casos não testados.
- Reusar diagnósticos documentais, fontes e brief da entrega anterior; consultar PNGs em `encoding:"base64"` e decodificar para bytes **quando viável**. Não usar terceira obra para substituir evidências do NARULEM.
- Publicar **checkpoint de fechamento** atualizando `docs/research/NARULEM_ANIMATION_STUDY23_GAME_FEEL_REPORT.md`, `docs/research/ANIMATION_RESEARCH_40_TO_100_PLAN.md`, `docs/PROJECT_STATE.md`, `docs/research/DEAD_CELLS_STUDY_ROADMAP.md` e um arquivo de arquivo em `tasks/archive/2026-10-26-codex-study23-visual-followup-limited-quota.md` (ou revisar esse arquivo se já existir). Conferir conteúdo/hash/commit remoto. Se não for possível atingir 90%, fechar documentalmente como PARCIAL, com prioridades para 24, sem dar pontos indevidos.
- **Transição:** após confirmar o checkpoint Study23, editar esta lane para `ACTIVE — Animation Validation24` e só então começar B. Se a publicação falhar, **não iniciar B** até revalidar consistência da main ou registrar bloqueio de publicação; preservar progresso não enviado.

## FASE B — Animation Validation 24, agora autorizada

Leia **PROMPT 6 — Animation Validation 24** em `docs/research/ANIMATION_RESEARCH_40_TO_100_PLAN.md` e `docs/ANIMATION_LAB_TIMING_2026_10_19.md`. Meta: transformar as descobertas em **especificação e QA original observável do Animation Lab**, mantendo a lane Sol dona de lógica/física/combate/servidor.

**Cinco gates (+2 cada, se PASS):**

1. **Rastreabilidade:** matriz evidência 19–23 → princípio autoral → implementação ou contrato EXISTENTE do NARULEM; distinguir existente, proposta e lacuna.
2. **Relógio/frames:** auditoria do código REAL `client/src/game/lab-clock.ts`, `WorldScene`, `presentation-lab.ts` e tipos de telemetria, com testes reprodutíveis (delta 16 ms vs irregular/250 ms, pausa, 0,5×/1×, looping e one-shot). `PASS` apenas se critérios concretos forem satisfeitos pela evidência exigida, sem alegar runtime a partir do código.
3. **Prévia visual própria:** observar pelo menos **um caso de locomoção** e **um de ataque** em pixels do NARULEM; medir/registrar 0,5×/1×/stepping quando realmente possível. Caso ambiente/checkout impeçam execução, registrar BLOCKED, sem ponto.
4. **Plano de produção seguro:** prioridades, famílias de arma, interfaces visuais, responsabilidades Sol/Codex, testes de regressão; proposta não vira código sem autorização explícita.
5. **Relatório de aceitação:** material verificado, matriz de testes PASS/FAIL/BLOCKED, riscos, dependências, pendências e placar correto, com fontes/blobs e indicação clara de ausência de aprovação estética.

**Artefato final:** `docs/research/NARULEM_ANIMATION_VALIDATION24_FINAL_REPORT.md`, atualizar plano/placar/roadmap/PROJECT_STATE e arquivar missão em `tasks/archive/2026-10-26-codex-animation-validation24.md` (ou arquivo de nome consistente informado no relatório). Ao terminar, devolver esta lane a **IDLE**. Fazer verificações de SHA/conteúdo e commit antes de declarar a missão concluída.

## Limites imutáveis e parada

- Só análise, documentação e **testes/inspeção autorizados dos materiais próprios**; não executar ou extrair Dead Cells, nem HLB/VM/DLL nem clips/assets proprietários. Não modificar gameplay, movimento, regras do combate, servidores, `shared/`, contratos Sol, assets, rig `.blend`, catálogo, PR #6/#7 ou saves. Se detectar correção lógica necessária: `BLOCKER SOL`.
- Não restaurar checkout local por reset destrutivo, não clonar repetidamente, não expor credenciais. Distinguir permissões GitHub do ChatGPT das da sessão Codex. Sem instalação especulativa.
- Pode ser uma **única solicitação ao Codex para as duas fases**, mas precisa fazer **checkpoints entre elas**. Se cota/acesso impedir continuidade, registrar estado remoto publicado e parar; **não prometer trabalho em background nem agendar retomada**.
- Não marcar assets `APPROVED` sem decisão estética do usuário. Não confundir entrega de relatório com qualidade de animações finais.
- **Depois da Validation24, parar, arquivar tudo e aguardar nova decisão.** Nenhuma HashLink25/etapa seguinte sem instrução.

