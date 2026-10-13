# NARULEM BETA 0.2 — relatório de entrega

01/10/2026 · Evolução incremental da base existente.

## 1. Resumo

A Beta preserva client/server/shared, WebSocket autoritativo, SQLite, quests, NPCs e multiplayer. O foco passou para personagem, animações, arsenais, cenários e interface. São30 armas novas em 10 categorias, com migração dos personagens da alpha e manutenção da Espada de Teste.

## 2. Melhorias visuais

Spritesheets PNG reais e editáveis, paleta do vale, contornos e sombreamento em pixels. Casas, árvores, pedras e elementos de cenário têm mais resolução interna. Efeitos acompanham a arma e os impactos, com limites de partículas. Filtragem nearest, câmera com pixels arredondados e enquadramento que prioriza o campo de jogo.

## 3. Personagem

Herói e NPCs em 64×80. Rosto com olhos, sobrancelha, nariz, planos de pele e mechas; túnica com faixas, costura visual, cinto, bolsa, botas e capa. Pernas e braços mudam de pose. A arma é um objeto separado e seu pivô segue o ponto da mão correspondente ao quadro. O movimento físico existente foi preservado.

## 4. Animação

18 trilhas do herói: idle, walk, run, jump, fall, land, dash, hurt, death, parry, perfect, três sequências básicas e sequências específicas de estocada, pancada, varredura e adagas. Oito colunas por folha; cada trilha define quadros, FPS e repetição. Golpes usam o relógio recebido do servidor para preparação, atividade e recuperação; morte termina em queda e dissipação. Inimigos têm nove trilhas: idle, walk, telegraph, attack, stagger, hurt, death, phase e turn.

## 5. Combate

O servidor agenda os contatos durante a fase ativa e controla alvo já atingido, dano, stamina, stagger, recuo, combo e recarga. Adagas podem fazer dois contatos programados; estocadas têm corredor estreito e cortes usam arco. A mira fica travada no início. Armas pesadas têm preparação mais longa e recuperação perceptível. Equipar não reinicia cooldown; dash cancela o ataque mantendo o custo. O cliente apresenta trilha curta, pós-imagem, impacto e hit-stop local.

## 6. Categorias

Espada Curta · Espada · Espadão · Katana · Foice · Martelo · Lança · Adagas Duplas · Picareta · Pá.

## 7. As 30 armas novas

| Categoria | Vale | Lunar | Ancestral |
|---|---|---|---|
| Espada Curta | Faca da Patrulha | Curva de Lunarita | Presa do Crepúsculo |
| Espada | Espada do Alvorecer | Lâmina da Névoa Serena | Juramento de Aural |
| Espadão | Espadão de Aço Cinzento | Fio do Horizonte Pálido | Bastião do Guardião |
| Katana | Sabre da Chuva Mansa | Fio da Lua Baixa | Último Poente |
| Foice | Foice de Raiz Férrea | Arco da Maré Clara | Foice Noctélia |
| Martelo | Martelo do Pedreiro | Malho de Asterita | Sino da Vigília |
| Lança | Lança das Veredas | Agulha do Céu Velado | Espinho Ancestral |
| Adagas Duplas | Gêmeas do Bosque | Duas Gotas de Névoa | Sussurros do Crepúsculo |
| Picareta | Picareta da Encosta | Dente de Lunarita | Quebra-Ecos |
| Pá | Pá do Caminhante | Pá da Terra Prateada | Sepultadora de Promessas |

A Espada de Teste continua disponível nos saves e personagens iniciais. Stats individuais, movimentos, tempos, fontes de obtenção e lore completos estão em [docs/ARSENAL.md](docs/ARSENAL.md).

## 8. Materiais e lore

- **Ferro do Vale:** Nasce nas encostas onde as primeiras casas foram erguidas. Tem a cor das manhãs frias.
- **Aço Cinzento:** Temperado devagar, guarda a disciplina dos antigos vigias.
- **Lunarita:** A pedra clara conserva um brilho mesmo quando nenhuma luz entra na gruta.
- **Noctélio:** Escuro por fora, violeta na fratura. O silêncio parece pesar ao seu redor.
- **Asterita:** Pequenos pontos dourados percorrem seu interior como viajantes num céu de pedra.
- **Vidro de Névoa:** Translúcido e frio, revela a forma das coisas sem mostrar suas cores.
- **Essência do Crepúsculo:** Uma lembrança da hora em que o bosque muda de voz.
- **Osso Ancestral:** Ninguém no vale reconhece a criatura. As marcas gravadas são mais jovens que o osso.
- **Raiz Férrea:** Cresce entre pedras e aprende sua resistência. Ainda guarda o cheiro da terra.
- **Fragmento do Guardião:** Um pedaço da vigília do vale. Mesmo partido, vibra quando alguém se aproxima.

Cada arma tem texto próprio. Materiais orientam identidade e raridade; crafting ainda não existe. As únicas passivas anunciadas são implementadas: picareta dobra mineração e katana recupera mais 4 stamina no perfect parry.

## 9. HUD e inventário

Retrato do personagem, barras ornamentadas, arma equipada nomeada, cooldown numérico, diário, boss e controles legíveis. Bolsa de 48 espaços com couro e pergaminho, ícones próprios, quantidade, indicação de equipada e símbolos de raridade. Cartão mostra dano, velocidade, alcance, stagger, stamina, material, técnica, lore e diferenças para a arma equipada. Equipar/desequipar solicita validação ao servidor.

## 10. Fontes

Cinzel nos títulos e Alegreya Sans na interface/leitura, carregadas de arquivos locais. Fontes e licenças SIL OFL 1.1 acompanham o projeto. Não há dependência de CDN. Detalhes e atribuição em [THIRD_PARTY.md](THIRD_PARTY.md).

## 11. Mapas

Vila com poço, barris, caixas, oficina e bandeirolas sustentadas por postes. Bosque com flores, cogumelos, troncos e vegetação. Caverna com cristais, minérios e suporte do arsenal lunar. Ruínas com estátuas, colunas e vestígios de construções; santuário com presença maior do Guardião, portão do encontro e mudança cromática por fase. As cinco regiões e passagens funcionais foram mantidas.

## 12. Bugs corrigidos

Bandeirola sem suporte; vegetação cobrindo combatentes; excesso de subsolo na câmera desktop; arma deslocada da mão; nomes colidindo com a conversa de NPC; tooltip redundante sobre item já selecionado; título do boss duplicado; linha horizontal no efeito de fase; tentativas de recuperar cooldown trocando equipamento; perda de novas recompensas únicas quando a bolsa está cheia.

## 13. Mobile

Joystick, seis ações e poção continuam acessíveis. Alvos de ação com 44px ou mais. Inventário empilha bolsa e ficha no retrato, com rolagem; telas estreitas não têm overflow horizontal. Configurações de efeitos, tremor, flashes e escala de leitura. Orientações 844×390 e 390×844 verificadas em touch emulado.

## 14. Testes executados

npm install, lint, typecheck, assets, build, 45 testes de regras/arte, integração WebSocket, servidor compilado, navegador, runtime Web Audio e benchmark. O teste funcional do navegador equipou e atacou com as dez categorias usando interface e clique real. Weapon Lab local: 30 opções, concessão/equipamento, teleporte e debug. Parry, perfect, técnica e dash exercitados; progressão cooperativa e equipamento após reinício verificados separadamente.

## 15. Resultados

Build e verificações concluídas; nenhuma falha relevante de console ou requisição de asset no navegador de teste. Quests, segredo, drops, mineração, boss, morte e persistência preservados. O fluxo de integração inclui oito sessões, compartilhamento de inimigos, recompensa de primeira vitória e banco reaberto após reinício. Testes usam bancos isolados e mantêm o progresso existente.

## 16. Performance observada

Canvas por CPU no Chromium headless, GPU e áudio desligados: medianas de 36 FPS na vila com uma sessão, 38 com oito jogadores em snapshots, 43 no bosque e 46 no boss. Nos tamanhos touch emulados: 60 FPS em paisagem e 61 em retrato. Até 25 partículas/efeitos ativos durante essas amostras. Heap JS reportado aproximadamente 10 MB; não representa memória total. Draw calls indisponíveis no Canvas. Método e tabela completos em [VALIDACAO.md](VALIDACAO.md); dados em [performance-benchmark.json](test-results/performance-benchmark.json).

## 17. Capturas

Pasta [test-results](test-results/): login, vila, floresta, ruínas, caverna, arena/fase 3, entrada do boss, inventário, tooltip, ajustes, combate com espada/martelo/foice/lança/adagas, perfect parry, técnica, dash, Weapon Lab, touch paisagem/retrato e inventário mobile. A folha de contato registra os quadros e arsenal. As capturas foram abertas para inspeção e os defeitos observados foram corrigidos.

## 18. Limitações restantes

Este ainda é um jogo de testes de uma sala, não infraestrutura pública. Não inclui crafting, compra/venda, descarte, comércio entre jogadores, encantamento, novos mapas, controle físico, recuperação de conta ou reconexão automática. Áudio é uma composição procedural inicial. Um teste com saída silenciada confirmou contexto e osciladores reais no navegador, sem substituir audição física. Dispositivo físico, WebGL real, rede Wi-Fi entre aparelhos e balanceamento com pessoas permanecem sem validação neste ambiente.

## 19. Problemas conhecidos

Sprites de aliados podem se sobrepor quando ocupam a mesma posição; não há colisão física entre jogadores. Hurtboxes simplificadas não reproduzem o contorno de cada pixel. A renderização Canvas em tela grande ficou abaixo de 60 FPS neste ambiente. Predição pode corrigir posições sob latência alta. O Vite apresenta aviso de tamanho de bundle por causa do Phaser, sem falha de build. Preferências e credencial pertencem ao navegador/origem utilizado.

## 20. Cinco próximas prioridades

1. Playtest com 2–4 pessoas para medir dificuldade, telemetria de acertos, stamina, parry e tempo de derrota do boss.
2. Perfil em GPUs e celulares físicos, qualidade adaptativa ampliada e redução de custo de desenho em telas grandes.
3. Rede com latência/perda, reconexão automática e evolução incremental da reconciliação.
4. Revisão artística e sonora com audição real: poses intermediárias, personalidade de cada NPC, mixagem e trilha mais longa.
5. Recuperação de contas, migrações versionadas e expansão de quests/obtenção de equipamentos usando os contratos existentes.

