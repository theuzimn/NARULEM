# NARULEM — Relatório de entrega Beta 0.4

4 de outubro de 2026. Evolução do projeto existente. Código, assets originais, build, evidências e documentação acompanham a entrega. Esta é uma beta jogável; a fundação Blender foi preparada, mas a produção executada usa um rig 2D procedural. GPU física, telefone físico e playtest humano em grupo permanecem pendentes.

## 1. Visão geral

A Beta 0.4 substitui a apresentação de entrada, amplia o personagem e sua animação, liga armas ao corpo, acrescenta ajustes gráficos reais e oferece um laboratório de revisão. Vale e Elyra, arsenal, quests, inventário, boss, cooperação e persistência continuam no mesmo projeto. Não houve reset dos saves reais.

## 2. Comparação Beta 0.3 → 0.4

| Área | Beta 0.3 | Beta 0.4 |
|---|---|---|
| Personagem | Fonte anterior, 40 faixas | Novo desenho articulado, 51 faixas, dez atlas de combate |
| Entrada | Formulário sobre o mundo | Boot por recursos reais, menu, Continuar e conexão por etapas |
| Produção | Prévia de pose | Animation Lab com frames, tempo, arma, guias, luz e cenários |
| Gráficos | Ajustes básicos de VFX/conforto | Quatro perfis, Custom/Auto e controles aplicados à cena |
| Ambiente | Clima e decoração | Vento compartilhado, grupos animados, culling, feixes e normais |
| Combate | Arsenal e fases autoritativas | Buffer curto e cancelamentos por fase; corpo/arma sincronizados |
| Conteúdo | Vale, Elyra e atlas | Preservado; foco na apresentação, sem expansão massiva |

## 3. Redesign do personagem

Novo humanoide lateral de 64×80: cabeça, pescoço, cintura, ombros, cotovelos, punhos, quadris, joelhos e botas separados. Casaco azul petróleo, lenço bege, cabelo castanho e acessórios formam uma identidade própria. Membros distantes e próximos têm ordem de desenho. Continua estilizado e precisa de refinamento artístico; não é anunciado como arte final de produção.

## 4. Disponibilidade do Blender

Blender não foi encontrado no PATH nem no diretório de instalação padrão desta máquina. Não foi instalado, não foi executado e nenhum `.blend` foi fabricado. Os scripts são uma fundação editável que ainda exige execução e validação em Blender.

## 5. Pipeline efetivamente usado

Poses de juntas em TypeScript → rasterização original em pixels → atlas de albedo → mapas normais aproximados 2.5D → Phaser. O atlas principal tem 512×4080, com oito colunas de 64×80. Dez atlas de combate têm 512×720. Normais conservam dimensões e alpha; a amostragem é por vizinho mais próximo. **Os sprites distribuídos não são renders 3D.** O fluxo Blender futuro está em `docs/CHARACTER_3D_TO_PIXEL.md`.

## 6. Fontes, modelo e rig

- `shared/animation-data.ts`: faixas, juntas, poses, guardas e encaixes.
- `scripts/art/hero.ts`, `weapons.ts`, `normals.ts`: fontes originais do corpo, armas e relevo aproximado.
- `scripts/generate-assets.ts` e `motion-review.ts`: exportação e tiras de revisão.
- `tools/character_pipeline/build_character.py`: blockout humanoide, armature, pesos rígidos, ações e câmera offline preparados para Blender 4.x.
- `pack_sheets.py`: redução/quantização de candidatos, sem sobrescrever os assets do jogo.
- `review_sheets.py` e `test-results/beta4/rig-poses.json`: pranchas, GIF e dados de pose reproduzíveis.

Os scripts Python passaram pela validação sintática. A execução do empacotador com renders Blender e a qualidade do rig 3D continuam pendentes.

## 7. Animações criadas e refinadas

São 51 faixas, incluindo dez guardas. Novas transições: startWalk, startRun, turn, apex, hardLand, hurtHeavy, knockback, consume, open, activate e idleShoulder. As demais foram refeitas no novo desenho. O corpo possui sete famílias de ataque: três cortes, estocada, golpe pesado, varredura e ataque duplo. A revisão visual cobre 41 faixas corporais e dez famílias de arma.

## 8. Locomoção

Preparação de caminhada/corrida, freada, virada, compressão do salto, subida, ápice, queda e dois pousos. A intensidade do pouso considera a velocidade vertical anterior. Roupa/cabelo recebem variações pequenas. A cadeia AFK alterna peso, olhar, ajuste, ombro e descanso, interrompida por ações. O movimento continua previsto no cliente e corrigido pelo servidor.

## 9. Combo de espada

As mãos e a inclinação da arma vêm da mesma pose que desloca quadril, tronco e pés. Cada ataque usa três poses de preparação, três de contato e duas de recuperação, mapeadas às durações reais. O buffer de até 140 ms aceita o próximo ataque perto do final da recuperação; custo só é aplicado quando ele começa. A janela ativa não pode ser cancelada livremente.

## 10. Outras famílias de arma

Espada curta, montante, katana, foice, martelo, lança, adagas, picareta e pá têm guardas e combinações de movimentos distintas. Lança usa estocada; martelo/picareta têm pancada; foice, varredura; adagas, duas lâminas e contato duplo. As 30 armas de catálogo e a espada inicial permanecem. Dano e alcance continuam nas definições do servidor.

## 11. Mãos e empunhaduras

A mão principal ancora no cabo. A segunda mão de armas longas/pesadas é resolvida ao longo do cabo com tolerância de arredondamento de até 1,5 px nos testes. Espelhamento é aplicado uma vez; dedos cobrem o cabo no ator. As trilhas amostram a ponta visível com histórico limitado. Poses laterais ainda não representam a mira vertical extrema do servidor; essa divergência está documentada.

## 12. Dash

Inclinação corporal, tecido/cabelo, transição de saída, pós-imagens e partículas por superfície. Cancelamentos respeitam as proporções de preparação/recuperação da arma e mantêm stamina/cooldowns autoritativos. O buffer é descartado quando dash ou outra interrupção o invalida.

## 13. Parry e perfect parry

Guardas e reações corporais, contato claro, flash configurável, hitstop e som. O servidor decide a defesa e o perfect; o cliente apresenta o evento. Cancelamento tardio para parry preserva o cooldown original do ataque. A regressão usa clique direito e verifica que a defesa aceita mantém HP.

## 14. Menu principal

Ilustração vetorial original do vale, título, atmosfera discreta, Jogar, Continuar, Configurações, Controles e Créditos. Continuar depende de nome e credencial disponíveis no navegador. Há navegação por teclado e retorno de foco. Sair da sessão volta ao menu sem apagar o personagem.

## 15. Carregamento

Progresso ponderado por assets, fontes e criação da cena, sem barra de espera inventada. Conexão diferencia socket, autenticação, sincronização e primeiro snapshot. O HUD só aparece com o personagem no mundo. Recusa, timeout de 18 s para primeiro snapshot e falha de recurso têm recuperação; carga sem progresso oferece reload ou Canvas.

## 16. Configurações

Cinco categorias: gráficos, áudio, controles, jogabilidade e acessibilidade. Resolução, FPS, partículas, VFX, clima, fundo, sombras, feixes, luz, normais, animação ambiental, folhagem, parallax, primeiro plano, água e ambiente têm aplicação real. Há três volumes, escala de UI, opacidade touch, tremor, flashes, contraste, transições, diário e chat. Atalhos são fixos nesta versão. Preferências v4 migram valores anteriores e persistem localmente.

## 17. Perfis gráficos

Low: 75% de resolução e orçamento 36. Medium: 100%/72. High: 100%/128. Ultra: 125%/208. Alteração manual gera Custom. Auto considera recursos disponíveis e renderer, sem sobrescrever continuamente a escolha do jogador. O limite 30/60/120 conserva o tempo entre quadros; 120 depende do monitor e dispositivo. A matriz completa está em `docs/GRAPHICS_SETTINGS.md`.

## 18. Recursos Ultra

Maior resolução, densidade ambiental/climática, primeiro plano, sombras de contato, feixes completos e pool de até oito luzes em WebGL. Ultra não acrescenta inimigos, alcance ou vantagens de jogo. Em Canvas, as normais não estão ativas. Na máquina medida, Ultra ficou entre 34 e 38 FPS de mediana nos quatro cenários; não é apresentado como 60 FPS garantidos.

## 19. Ambiente animado

Grupos de folhagem, gramíneas/bandeiras, fogo, água, clima e partículas, com atualização escalonada e culling explícito. Primeiro plano fica mais transparente perto do jogador. Geometria estática complexa é rasterizada uma vez; texturas de cenário são liberadas nas trocas de região. Desligar animação ambiental congela a apresentação decorativa, mantendo regras e combate.

## 20. Vento

Função determinística baseada no ambiente e relógio do servidor produz direção, rajadas e respostas por material. Copas, folhas, gramíneas, água e feixes usam a mesma amostra. Em Canvas, copas usam deslocamentos inteiros pequenos; em WebGL, rotação suave. Isso preserva a ideia visual com custo adequado ao renderer.

## 21. Feixes de luz

Cones em cinco segmentos entre aberturas da copa de Elyra, com fade, deslocamento pelo vento e redução sob chuva/névoa. Quantidade e visibilidade seguem perfil e câmera. É um efeito 2D limitado; não há ray tracing ou volumetria física.

## 22. Iluminação por normais

Light2D nativo no herói, armas e nove materiais preparados. Pool de cinco ou oito luzes, iluminação ambiente regional, lanternas e reserva para contatos. Normais aproximadas são geradas por máscara/relevo largo, não por bake 3D. Canvas usa albedo e halos; a opção informa essa limitação. A fixture com herói/pedra comprovou mudança dos pixels com luz móvel. O teste do mundo WebGL confirmou materiais ativos, laboratório e ausência de erros, em SwiftShader com composição CSS por CPU. Isso não mede GPU física. A intensidade das fontes foi reduzida após inspeção para evitar saturação junto às lanternas.

## 23. Câmera

Enquadramento considera viewport, chão/plataformas, avanço horizontal e deslocamento vertical, com ajuste de touch. Renderização interna escalada mantém a mira em coordenadas corretas. Tremor e flashes obedecem preferências; o laboratório enquadra uma cópia do ator junto aos controles. Não há câmera 3D jogável.

## 24. Sincronização do áudio

Passos nos contatos dos ciclos, com variações de grama/terra/pedra/madeira/água. Whoosh agendado pelo início da fase ativa e descartado em cancelamento; famílias de armas variam timbre. Pouso considera intensidade; ações de consumir, abrir e ativar têm eventos. Pool de até 24 vozes e buses de volume separados. O teste criou um AudioContext e sete osciladores com gesto real, sem erros; a saída estava silenciada e não houve audição física.

## 25. Mobile

Menu, ajustes, HUD e mapa se adaptam a 390×844 e 844×390. Joystick e seis ações têm alvos de pelo menos 44 px; inventário/mapa/ajustes não causaram overflow horizontal. Escala e opacidade são ajustáveis. Os testes enviam eventos touch reais ao Chromium, mas não foram executados em telefone físico.

## 26. Medições de desempenho

Intel Core i5-3230M, quatro processadores lógicos, 12 GB RAM, Windows, Chromium headless, Canvas por CPU e áudio desligado. Outros programas do usuário permaneceram abertos. Matriz de 16 cenários mais limite 30 FPS, com 2,2 s de aquecimento e 16 leituras a cada 240 ms. Inimigos ficam imobilizados nessa matriz; grupo/combate têm ensaio separado. FPS conta atualizações de cena efetivamente realizadas.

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

A rotação de grandes texturas transparentes foi isolada como custo elevado em Canvas. A alternativa inteira melhorou a execução subsequente. `canvas-profile.json` registra a investigação e `performance-before-canvas-fix.json`, a primeira matriz. Não são medições em equipamento dedicado e não prometem o mesmo ganho em outra máquina. A estimativa de textura (122–130 MiB) inclui texels RGBA; heap em torno de 10 MiB não inclui driver ou imagens decodificadas. Todos os atlas/normais permanecem residentes mesmo no Low. Draw calls não foram medidas (`null`).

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

No ensaio de oito jogadores, sete conexões extras são WebSockets sem renderização própria. Touch é emulado. No teste funcional de WebGL/SwiftShader houve amostra de aproximadamente 7 FPS; serve para correção de renderização, não como meta de desempenho. Para esta máquina, Canvas/Low ou Medium são os caminhos úteis.

## 27. Regressão multiplayer

Integração com até oito sessões, recusa da nona, arma remota, ataques, mineração, quests, segredo, três fases do Guardião, primeira recompensa, morte/retorno e SQLite fechado/reaberto passou. O navegador verificou duas sessões, aparência, chat e reconexão com credencial. DEV exige variável explícita, ambiente não produtivo e loopback; a build de produção recusou comandos DEV mesmo com variável ligada. Os testes usam bancos em memória ou temporários.

## 28. Testes automatizados

80 testes em nove arquivos passaram. TypeScript estrito, lint sem avisos, cliente Vite e servidor Node compilados. As regras novas cobrem buffer/cancelamento, fases, eventos, empunhaduras, preferências, boot, orçamento e vento. Vite mantém o aviso conhecido de bundle grande: cerca de 1,43 MB bruto / 411 kB gzip de JavaScript, principalmente Phaser. Uma execução sofreu timeouts com avanço abrupto de tempo; a repetição integral passou em poucos segundos, sem mudar timeout ou asserções.

## 29. E2E

Passaram a regressão base, jornada de Elyra, Beta 0.4, recuperação, áudio, produção e WebGL por software. As dez categorias foram equipadas pelo inventário e acertaram por mouse dentro da janela ativa observada no servidor. Elyra inclui portal, NPC, três totens, segredo, flor condicionada ao clima, elite com HP cheio, recompensa e reconexão. Fixtures posicionam atores, imobilizam adversários ou repõem stamina; isso torna o teste reproduzível, mas não verifica balanceamento de uma partida humana.

## 30. Capturas visuais

Galeria offline em `test-results/beta4/index.html`: boot/menu, gráficos/acessibilidade, quatro perfis de Elyra, vila, salto, dez empunhaduras, normais, iluminação à esquerda/direita, mapa, elite, chuva, boss, touch e falhas provocadas. Subpastas `regression` e `elyra-regression` preservam os ensaios do conteúdo existente. As capturas principais e pranchas foram abertas e inspecionadas.

## 31. Saídas da revisão de animação

Nove pranchas de 41 faixas corporais, duas pranchas com dez famílias de arma, tiras individuais e um GIF de 17 famílias. `docs/MOTION_REVIEW.md` registra a revisão e seus limites. A inspeção levou a correções no cotovelo da morte, pescoço, afastamento dos braços, variações aéreas e enquadramento das armas. O laboratório oferece velocidades 0,25×/0,5×/1×/2×, pause, passo, pivôs, mãos, ponta, hit/hurtboxes e normais. Não foi usado asset de outro jogo.

## 32. Bugs corrigidos

Arma/corpo dessincronizados em poses anteriores; segundo apoio fora do cabo; cotovelos elevados na morte; poses aéreas duplicadas; prompt sobre o rosto no laboratório; tiras cortando armas longas; mensagem de conexão persistente sobre o jogo; entrada antecipada sem mundo; retry e timeout sem recuperação; perda de tempo no limitador de FPS; custo excessivo de copas em Canvas; saturação de luz perto de lanternas. A regressão DEV também passou após o teste liberar seus contextos já concluídos.

## 33. Problemas conhecidos

Mira vertical extrema não tem faixa corporal correspondente; arte e IK ainda precisam de ajuste por arma. Memória inicial de texturas é alta e pouco varia por perfil. Bundle inicial excede o limiar recomendado pelo Vite. SwiftShader com composição GPU padrão foi extremamente lento na carga; a validação usa composição CSS por CPU e o usuário dispõe de Canvas. Dispositivos ou drivers diferentes podem precisar do modo compatível.

## 34. Limitações restantes

Sem execução/revisão em Blender, telefone físico, GPU real, audição física, teste humano de grupo ou longa sessão de oito renderizadores. Normais são aproximações; sombras e feixes são 2D. O laboratório não pausa o servidor: o personagem real continua sujeito ao mundo. Dez macro-regiões permanecem planejadas. Não há remapeamento de controles, recuperação de credencial, reconexão automática, PvP, crafting ou compensação de latência em hits. São 53 itens para 48 espaços, com recompensas únicas excedentes pendentes. Nenhuma dessas limitações foi escondida por uma configuração sem efeito.

## 35. Cinco próximas prioridades

1. Executar e refinar o pipeline Blender: malha, rig, pesos, mãos/pés, câmera e render aprovado por artista.
2. Validar GPU/telefone físicos, memória, temperatura e autonomia; ajustar a recomendação Auto com dados.
3. Acrescentar mira vertical corporal e refinar poses/contato de mãos em cada arma.
4. Fazer streaming de atlas/normais e dividir bundle para reduzir carga e memória inicial.
5. Playtest humano de 2–4 e ensaio prolongado de oito jogadores sob latência/perda, com avaliação de áudio e balanceamento.
