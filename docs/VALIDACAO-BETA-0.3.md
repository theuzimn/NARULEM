# Validação — NARULEM Beta 0.3

Windows, Node.js 24, Chromium/Playwright, 1–2 de outubro de 2026. Dependências fixadas no lockfile. Testes de servidor usam banco em memória ou arquivo temporário isolado; não leem nem apagam os saves reais. A validação histórica da Beta 0.2 foi preservada em [docs/VALIDACAO-BETA-0.2.md](docs/VALIDACAO-BETA-0.2.md).

## Resultados

| Verificação | Resultado |
|---|---|
| Assets e dependências | PNGs regenerados; lockfile atualizado; auditoria npm reportou zero vulnerabilidades |
| npm run typecheck | TypeScript estrito, incluindo geradores e scripts de testes |
| npm run lint | Sem erros ou avisos |
| npm run build | Cliente Vite e servidor Node compilados |
| npm test | 63 testes em sete arquivos passaram |
| npm run test:multiplayer | Oito conexões, limite da nona, equipamento remoto, combate, progressão e SQLite reaberto |
| npm run test:production | HTTP, health, WebSocket e recusa de DEV em produção, mesmo com variável ligada |
| npm run test:browser | Dez categorias de arma pela UI, dois clientes, regiões antigas, Guardião, inventário, ajustes e touch |
| npm run test:beta3 | Idle natural, atlas, Elyra, clima, quest, segredo, elite, reconexão e mobile; zero erros de console/assets |
| npm run test:poses | Prévias sem painel sobre o personagem e ataque real de martelo; zero erros de console/assets |
| npm run test:audio | AudioContext e sete osciladores reais; saída silenciada |
| npm run test:performance | Oito cenários; dados em [performance-beta-0.3.json](test-results/performance-beta-0.3.json) |

## Regras, rede e persistência

Foram preservados movimento, salto, dash, stamina, parry, stagger, inventário, drops pessoais, mineração, NPCs, quest do Vale, segredo, três fases do Guardião, primeira vitória, morte, respawn, autenticação, origem, rate limiting, sanitização e proteção DEV local. As dez categorias mantêm preparação, janela ativa, recuperação, mira, contatos por alvo, duas batidas de adagas, corredor da lança, combos, custos, cancelamento por dash, propriedade e cooldowns. A integração observa equipamentos remotos e derrota inimigos/boss com ataques aceitos pelo servidor.

Elyra acrescenta testes de descoberta e portais, nove plataformas alcançáveis pela física compartilhada, inimigos/projéteis além de x=1600, clima determinístico e autorização DEV, coleta, três totens, flor condicionada ao clima, elite e crédito cooperativo, segredo, inventário cheio/recompensa pendente, migração aditiva e banco SQLite reaberto. Saves da Beta 0.2 preservam itens, moedas, arma, quest, segredo e primeira vitória. Nenhum dano, drop ou conclusão de objetivo é decidido pelo cliente.

Animações têm estado puro e prioridade testados, interrupção do idle por movimento/ação, janelas de ataque baseadas no servidor, curvas contínuas e encaixe da arma nas juntas das mãos. O atlas verifica doze regiões completas, dez futuras e topologia das onze regiões cartografadas; Além do Véu fica intencionalmente sem conexão.

## Navegador e método visual

O teste da base usa teclado, mouse, cliques de inventário, chat, configurações e reconexão. As dez categorias são equipadas pela interface e atacam inimigos. O perfect parry usa clique direito real, com o tempo de chegada do golpe controlado por fixture. O teste da Beta 0.3 espera as fases naturais de olhar e descanso e interrompe a cadeia com movimento. O atlas não teletransporta para regiões planejadas. Um portal real leva do Bosque do Orvalho a Elyra.

A jornada de Elyra usa interações reais após fixtures de posicionamento e clima. Inimigos ficam temporariamente em stagger e stamina é reposta para tornar o combate determinístico. A elite começa com 680 HP e é derrotada por ataques de mouse aceitos; a entrega da quest e a reconexão preservam a conclusão. Isso verifica regras, UI e persistência; não mede dificuldade ou duração de uma partida humana. Mineração/escavação e stances da galeria adicional são prévias do laboratório, identificadas como tais.

Touch foi emulado em 844×390 e 390×844, com eventos de toque enviados ao Chromium para joystick/pulo, seis ações com alvos de pelo menos 44 px, inventário e mapa sem overflow horizontal. Diário recolhível e seleção regional foram exercidos. Dispositivo físico não foi usado.

Capturas foram abertas e inspecionadas: personagem, cadeia AFK, mapa, Elyra, elite, armas, dash, perfect parry, Guardião, inventário e mobile. Foram corrigidos a densidade do fundo de Elyra, sobreposição de nomes no atlas, altura ocupada pelo mapa, painel DEV cobrindo poses e follow-through do martelo abaixo do chão. A [galeria](test-results/beta3/index.html) reúne a seleção; imagens da regressão anterior também foram atualizadas com esta build.

## Performance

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

Geometria estática complexa é rasterizada uma vez e texturas de cenário são removidas ao trocar de região. Sprites distantes de atores são ocultados; clima limita partículas a 18/44/64 conforme qualidade. Efeitos de combate têm pools de 100 partículas, 20 círculos, 18 rótulos e seis pós-imagens, com orçamento adaptativo. A amostragem do teste funcional, que tira screenshots e alterna contextos, não substitui este benchmark.

## Limites restantes

- Não houve playtest humano de 2–4 pessoas, ensaio prolongado com oito jogadores, celular físico, rede entre aparelhos ou GPU real/WebGL.
- Web Audio foi exercido com saída silenciada. Qualidade de mixagem e audição física permanecem sem avaliação.
- Dez macro-regiões são planejamento; não há fast travel, classes, PvP, crafting, loja ou publicação pública.
- Não há colisão entre aliados, compensação de latência em hits, reconexão automática ou recuperação de credencial. Hurtboxes são volumes simplificados.
- Clima usa ciclos curtos de 60 s. Cooldown de recursos renováveis não persiste ao reiniciar; recompensas únicas e quest persistem.
- Vite avisa sobre o tamanho do bundle, sobretudo Phaser: cerca de 1,37 MB bruto / 391 kB gzip. Build concluída. npm informa a política local de scripts de instalação do esbuild; as ferramentas executaram normalmente.

- Há 53 tipos de item e 48 espaços de inventário, sem descarte nem baú adicional. Recompensas únicas excedentes ficam pendentes. Consumir poções pode liberar espaço, mas guardar todos os tipos simultaneamente não é possível nesta beta.
