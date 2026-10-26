# Arquivo — Animation Validation24

26/10/2026. **ENCERRADA PARCIAL. CODEX IDLE. 96% operacional,28/30 gates.** G1/G4/G5 PASS; G2 FAIL / BLOCKER SOL; G3 BLOCKED por ambiente. [Relatório, reproduções e matriz](../../docs/research/NARULEM_ANIMATION_VALIDATION24_FINAL_REPORT.md).

Study23 checkpoint `ea48dfa06197c80242f57824a7351c96dcdcbcbc` verificado antes da transição `2b130c252a971fbfafab82dbc8a5401db285ff1b`. Os25 corpos versionados passaram em adaptador Node, não Vitest; matriz20 casos,19PASS/1FAIL. Teste adicional fornece contraexemplo delta0 após step a30FPS. Não corrigido: owner Sol.

Lab atual não executável neste checkout apenas com .git. Duas capturas antigas inspecionadas sem atribuir runtime atual. Nenhum asset, gameplay, servidor ou contrato alterado; nenhuma instalação, automação ou execução de Dead Cells. Não iniciar outra tarefa.

## Missão integral autorizada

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

