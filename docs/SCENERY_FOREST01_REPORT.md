# SCENERY FOREST01 — revisão visual e diagnóstico

20/10/2026 · CODEX · branch `codex/scenery-forest01` · **APROVAÇÃO ESTÉTICA PENDENTE DO USUÁRIO**.

Base sincronizada: `24c2b07547387860874f14ed7df8a6697c10b22f`; inclui o PR #5 (`58d7ac4578dd47a132d2b7f024349263a46bcd3e`). Sol e Jules estavam IDLE. Entrega no [PR #6](https://github.com/theuzimn/NARULEM/pull/6), em draft, sem merge automático. Trabalho single-agent.

## Resultado visual

Quatro sprites originais dão continuidade entre tronco e terra, frondes entre arbustos, pedras baixas com musgo e folhas espalhadas. Uso exclusivo em `Landscape.forest()`, com 49 instâncias: 19 bases, 10 samambaias, 5 pedras e 15 manchas de serrapilheira. Mantidos os troncos, árvores de fundo, plataformas, interativos e cenário anterior. A semente dos detalhes é derivada da mesma região, em sequência separada para não alterar a distribuição existente.

As capturas foram abertas e inspecionadas: a faixa baixa está mais preenchida e as bases principais se espalham sobre a terra. Os detalhes ficam atrás dos atores; a aproximação dos portais e a silhueta do minério recebem folga. A amostra mobile mantém UI e personagem legíveis, sem overflow horizontal. Não é aprovação estética automática nem garantia de oclusão perfeita em todo ponto da região.

### Antes / depois — desktop, Alto, mesmo ponto

| Antes | Depois |
|---|---|
| ![Antes](../test-results/scenery-forest01/before-desktop-high.png) | ![Depois](../test-results/scenery-forest01/after-desktop-high.png) |

### Todas as capturas

| Viewport / preset | Antes | Depois |
|---|---|---|
| Desktop 1440×900 · Baixo | [PNG](../test-results/scenery-forest01/before-desktop-low.png) | [PNG](../test-results/scenery-forest01/after-desktop-low.png) |
| Desktop 1440×900 · Alto | [PNG](../test-results/scenery-forest01/before-desktop-high.png) | [PNG](../test-results/scenery-forest01/after-desktop-high.png) |
| Mobile 390×844 · Baixo | [PNG](../test-results/scenery-forest01/before-mobile-low.png) | [PNG](../test-results/scenery-forest01/after-mobile-low.png) |
| Mobile 390×844 · Alto | [PNG](../test-results/scenery-forest01/before-mobile-high.png) | [PNG](../test-results/scenery-forest01/after-mobile-high.png) |

Dados completos: [antes](../test-results/scenery-forest01/before.json), [depois](../test-results/scenery-forest01/after.json), [comparação](../test-results/scenery-forest01/comparison.json).

## BLOCKER PARA SOL — parallax ainda desloca montanhas entre presets

**A equivalência de posição Baixo/Alto está reprovada no Canvas desktop. A escala das montanhas é igual.** O PR #5 preserva as camadas, mas o deslocamento permanece antes e depois desta entrega. Não foi alterado `WorldScene.ts`, câmera, input, renderScale, política de presets ou combate.

Método: personagem parado em `forest`, **worldX=790, worldY=540**, céu limpo, viewport fixo, sem override de câmera. O zoom nativo acompanha a resolução do preset; zoom normalizado `zoom/renderScale=1` nos quatro casos. O hook de observação existe apenas na resposta de `main.ts` dentro da fixture Playwright; lê câmera, matriz, objetos e geometria, sem modificar estado. Não é adicionado ao produto.

| Viewport / preset | renderScale / zoom nativo | scrollX / scrollY | worldView x,y,w,h |
|---|---|---|---|
| 1440×900 · Baixo | 0,75 / 0,75 | 250 / −50 | 70, −162, 1440, 900 |
| 1440×900 · Alto | 1 / 1 | 70 / −162 | 70, −162, 1440, 900 |
| 390×844 · Baixo | 0,75 / 0,75 | 643 / 96 | 594, −9, 391, 844 |
| 390×844 · Alto | 1 / 1 | 595 / −9 | 595, −9, 390, 844 |

No desktop, o enquadramento mundial coincide exatamente. Foram projetados pontos fixos através da matriz real da câmera e do scroll factor de cada camada, normalizados por renderScale. Vetores de 100 unidades continuam com 100 px: **não há aumento da geometria**. Contudo, a translação do Baixo em relação ao Alto é:

| Camada / scroll factor | ΔX em px CSS | ΔY em px CSS |
|---|---:|---:|
| −25 / 0,12 | +158,40 | +99,73 |
| −24 / 0,22 | +140,40 | +88,53 |
| −23 / 0,32 | +122,40 | +77,33 |

A linha do chão permanece na mesma altura aproximada (Y=703,17 no Baixo e 702 no Alto), com diferença de rasterização de 1,17 px. Árvores com scroll factor 1 preservam posição mundial; as árvores distantes também apresentam o deslocamento de parallax. As imagens mostram a mesma crista deslocada, não apenas diferença de brilho. O Baixo também deixa uma margem de fundo visível à esquerda/no topo, ausente no Alto; registrar junto ao problema de enquadramento.

**Hipótese para o Sol, não correção aplicada:** interação entre zoom interno da câmera, seu ponto central e scroll factors abaixo de 1. O deslocamento cresce conforme `1 − scrollFactor`. Examinar projeção/parallax e fundo fixo sem alterar geometria ou posição de gameplay.

**Mobile: equivalência exata inconclusiva.** O arredondamento de 390×0,75 gera canvas de 293 px e worldView 1 unidade mais largo/deslocado. As imagens corroboram o deslocamento grande do fundo, mas não foram forçadas a coincidir. Projeções mobile no JSON usam a escala nominal, não corrigem o arredondamento CSS. O diagnóstico quantitativo principal usa o desktop, onde os fatores normalizados coincidem.

Comparação antes/depois por preset: assertions confirmaram igualdade exata dos parâmetros da câmera, comandos das montanhas, posições/escalas de todas as árvores existentes e ponto projetado do chão. A nova arte não introduziu esse problema.

## Recursos editáveis

Receitas: [`scripts/art/environment.ts`](../scripts/art/environment.ts). Preload: [`art.ts`](../client/src/game/art.ts). Uso: [`Landscape.forest()`](../client/src/game/landscape.ts). Export: `npm run assets`; sem dependências novas, referências externas ou importação de anexos ausentes.

| Key / PNG em `client/public/assets/environment/` | Dimensões | Pivô | Base Y / profundidade | Escala uniforme |
|---|---:|---|---|---|
| `forest-roots` | 128×44 | centro inferior | 544 / 5 | 1; 1,5 nos dois troncos de primeiro plano |
| `forest-ferns` | 96×58 | centro inferior | 542 / 3 | 0,75 ou 1 |
| `forest-moss-stone` | 78×40 | centro inferior | 543 / 6 | 0,75 ou 1 |
| `forest-litter` | 112×16 | centro inferior | 544 / 5 | 1 |

Raster inteiro, palette verde/terra compatível com os recursos existentes, alpha binário 0/255 confirmado em todos os pixels, sem fundo opaco/halos. Escala preserva proporções com nearest-neighbor do renderer existente; espelhamento alternado e offsets determinísticos reduzem repetição. O solo começa em Y=540; os últimos 2–4 pixels fazem a junção com a borda. Nenhum PNG legado mudou; a regravação sem diferença de conteúdo de `manifest.json` foi descartada.

## Validações executadas e limitações

Ambiente Node **24.19.0**, Windows, Chromium headless com **Canvas**, áudio desligado. Fixture [`tests/scenery-forest01.ts`](../tests/scenery-forest01.ts) reaproveita o padrão de servidor/Vite da QA01, SQLite `:memory:`, porta loopback disponível e fechamento em `finally`. Somente no mundo de teste: teleport ao ponto fixo, invulnerabilidade, inimigos imóveis e clima claro. Não é playtest humano de combate.

| Comando / verificação | Resultado |
|---|---|
| `npm run assets` | PASS; quatro novos PNGs |
| `npm run typecheck` | PASS |
| `npx vitest run tests/graphics-scenery-composition.test.ts` | PASS, 5/5 |
| `npm run lint` | **FAIL de ambiente já conhecido**: quatro `no-undef document` no arquivo antigo ignorado `test-results/motion-reference-2026-10-16/study-video.mjs`, linhas 13, 14 e 20. Fora desta missão; não editado/apagado |
| `npx eslint client/src/game/art.ts client/src/game/landscape.ts scripts/art/environment.ts tests/scenery-forest01.ts --max-warnings 0` | PASS |
| `npm run build` | PASS; aviso preexistente de bundle acima de 500 kB |
| `npx tsx tests/scenery-forest01.ts before` | PASS, quatro capturas anteriores à edição visual |
| `npx tsx tests/scenery-forest01.ts after` | PASS, quatro capturas finais, dimensões/alpha e zero erros JS/console no navegador |
| Comparação estrutural de `before.json` e `after.json` | PASS para preservação antes/depois; **não** aprova paridade entre presets |

Um `ECONNRESET` foi emitido pelo proxy Vite ao fechar o contexto desktop da captura final; sessão mobile completou e todos os serviços criados pela fixture encerraram normalmente. Não foi erro JS durante a revisão.

Performance observada, **amostra pontual, não benchmark**: objetos 142→191 (+49); quatro PNGs somam **5.691 bytes**, texels RGBA somam **64.448 bytes (~0,061 MiB)**. Amostras de telemetria antes→depois: desktop Baixo 60→60 FPS, desktop Alto 48→48, mobile emulado Baixo/Alto 60→60. Uma captura intermediária concorreu com o build e foi substituída após o ajuste visual; não é usada para inferir custo. Os detalhes usam culling e animação já existentes. Nenhuma alegação sobre GPU ou celular físico; WebGL não foi inspecionado nesta missão.

Não houve alteração de gameplay, servidor, `shared/`, saves, personagem, armas, outras regiões ou pesquisa HashLink. As seis imagens locais não versionadas da Foundation02 foram preservadas e excluídas da entrega. Foundation02 continua reprovada.

O servidor antigo da QA01 cujo encerramento estava **BLOCKED BY POLICY** não foi tocado, nem caches externos ou temporários previamente bloqueados. Consulta somente de leitura confirmou PID 19528 nas portas loopback 5173/61204. `dist/client` foi mantido porque é a pasta estática padrão desse servidor ainda ativo; não apagar sua base por um caminho alternativo ao encerramento bloqueado. Os servidores das fixtures desta missão fecharam pelo próprio `finally`. Nenhum clone, pacote ou download novo. As capturas finais são evidência de revisão, preservadas e versionadas; não se alega limpeza nem espaço liberado.

Publicação verificada: commit de arte `802a9b2eb4d576439b0438ff2c8cfb18e4b6f19a` correspondeu a `refs/heads/codex/scenery-forest01`. A API do GitHub retornou os mesmos SHAs de blob do Git local para os quatro sprites, relatório inicial e captura desktop final. [Missão arquivada](../tasks/archive/2026-10-20-codex-scenery-forest01.md), lane Codex IDLE nesta branch. Main não recebeu merge e seu prompt anterior não deve disparar uma segunda execução enquanto o PR estiver aberto.

**Condição de saída:** revisão estética pendente; bloqueio de paridade encaminhado ao Sol por este registro. Arquivar a missão, retornar Codex a IDLE e aguardar o usuário. Não mesclar automaticamente e não iniciar outra região ou tarefa.
