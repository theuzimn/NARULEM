# CODEX / SCENERY FOREST01 — cenário vivo, raízes no solo e paridade visual de montanhas

Data: **2026-10-20**
Status: **AUTORIZADA PELO USUÁRIO — AGUARDANDO DISPARO MANUAL NO CODEX**
Owner: **CODEX**
Lane: **AMBIENTE 2D / PIXEL ART / INTEGRAÇÃO VISUAL E QA**
Prioridade: **ALTA**. Missão única e delimitada, não é continuação de HashLink nem Animation Lab QA01.

## Problema e objetivo visual

O usuário percebe a floresta quase vazia — árvores parecendo **flutuar**, pouco conteúdo ao fundo e ligação fraca com o chão. Também observou **montanhas menores no gráfico Baixo e maiores no Alto**, o que é indesejado: qualidade deve alterar custo visual (resolução, iluminação, partículas, detalhe), **NÃO escala, geometria, posição ou composição do cenário**.

A Sol já corrigiu parte desse comportamento no **PR #5**, mesclado na `main` como `58d7ac4578dd47a132d2b7f024349263a46bcd3e`, com **30/30 testes, typecheck, lint e build aprovados**. Essa correção preserva parallax/foreground e camadas de fundo entre presets. **Não reimplementar.** Ainda falta comprovação visual lado a lado em jogo.

## Fonte da verdade e preparação

1. Antes de editar, sincronize **`theuzimn/NARULEM`, branch `main`**, e confirme que o PR #5 já está presente. Leia, em ordem: `AGENTS.md`, `docs/AI_CONTEXT.md` (apenas partes relevantes), `docs/PROJECT_STATE.md` (seções superiores), `docs/DECISIONS.md` (fronteiras), `docs/CHAT_LANES.md`, `docs/CONCURRENCY_AND_SYNC.md`, `tasks/SOL_CURRENT_TASK.md` e esta tarefa.
2. Confirme que Sol/Jules estão IDLE e que não há mudança concorrente nos arquivos de cenário. Trabalhe em **branch própria** `codex/scenery-forest01` a partir da `main` atual. Publicar PR para revisão estética, **NÃO mesclar na main automaticamente**.
3. Examine somente o necessário: `client/src/game/landscape.ts` (funções `sky`, `terrain`, `scenery`, `forest`, `update`), `client/src/game/art.ts`, `scripts/art/environment.ts`, `scripts/generate-assets.ts`, `client/src/settings.ts`, `client/src/game/graphics-budget.ts` e os testes gráficos pertinentes. O pipeline atual gera PNGs originais e determinísticos de `scripts/art/environment.ts`.
4. As folhas de sprites geradas na conversa anterior são **referências conceituais de vegetação, raízes, pedras e camadas florestais**; **não estão publicadas no GitHub**, portanto não assuma acesso, não afirme que foram importadas e não dependa de um anexo inexistente. Produza **novos sprites originais** dentro do pipeline editável do NARULEM, sem copiar assets externos.

## FASE A — composição / diagnóstico reprodutível (antes de editar visual)

Com a região `forest`, personagem/parâmetros/câmera/viewport idênticos, registre capturas do **mesmo local em Baixo e Alto**, preferencialmente 1360×768 ou 1440×900 e uma amostra mobile 390×844. Compare geometricamente a linha de montanhas, posições das árvores e borda do chão (não confundir brilho, contraste ou resolução com deslocamento geométrico). Registre presets, viewport, worldX, worldY, zoom da câmera e scroll X/Y. Se não puder manter esses fatores iguais, **marque comparação inconclusiva**. Nenhum ajuste de câmera, Zoom ou renderScale de gameplay nesta missão.

Se o tamanho/posição das montanhas **ainda divergir** apesar da correção do Sol, produza evidência (capturas + métricas) e registre **BLOCKER PARA SOL**. **Não refaça câmera/mapeamento de input e não mexa em `WorldScene.ts` para mascarar o erro.** Continue apenas os elementos florestais, se independentes.

## FASE B — microentrega de arte original (somente floresta)

Criar **3 ou 4 novos tipos reutilizáveis** de pixel art com alpha verdadeiro usando `scripts/art/environment.ts` + pipeline existente. Priorizar:
- **raízes/sombra de base** que façam troncos existentes tocar a terra (sem mover colisões ou árvore para alterar gameplay);
- **faixas baixas de vegetação** (mato, samambaia ou tufos) para quebrar o vazio na linha do chão;
- **pedras cobertas por musgo / folhagem rasteira** para variar silhuetas sem excesso de repetição;
- **fragmentos discretos de terreno/serrapilheira**, apenas se couber no escopo.

Requisitos: estilização pixel-art **coerente com os sprites existentes** (paleta e pixel grid), transparência correta, sem halos/fundo preto, sem esticar/interpolar sprites, bom contraste com jogador, sem tapar NPCs, portais, UI, hitboxes ou objetos interativos. Evitar excesso de elementos idênticos; distribuição **determinística** com semente existente e diferentes tamanhos/offsets. Fixar base visual perto de `y=540–544` (checar `terrain`/`tree` antes de atribuir). Priorizar 1/2 plano e camada média que criem profundidade **sem mudar as montanhas ou sua geometria**.

Integrar os novos keys ao `preloadTextures` em `client/src/game/art.ts` e adicionar o uso **exclusivamente em `Landscape.forest()` / auxiliares visuais necessários**. Produzir os PNGs de runtime com `npm run assets`; **não versionar reexportações não relacionadas** se o gerador reescrever outros PNGs. Entregar as receitas editáveis + PNGs correspondentes + uma ficha curta sobre tamanho e ancoragem. Se o pipeline demandar mudanças amplas, reduzir para 2–3 sprites, não expandir o escopo.

## FASE C — revisão visual e critérios de parada

- Validar **floresta antes/depois** em desktop e viewport mobile. Troncos principais devem parecer tocar a terra, sem flutuação perceptível; elementos devem preencher lacunas sem parecer ruído visual ou obstáculos de gameplay.
- Validar **Baixo e Alto** com mesmo enquadramento: montanhas, horizonte, linha do chão, árvores e plataformas preservam **geometria e posição**, aceitando apenas diferenças esperadas de resolução/efeitos. Usar comparação normalizada ou coordenadas mundiais, não comparação crua de PNGs com resolução diferente. Se inconclusivo, registrar.
- Executar `npm run typecheck`, `npm run lint`, `npx vitest run tests/graphics-scenery-composition.test.ts` e `npm run build` com Node >=24. Para CI visual automatizado, aproveitar fixture já existente se for seguro e barato; **não abrir escopo para criar infraestrutura de teste inteira**.
- Não alterar combate, servidor, multiplayer, saves, `shared/`, input, câmera do WorldScene, personagem Foundation02 (continua **reprovado**), armas/Proxy05c, iluminação normal de outras regiões, nem HashLink. Não introduzir dependências novas.
- Limite: **até 60 minutos, single-agent**, sem subagentes, sem tentativas de pesquisa de código de terceiros. **Máximo de 4 sprites/keys novos**, só a região `forest`. Não iniciar outra região nem mais uma missão quando terminar.
- Publicar **branch + PR sem merge**, código fonte, **somente PNGs novos necessários** e evidência de antes/depois. Relatório `docs/SCENERY_FOREST01_REPORT.md` deve listar resultados realmente executados, capturas, dimensões, keys, impactos de performance observados (sem inventar FPS), conclusão sobre montanhas, exceções e aprovação visual **PENDENTE DO USUÁRIO**.
- Arquivar esta missão em `tasks/archive/2026-10-20-codex-scenery-forest01.md`, deixar `tasks/CODEX_CURRENT_TASK.md` em **IDLE** após publicação verificada e adicionar resumo objetivo ao `docs/PROJECT_STATE.md` **somente se não conflitar com alteração alheia**. Conferir blobs/commit remotos.
- Não repetir encerramento bloqueado de servidor temporário por métodos alternativos nem remover caches/dados fora do checkout. Respeitar qualquer `BLOCKED BY POLICY` e informar processos que não puder encerrar.

## Resultado esperado

**Uma floresta demonstravelmente menos vazia e com árvores assentadas no chão**, com **3–4 recursos originais reutilizáveis** e um diagnóstico visual honesto da equivalência Baixo/Alto das montanhas. O PR precisa de revisão/aprovação estética do usuário antes de ser integrado. Pare ao concluir ou registrar um bloqueio real.

## Encerramento — 20/10/2026

Execução visual encerrada; revisão estética PENDENTE. PR #6 em draft, sem merge: https://github.com/theuzimn/NARULEM/pull/6 . Entrega `802a9b2eb4d576439b0438ff2c8cfb18e4b6f19a` enviada e confirmada no remoto; blobs de quatro PNGs, relatório e prévia confrontados com Git local.

Quatro recursos originais, 49 instâncias em forest e oito capturas antes/depois. Typecheck/build, 5/5 testes e lint do escopo passaram. Lint global local permanece afetado pelo script antigo ignorado de estudo de vídeo. BLOCKER PARA SOL: paridade de posição das montanhas Baixo/Alto ainda falha no Canvas desktop; não alterada câmera/gameplay. Relatório: ../../docs/SCENERY_FOREST01_REPORT.md .

Codex retorna a IDLE nesta branch. Main não foi modificada por esta entrega e conservará a task anterior até revisão/merge. Não reexecutar esta missão pela aparência do arquivo em main enquanto o PR estiver aberto. Não iniciar outra missão automaticamente.
