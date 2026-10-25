# HashLink 20 DEEP — missão arquivada

Status: **CONCLUÍDA NO RECORTE ESTÁTICO CONDICIONAL — CODEX IDLE**
Ativação:24/10/2026. Execução e encerramento:25/10/2026 (BRT).
Base remota:`4e9fc851fb15b0a1f624570d2a3bf3420ccbe579`.
O nome deste arquivo conserva a data24/10 prevista na tarefa.

[Relatório com cinco gates PASS, evidências, timeline, testes propostos e limites](../../docs/research/DEAD_CELLS_HASHLINK20_COMBAT_PHASES_REPORT.md).
**+10 pontos; campanha60% operacional**, não cobertura do jogo nem execução observada. Um percurso condicionado até escrita de life foi comprovado; visual/FX, tentativa de cancelamento e resultado lógico separados. Configurações runtime, parry completo, geometria integral e pixels não concluídos.

Uma desserialização;40 corpos novos e uma ampliação;1.900 posições. SHA256 do executável preservado; leitor398,234s, exit0. Cota compartilhada50% próximo ao fim da análise; publicação com reserva. Nenhum jogo executado, código/asset proprietário publicado ou gameplay NARULEM alterado. Checkout incompleto e temporários bloqueados preservados.

Entrega limitada aos seis documentos da task. Sol IDLE conferido; lane Codex retorna a IDLE. **HashLink21 não iniciada.**

## Continuidade autorizada

Agendamento único solicitado para25/10/2026 às01:27 America/Sao_Paulo; instrução de verificar cota real antes de pesquisar. A execução efetivamente observada começou às10:22:34 BRT após a mensagem do usuário, não às01:27. Cota inicial0% confirmada. O horário agendado não foi usado como duração fictícia de análise.

Mensagem do usuário que confirmou a continuidade:

> o limite já resetou inicie a próxima tarefa

A task ativa recuperada na main era HashLink20, não uma autorização para iniciar21. A instrução de retomar somente20 foi preservada.

## Missão e prompt integral recuperados da main

O bloco abaixo é a task ativa preservada integralmente, inclusive seu estado ACTIVE histórico e regras de parada:

---

# CODEX — ACTIVE: HashLink 20 DEEP | fases, impacto e sincronização do ataque

Data de ativação: 24/10/2026 (BRT; solicitação "próxima")
Status: **ACTIVE — autorização explícita do usuário**
Owner: **CODEX**
Lane: pesquisa estática de referência de animações/interação; **sem alterações no gameplay do NARULEM**
Base remota confirmada: `main`, fechamento HashLink 19 no commit `46480a34c708e59b487173a82d86731eb81851d5`.

## Objetivo / plano canônico

Leia [ANIMATION_RESEARCH_40_TO_100_PLAN.md](../docs/research/ANIMATION_RESEARCH_40_TO_100_PLAN.md), **PROMPT 2 / HashLink 20**, e [DEAD_CELLS_HASHLINK19_ATTACK_INPUT_REPORT.md](../docs/research/DEAD_CELLS_HASHLINK19_ATTACK_INPUT_REPORT.md). Estado anterior: cinco critérios PASS, placar **50% operacional** a partir de baseline 40% estimado. **Nova meta de até +10 pontos, alcançando 60% somente se os cinco gates abaixo tiverem evidência.** Não confundir objetivo com resultado.

**Pergunta:** como o ataque `StartSword`/registro `strikeChain[k]` estudado na 19 atravessa preparação, fase ativa, acerto/impacto, possíveis combos/cancelamentos e recuperação? Como seus eventos lógicos se relacionam com solicitações de animação/VFX, e o que permanece sem prova?

## Cinco gates verificáveis — 2 pontos de meta cada

1. **Fases identificadas:** localizar transições e fontes de estado que sustentem preparação/charge → execução/ativo → término/recovery, com condições e identidades de receptor; usar nomenclatura real do código se a fase não for nominal.
2. **Combo, cancelamento e interrupção:** examinar guardas de `canCancel`, `tryToCancelCharge`, `anticipateNext`, `cycle` ou equivalentes **somente quando localmente pertinentes**, mapear quem pode cancelar e em qual ordem. Separar candidatos de fluxo realmente comprovado.
3. **Acerto/impacto:** localizar produtor/consumidor da janela de hit ou evento de acerto, distinguindo marcador `hitFrame` e `attackAnimDone` dos cálculos físicos de colisão/dano. Identificar fronteira da autoridade lógica e comprovar ao menos um elo causal, ou registrar gate inconclusivo.
4. **Sincronização visual:** comparar no mesmo percurso o timing lógico e as chamadas a `dynOnAttackAnim`/`AnimManager.play`, marcadores/efeitos/feedback; identificar se animação ou gameplay governa o acerto, sem presumir execução runtime nem pixels.
5. **Casos limite e aplicação original:** timeline causal com nós confirmados/condicionais, ao menos cenários de cancelamento, falta de munição/estado bloqueado quando aplicável e retorno/combinação de golpes; matriz de testes **propostos** para NARULEM separando contrato servidor, cliente visual e VFX. Sem implementar lógica.

## Procedimento de pesquisa profunda e rápida

- Seguir AGENTS.md, AI_CONTEXT, PROJECT_STATE e restrições de CONCURRENCY_AND_SYNC/CHAT_LANES; checar SOL_CURRENT_TASK, remoto main e mudanças concorrentes. Sem varredura total do repo, nem repetir os 39 corpos já estudados na 19 sem necessidade. Direcionar a partir dos índices/identificadores e pré-condições do relatório 19: `OldSkill.prepare f@1502`, `WeaponSkill.update f@1525`, `OldSkill.execute f@1503`, `Weapon.prepare f@1865`, `WeaponSkill.getCastSpeed f@1894`, `HeroWeaponsManager.canUseWeapon f@4835`, callbacks `f@35971`/`f@1870` e `hitFrame`. São **referências de investigação**, não relações adicionais presumidas.
- Indexar referências, assinaturas e escritores relevantes antes de abrir corpos; priorizar uma cadeia causal demonstrável do mesmo ataque, explorando ramos dominantes e encerramento. Um contraste adicional de ataque só se necessário e justificado. Relatar retornos antecipados, nulidade, aliases, efeitos de callbacks e impossibilidades explícitas. **Não parar artificialmente no primeiro elo**, mas também não gastar cota em pesquisa de DirectX/renderer nem na variante do global 10911.
- Preferir **uma desserialização HLB em RAM por sessão** (CrashLink 0.0.9/Python restaurados) e consultas reutilizáveis; REA/Ghidra apenas em pergunta nativa pertinente. Não presumir que acesso MCP implica capacidade de decompilar HLB.
- Teto de **até 4 horas de investigação útil**, condicionado ao orçamento real do Codex; tempo é teto, não meta. Checkpoints de 40–60 min quando pertinente; **parar antes** de esgotar a cota compartilhada, mantendo margem para documentação e push. Se parcial, escrever prova faltante, ponto exato de retomada e `INCONCLUSIVO`, não inventar `PASS` ou aumentar a barra.

## Integridade, segurança e recuperação da máquina

- Exemplar autorizado local com 18.080.256 bytes; antes/depois conferir SHA-256 `3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`. Se ausente/divergente ou sem autorização, registrar BLOCKER sem baixar/reparar o binário.
- Somente **análise estática e documentação autoral**. NÃO executar Dead Cells/VM/DLLs, instrumentar runtime, patchar, tentar bypass de DRM, copiar códigos, dumps ou assets proprietários; não publicar sequências de sprites ou material protegido.
- O `C:/Users/mathe/Documents/ChatGPT/Narulem` segue reportado com repositório local vazio e Git HTTPS do terminal sem autenticação. Não forçar reset/clonagem nem modificar arquivos únicos. Publicar por conexão GitHub autorizada se funcional e verificar refs/blobs remotos. Diferenciar `remoto publicado` de `checkout local restaurado`.
- Preservar server/shared, contratos Sol, gameplay, armas jogáveis, artes, saves, PR #6/#7, branches e caches bloqueados por política. Necessidade de contrato de lógica NARULEM: registrar `BLOCKER SOL`, sem editar silenciosamente.

## Entrega e parada

1. `docs/research/DEAD_CELLS_HASHLINK20_COMBAT_PHASES_REPORT.md`: cinco gates `PASS / INCONCLUSIVO / BLOCKED` com evidência localizada, timeline de eventos, ramos e limites; não inferir FPS real, hitbox efetiva, dano ou pixels por nomes de variáveis.
2. `docs/PROJECT_STATE.md`, `docs/research/ANIMATION_RESEARCH_40_TO_100_PLAN.md` (placar justificado) e `docs/research/DEAD_CELLS_STUDY_ROADMAP.md`: atualizar com achados **comprovados**, preservando 50% até novos gates PASS.
3. Arquivar missão e prompt integral em `tasks/archive/2026-10-24-codex-hashlink20-combat-phases.md`; retornar `tasks/CODEX_CURRENT_TASK.md` para `IDLE` ao encerrar ou entregar parcial. Validar presença, hashes dos **seis arquivos** previstos e commit remoto.
4. Relatar SHA do binário antes/depois, corpos inéditos, desserializações, tempo e cotas observados; o que não se executou/alterou.
5. **Parar** ao obter cinco gates PASS ou encontrar limitação documentada e preservar o restante; **NÃO iniciar HashLink 21 automaticamente**.

Estado `HashLink 21–24`: planejados, inativos.
