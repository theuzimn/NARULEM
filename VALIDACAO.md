# Validação — NARULEM Beta 0.4

## Espadão piloto Weapon Proxy 03 — 13/10/2026

PASS: fonte Blender reaberta e 184 quadros avaliados; cinco actions do espadão alteradas, geometria/rig/câmera/bindings preservados e hashes das outras oito fontes idênticos à base `10385b9`. Grips com erro máximo 0,226 mm; comprimentos e apoio traseiro preservados. Pixelização/paleta/alpha/enquadramento, cinco atlas e pranchas inspecionados. Player Chromium offline percorreu 184 quadros e verificou controles, tempo real/fase, 1×/0,5×, retenção de pose final e viewport 390 px, sem erros JS. Relatórios reproduzíveis em `client/public/art-review/weapon-proxy03/`; processo/limites em `docs/WEAPON_PROXY_03_REVIEW.md`. Aprovação estética pendente; nenhuma alteração/teste de gameplay nesta missão.

## Corrida atlética v4 — 12/10/2026

Fonte Blender reaberta:30ossos,curvas,pesos,juntas,comprimentos de pernas,fechamento e enquadramento PASS sem erros/avisos. Pack16quadros/32cores/alpha binário PASS. Todas as16poses inspecionadas; julgamento estético pendente. Prévia offline Chromium conferiu16quadros,pausa/restart/passo/scrub/0,5×/espelho/juntas,sem erros JS; screenshot inspecionada. Build passou, com aviso conhecido de bundle grande. Evidências: `test-results/art-motion-v4/`. Nenhuma bateria histórica repetida ou save real usado.

## Estudo de referência — 12/10/2026

Revisão de 13 trechos amostrados (356 capturas) e notas com timestamps, além de panorama de seleção com 196 capturas. Nove PNGs estáticos preservados e hashes reconferidos (sete únicos). A ausência atual do MP4 limita novas extrações e timing fino; não foi alegada revisão de todos os quadros do vídeo.

Leitor offline em `../../work/dead-cells-study/index.html` validado em Chromium/Playwright por `file://`, sem servidor: 13 episódios com notas, 593 imagens decodificadas (552 capturas + 41 pranchas), controles de passo/slider/play a 0,5×, ampliação 2×, desktop e viewport 390 px sem overflow. Capturas inspecionadas; nenhuma medição de hardware físico. Evidência: `viewer-validation.json` e `evidence-manifest.json` junto ao HTML. Atalho local: `VER_ESTUDO_REFERENCIAS.cmd`.

O catálogo teve apenas atualização de direção/continuidade: as 247 entradas ficaram idênticas, com 234 PLANNED e 13 POLISH. Sincronizador confere fonte/cópia pública/Bible; a receita do documento foi corrigida para não continuar indicando a v2 recusada como alvo. Sem novos renders/atlas, mudanças de gameplay ou testes com saves; a campanha histórica abaixo não foi repetida.

## Animation Bible / corrida heroica v3 — 05/10/2026

Fonte v3 reaberta no Blender: 30 ossos, pesos, curvas, comprimentos das pernas, juntas projetadas, fechamento do ciclo e enquadramento passaram sem erros/avisos. Export validado com 16 quadros, 32 cores, alpha binário e GIFs 1×/0,5×. As 16 poses foram inspecionadas; julgamento estético permanece pendente. A corrida v2 foi recusada pelo usuário e preservada como referência.

`npm run test:motion-v2` passou usando SQLite `:memory:`: destaque v3, todos os quadros/velocidades, retry de catálogo/atlas, seleção durante carga, 14 filtros, entradas PLANNED sem sprite, one-shot, três referências Foundation, modo Beta, isolamento do jogador, galerias offline (9 clips v2 + 1 v3) e página HTTP v3. Sem erros JavaScript. Build/typecheck e lint passaram; permanece o aviso conhecido de bundle grande (1,46MB,418kB gzip). Evidências: `test-results/motion-v2-lab/browser-results.json` e `test-results/art-motion-v3/`.

O primeiro teste HTTP expôs que a URL da pasta retorna o jogo pelo fallback do Vite; corrigido para `/art-review/motion-v3/index.html` e repetição passou. Não elevar timeouts para contornar esse erro. A fonte do catálogo/Bible foi conferida com `sync_animation_catalog.py --check`. Não houve repetição da campanha histórica ou uso do save real.

## Adição ART 01 — 05/10/2026

Blender 5.2.2 LTS foi encontrado e executado. Fonte `.blend` reaberta, pesos válidos, 24 ossos, três actions com fechamento idêntico das malhas e 48 renders reais. Atlas separado validado (1024×240, 32 cores, alpha binário, 16 quadros distintos por faixa), juntas e GIFs conferidos. Build/typecheck/lint e `npm run test:art01` passaram. O teste do Lab usa SQLite em memória, verifica carregamento/falha/retry, controles, comparação, modo Beta e isolamento do jogador real. Nenhuma bateria histórica repetida.

Evidências em `test-results/art-foundation01/` e `test-results/foundation01/`; [relatório completo](docs/CHARACTER_FOUNDATION_01.md). Validação técnica não constitui aprovação estética nem teste de hardware físico. Resultados abaixo são o histórico preservado da Beta 0.4.

Windows, Node.js 24.19, Chromium/Playwright, 3–4 de outubro de 2026. Saves reais preservados. Testes de simulação usam banco em memória ou temporário. O histórico da Beta 0.3 está em `docs/VALIDACAO-BETA-0.3.md`.

## Resultados executados

| Comando | Resultado e escopo |
|---|---|
| `npm run assets` + `assets:review` | PNGs, normais, manifesto, poses e tiras reproduzidos |
| `npm run build` | TypeScript estrito, Vite e servidor Node compilados |
| `npm run lint` | Sem erros ou avisos |
| `npm test` | 80 testes em nove arquivos passaram |
| `npm run test:multiplayer` | Oito sessões, capacidade, autoridade, arsenal, boss, quests e SQLite reaberto |
| `npm run test:production` | Build HTTP/WS/health e DEV recusado em produção |
| `npm run test:browser` | Dez armas com mouse, janelas reais, dois clientes, chat, regiões e touch |
| `npm run test:beta3` | Elyra, AFK, clima, flor, elite com HP cheio, quest, reconexão e mapa touch |
| `npm run test:beta4` | Boot/menu, cinco categorias, perfis, frames, dez grips, preview independente e touch |
| `npm run test:recovery4` | Falha de asset, autenticação recusada, retry real e deadline de primeiro snapshot |
| `npm run test:audio` | Um AudioContext e sete osciladores; saída silenciada |
| `npm run test:webgl` | Mundo e Lab com Light2D/normal preview, SwiftShader; zero erros JavaScript |
| `npx tsx tests/beta4-light2d-fixture.ts` | Herói/pedra estáticos respondem à luz móvel em Light2D |
| `npm run test:benchmark4` | 17 casos, quatro perfis/cenários e limite de 30 FPS |
| `npm run test:performance` | Oito cenários de grupo, combate e touch emulado |

O bundle JavaScript tem cerca de 1,43 MB bruto / 411 kB gzip; Vite emite o aviso de tamanho, sem impedir a build. Uma execução unitária sofreu salto abrupto de tempo e expirou; a repetição integral passou em 3,53 s com as mesmas asserções e limites.

## Método e limites dos testes funcionais

As jornadas usam cliques, teclado e touch no navegador real. Fixtures de teste posicionam os atores, controlam clima ou imobilizam adversários, e podem repor stamina. Dano e recompensas continuam passando pelas regras do servidor. O teste das dez categorias observa o relógio dentro de `damageEnemy`, em vez de inferir a fase por um atraso do navegador.

A elite de Elyra começa com HP cheio e é derrotada por ataques de mouse aceitos pelo servidor. A conexão só libera HUD após welcome e snapshot com o jogador. A prévia do Animation Lab usa cópia visual; trocar arma ali não muda o equipamento no servidor. A produção bloqueia DEV mesmo com `NARULEM_DEV=1`.

Touch usa emulação 390×844 / 844×390, eventos de toque e alvos de pelo menos 44 px. Não houve aparelho físico. Web Audio foi observado via Chrome DevTools, com saída silenciada. Não houve audição física nem playtest humano em grupo.

## WebGL

O pipeline Light2D nativo passou com o mundo real e com uma fixture estática de herói/pedra. O renderer reportou ANGLE/Vulkan SwiftShader. A composição GPU padrão no ambiente foi muito lenta durante o carregamento; `--disable-gpu-compositing` manteve WebGL por software e fez a composição da página por CPU. Não é substituição dos normais por PNG iluminado: os pixels da fixture mudam com a posição da luz nativa. O teste não mede GPU física e sua amostra de 7 FPS não é meta de desempenho. Canvas permanece disponível com identificação explícita de que normais não estão ativas.

## Desempenho

Intel Core i5-3230M (quatro processadores lógicos), 12 GB RAM, Canvas por CPU, Chromium headless sem GPU/áudio. Aplicativos do usuário permaneceram abertos. A matriz usa 2,2 s de aquecimento e 16 leituras espaçadas 240 ms, viewport 1440×900, inimigos imobilizados. FPS conta atualizações de cena por segundo real. O contador de objetos não é draw call.

| Perfil | Cenário | FPS mín. / med. / máx. | Resolução | Texturas estimadas (MiB) |
|---|---|---|---|---|
| low | village | 53 / 60 / 60 | 75% | 128 |
| low | forest | 60 / 60 / 60 | 75% | 122.1 |
| low | elyra | 56 / 60 / 60 | 75% | 129.5 |
| low | arena | 60 / 60 / 60 | 75% | 128 |
| medium | village | 34 / 52 / 53 | 100% | 128 |
| medium | forest | 54 / 55 / 56 | 100% | 122.1 |
| medium | elyra | 51 / 52 / 53 | 100% | 129.5 |
| medium | arena | 53 / 54 / 55 | 100% | 128 |
| high | village | 38 / 44 / 46 | 100% | 128 |
| high | forest | 37 / 48 / 50 | 100% | 122.1 |
| high | elyra | 45 / 48 / 50 | 100% | 129.5 |
| high | arena | 49 / 50 / 50 | 100% | 128 |
| ultra | village | 35 / 36 / 36 | 125% | 128 |
| ultra | forest | 37 / 38 / 38 | 125% | 122.1 |
| ultra | elyra | 33 / 34 / 34 | 125% | 129.5 |
| ultra | arena | 31 / 36 / 36 | 125% | 128 |
| custom-low-cap30 | village | 30 / 30 / 30 | 75% | 128 |

A investigação de uma opção por vez apontou rotação das copas em Canvas como custo relevante. Copas agora usam offsets inteiros nesse renderer; WebGL mantém a rotação. A primeira matriz e a investigação foram preservadas em `test-results/beta4/performance-before-canvas-fix.json` e `canvas-profile.json`. Comparações entre execuções podem ser afetadas pela carga externa. Texturas são estimativa dos texels RGBA, não alocação completa do driver. Heap ~10 MiB exclui buffers de imagem/GPU. `drawCalls` permanece `null`.

O segundo ensaio usa 2,5 s de aquecimento, 30 amostras a cada 160 ms, preset Medium selecionado pela inicialização Canvas e combate ativo nos cenários indicados. Sete peers extras recebem snapshots por WebSocket sem renderizar. Telefone é emulado.

| Cenário | Viewport | FPS mín. / med. / máx. | Atores máx. |
|---|---|---|---|
| Vila, uma sessão, Canvas | 1440×900 | 42 / 44 / 45 | 1 |
| Vila, oito jogadores em snapshots | 1440×900 | 29 / 37 / 39 | 8 |
| Bosque, grupo de inimigos e combate | 1440×900 | 40 / 45 / 47 | 5 |
| Boss fase3, ataques e efeitos | 1440×900 | 43 / 44 / 45 | 2 |
| Elyra, chuva e combate | 1440×900 | 41 / 47 / 48 | 7 |
| Touch emulado, paisagem | 844×390 | 60 / 60 / 60 | 1 |
| Touch emulado, retrato | 390×844 | 49 / 59 / 60 | 1 |
| Elyra, chuva, touch paisagem | 844×390 | 55 / 60 / 60 | 7 |

## Revisão visual e produção

Pranchas de 41 faixas, dez famílias de arma, GIF, capturas do Lab, UI, mundo e touch foram inspecionados. A revisão corrigiu anatomia de braços/pescoço, morte, poses aéreas repetidas, sobreposição de prompts, enquadramento de armas e intensidade de luz. Evidência: `docs/MOTION_REVIEW.md` e `test-results/beta4/index.html`.

Blender não estava disponível. Os scripts de blockout, rig, actions e packing foram preparados e validados sintaticamente, mas não executados com Blender. O produto distribuído usa rasterização de rig 2D e normais 2.5D aproximados; nenhum render 3D final ou `.blend` concluído é alegado.

## Limites conhecidos

- GPU, telefone, audição e grupo humano físicos ainda não validados; sem ensaio prolongado de oito renderizadores.
- Mira vertical e poses laterais podem divergir. Empunhaduras ainda podem receber refinamento artístico por família.
- Todos os atlas ficam residentes; Low reduz rasterização/efeitos, não o carregamento completo das texturas.
- O mundo continua rodando nos menus e no laboratório. Credencial fica neste navegador e não tem recuperação.
- Feixes/sombras são efeitos 2D; normais não são bake físico. Dez regiões do atlas são planejamento.

Consulte `RELATORIO-BETA-0.4.md` para a entrega nos 35 pontos solicitados e as cinco prioridades seguintes.
