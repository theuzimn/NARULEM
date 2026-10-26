# NARULEM — campanha de pesquisa de animação: 40% → meta de 100%

Criado em 24/10/2026. Owner principal de pesquisa estática/referências visuais: Codex. Adoção de regras de jogo/servidor: Sol, por handoff posterior. Base: `main` até HashLink 18, commit `89cd46f1fb0f94e1c729b71a50aec9390631aad6`.

**Estado em26/10/2026 após entrega parcial Study23:** Prompts1–4 concluídos no recorte estático condicional; Prompt5 com G1/G5 PASS e G2/G3 BLOCKED, G4 INCONCLUSIVO por falta de inspeção visual. **Placar84% operacional;90% não atingido.** Lane Codex IDLE; Validation24 PLANNED. [Relatório22](DEAD_CELLS_HASHLINK22_WEAPON_CLIPS_REPORT.md) · [Relatório23: fontes, diagnóstico documental, bloqueios e QA proposto](NARULEM_ANIMATION_STUDY23_GAME_FEEL_REPORT.md).

## O que significa a barra de progresso

Os **40%** do chat anterior são uma **estimativa subjetiva do conhecimento útil**, NÃO medição obtida por cobertura de código ou do jogo. O plano cria uma **régua operacional de seis marcos de pesquisa restantes**, cada qual com cinco gates verificáveis de **2 pontos percentuais de meta**. Somente gates **confirmados por fonte, rastro reproduzível ou validação original** recebem pontos. Um relatório parcial sem evidência suficiente marca `INCONCLUSIVO`, **não recebe +10 automáticos**; continuar a lacuna em complemento delimitado da mesma missão, sem renumerar avanço fictício.

| Prompts | Meta acumulada condicional | Assunto | Título de tarefa |
|---|---:|---|---|
| 1 | 40 → 50% | Input → seleção/início de ataque | HashLink 19 |
| 2 | 50 → 60% | Fases de golpe → impacto/cancelamento | HashLink 20 |
| 3 | 60 → 70% | Locomoção/salto/dash → animação | HashLink 21 |
| 4 | 70 → 80% | Armas, famílias e escolha de clips | HashLink 22 |
| 5 | 80 → 90% | Leitura visual, peso, impacto e transições | Animation Study 23 |
| 6 | 90 → 100% | Matriz de aplicação, QA e comprovação no NARULEM | Animation Validation 24 |

**100% = os seis blocos de perguntas úteis da campanha foram respondidos ou validados segundo esta régua. NÃO significa engenharia reversa integral de Dead Cells, captura de pixels GPU, extração completa de animações, ou aprovação estética/produção final.** Manter uma segunda coluna `certeza: confirmado/condicional/hipótese/desconhecido` para não confundir conclusão do plano com prova técnica absoluta.

## Regras comuns aos seis prompts

- Trabalhar **um prompt por vez, um agente por padrão**, com **planejamento interno de subperguntas e checkpoints de evidência**. Não criar dezenas de subagentes concorrentes nem indexar todo o repositório do NARULEM por padrão. Aumentar profundidade, não desperdício.
- **Profundidade autorizada pela solicitação de 24/10/2026:** não parar artificialmente no primeiro achado. Investigar cadeia causal e ramos dominantes até resolver os cinco gates ou identificar impossibilidade concreta. Pode usar **até 4 horas de investigação efetiva por missão**, em blocos com checkpoints a cada 40–60 minutos quando isso fizer sentido, sem precisar esgotar o tempo. Não prometer execução em background nem contornar limites de sessões/cotas. Parar antes de esgotar cotas compartilhadas; após limite ou encerramento da sessão, registrar ponto de retomada. A recuperação fica na **mesma missão**, não vira avanço falso.
- **Estratégia rápida:** primeiro ler resumos/referências exatas das missões anteriores; produzir mapa de perguntas e fontes; indexar metadados HLB **uma única vez em RAM na sessão quando viável**; filtrar por tipo/assinatura/opcode/referências antes de decompilar corpos; explorar um percurso concreto end-to-end e apenas depois variações. Evitar repetir parsing e reconstrução de índices em loops; fazer perguntas pontuais, verificar saltos/registradores e distinguir enum estático de valor runtime. REA/Ghidra somente para fronteira nativa específica; CrashLink 0.0.9 para HLB.
- **Segurança e propriedade:** somente cópia autorizada e hash verificado (`deadcells.exe`, 18.080.256 bytes, SHA256 `3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`). Não executar, modificar, instrumentar, burlar proteção/DRM, extrair/distribuir dumps, sprites, frames, assets, código proprietário ou reproduzir sequências/poses exclusivas. Pesquisa e documentação de **princípios gerais em palavras próprias**. Se fonte, autorização, integridade ou execução permitida faltar, bloquear e não inventar.
- A máquina foi reinstalada: **checkout Git local foi reportado vazio e Git HTTPS não autenticado**. Verificar antes de mexer; usar a conexão GitHub autorizada para ler/publicar quando disponível; nunca sobrescrever arquivos únicos nem declarar recuperação concluída. REA 6.7.0/Ghidra 12.1.4 e CrashLink previamente testados, revalidar somente o necessário; não reinstalar.
- Não tocar em `server/`, `shared/`, regras de multiplayer/combate ou arquivos do Sol; se necessário, handoff `BLOCKER SOL`. Testes/visualizações originais devem ser isolados, não integrados ao gameplay sem contrato e aprovação. Preservar PR #6/#7, Blender, saves, branches e limpezas anteriormente bloqueadas.
- **Entrega mínima por missão:** relatório `docs/research/`, cinco gates com `PASS/INCONCLUSIVO/BLOCKED`, evidência localizada e confiança, diagrama de causalidade, possíveis usos originais no NARULEM e regressões/QA propostos, contagem de corpos e custo observável; atualizar `docs/PROJECT_STATE.md` e este placar apenas com confirmação; arquivar prompt integral e retornar lane Codex a IDLE; verificar commit e cinco arquivos no remoto. **Não iniciar o próximo automaticamente**.
- Até a mudança explícita de escopo, **não fazer deep dive adicional em DirectX/culling/global 10911**: baixa utilidade marginal para animação. Priorizar perguntas que impactam visualização e game feel.

---

## PROMPT 1 — HashLink 19: comando de ataque até clip (alvo 40 → 50%)

**Missão:** reconstruir a cadeia estática *input do jogador → intenção/comando → validação/estado → seleção de ataque/arma → pedido de animação* para **um ataque corpo a corpo concreto**, começando pelas referências `HashLink 02–05, 06R–14`. Selecionar o percurso pelo índice de metadados, não por busca textual ampla de todo o binário. Deixar claro o que é provado e qual receptor/dispatch pode ser condicional.

**Investigação profunda e eficiente:** mapear candidatos de entrada/controle, selecionar o primeiro caminho com referências tipadas suficientes, levantar chamadores e escritores de estado, localizar condições de rejeição/prioridade (ocupado, stun, cooldown, mudança de arma ou outra guarda observada), verificar encaminhamento a grupo/clip/frame. Não assumir que nome como attack é efeito real. Explorar variação apenas quando o caminho central estiver demonstrado; distinguir pedido visual de autoridade de dano. Não fingir que fluxo de input completo foi localizado se a fronteira estiver no dispositivo/VM.

**Cinco gates (2 pontos cada):** (1) origem imediata do comando e evidência; (2) transição lógica de estado e guardas de aceitação; (3) identificação estática de ataque/família/arma no caminho; (4) ponte até solicitação/seleção visual de clip/grupo e frame; (5) mapa temporal e de casos rejeitados/alternativos + desenho original de testes/contratos do NARULEM.

**Entregáveis:** `docs/research/DEAD_CELLS_HASHLINK19_ATTACK_INPUT_REPORT.md`, grafo de chamada e registro por gate, conjunto de incógnitas falsificáveis, proposta de contrato visual sem editar gameplay. Continuar subperguntas relevantes dentro do teto, não apenas uma função. Se o gate 4 exigir análise anteriormente feita, reutilizar relatórios em vez de analisar tudo outra vez.

**PARE** após cinco gates sustentados ou fronteira reproduzível. Não iniciar Prompt 2.

## PROMPT 2 — HashLink 20: fases de combate e sincronização (alvo 50 → 60%)

**Missão:** partindo do percurso concreto da 19, rastrear **preparação → fase ativa → impacto → recuperação**, estados de combo/interruptibilidade e relação entre janela lógica e solicitação visual. Perguntar explicitamente se hitbox/evento de impacto é governado por lógica, marcador, animação ou outra fonte; não declarar associação sem evidências.

**Investigação profunda:** localizar escritos/leitores da fase do ataque, guarda de cancelamento, fonte da janela de acerto, geração de efeito/feedback, retorno ao idle e casos limite de interrupção/parry. Escolher um ataque representativo, no máximo mais um contraste útil; registrar se alguns trechos são nativos ou desconhecidos. Formar timeline de **eventos lógicos**, não de FPS inferido ou quadros observados.

**Cinco gates:** (1) fases de ataque identificadas; (2) transições e predicados de combo/cancelamento; (3) origem de janela de acerto/impacto sob autoridade de gameplay; (4) elo com animação/feedback ao menos em um caminho; (5) matriz de casos-limite e testes originais que separem servidor, apresentação e VFX no NARULEM.

**Entregáveis:** `docs/research/DEAD_CELLS_HASHLINK20_COMBAT_PHASES_REPORT.md`; timeline com confiança e condições; nenhuma implementação de combate pelo Codex. **PARE** ao fechar gates ou limites justificados.

## PROMPT 3 — HashLink 21: movimento, salto, dash e aterrissagem (alvo 60 → 70%)

**Missão:** investigar onde **movimento horizontal, aceleração/frenagem, salto, aterrissagem e dash** se tornam escolhas de estado/clip. Ao contrário das missões de renderer, procurar relações entre inputs/estado físico e sinais de animação. Se mecanismos estiverem espalhados, apresentar árvore de dependências e escolher um fluxo principal com um contraste (ex.: dash vs corrida).

**Investigação profunda:** rastrear (i) mudança de velocidade/direção, (ii) chão/ar, (iii) solicitação dash/ação prioritária, (iv) guarda de transição e retorno ao movimento, (v) mudanças de clip/flip/velocidade visual. Inspecionar guardas dominantes e efeitos, não apenas nomes de funções. Movimento de runtime pode exigir validação observável lícita; se não houver autorização para executar o jogo, relatar apenas o que é estático e usar referências públicas para princípios visuais, claramente separadas.

**Cinco gates:** (1) entrada e decisão de locomotion; (2) estados de solo/ar e transições; (3) dash ou interrupção e prioridade; (4) seleção visual/velocidade de clip associada; (5) tabela original de cenários de QA para NARULEM: 1×/0,5×, framerate variado, saltos/aterrissagem, parada e controle.

**Entregáveis:** `docs/research/DEAD_CELLS_HASHLINK21_LOCOMOTION_REPORT.md`; handoff Sol para regras físicas se necessário; não copiar física nem assets. **PARE** após gates ou fronteira.

## PROMPT 4 — HashLink 22: identidade de armas e arquitetura de clips (alvo 70 → 80%)

**Missão:** estudar como um sistema de animação pode distinguir **tipos/famílias de armas, grupos, variantes de ataque, velocidade e direção**, usando metadados estáticos e evidência já obtida de `AnimManager`, `SpriteLib` e grupos de arma. Comparar pelo menos **dois estilos de arma tecnicamente distinguíveis** se houver dados, sem divulgar tabelas privadas ou reproduzir assets.

**Investigação profunda:** mapear contratos de identificação e lookup, fallback visual, velocidade local/global, pausa, direção, loop/one-shot e seleção de quadro; deixar explícito o que pertence a gameplay e o que pertence à apresentação. Confrontar com a estratégia própria já decidida em `docs/ANIMATION_PRODUCTION_STRATEGY.md`: clips reutilizáveis por família e ataques pose-to-pose originais.

**Cinco gates:** (1) contratos identificador/grupo/arma; (2) seleção de clip e condições de fallback; (3) velocidade, loop e índice visual rastreados; (4) comparação demonstrada de duas famílias/estilos ou bloqueio documental; (5) matriz de compatibilidade original (IDs, tags, velocidades, stances e placeholders) para NARULEM, sem editar `shared/` sem handoff.

**Entregáveis:** `docs/research/DEAD_CELLS_HASHLINK22_WEAPON_CLIPS_REPORT.md`; conclusões com código-fonte de NARULEM apenas como referência, sem transposição de código terceiro. **PARE** ao concluir.

## PROMPT 5 — Animation Study 23: qualidade visível do movimento (alvo 80 → 90%)

**Missão:** responder **por que ações transmitem força e legibilidade** a partir de princípios originais: antecipação, linha de ação, contato/impulso, spacing, aceleração percebida, overshoot, follow-through, easing não uniforme, recovery, VFX, câmera, hitstop percebido e leitura em pixels. Esta fase **não é uma nova exploração da API DirectX**.

**Método:** usar pesquisas/documentação pública de desenvolvedores e referências artísticas lícitas, além das restrições técnicas já documentadas. Não extrair frames/sprites de Dead Cells nem produzir cópia próxima de poses. Revisar o estado próprio de `ART_run_athletic_v4`, `Weapon Proxy 02`, `ANIMATION_PRODUCTION_STRATEGY.md` e limitações estéticas no repositório. Produzir **diagnóstico autoral de três clipes/casos do NARULEM** com evidência, comparação antes/depois somente sobre material original do projeto quando disponível. Não marcar aprovação estética sem usuário.

**Cinco gates:** (1) matriz de princípios com fontes externas/observações identificadas; (2) diagnóstico original de corrida/stop; (3) diagnóstico original de golpe rápido vs pesado; (4) checklist de silhueta/pose e feedback legível sem VFX; (5) brief de polimento testável com critérios e prioridades de produção por impacto.

**Entregáveis:** `docs/research/NARULEM_ANIMATION_STUDY23_GAME_FEEL_REPORT.md`; capturas do próprio NARULEM apenas quando realmente produzidas. **PARE** sem aprovar assets ou tocar contratos do Sol.

## PROMPT 6 — Animation Validation 24: transformar conhecimento em NARULEM verificável (alvo 90 → 100%)

**Missão:** encerrar os seis marcos da pesquisa **aplicando-a em especificações originais e em uma prova de QA/preview observável do Animation Lab**, sem transformar o Codex em dono de combate/servidor. Reconciliar achados 19–23 e relógio Lab (`docs/ANIMATION_LAB_TIMING_2026_10_19.md`), e propor critérios de produção de clip e integração por família de arma.

**Método:** conferir o código real no GitHub; primeiro auditar `client/src/game/lab-clock.ts`, `WorldScene`, `presentation-lab.ts` e contratos de telemetria. Se checkout local não estiver funcional, usar conector para análise e marcar teste browser `BLOCKED`; não alegar execução. Caso browser/checkout disponível, executar testes/capturas da **prévia própria** em velocidades 0,5× e 1×, avanço frame a frame, variação de delta (16 ms repetidos vs salto equivalente), pausa e one-shot; mostrar caso de ataque e caso de locomoção com assets próprios quando disponíveis. Não alterar gameplay/regras; corrigir interface visual do Lab **somente** se existir task/limite claro e não invadir relógio Sol. A aprovação estética depende do usuário.

**Cinco gates:** (1) inventário rastreável: achados → princípio autoral → sistema do NARULEM; (2) testes reprodutíveis do relógio e seleção de frame em cenários normal/lento; (3) inspeção visual original de ao menos um caso de locomoção e um de ataque, ou bloqueio explícito sem pontuação; (4) plano priorizado de produção e responsabilidades Sol/Codex, contratos e não regressão; (5) relatório final de aceitação com evidências, lacunas não resolvidas, tarefas remanescentes e **placar justificado**, sem declarar 100% quando gate aberto.

**Entregáveis:** `docs/research/NARULEM_ANIMATION_VALIDATION24_FINAL_REPORT.md`, matriz, links de evidência e recomendações de próxima implementação **original**. Só considerar a campanha `100% dos seis marcos concluída` se 30/30 critérios de entrega estiverem comprovados.

---

## Acompanhamento vivo

| Meta | Gates PASS de 5 | Evidência | Estado |
|---|---:|---|---|
| Baseline de conhecimento útil (estimativa anterior) | — | Estudos 02–18 e documentação existente | 40% estimados, não auditados |
| 19 / 50% | 5 | [Relatório, cinco gates e evidências](DEAD_CELLS_HASHLINK19_ATTACK_INPUT_REPORT.md) | CONCLUÍDA no recorte estático condicional; arquivada |
| 20 / 60% | 5 | [Relatório, fases/impacto, timeline e testes propostos](DEAD_CELLS_HASHLINK20_COMBAT_PHASES_REPORT.md) | CONCLUÍDA no recorte estático condicional; arquivada |
| 21 / 70% | 5 | [Relatório, solo/ar/esquiva, diagramas e QA proposto](DEAD_CELLS_HASHLINK21_LOCOMOTION_REPORT.md) | CONCLUÍDA no recorte estático condicional; arquivada |
| 22 / 80% | 5 | [Relatório, comparação tipada, evidências e matriz original](DEAD_CELLS_HASHLINK22_WEAPON_CLIPS_REPORT.md) | CONCLUÍDA no recorte estático condicional; arquivada |
| 23 / meta90% | 2 | [Relatório parcial](NARULEM_ANIMATION_STUDY23_GAME_FEEL_REPORT.md) · [Fechamento sequencial autorizado](../../tasks/CODEX_CURRENT_TASK.md) | ACTIVE — G2/G3/G4 aguardam evidências, 84% atual |
| 24 / 100% | 0 | [PROMPT 6](#prompt-6--animation-validation-24-transformar-conhecimento-em-narulem-verificável-alvo-90--100) · [Transição autorizada após 23](../../tasks/CODEX_CURRENT_TASK.md) | AUTORIZADA EM SEQUÊNCIA — NÃO INICIADA; 0 PASS |


**Autorização sequencial de 26/10/2026 (~16h10 BRT):** o usuário relatou consumo integral dos ~20% restantes sem fechamento publicado e solicitou continuar a Study23 **e em seguida** iniciar a Validation24 na mesma solicitação ao Codex. Verificação remota nesta ativação: não há novo commit de resultado da Study23 após a última retomada; **84% continua o último valor comprovado**. O Codex deve recuperar eventuais achados ainda locais, publicar/arquivar o fechamento da 23 (PASS ou parcial com lacunas) e só então atualizar a lane para Validation24 ACTIVE. Não exigir 90% como condição de iniciar a 24, mas **não dar pontos** pelos gates abertos: máximo justificável = 84% + 2 pontos por cada um dos 3 gates pendentes da 23 que passar + 2 pontos por cada um dos 5 gates da 24 que passar. **100% só com 30/30 gates comprovados**. Sem automação, execução de terceiros, aprovação estética ou trabalho de gameplay não autorizado.

**Placar verificado após entrega parcial Study23:84% operacional =40% de baseline estimado +22×2 pontos dos gates19–23. Retomada para G2/G3/G4 autorizada em 26/10/2026 com cota remanescente informada em ~20% da janela; AINDA NÃO há novos gates PASS.** Os20gates de19–22 permanecem PASS. Study23 acrescenta somente2gates: (1) princípios/fontes verificadas e (5) brief original priorizado/QA. Nenhuma pontuação por playback, comparação visual ou aplicação do checklist que não ocorreu. **90% permanece meta, não resultado.**

| Study23 | Estado | Pontos | Condição |
|---|---|---:|---|
| G1 princípios/fontes | PASS |2|Cinco fontes lidas; diagrama público observado; matriz operacional |
| G2 corrida/parada/transição | BLOCKED |0|Metadados v3/v4/stop v2 lidos; pixels/1×/0,5×/stepping inacessíveis |
| G3 rápido/pesado | BLOCKED |0|Adaga/espadão originais identificados; comparação visual não realizada |
| G4 sem VFX | INCONCLUSIVO |0|Checklist definido, aplicação NÃO TESTADA |
| G5 brief/QA | PASS |2|Três diagnósticos documentais, hipóteses e prioridades/aceitação/owners; implementação futura condicionada à inspeção |

Certeza: conteúdo dos documentos/metadados e cálculos sobre juntas projetadas **confirmados**. Qualidade visual, fluidez, peso percebido, clearance, playback e compatibilidade de transição **não testados**. Receitas e relatórios históricos não substituem imagens observadas. Nenhum pixel NARULEM inspecionado nesta sessão. `ART_run_stop_v2` existe como candidato; o bloqueio é de acesso, não ausência universal de stop.

[Prompt integral arquivado](../../tasks/archive/2026-10-26-codex-animation-study23-game-feel.md). Somente seis documentos; assets,animações,catálogo,gameplay e contratos preservados. **Codex IDLE; eventual complemento deve retomar os gates2/3/4 da Study23 com autorização. Validation24 continua0, PLANNED; não iniciar automaticamente. Nenhuma automação criada.**

**Cálculo do placar operacional:** `40 + 2 × (total de gates PASS das missões 19–24)`. Em separado registrar graus de confiança técnica e todas as lacunas; não somar promessas, conclusões não verificadas ou relatórios por quantidade. Esta conta mensura **completude dos objetivos de aprendizagem definidos agora**, não fração matemática do motor de Dead Cells compreendida.

**Regra de promoção:** quando a missão ativa encerrar/for arquivada, o usuário poderá autorizar a próxima explicitamente. Preservar o estado das outras lanes e não marcar múltiplas missões como ACTIVE. Se uma pergunta ficar inconclusiva, concentrar complemento na mesma missão até obter evidência ou documentar bloqueio insuperável, sem deslocar percentual por conveniência.
