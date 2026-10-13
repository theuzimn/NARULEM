# NARULEM — Relatório da Beta 0.3

## 1. Resumo

Evolução incremental da Beta 0.2, preservando client/server/shared, combate autoritativo, 30 armas, inventário, quests, boss, multiplayer e saves. Os dois focos são um viajante mais expressivo e um mundo maior. A build acrescenta 22 faixas de animação, atlas de 12 macro-regiões e o Bosque de Elyra, com jornada e clima próprios. A extensão horizontal jogável passa de 8.000 para 11.600 unidades, distribuídas em seis áreas conectadas.

## 2. Personagem

O conceito original de viajante foi mantido e refinado: cabelo assimétrico, olhos/sobrancelhas, detalhes de rosto, bandagens, luvas, botas, bolsa, cinto e capa curta. Tronco, joelhos, cabeça, braços e mãos mudam de posição, com reações de cabelo e tecido. Dez guardas distintas dão peso e intenção às categorias de arma. Sombras acompanham a superfície abaixo do personagem, incluindo plataformas.

## 3. Animações

São 40 faixas em uma folha de 64×80 pixels por quadro, com oito colunas. Foram acrescentadas troca de apoio, olhar ao redor, ajuste de ombro, descanso, freada, início do salto, saída do dash, interação, pickup, mineração, escavação, coleta e dez stances. Idle, caminhada, corrida, salto, queda, aterrissagem, dash, dano, morte, parry/perfect e ataques foram redesenhados.

A cadeia de idle tem 32 segundos: guarda até 4 s; troca de apoio até 8 s; olhar até 12 s; ajuste até 18 s; descanso até 25 s; variações finais e retorno. Movimento ou ação aceita interrompe o descanso. Piscadas não ocorrem em todo ciclo de respiração. A antecipação do salto é visual, sem atraso acrescentado ao comando físico. A seleção de estado é uma função pura testada, sem mutação do snapshot.

## 4. Combate

As dez categorias continuam: espada curta, espada, espadão, katana, foice, martelo, lança, adagas duplas, picareta e pá. As curvas de corte, retorno, subida pesada, estocada, varredura, gancho, slam e duplo golpe foram refinadas. O cabo usa a mesma junta que desenha a luva; a segunda adaga segue a mão traseira. O rastro nasce da ponta da arma e desaparece fora da janela ativa. Preparação, dano, contatos e recuperação permanecem decisões do servidor.

## 5. Game feel

Freada e passos rápidos levantam poeira discreta. Dash tem postura baixa, arrasto de cabelo/tecido e pós-imagem do quadro correto. A saída do dash recupera a postura. Impactos usam brilho angular, partículas, texto, hit-stop visual e tremor proporcional. Stamina em recuperação e cooldown disponível recebem feedback de interface. Reações de dano de criaturas foram ajustadas. As opções de tremor e flashes continuam respeitadas; rede e simulação não pausam.

## 6. Direção artística

Pedra com memória, tecido de viagem, metal claro, couro e âmbar definem Narulem. Elyra acrescenta troncos minerais, folhas em leque, resina, musgo, água rasa e arcos tomados por raízes. A referência solicitada a Dead Cells orienta qualidade de leitura e fluidez; nenhum conteúdo desse jogo foi copiado ou importado. Arte original, geometria e PNGs são gerados por fontes editáveis. Detalhes em [ART-DIRECTION](docs/ART-DIRECTION.md) e [licenças](THIRD_PARTY.md).

## 7. Mapa mundi

O atlas abre por **M** ou pelo botão do HUD. Mostra continente, ilhas, rios, montanhas, florestas, rotas, rosa dos ventos, territórios e uma camada subterrânea. Seleção por teclado/toque, zoom e ficha regional tornam o mapa utilizável. O mapa local deriva plataformas e passagens dos mesmos dados do jogo e acompanha posição, descoberta e objetivos. Não há fast travel. Regiões planejadas são identificadas como futuras; o segredo local só ganha marcador após ser encontrado.

## 8. Macro-regiões

1. Vale de Narulem — jogável, incluindo as cinco áreas anteriores.
2. Bosque de Elyra — nova macro-região jogável.
3. Escarpas de Ferro — planejada.
4. Profundezas de Noctel — planejada.
5. Pântano do Crepúsculo — planejada.
6. Deserto de Solvar — planejada.
7. Cordilheira Celeste — planejada.
8. Mar das Ilhas Partidas — planejada.
9. Ruínas de Asterion — planejada.
10. Terras Quebradas — planejada.
11. Submundo de Ildra — planejada.
12. Além do Véu — horizonte secreto futuro, sem rota descoberta.

## 9. Lore regional

O Vale mantém a hospitalidade e as pequenas rotas após o Silêncio. Elyra guarda os passos da primeira estrada nas raízes. As Escarpas conservam forjas cujas brasas parecem continuar acesas. Noctel revela a memória subterrânea em minérios escuros. O Pântano cobre antigas travessias e retém ecos. Solvar preserva vestígios sob a areia e caminhos entre poços. A Cordilheira abriga passagens e observatórios sobre as nuvens. As Ilhas Partidas conservam fragmentos de antigas conexões marítimas. Asterion reúne ruínas e sinais do conhecimento perdido. As Terras Quebradas expõem as feridas geográficas do mundo. Ildra reúne camadas abaixo das rotas conhecidas. Além do Véu é um espaço reservado em cartas antigas, sem prova de acesso.

A [bíblia do mundo](docs/WORLD-BIBLE.md), gerada das definições compartilhadas, especifica para cada região: bioma, clima, paleta, atmosfera, lore, inimigos, recursos, armas/tecnologias, NPCs, dungeons, boss, segredo, evento e progressão. Conteúdo futuro permanece conceitual.

## 10. Eventos naturais

Implementados: céu aberto, chuva, névoa e vento em ciclos regionais de 60 segundos, sincronizados pelo relógio do servidor. O snapshot contém tipo, início, fim e semente. A Flor de Névoa consulta essa condição no servidor; não basta alterar um efeito no cliente. O laboratório local pode forçar um evento por dois minutos. Partículas climáticas são limitadas por qualidade.

Projetados para versões futuras: eclipse, meteoros, tremores, migração de criaturas e marés que revelam acessos. Eles têm lugar na bíblia, mas não estão anunciados como mecânicas presentes.

## 11. Nova região jogável

Elyra tem 3.600 unidades de largura, nove plataformas que formam uma rota superior, caminho pelo chão, entrada pelo Bosque do Orvalho e saída para Aural. Novos assets incluem árvore, samambaia, arco, totem, flor, ninho, poça e tile de chão. O Arco das Raízes é um ponto de interesse com inscrição.

Flora oferece **Memória das Raízes**: despertar três totens, colher a Flor de Névoa sob chuva/neblina e libertar o Ancião Florescente. Os inimigos são Espinheiro Errante, Lobo da Névoa e Ancião Florescente, uma elite de 680 HP com golpes físicos, impacto no chão e ondas. A conclusão concede 60 moedas e materiais. Madeira Âmbar, Pétala de Névoa e Semente do Ancião têm ícones e lore. Um segredo elevado concede o Amuleto do Primeiro Orvalho, colecionável sem bônus oculto. Descobertas, quest e recompensas persistem; bolsa cheia não elimina recompensa única.

## 12. UI, HUD e mobile

Atlas e mapa local integrados ao menu, diário contextual para Elyra, clima legível e barra da elite. Stamina e cooldowns têm feedback discreto. No touch, o diário abre sob demanda e o chat começa recolhido, liberando a área central. Seletores e botões do mapa funcionam em tela estreita; controles de ação mantêm 44 pixels ou mais. Inventário, preferências, fontes locais e comparações de arma foram preservados. O Weapon Lab acrescenta escolha de animação, teleporte a Elyra, clima e atalho para o atlas.

## 13. Testes

Verificações de TypeScript, lint, build e assets; 63 testes em sete arquivos; integração WebSocket com oito conexões; validação do servidor compilado e bloqueio DEV; testes de navegador da base e da Beta 0.3; runtime Web Audio e benchmark separado. A suíte cobre transições, animação, topologia do atlas, rotas de plataforma, clima, coleta, quest, segredo, migração e SQLite reaberto.

O navegador esperou a cadeia real de idle, usou teclado para sair dela, equipou as dez categorias pela interface e atacou por mouse. A jornada de Elyra exerceu interações reais após fixtures de posicionamento, clima e proteção dos encontros; a elite começou com HP completo e foi derrotada por ataques aceitos. Fixtures aceleram deslocamento e estabilizam o combate de teste; não substituem playtest humano de dificuldade. Resultados e método em [VALIDACAO](VALIDACAO.md).

## 14. Screenshots

[Galeria da Beta 0.3](test-results/beta3/index.html): idle, olhar, descanso, chegada a Elyra, conversa com Flora, copa/segredo, chuva, névoa, elite, golpe pesado, atlas, mapa local, inventário, mobile nas duas orientações e laboratório. Há prévias de mineração, escavação, lança e adagas. A regressão principal registra combate com cinco armas, dash, perfect parry, habilidade e Guardião. A folha de contato de assets contém as 40 faixas. As imagens foram abertas para inspeção; fundo de Elyra, nomes do atlas e ocupação vertical do mapa foram refinados.

## 15. Limitações

Dez macro-regiões são planejamento. Esta beta não implementa o mundo inteiro, classes, PvP, crafting, comércio, monetização ou publicação pública. O salto de animação permanece dentro de uma produção procedural original de protótipo; não é uma alegação de equivalência artística a um jogo comercial. Celular físico, GPU real/WebGL, rede entre aparelhos e qualidade sonora por audição não foram validados neste ambiente.

## 16. Problemas conhecidos

Jogadores podem se sobrepor; não há colisão entre aliados. Hurtboxes são volumes simplificados, não contornos pixel a pixel. Latência pode produzir correções de posição. Não há reconexão automática nem recuperação de credencial. O bundle do Phaser ainda gera aviso de tamanho. Clima é um ciclo curto de testes, não simulação meteorológica; recursos renováveis não mantêm cooldown entre reinícios do servidor. A região secreta futura permanece deliberadamente sem conexão cartografada.

Há 53 tipos de item e 48 espaços de inventário, sem descarte nem baú adicional. Recompensas únicas excedentes ficam pendentes. Consumir poções pode liberar espaço, mas guardar todos os tipos simultaneamente não é possível nesta beta.

## 17. Performance observada

Medição em 02/10/2026, 06:16:08 (São Paulo), em Intel Core i5-3230M. Uma janela Chromium headless renderiza em Canvas por CPU, com GPU e áudio desativados. Até sete conexões WebSocket extras recebem snapshots, sem renderizar. Touch é emulado. Cada cenário tem 2,5 s de aquecimento e 30 amostras espaçadas em 160 ms; efeitos e encontros variam com o relógio do servidor.

| Cenário | Viewport | FPS mín. / med. / máx. | Atores | Partículas de combate / clima | Objetos de cena |
|---|---|---|---:|---:|---:|
| Vila, uma sessão, Canvas | 1440×900 | 42 / 42 / 43 | 1 | 0 / 0 | 136 |
| Vila, oito jogadores em snapshots | 1440×900 | 34 / 36 / 39 | 8 | 0 / 0 | 143 |
| Bosque, grupo de inimigos e combate | 1440×900 | 37 / 39 / 40 | 5 | 25 / 44 | 143 |
| Boss fase3, ataques e efeitos | 1440×900 | 39 / 41 / 42 | 2 | 12 / 0 | 102 |
| Elyra, chuva e combate | 1440×900 | 38 / 40 / 41 | 7 | 12 / 44 | 191 |
| Touch emulado, paisagem | 844×390 | 58 / 59 / 60 | 1 | 0 / 0 | 136 |
| Touch emulado, retrato | 390×844 | 60 / 60 / 60 | 1 | 0 / 0 | 136 |
| Elyra, chuva, touch paisagem | 844×390 | 59 / 60 / 60 | 7 | 24 / 44 | 191 |

Heap JavaScript informado pelo Chromium: aproximadamente 10 MB; não inclui PNGs decodificados, texturas ou processos. Draw calls não foram medidas (null); objetos de cena não equivalem a draw calls. FPS é estimativa do loop Phaser, sem garantia de desempenho em outro equipamento. A primeira execução apresentou queda transitória até 10–13 FPS no desktop; uma repetição com a máquina ociosa não reproduziu essa queda. As condições externas não foram instrumentadas, portanto não se atribui uma causa definitiva. O perfil apontou custo predominante de rasterização Canvas. Foi corrigida uma rerasterização desnecessária do texto de aviso dos bosses a cada quadro. Os números da tabela pertencem à execução final.

Consulte os [dados brutos](test-results/performance-beta-0.3.json) e [VALIDACAO](VALIDACAO.md).

## 18. Cinco próximas prioridades

1. Playtest humano da rota das copas e da elite: duração, dificuldade, leitura e recompensa.
2. Perfil em GPU e celulares reais; otimizar preenchimento de tela, camadas e orçamento climático com medições desses aparelhos.
3. Mais poses intermediárias, variação ambiental e revisão de áudio com audição e mixagem reais.
4. Testar latência/perda e implementar reconexão automática preservando estado e feedback.
5. Expandir uma próxima região a partir da bíblia, com migrações versionadas e novos encontros sobre os contratos existentes.
