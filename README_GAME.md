# NARULEM · BETA 0.4

**Nota da importação GitHub:** evidências em `test-results/` e capturas privadas em `../../work/` permanecem locais e não acompanham o clone. A galeria original da corrida v4 está incluída em `client/public/art-review/motion-v4/index.html`. Estado vigente e tarefas: `AGENTS.md`, `docs/PROJECT_STATE.md` e `tasks/CODEX_CURRENT_TASK.md`.

**Estudo de referência — 12/10/2026:** [análise do vídeo e brief de animação original](docs/REFERENCE_VIDEO_STUDY.md), com 13 trechos amostrados, protagonista, figuras secundárias e criaturas. [Leitor local sem servidor](../../work/dead-cells-study/index.html), disponível neste workspace. As imagens de estudo ficam fora do jogo/pacote; ausência atual do MP4 limita o timing fino. Na etapa de estudo não houve produção de clips; a candidata v4 foi produzida depois, conforme a revisão abaixo.

**Revisão artística atual — v4:** [corrida atlética v4 × v3](client/public/art-review/motion-v4/index.html), fonte Blender nova,16quadros/24fps,mesma câmera e velocidade. `VER_ANIMACOES.cmd` abre esta comparação sem servidor. [Notas](docs/ATHLETIC_RUN_REVIEW.md). Aprovação estética pendente.

**Histórico da revisão v3:** [corrida humana e heroica v3](client/public/art-review/motion-v3/index.html), com comparação à v2, GIFs, 0,5× e quadro a quadro. Para a galeria v3 preservada, com `npm run dev`, use `http://localhost:5173/art-review/motion-v3/index.html`. No Lab, selecione **Personagem → Biblioteca**. [Bible completa](docs/CHARACTER_ANIMATION_BIBLE.md) · [fonte e revisão](docs/HEROIC_RUN_REVIEW.md). Aprovação estética pendente; corpo jogável preservado.

Beta jogável do action RPG cooperativo de plataforma, para até oito jogadores no mesmo mundo. Esta versão evolui a Beta 0.3 com um herói humanoide original, 51 faixas de animação, combate articulado, menu de entrada, configurações completas e laboratório visual. O Vale, Elyra, as 30 armas, quests, segredos, boss e saves foram preservados.

## Novidades da Beta 0.4

- Menu ilustrado original, progresso ligado aos recursos reais, Continuar com credencial local e conexão com estados de autenticação/sincronização. Falhas oferecem recuperação.
- Herói articulado de 64×80, dez posturas, sete famílias de ataque e transições de movimento, salto, queda, dano, morte e interação. Armas seguem as mãos; trilhas seguem suas pontas.
- Animation Lab local: 51 faixas, quadro a quadro, velocidades, armas, direção, encaixes, hitboxes, normais, seis cenários, clima e luz.
- Low, Medium, High, Ultra, Custom e Auto, com opções reais de resolução, FPS, partículas, ambiente, luz, áudio e acessibilidade.
- Vento compartilhado entre folhagem, água, clima e feixes. Iluminação Light2D em WebGL e caminho compatível Canvas.
- Buffer curto de ataque e cancelamentos validados pelo servidor; áudio de passos por superfície e ataques sincronizados às fases.

**Pipeline da Beta 0.4 jogável:** rig 2D procedural e pixel art original, com normais aproximadas 2.5D. Em 05/10, a missão **ART 01** acrescentou um candidato real produzido e reaberto em Blender 5.2.2 LTS: modelo editável, rig e somente idle/walk/run (16 quadros cada). No Animation Lab, selecione **Personagem → Foundation 01** para comparar. O corpo antigo permanece no gameplay; aprovação estética do candidato está pendente.

[Revisão interativa ART 01](test-results/art-foundation01/index.html) · [Relatório e reprodução](docs/CHARACTER_FOUNDATION_01.md) · [Fonte Blender](art/characters/foundation01/narulem_foundation01.blend).

[Relatório em 35 pontos](RELATORIO-BETA-0.4.md) · [Validação](VALIDACAO.md) · [Galeria e movimentos](test-results/beta4/index.html) · [Pipeline de arte](docs/ART_PIPELINE.md) · [Configurações](docs/GRAPHICS_SETTINGS.md).

## Começar

Requisito: **Node.js 24 LTS ou superior** e navegador atual com Canvas ou WebGL. O SQLite é fornecido pelo próprio Node, sem instalar banco separado. Execute dentro desta pasta:

```sh
npm install
npm run dev
```

Abra **http://localhost:5173**. No Windows, também é possível abrir `INICIAR.cmd`. Mantenha o terminal aberto. `Ctrl+C` encerra os serviços. Se o driver gráfico ou ambiente virtualizado tiver lentidão com WebGL, use **http://localhost:5173/?renderer=canvas**. Esse modo mantém as mesmas regras e controles, com renderização Canvas do Phaser. Acrescente `&audio=off` para executar sem abrir um dispositivo de áudio.

```sh
npm run dev:client       # Vite, porta 5173
npm run dev:server       # mundo + WebSocket, porta 2567
npm run typecheck        # TypeScript estrito
npm test                # regras críticas e física
npm run test:multiplayer # sessões WebSocket e persistência reais
npm run build           # cliente e servidor compilados
npm run test:poses      # capturas adicionais de ferramentas e poses
npm run test:production # valida a build e o bloqueio de DEV em produção
npm start               # build em http://localhost:2567
```

O servidor também entrega `/health` para diagnóstico. Em desenvolvimento, Vite encaminha `/ws` ao servidor; cliente e WebSocket usam a mesma origem, inclusive no celular.

## Controles

| Ação | PC |
| --- | --- |
| Correr | A / D ou setas esquerda / direita |
| Andar devagar | Segurar Ctrl enquanto se move |
| Pular | Espaço |
| Dash no chão ou no ar | Shift |
| Ataque básico direcional / combos de 3 ou 4 golpes | Clique esquerdo; mire com o mouse |
| Parry / perfect parry | Clique direito |
| Habilidade da arma equipada | Q |
| Conversar, passar de região, minerar, interagir | E, próximo ao objeto |
| Usar poção | R ou inventário |
| Inventário, 48 espaços | I / Tab |
| Chat global | Enter |
| Atlas mundial e mapa local | M |
| Menu / fechar janela | Esc |

A corrida é a velocidade padrão; Ctrl permite andar. Não há pulo duplo. Dash e parry gastam stamina, que regenera após uma pequena pausa. A barra e as recargas sempre refletem o servidor. Conversas e menu suspendem o input do jogador, mas **o mundo multiplayer continua rodando**.

Em touchscreen aparecem joystick e seis botões: pulo, ataque, dash, parry, habilidade e interação. A direção do joystick orienta a espada. Inventário, poções, chat e menu continuam acessíveis pelo HUD. O modo paisagem oferece mais espaço.

## Primeira jornada

1. Entre com um nome de 3–16 caracteres. Cada jogador deve usar um nome diferente.
2. Caminhe um pouco à direita e fale com o **Guarda** usando E. Aceite “Ecos das Ruínas” pela conversa.
3. Siga até a passagem **Ruínas**, na extremidade direita da vila, e use E.
4. Explore, enfrente três Sentinelas e aproxime-se dos drops. O Fragmento Antigo é coletado no mundo, pelo servidor.
5. Volte ao Guarda para concluir a quest e liberar o Santuário.
6. Reúna 2–4 jogadores que também tenham concluído a quest. Use a passagem **Campo do Boss** na vila.
7. Observe as telegrafias: pule ondas baixas, use dash para atravessar ataques perigosos e parry nos golpes físicos. O boss muda de fase em 65% e 30% de HP.
8. A primeira vitória concede a Insígnia do Vale, 100 moedas e uma data de conclusão persistida.

O Ferreiro fornece dez armas do Vale, uma por interação. Há mais dez armas lunares no suporte de armas da caverna. Quest, boss, segredo e primeiras derrotas de criaturas completam a coleção; veja docs/ARSENAL.md. A floresta contém Slimes e Lobos; a caverna contém minérios. Minere com E ou espada perto dos veios. O Viajante Estranho sabe algo sobre a caverna. Ouça com atenção: segredos não têm marcador de quest.

<details><summary>Spoiler para validar o segredo durante os testes</summary>

Na caverna, caminhe à esquerda até atravessar a parede falsa. Há um altar próximo de x=145; use E. O Anel da Primeira Luz é um colecionável e só pode ser recebido uma vez por personagem. A pista do Viajante não é pré-requisito mecânico: descoberta por exploração também funciona.

</details>

## Multiplayer local e pela rede

**Mesmo computador:** abra duas abas ou dois navegadores em http://localhost:5173, entre com nomes diferentes e caminhe até o mesmo lugar. Cada conexão possui seu personagem; o mundo, inimigos, minérios e boss são compartilhados. Drops de combate são pessoais e vinculados ao jogador elegível, para evitar roubo ou duplicação. A coleta exige proximidade.

**Outro computador ou celular:** conecte os dispositivos à mesma rede Wi-Fi. No computador servidor, use `ipconfig` (Windows) para encontrar o IPv4 da rede, por exemplo `192.168.1.20`. Abra `http://192.168.1.20:5173` no segundo dispositivo. Para a build, use a porta `2567`. Permita Node.js na rede **privada** quando o firewall perguntar. Redes de convidados podem bloquear a comunicação entre dispositivos.

Não use `localhost` no celular: esse nome aponta para o próprio celular. Não é necessário abrir portas do roteador para testes na mesma rede. O projeto não inclui publicação pública, TLS, recuperação de conta ou autenticação comercial.

## Saves e login de testes

O banco fica em `server/data/narulem.sqlite`. Arquivos `-wal` e `-shm` podem existir enquanto o servidor está ativo. Dados são salvos periodicamente, nas transições relevantes e na desconexão.

São persistidos identidade, posição segura, inventário, arma equipada, chaves de recompensas únicas, quest, segredo, moedas, configurações de som e primeira vitória. Retornar de uma sessão encerrada na arena leva o jogador a uma posição segura. Morrer provoca uma pausa curta e retorno à vila, sem perder itens. XP e penalidades ainda não existem.

O nome fica vinculado a uma credencial aleatória guardada no navegador; o banco recebe somente seu hash. Entrar novamente com o mesmo nome **no mesmo navegador e endereço** recupera o personagem. Uma segunda sessão simultânea do mesmo personagem é recusada. Limpar os dados do site ou trocar de navegador/endereço perde essa credencial; use outro nome para outro jogador. Migração/recuperação de conta é uma próxima etapa, não uma funcionalidade deste login de testes.

Para recomeçar, **pare o servidor**, depois:

```sh
npm run reset-db
```

O script renomeia o banco para um backup datado, preservando os saves antigos. O próximo início cria um banco novo. O repositório de testes usa bancos temporários e não deve alterar seu save de jogo.

## Arquitetura

```text
client/
  src/game/       cena Phaser, carregamento de PNGs, atores, arma e efeitos
  src/ui.ts       HUD, login, inventário, diálogo, chat, touch e menu
  src/input.ts    teclado, mouse e joystick
  src/network.ts WebSocket e credencial de reconexão
  src/prediction.ts  predição e reconciliação só de movimento
  src/audio.ts    sons sintetizados originais
server/
  src/           transporte, autenticação, mundo e sistemas de gameplay
  data/          SQLite local (ignorado no Git)
shared/
  types.ts       protocolo discriminado e estados
  config.ts      física e balanceamento geral (armas em weapons.ts)
  world.ts       regiões, plataformas, NPCs e conexões
  physics.ts     cinemática compartilhada
  items.ts       catálogo de itens e raridades
tests/           regras, integração e verificação em navegador
scripts/         ferramentas de desenvolvimento
```

O servidor usa **arquitetura equivalente a uma sala autoritativa de Colyseus**, construída com `ws`: uma simulação fixa de 30 ticks/s e snapshots de 15 Hz. Ele recebe intenções, valida-as e aplica as regras. Não aceita posição, dano, HP, moedas, itens ou status de quest enviados pelo cliente. A cinemática compartilhada serve à predição visual; o snapshot corrige o cliente. Jogadores remotos são interpolados.

O servidor controla alcance, direção e cadência de cada arma, consumo de stamina, dash, parry, IA, minérios, drops pessoais, quest, fases do boss, participantes, mortes e recompensas. Entradas inválidas, payloads excessivos e spam são limitados. Inputs antigos deixam de mover o personagem. A simulação tem um relógio central, sem um timer por entidade. Regiões vazias limitam o trabalho de IA; o cliente limita partículas e renderização fora da câmera.

`PlayerRepository` separa gameplay e SQLite. Para migrar ao PostgreSQL, mantenha esse contrato e substitua seu adaptador e transações. A tabela de clears inclui boss, grupo, duração e data; a primeira vitória por jogador é protegida por unicidade. Um Hall of Fame não está implementado.

Os efeitos de impacto e parry ficam no cliente. Nenhuma desaceleração visual altera a passagem do tempo de outros jogadores.

## Modo DEV

Por padrão, os comandos DEV estão desligados. Para ativar localmente no PowerShell:

```powershell
$env:NARULEM_DEV = '1'
npm run dev
```

Em bash: `NARULEM_DEV=1 npm run dev`. O menu mostra os controles disponíveis apenas quando o servidor autoriza a sessão: teleporte entre regiões, gerar inimigo/boss, dar item, resetar quest, restaurar HP/stamina e depuração visual. O Weapon Lab permite selecionar qualquer uma das 30 armas, conceder/equipar via servidor e consultar preparação, fase ativa e recuperação. O modo requer variável explícita, ambiente diferente de `production` e conexão de loopback. Não é uma permissão enviada pelo cliente. Use `localhost` para o dev local.

Para desligar no PowerShell: `Remove-Item Env:NARULEM_DEV`. Nunca use o servidor de desenvolvimento exposto à internet. Em produção defina `NODE_ENV=production`; os comandos DEV são recusados mesmo se a outra variável estiver ligada.

## Testes em navegador

```sh
npx playwright install chromium
npm run build
npm run test:browser
```

Os testes verificam sessões simultâneas, Phaser, input, interface, console, recuperação e controles touch. A maioria usa Canvas e áudio desativado; testes separados exercitam Web Audio e WebGL/Light2D por software. Eles não substituem teste em um celular físico, validação de WebGL em hardware real ou balanceamento com pessoas. Evidências e resultados da entrega estão em `VALIDACAO.md`.

## Limitações desta versão

- Uma única sala, até 8 jogadores. Não há shards, instâncias, infraestrutura distribuída ou recuperação de falhas de rede sem nova entrada.
- O mundo jogável tem seis áreas laterais conectadas por passagens com E. O atlas planeja 12 macro-regiões; dez ainda não têm conteúdo jogável.
- Sprites e cenários são pixel art original em PNG, com geradores editáveis. O áudio procedural e o balanceamento ainda precisam de revisão com pessoas.
- Sem autenticação comercial, recuperação de credenciais, TLS embutido, PvP, economia entre jogadores ou sistema avançado contra trapaças.
- 30 armas novas em 10 categorias e uma arma legada. Raridades fixas e materiais definidos; sem crafting, comércio, descarte ou encantamento. Anel e Insígnia são colecionáveis sem bônus.
- Há 53 tipos de item para 48 espaços, sem baú adicional. Recompensas únicas excedentes ficam pendentes; guardar todos os tipos simultaneamente não é possível nesta beta.
- Predição inicial com reconciliação, sem compensação de latência para golpes. Conexões distantes podem sentir correções de posição.
- O boss e os monstros reiniciam com o processo; a persistência cobre progressão dos personagens e registros de vitória, sem salvar cada instante do combate.
- SQLite síncrono é adequado ao teste pequeno; não é a solução final de I/O de um MMORPG.
- Menu e diálogo não pausam o servidor. Não há suporte a controle físico, acessibilidade completa ou tradução além de português.

## Próximas cinco prioridades

1. Executar e refinar a fundação Blender com revisão artística de malha, rig, pesos e renders.
2. Validar luz, memória e autonomia em GPUs e celulares físicos.
3. Criar poses de mira vertical e refinar empunhaduras artísticas de cada família.
4. Carregar atlas/normais sob demanda e reduzir memória e bundle inicial.
5. Fazer playtests humanos de 2–4 pessoas e ensaios prolongados com oito jogadores e rede degradada.

## Referências técnicas

Implementação e dependências conferidas com as documentações oficiais de [Phaser](https://docs.phaser.io/phaser/getting-started/installation), [Vite](https://vite.dev/guide/), [SQLite do Node.js](https://nodejs.org/api/sqlite.html) e [ws](https://github.com/websockets/ws). Essas são referências de tecnologia; a arte e o conteúdo de Narulem foram criados para este protótipo.


## Fundação preservada e assets

- Herói 64×80, NPCs 64×80, Slime 64×48, Lobo 96×64, Sentinela 80×112 e Guardião 192×240; Elyra acrescenta Espinheiro 64×80, Lobo da Névoa 96×64 e Ancião 192×240. Spritesheets de 8 colunas com poses desenhadas em pixels; 51 faixas do herói e 9 trilhas de cada inimigo.
- Arma separada, pivô no cabo e pontos de mão por quadro. Cortes, estocadas, varreduras, pancadas e ataques duplos têm movimentos próprios. Preparação, atividade, recuperação e contatos de dano vêm do servidor.
- Dez categorias: espada curta, espada, espadão, katana, foice, martelo, lança, adagas duplas, picareta e pá. Catálogo de 30 armas com stats, materiais, lore e obtenção: [ARSENAL](docs/ARSENAL.md).
- Inventário de 48 espaços, ícones próprios, raridade por símbolo e palavra, equipar/desequipar, comparação e tooltip. Cinzel para títulos e Alegreya Sans para leitura, ambas locais com licença OFL.
- Configurações: volumes geral/música/efeitos, tremor, flashes, qualidade de efeitos, escala de leitura e tela cheia. Preferências locais separadas do progresso autoritativo.
- Pós-imagens do dash, hit-stop local, trilhas finas da arma, som por categoria, música procedural por região, pool limitado de partículas e qualidade adaptativa.
- Mapas com postes de bandeirolas, corda curva, poço, barris, caixas, suporte de armas, cogumelos, flores, troncos, cristais e estátuas. Geometria estática custosa é rasterizada uma vez e descartada na troca de região.
- Entrada protegida do boss por 1,5s, portão selado durante o encontro, aviso de nome, alteração da arena por fase e animação de morte.

```sh
npm run assets           # regenera PNGs a partir de scripts/art
npm run lint             # ESLint, zero avisos permitidos
npm run test:audio       # verifica o grafo Web Audio com saída silenciada
npm run test:performance # benchmark local Canvas; resultados em test-results/
npx tsx scripts/generate-catalog.ts # atualiza o catálogo Markdown
```

Os PNGs já estão incluídos; a geração não é necessária para jogar. Novas armas são definidas em `shared/weapons.ts`; materiais em `shared/materials.ts`; tempos e linhas de sprites em `shared/animation-data.ts`. A versão preserva saves da alpha e atribui a Espada de Teste quando aplicável. Não é necessário apagar o banco.

Relatório completo: [RELATORIO-BETA-0.4](RELATORIO-BETA-0.4.md). Alterações organizadas: [CHANGELOG](CHANGELOG.md). Testes, contexto e limitações das medições: [VALIDACAO](VALIDACAO.md).



## Jornada em Elyra

Atravesse o Bosque do Orvalho até a passagem na extremidade direita. Em Elyra, converse com Flora perto da entrada. A quest **Memória das Raízes** pede três totens, uma Flor de Névoa e a derrota do Ancião Florescente. Uma rota de plataformas alcança o totem da copa e um segredo; o caminho pelo chão leva ao arco e à nascente. Retorne a Flora após cumprir os objetivos. A passagem a leste se conecta às Ruínas de Aural. O clima muda em ciclos regionais de 60 segundos.

Madeira Âmbar, Pétala de Névoa e Semente do Ancião têm ícones, descrições e armazenamento. O Amuleto do Primeiro Orvalho é um colecionável. Esta versão não adiciona crafting nem bônus oculto ao amuleto. Saves anteriores recebem campos novos sem remover quests, equipamentos, moedas ou conquistas.

## Laboratórios locais

A proteção local do Weapon Lab permanece. Ele agora teletransporta para Elyra, força clima por dois minutos e permite prévia visual das 51 animações. Mover, atacar, dash ou parry interrompe a prévia. A prévia não causa dano, não concede recursos e não altera a simulação. Além dos comandos já documentados:

```sh
npm run test:beta3       # jornada Elyra, idle longo, atlas, mobile e laboratório
npm run test:performance # benchmark separado incluindo Elyra e chuva
npx tsx scripts/generate-world-docs.ts # atualiza a bíblia a partir do atlas
```

As capturas atuais estão em `test-results/beta4/`; as capturas históricas da Beta 0.3 foram preservadas. A validação distingue simulação, navegador com Canvas e touch emulado de testes ainda necessários em GPU/celular físicos.

## Animation Lab e verificação da Beta 0.4

Com o DEV local habilitado conforme a seção acima, abra o painel DEV e escolha **Animation Lab**. A prévia usa uma cópia visual do personagem: trocar arma, clima ou cenário nesse painel não concede itens nem muda a posição no servidor. O mundo compartilhado continua rodando. Esc fecha a prévia e restaura o perfil gráfico original.

```sh
npm run test:beta4        # menu, presets, laboratório, reconexão e touch
npm run test:recovery4    # falha de recurso, recusa, retry e timeout de snapshot
npm run test:webgl        # teste opcional completo de WebGL por software
npm run test:benchmark4   # matriz dos quatro perfis em Canvas
npm run assets:review    # tiras de arma/corpo para as dez famílias
```

A revisão ordenada está em [MOTION_REVIEW](docs/MOTION_REVIEW.md). O relatório distingue testes executados de validações pendentes em Blender, GPU e telefone físicos.
