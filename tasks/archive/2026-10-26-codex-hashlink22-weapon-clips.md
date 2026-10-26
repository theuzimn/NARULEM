# Arquivo — HashLink 22 DEEP: armas e arquitetura de clips

**Encerrada em26/10/2026, BRT. CONCLUÍDA NO RECORTE ESTÁTICO CONDICIONAL.**
Cinco gates PASS, +10 pontos:70→80% operacional, sem alegação de cobertura do jogo ou execução runtime.

[Relatório completo, evidências, diagramas, inventário e proposta original](../../docs/research/DEAD_CELLS_HASHLINK22_WEAPON_CLIPS_REPORT.md) · [Placar](../../docs/research/ANIMATION_RESEARCH_40_TO_100_PLAN.md).

StartSword/Weapon versus StartBow/BaseBow: identidade tipada e infraestrutura comum, com diferença comprovada em seleção de IDs, callbacks de carga, speed e reprodução por pilha/sobreposição. Fallback por identificador nulo, grupo inexistente e sequência inválida separados; fim e interrupção condicionais. Dados concretos, semântica nominal de tag/affect, runtime/pixels e efeitos globais permanecem desconhecidos.

Uma desserialização em RAM,35 funções/2.193 posições,29 novas nesta investigação e6 ampliações necessárias;27 integrais/8 parciais. Índice refeito no mesmo objeto após corrigir unwrap, sem novo parsing, final sem erros. Leitor279,735s, exit0, SHA256 antes/depois `3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`. Sem execução do jogo/VM/DLLs, extração de assets ou publicação de código terceiro.

Matriz por família e QA somente PROPOSTOS, sem alterar gameplay, assets, servidor, contratos ou relógio Sol. Seis documentos autorizados; checkout incompleto preservado, publicação pela conexão GitHub com verificação de conteúdo/blob/commit. Sol IDLE reconferido; lane Codex devolvida a IDLE. Nenhuma limpeza de temporários bloqueados e nenhum agendamento. **Study23 e Validation24 não iniciadas.**

## Prompt integral preservado

O texto abaixo é a missão recebida na base `0926ae70d8596ff019d97b6147da72c28118c070`; o status ACTIVE nele é histórico, não reativação.

---

# CODEX — ACTIVE: HashLink 22 DEEP | famílias de armas e arquitetura de clips

**Ativada:** 26/10/2026, BRT, por pedido explícito "proximo".
**Status:** ACTIVE — AUTORIZADA, execução ainda NÃO iniciada.
**Owner:** CODEX; lane de pesquisa visual, animação e integração, **somente documentação**.
**Base verificada:** `main`, após encerramento da HashLink 21 em `f6869867e08e785e9309ce4a52afc3e31c543dbd`.
**Placar operacional atual:** **70%** (baseline 40% estimado; HashLink 19–21, quinze gates PASS). **Meta condicional:** até 80%, sem pontuação antecipada.

## Contexto e pergunta

Seguir `AGENTS.md`, `docs/AI_CONTEXT.md`, `docs/PROJECT_STATE.md`, `docs/DECISIONS.md`, `docs/CHAT_LANES.md`, `docs/CONCURRENCY_AND_SYNC.md`, confirmar `tasks/SOL_CURRENT_TASK.md` e reler esta lane antes da execução. Usar o [plano e placar de seis missões](../docs/research/ANIMATION_RESEARCH_40_TO_100_PLAN.md), **PROMPT 4 — HashLink 22**, e a [estratégia de animação original do NARULEM](../docs/ANIMATION_PRODUCTION_STRATEGY.md).

**Pergunta principal:** como uma identidade de arma/estilo e o estado de seu ataque determinam, no percurso estático documentável, um **grupo/clip de animação**, sua variação, reprodução, velocidade, orientação, interrupção e fallback? Investigar **pelo menos dois estilos/armas tecnicamente distinguíveis** (por exemplo, a StartSword já rastreada e outra classe com diferenças efetivamente comprovadas). Não afirmar que cada arma constitui uma "família" nominal do jogo de referência: separar estilo observado, classe tipada e agrupamento **original** que planejamos para o NARULEM.

## Cinco gates — 2 pontos condicionais cada

1. **Identidade de arma e contrato do grupo (+2):** reconstruir em pelo menos um caminho concreto a origem do identificador equipado, tipagem/classe/estilo, lookup de propriedades e vínculos com `strikeChain`/skill/grupo; esclarecer guardas e aliases. Reaproveitar HashLink 19 ao invés de inspecionar a mesma StartSword novamente.
2. **Escolha do clip e fallbacks (+2):** demonstrar a ligação estática `animId` → resolução de grupo/instância, condições que mudam clip/estado, transição ou fallback quando grupo indisponível, com precondições e retornos documentados. Distinguir ausência de dados de fallback demonstrado.
3. **Velocidade, loop/one-shot e frame (+2):** ligar ao menos um caminho de parâmetros locais de reprodução, velocidade/escala, pausa ou fim de clip, orientação/espelhamento quando houver, `AnimManager`/instância e pedido de quadro. Não inferir FPS real, duração runtime, quadro exibido ou pixels por nome de função.
4. **Comparação de dois estilos/armas (+2):** apresentar duas classes ou caminhos tipados, lado a lado, com **diferença comportamental comprovada** na seleção/solicitação visual, temporização ou interrupção. Se não houver segunda identidade sustentada, marcar `INCONCLUSIVO`, não inventar tabela de armas nem promover um candidato só pelo nome.
5. **Matriz original para o NARULEM (+2):** propor contratos e testes observáveis para clips **por família própria** (espada curta, espada, espadão, katana, foice, martelo etc. como contexto de design sujeito ao repositório real), IDs, tags, stance, velocidades, prioridade, variação, fallbacks, placeholders, término e compatibilidade com `ANIMATION_PRODUCTION_STRATEGY.md`. Combates permanecem sob autoridade Sol/servidor; não editar `shared/` sem handoff. Os testes são **propostos**, não executados.

Cada gate deve receber `PASS`, `INCONCLUSIVO` ou `BLOCKED`, com evidências reproduzíveis, condição de confiança e prova localizada. **70→80% é meta, não resultado nem medição matemática de quanto Dead Cells foi investigado.** Pesquisa completa do jogo de terceiro não é exigência para cumprir os critérios específicos, mas nenhuma lacuna pode ser disfarçada como descoberta.

## Método eficiente e profundidade

- Partir da cadeia de StartSword/slot/cycle/`strikeChain[k]`/callback/`animId` dos relatórios **HashLink 19 e 20**, e da infraestrutura de tempo/quadro em HashLink 05–14. Usar HashLink 21 apenas para contrastar prioridade visual e orientação. Ler seções pertinentes, não repetir corpos já auditados sem necessidade.
- Primeiro montar **mapa de classes de armas, overrides relevantes, escritores, leituras de registros e call sites tipados**. Selecionar segunda arma/estilo por contraste demonstrável e custo de investigação, sem varrer por curiosidade todo o gameplay. Só então seguir cadeias de chamada/control-flow/guards de seleção e feedback visual.
- Usar **CrashLink 0.0.9/Python 3.12.14** para HLB v5 estático; preferir **uma desserialização em RAM por sessão**, consultas dirigidas e reuso de índices. REA 6.7.0/Ghidra 12.1.4 somente com pergunta especificamente nativa comprovada. Consultar documentação pública de autores para princípios visuais se necessário, distinguindo fatos externos e rastros do HLB.
- A missão pode ir até **4 horas de investigação útil** (não é duração obrigatória), com checkpoints a cada ~40–60 min se necessário; continuar a cadeia até fechar os gates ou encontrar fronteira técnica real, sem parar por ter encontrado só um elo. **Conferir cota compartilhada e preservar margem** para documentação e envio, interrompendo se estiver perto do limite; registrar ponto de retomada se PARCIAL.
- **Não criar agendamento/automação** ou gastar cota tentando configurar reset de janela. Execução só inicia quando o usuário encaminhar o prompt ao Codex, sem promessa de trabalho em background.
- Antes de ler arquivo do jogo: validar cópia autorizada, tamanho **18.080.256 bytes**, SHA-256 `3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`; após análise conferir integridade de novo. Caso ausente/divergente/procedência impeditiva: BLOCKER e parar. **Não executar** Dead Cells, HashLink VM ou DLLs; não modificar binário, instrumentar processos, contornar proteções/DRM, extrair/publicar sprites, texturas, clips, código, HLB ou dumps proprietários. Apenas abstrações/diagramas em palavras próprias.
- O checkout local Windows permanece reportado incompleto/vazio e Git HTTPS terminal sem autenticação. **Revalidar antes de mexer**; não destruir/substituir arquivos, não inventar restauração. A conexão GitHub autorizada serviu para publicar as últimas pesquisas; usar apenas conexões de que de fato dispuser e verificar conteúdo/hash remoto.
- Preservar outro owner, Sol, PR #6/#7, `server/`, `shared/`, código de jogo e Animation Lab, assets Blender, saves, temporários bloqueados, outras lanes; **somente documentos**. Se exigido contrato/regra do gameplay, registrar `BLOCKER SOL`, sem mudar código.

## Entrega, auditoria e parada

1. Produzir `docs/research/DEAD_CELLS_HASHLINK22_WEAPON_CLIPS_REPORT.md` com matriz por gate, comparação tipada de duas armas/estilos, evidências por função/range, diagramas, cenários alternativos, dados comprovados vs desconhecidos, e testes/contratos **originais** para NARULEM.
2. Atualizar `docs/PROJECT_STATE.md`, `docs/research/DEAD_CELLS_STUDY_ROADMAP.md` e `docs/research/ANIMATION_RESEARCH_40_TO_100_PLAN.md` com apenas gates sustentados. Arquivar prompt integral e conclusão em `tasks/archive/2026-10-26-codex-hashlink22-weapon-clips.md`, deixando `tasks/CODEX_CURRENT_TASK.md` **IDLE** inclusive se entrega parcial.
3. O conjunto previsto tem **seis documentos**; confirmar seus conteúdos, blob SHAs e commit remoto, sem forçar push, apagar trabalho ou alegar sucesso sem verificação. Registrar desserializações, funções novas/ampliadas, tempo/cota observada, SHA-256 antes/depois e **nenhuma alteração** de código/assets do jogo.
4. **PARAR** depois de cinco gates comprovados ou de bloqueio documentado/cota. **HashLink 23 (Animation Study 23) e Validation 24 permanecem PLANNED; não iniciar automaticamente nenhuma.**
