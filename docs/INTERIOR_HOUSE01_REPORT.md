# INTERIOR HOUSE01 — Casa do Vale

20/10/2026 · CODEX · **APROVAÇÃO VISUAL PENDENTE**.

Protótipo visual original, independente do mundo do jogo. Branch exclusiva `codex/interior-house01`, criada de `main` em `a4e40d5fc79c647768e04ef93fe425b0339ef2d8`. Sol/Jules estavam IDLE nas lanes consultadas. Execução single-agent; não é continuação de Forest01.

Publicado no [PR #7](https://github.com/theuzimn/NARULEM/pull/7), **draft e sem merge**. Checkpoint de arte `f7e7d11c668b7a42022d69c4c5e33e4fa0a0e4c0` verificado com `ls-remote`; API do GitHub retornou os mesmos blobs do Git local para os oito PNGs, HTML/JS da página, gerador, relatório inicial e captura desktop (13 arquivos).

## Prévia e resultado

Sala rústica em corte frontal: vigas aparentes, parede de reboco, janela com cortinas, piso contínuo de tábuas, porta, mesa com cerâmica/linho, cadeira, cama, armário, lanternas, tapete, livros, quadro botânico e ervas secando. Os pequenos elementos decorativos estão incorporados ao cenário ou à mesa, mantendo **oito tipos de sprite**.

![Interior final desktop](../test-results/interior-house01/desktop-interior-high.png)

O proxy é um marcador humano genérico de escala, original e separado da Foundation02. Caminha na faixa frontal livre do piso. `A/D` ou setas movem; `E` perto da porta mostra sua abertura e alterna para uma fachada demonstrativa. `E` novamente retorna à mesma sala. Há botões para ponteiro/toque, reinício da demonstração e inspeção individual dos objetos sobre fundo quadriculado.

**Não há entrada real em casas do NARULEM:** sem ligação com mapas, colisões de gameplay, instâncias, servidor do jogo, multiplayer, inventário, persistência ou saves. A transição é somente uma troca de quadro/localização dentro desta página. O movimento limitado do proxy e a proximidade da porta são controles de apresentação, não um novo sistema de física.

Prévia local conferida com HTTP 200:
`http://127.0.0.1:5173/art-review/interior-house01/index.html`.
Essa URL depende do Vite local já existente. Foi solicitada a abertura no painel do Codex; não é hospedagem pública permanente. Instruções reproduzíveis em [README do protótipo](../client/public/art-review/interior-house01/README.md). Para outro checkout, servir pelo Vite em uma porta disponível, sem iniciar o servidor do jogo.

## Assets e fontes originais

Gerador restrito: [`scripts/art/interior-house01.ts`](../scripts/art/interior-house01.ts). Reutiliza apenas `Pixels`/rasterização já existente. Não executa `npm run assets` nem reexporta sprites legados.

Página e sprites em [`client/public/art-review/interior-house01/`](../client/public/art-review/interior-house01/). `preview.js` monta e controla o protótipo; `index.html`/`style.css` compõem a página. [Manifesto](../client/public/art-review/interior-house01/assets/manifest.json) registra pivôs, número de quadros, bytes e SHA256 de cada PNG.

| Tipo | Quadro nativo | Quadros no PNG | Conteúdo |
|---|---:|---:|---|
| `room` | 480×272 | 2 | Sala/piso/parede/janela/decoração; fachada demonstrativa |
| `door` | 64×106 | 2 | Fechada e aberta |
| `table` | 110×72 | 1 | Madeira, cerâmica, pão e tecido |
| `chair` | 38×56 | 1 | Cadeira de madeira |
| `bed` | 106×68 | 1 | Cama, travesseiro e manta |
| `cupboard` | 78×100 | 1 | Armário de duas portas e gaveta |
| `lamp` | 34×50 | 1 | Lanterna, reutilizada duas vezes |
| `proxy` | 32×84 | 3 | Figura neutra: parada e duas poses demonstrativas de passo |

Oito PNGs, **12 quadros**, **19.098 bytes** de arquivo. Alpha binário 0/255, regiões opacas e transparentes, dimensões e hashes verificados. `imageSmoothingEnabled=false` e CSS `image-rendering:pixelated`; os quadros do atlas são recortados pelo gerador para evitar vazamento entre imagens. Fontes editáveis preservadas.

O piso ocupa Y=199–246 da sala. Móveis apoiam-se em planos locais desse piso: armário Y=205, mesa 217, cadeira 222, cama 231. Porta no X=72, base Y=224; proxy no plano frontal Y=238. A faixa junto à entrada fica sem móveis; interagir exige distância horizontal de até 28 unidades. O proxy não atravessa os móveis porque passa pelo plano frontal da ilustração, não por colisão simulada.

Não foram recebidas/importadas as folhas de PNG mencionadas em outros chats. Nenhum conteúdo de terceiros foi copiado; nenhuma dependência foi adicionada; `sprites de textura` não foi criada/editada.

## Geometria e revisão visual

Canvas nativo **480×272** em ambos os modos. Baixo/Alto são opções exclusivas da página: Alto acrescenta sobreposição discreta de luz e nove partículas; Baixo mantém os mesmos sprites e transformações. Não são os presets do runtime. Não há câmera ou parallax nesta prévia. Redução de movimento do sistema mantém os detalhes de luz estáticos.

No navegador, o teste observou as chamadas reais de `drawImage` e matrizes Canvas para os nove desenhos do interior (cenário, porta, seis instâncias de móveis/luz e proxy). Todos os argumentos, matrizes e o retângulo CSS do canvas foram **idênticos entre Baixo e Alto** em cada viewport:

| Viewport | Canvas CSS nos dois modos | Rolagem excedente |
|---|---|---|
| 1360×768 | X=178,17; Y=146,39; 735,64×416,86 | Sem overflow horizontal ou vertical |
| 390×844 | X=13; Y=157,38; 364×206,27 | Sem overflow horizontal ou vertical |

As capturas foram abertas para inspeção visual. A revisão ajustou a escala inicial pequena do proxy, eliminou pixels de piso fora do contorno da casa e compactou a página para manter os controles nos dois tamanhos. O chão é contínuo, os pés dos móveis encontram o piso e a porta tem espaço livre. O restante da região exterior é apenas contexto ilustrado da entrada.

| Captura | Baixo | Alto / fachada |
|---|---|---|
| Interior desktop | [PNG](../test-results/interior-house01/desktop-interior-low.png) | [PNG](../test-results/interior-house01/desktop-interior-high.png) |
| Interior mobile | [PNG](../test-results/interior-house01/mobile-interior-low.png) | [PNG](../test-results/interior-house01/mobile-interior-high.png) |
| Fachada | [Desktop](../test-results/interior-house01/desktop-exterior.png) | [Mobile](../test-results/interior-house01/mobile-exterior.png) |

Não existe captura “antes” de uma casa do jogo: este protótipo não existia em `main`. As seis imagens são a entrega final em seus modos/estados; não se apresenta comparação fictícia com assets anteriores.

## Validações realmente executadas

Node **24.19.0**, Windows, Chromium headless. Teste focalizado em [`tests/interior-house01.ts`](../tests/interior-house01.ts); [resultados e medições](../test-results/interior-house01/results.json).

| Comando | Resultado |
|---|---|
| `npx tsx scripts/art/interior-house01.ts` | PASS; somente oito PNGs e seu manifesto no diretório exclusivo |
| `npm run typecheck` | PASS; repetido pelo build |
| `npx eslint scripts/art/interior-house01.ts tests/interior-house01.ts --max-warnings 0` | PASS |
| `npx eslint --no-ignore client/public/art-review/interior-house01/preview.js --max-warnings 0` | PASS; inclui explicitamente o JS da página, normalmente ignorado pelo lint do repo |
| `npm run build` | PASS; aviso conhecido de bundle acima de 500 kB, sem mudança no bundle do jogo por esta página estática |
| `npx tsx tests/interior-house01.ts` | PASS final; seis capturas, paridade Baixo/Alto, hashes/alpha, controles e estado de erro |

O teste exerceu movimento, rejeição de E distante, reinício, saída/reentrada por teclado no desktop e toque no botão mobile, sete opções do inspetor, armazenamento local vazio e erro legível quando falta o PNG da porta. Zero erros JS/console nos carregamentos normais. O teste de asset ausente é falha deliberada separada. A primeira asserção de altura detectou overflow; o layout foi corrigido, sem enfraquecer a asserção.

Limites: mobile emulado, não aparelho físico; segurar a seta foi exercitado com eventos de ponteiro/mouse e o botão da porta com `tap`. Capturas usam `prefers-reduced-motion: reduce` para luz estável. Sem benchmark, promessa de FPS ou teste físico de GPU. Aprovação visual depende do usuário.

## Escopo preservado e operação

Nenhuma alteração em `landscape.ts`, `environment.ts`, `WorldScene.ts`, `graphics-budget.ts`, `settings.ts`, `shared/`, `server/`, armas ou assets/personagem do jogo. Foundation02 continua reprovada. O problema das montanhas continua com Sol; esta comparação não demonstra sua resolução.

O PR #6 e sua branch não receberam alterações: `codex/scenery-forest01` confirmado em `3eaf5e19e2caba4e46167fa4403e78aa724a6343`. Não copiar/cherry-pickar Forest01 para esta branch. As seis imagens locais não rastreadas da Foundation02 foram preservadas e excluídas da entrega.

O teste fecha seu próprio Vite e Chromium em `finally`, inclusive nas falhas. Nenhum servidor de jogo/banco/clone/download foi criado. O antigo servidor QA01 (PID 19528, portas 5173/61204) permanece intocado, conforme bloqueio anterior de encerramento; a prévia reutiliza sua rota estática. Não remover `dist/client` enquanto ele pode ser servido por esse processo. Sem alegar espaço liberado. Renders/capturas intermediários foram substituídos pelas evidências finais, sem pacotes duplicados.

**Entrega por PR draft, sem merge.** Arquivar a missão, retornar Codex a IDLE na branch e aguardar aprovação. Não iniciar House02, integração real, biomas, nova pesquisa ou correção da câmera.

[Missão arquivada](../tasks/archive/2026-10-20-codex-interior-house01.md); lane Codex **IDLE nesta branch**. Main permanece intacta por esta entrega e conservará o prompt anterior até revisão/merge; isso não autoriza duplicar a execução.
