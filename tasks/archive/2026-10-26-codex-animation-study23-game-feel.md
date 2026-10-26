# Arquivo — Animation Study23: game feel e qualidade visual

**26/10/2026, BRT — ENTREGA PARCIAL COM BLOQUEIO VISUAL.**
G1/G5 PASS, G2/G3 BLOCKED, G4 INCONCLUSIVO. +4pontos:80→84% operacional; não90%.

[Relatório completo com fontes, métricas, bloqueios, três diagnósticos documentais, brief e QA](../../docs/research/NARULEM_ANIMATION_STUDY23_GAME_FEEL_REPORT.md) · [Placar](../../docs/research/ANIMATION_RESEARCH_40_TO_100_PLAN.md).

Nenhum pixel/clip NARULEM inspecionado. Catálogo,manifests,HTMLs e receitas lidos; cálculos de juntas2D feitos. V3/v4 têm16f/24FPS; stop v2 existe,20f/24FPS,POLISH; dois ataques originais adaga/espadão localizados. Isso não comprova fluidez,clearance ou sensação de peso. Diagrama público de spacing observado; vídeos externos não assistidos.

Conector GitHub falha em PNG UTF-8; Git terminal não autenticado e navegador interno sem sessãoGitHub privada. Checkout incompleto preservado. Nenhuma galeria/Blender/Lab ou teste visual executado. Sem HLB/DirectX, execução de DeadCells, alteração de código/assets/animações/catálogo/contratos, limpeza ou automação.

Seis documentos autorizados, publicação pela conexão GitHub e verificação de conteúdo/blobSHA/commit. Sol IDLE; Codex retorna a IDLE. **Complemento futuro autorizado deve retomar G2/G3/G4 da mesma Study23; não iniciar Validation24.**

## Prompt integral preservado

Texto exato recebido na base `10fd71b5d4040236eb608ca7a340eb9d9f153762`. O status ACTIVE abaixo é histórico, não reativação.

---

# CODEX — ACTIVE: Animation Study 23 | game feel e qualidade visual

**Ativada em:** 26/10/2026, BRT, por autorização explícita do usuário ("proxima").
**Status:** ACTIVE — AUTORIZADA, execução pelo Codex ainda não iniciada.
**Owner:** CODEX (lane VISUAL / ANIMATION / INTEGRATION).
**Base remota conferida:** `main` após HashLink 22, commit `fcc5bc4d3266b9a99a5e391cbbffee48e742b0a1`.
**Placar:** 80% operacional da campanha. **Meta de até 90%**, condicionada à comprovação de cinco gates. Não se trata de cobertura de Dead Cells nem aprovação das animações NARULEM.

## Objetivo principal — mudanças de foco

**NÃO continuar a engenharia reversa do HLB ou do DirectX.** O objetivo é estudar e diagnosticar os fatores observáveis que tornam as animações de ação fortes, claras e responsivas: antecipação, silhueta, linha de ação, apoio/contato, centro de massa, spacing, aceleração visual, overshoot/follow-through, pose hold, recuperação, transições, legibilidade pixel-art, câmera/VFX e feedback de impacto.

Responder **por que** os movimentos funcionam visualmente e quais ações originais o NARULEM deveria priorizar, mantendo separadas **observação**, **hipótese artística**, **prova do projeto** e **proposta não implementada**. A inspiração é por **princípios gerais**, não por copiar frames, poses, assets ou estilo específico de uma obra.

## Referências obrigatórias

1. Releia `AGENTS.md`, `docs/AI_CONTEXT.md`, `docs/PROJECT_STATE.md`, `docs/DECISIONS.md`, `docs/CHAT_LANES.md` e `docs/CONCURRENCY_AND_SYNC.md`. Conferir `tasks/SOL_CURRENT_TASK.md` e estado da main imediatamente antes de atuar.
2. Ler [plano da campanha](../docs/research/ANIMATION_RESEARCH_40_TO_100_PLAN.md) **PROMPT 5 — Animation Study 23** e os resultados **19–22** apenas onde ajudam a entender separação entre lógica, eventos visuais e grupos de animação; não repetir rastreamentos.
3. A direção artística canônica está em `docs/ANIMATION_PRODUCTION_STRATEGY.md`, `docs/ATHLETIC_RUN_REVIEW.md`, `docs/ART_PIPELINE.md` quando disponível, catálogos/manifests de animação, `client/public/art-review/motion-v4/index.html` e `docs/ANIMATION_LAB_TIMING_2026_10_19.md`. Verificar a presença real dos arquivos antes de assumir que a prévia ou o Blender funcionam. A corrida **ART_run_athletic_v4** é `POLISH`, sem aprovação estética: **não promover a APPROVED**.
4. A HashLink22 compara duas classes/estilos estáticos, não comprova clips prontos, frames visíveis ou qualidade runtime. Não inferir que uma matriz de pesquisa seja aprovação artística.

## Cinco gates verificáveis (2 pontos condicionais cada)

**Gate 1 — princípios e fontes (+2):** matriz de pelo menos seis princípios visuais relevantes, cada um com definição operacional, indicação do que medir/observar, exemplos de aplicação autorais e **fontes públicas rastreáveis** (idealmente documentação/talks de desenvolvedores ou literatura de animação). Referência externa citada como fonte, sem copiar imagens/frames ou afirmar medição não realizada.

**Gate 2 — corrida, parada e transição (+2):** diagnóstico original da corrida `ART_run_athletic_v4`, comparando com v3 ou outro material original disponível. Observar em 1×, 0,5× e, quando possível, frame stepping; avaliar apoio, centro de massa, transferência de peso, impulsão, balanço de braços, silhueta e possível parada/transição. Se a animação de stop não existir, registrar ausência e propor requisitos sem declarar inspeção realizada. Diferenciar inspeção real de análise apenas documental.

**Gate 3 — ataque rápido versus pesado (+2):** análise de **dois casos originais distintos** do NARULEM (se existirem clips apropriados), incluindo antecipação, poses fortes, release, active, impacto visual, recovery e diferenciação de massa/arma. Se um ou ambos os clips não existirem, inventariar precisamente essa limitação e documentar *briefs* autorais contrastantes, sem fingir que viu uma animação inexistente. Não marcar como inspeção comparativa de clips quando ela não ocorreu.

**Gate 4 — legibilidade sem VFX (+2):** checklist operacional de silhouette test, pose readability em resolução alvo, clareza de direção, arma e hit, controle de smear/motion blur, overlap de contornos, transição em velocidade normal e ausência de efeitos. Aplicar checklist **a material original realmente acessível** ou deixar o campo de avaliação como `NÃO TESTADO`. Evidência pode incluir capturas apenas do NARULEM, quando produzidas de fato.

**Gate 5 — brief de produção e QA (+2):** entregar plano original e priorizado por impacto/custo, com tabela de defeitos → intervenção sugerida → aceitação objetiva → etapa de pipeline → owner Sol/Codex → dependência/bloqueio. Respeitar decisão de pipeline híbrido: locomoção rig 3D + polimento; golpes importantes pose-to-pose/quadro a quadro com fases claras. Incluir três casos/candidatos originais no diagnóstico e descrever critérios de revisão do usuário; sem aprovação automática. Propor cenários 1×/0,5×, frame stepping, variação de frame pacing, em silêncio/sem VFX, resolução alvo e compatibilidade browser/mobile.

**Pontuação:** `PASS` apenas com evidência ligada a cada requisito; `INCONCLUSIVO` ou `BLOCKED` não pontuam. Cinco PASS = até +10 pontos, **80→90%**; não mudar placar pela quantidade de horas, páginas, referências ou pela existência de recomendações isoladas. Se a falta de assets impedir avaliação, registrar lacunas e ponto de retomada em vez de inflar a nota.

## Método, disponibilidade, segurança e eficiência

- **Foco em referências visuais públicas e nos materiais PRÓPRIOS do NARULEM.** Pode pesquisar fontes externas atualizadas e fazer inspeção visual/preview original quando o ambiente permitir, sem usar arquivos de Dead Cells como conteúdo de saída. Esta missão não autoriza executar, fazer engenharia reversa adicional nem extrair dados de Dead Cells.
- Inspecionar primeiro catálogo/manifests e fontes editáveis do próprio jogo. Identificar **três casos** úteis e reais antes de tentar produzir comparações; não varrer 248 clips nem gerar animações adicionais por iniciativa própria. Caso somente a corrida seja inspecionável, declarar diagnóstico documental/limitado dos outros.
- Estado operacional anterior: Git local/checkout incompleto desde reinstalação; Git HTTPS de terminal sem autenticação. **Não assumir local pronto nem iniciar restauração destrutiva/clones redundantes.** Revalidar acesso e usar conexão GitHub autorizada para ler/publicar, se disponível. Não baixar ou instalar dependências de forma especulativa.
- Autoriza **até quatro horas de pesquisa/revisão útil**, não meta obrigatória. Etapas: (a) inventário e fontes, (b) diagnóstico com referências, (c) brief e gates, (d) publicação verificada. Checkpoints proporcionais se necessário, preservando margem de cota de uso e de publicação.
- **Não criar agendamentos ou automações** (a tentativa anterior de renovação de cota falhou). Não declarar browser, Blender, jogo, comparações antes/depois ou testes executados sem evidência observada.
- **Só documentação e evidências próprias necessárias**: não mexer em animações, assets, clip tables, `.blend`, código de gameplay, WorldScene, `shared/`, servidor, contratos Sol, PR #6/#7, saves ou estado dos catálogos. Capturas locais de prévia original são permitidas se não alterarem conteúdo; persistir evidência necessária no GitHub antes de qualquer limpeza e respeitar arquivos únicos/temporários protegidos.
- Segurança/IP: não copiar personagens, frames, poses, skins, efeitos, músicas, código ou assets de referência. Preferir descrição autoral de princípios e links para fontes oficiais; nenhuma extração ou publicação de conteúdo protegido. Sem patches/DRM.
- Validação estética depende da decisão do usuário: nenhum clip é promovido a aprovado automaticamente, mesmo se passar testes técnicos. Contratos/alterações de mecânica/servidor continuam na lane Sol; necessidade registra `BLOCKER SOL`.

## Entregáveis e parada

1. `docs/research/NARULEM_ANIMATION_STUDY23_GAME_FEEL_REPORT.md`: matriz de princípios com fontes, diagnósticos de três casos do NARULEM (com proveniência de imagens/artefatos), quadro de confiabilidade, checklist sem VFX, briefs de ataque rápido/pesado, QA e prioridades de polimento.
2. Atualizar `docs/PROJECT_STATE.md`, `docs/research/ANIMATION_RESEARCH_40_TO_100_PLAN.md` (placar por gate) e `docs/research/DEAD_CELLS_STUDY_ROADMAP.md` (gate atual), apenas com fatos demonstrados. Arquivar **este prompt integral** e resultado em `tasks/archive/2026-10-26-codex-animation-study23-game-feel.md`; devolver `tasks/CODEX_CURRENT_TASK.md` a **IDLE** inclusive se parcial.
3. Prevê **seis documentos** sem modificação de código/assets. Validar conteúdo/blob SHA e commit `main` de cada um. Informar quais fontes públicas foram efetivamente consultadas, artefatos do próprio jogo inspecionados, se browser/Blender/preview funcionaram, testes realizados versus propostos e consumo de cota quando verificável.
4. **PARAR** com cinco gates comprovados ou fronteira/cota registrada. **Validation 24 permanece PLANNED e NÃO deve ser iniciada automaticamente.**
