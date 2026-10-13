# Validação — NARULEM BETA 0.2

Ambiente: Windows, Node.js 24.19, npm 11.17, Chromium/Playwright, 01/10/2026. Dependências exatas no lockfile. Testes isolados não acessam os saves reais.

## Resultados

| Verificação | Resultado |
|---|---|
| npm install + atualização do lockfile | Concluídos; 0 vulnerabilidades reportadas |
| npm run lint | Sem erros/avisos |
| npm run typecheck | TypeScript estrito incluindo geradores de arte |
| npm run build | Cliente Vite e servidor Node compilados |
| npm test | 45 testes em 5 arquivos |
| npm run test:multiplayer | 8 conexões, progressão cooperativa, equipamento remoto e SQLite após reinício |
| npm run test:browser | Dez categorias com input real, interface, dois jogadores, touch, console e assets |
| npm run test:production | HTTP, WebSocket, health e recusa de DEV mesmo com variável ligada |
| npm run test:audio | Web Audio cria contexto e osciladores reais; saída silenciada |
| npm run test:performance | Seis cenários; dados brutos em test-results/performance-benchmark.json |

## Cobertura de regras

Os testes preservam as verificações da alpha: movimento, inputs inválidos, salto, dash, stamina, parry, stagger, inventário, drops pessoais, mineração, NPCs, quest, segredo, três fases do boss, primeira vitória, morte, respawn, autenticação, rate limiting, sanitização, origem e DEV local.

A Beta acrescenta preparação/ativo/recuperação, mira travada, limite de contatos por alvo, duas batidas das adagas, corredor da lança, combos pesados, custo de stamina, cancelamento por dash, propriedade e cooldown ao equipar, migração da espada legada, pendência de recompensas e passivas efetivas. Um teste obtém as 30 armas por interações reais de NPC/caverna/quest/segredo/boss/drops dentro da simulação. Os PNGs e fontes distribuídos também são verificados contra os contratos de animação/inventário.

A integração envia equipar/desequipar pelo WebSocket, observa todas as dez categorias no snapshot recebido por outro jogador e verifica katana equipada após reinício do processo. Os ataques legais derrotam inimigos e boss de HP completo. Fixtures encurtam deslocamentos e suspendem ofensiva em trechos determinísticos; isso comprova regras e persistência, não balanceamento humano.

## Navegador e inspeção

Chromium usa `?renderer=canvas&audio=off`. Foram acionados teclado, mouse e interface para movimento, pulo, dash, parry, técnica Q, diálogo, inventário, troca de arma, chat sanitizado, ajustes e reconexão. As dez categorias atingem inimigos após a preparação, com recuperação respeitada. O timing de entrada de um golpe inimigo no perfect parry é colocado por fixture após o clique direito real.

Touch emulado em 844×390 e 390×844, com eventos de toque reais enviados ao Chromium para joystick/pulo, botões de 44px ou maiores, inventário aberto e ausência de overflow horizontal. O Weapon Lab é aberto em servidor isolado com autorização local explícita, verificando 30 opções, concessão/equipamento real e depuração. A sessão normal não recebe esse acesso.

Capturas em `test-results/`: login, vila, inventário, comparação/tooltip, ajustes, floresta, ruínas, caverna, arena, entrada do boss, cinco armas em combate, perfect parry, dash, técnica, Weapon Lab e mobile em ambas orientações. Foram inspecionadas visualmente. As revisões corrigiram enquadramento, sobreposição de vegetação, arma fora da mão, título duplicado do boss e limite visível do efeito de fase.

## Performance observada

Benchmark separado, uma janela renderizando, GPU desativada, Canvas por CPU e áudio desligado. Aquecimento de 2,5s, 30 amostras espaçadas em 160ms por cenário. Os clientes adicionais são conexões WebSocket, não oito navegadores renderizando.

| Cenário | Viewport | FPS mín./med./máx. | Atores máx. | Partículas/efeitos máx. | Objetos da cena | Heap JS aprox. |
|---|---|---|---:|---:|---:|---:|
| Vila, uma sessão |1440×900|36 /36 /37|1|0|135|10 MB|
| Vila, oito jogadores |1440×900|38 /38 /39|8|0|142|10 MB|
| Bosque, inimigos e combate |1440×900|41 /43 /46|5|25|140|10 MB|
| Boss fase 3, combate |1440×900|44 /46 /46|2|11|101|10 MB|
| Touch emulado, paisagem |844×390|59 /60 /60|1|0|135|10 MB|
| Touch emulado, retrato |390×844|60 /61 /61|1|0|135|10 MB|

`performance.memory` é aproximado e NÃO inclui toda a memória de imagens decodificadas, texturas ou processos. Canvas não expõe contagem confiável de draw calls; registramos `null`. Objetos de cena não são draw calls. FPS é a estimativa do loop Phaser e pode ultrapassar 60 por amostragem. Esses dados não são uma promessa de desempenho em outros equipamentos.

Geometria estática complexa é rasterizada uma vez; texturas de cenário são removidas na troca de região. Partículas têm pool de 100, círculos 20, rótulos 18 e pós-imagens 6, com orçamento de 28/60/100 conforme qualidade. O teste funcional captura imagens e alterna contextos, portanto sua amostragem adicional em `performance.json` não substitui este benchmark.

## Limites e avisos

- Sem avaliação em celular físico, Wi-Fi entre aparelhos ou GPU real/WebGL. O teste de 8 conexões não é ensaio prolongado de carga.
- Áudio procedural implementado e opt-in pelo gesto inicial; a mistura não foi avaliada por audição física neste ambiente. Teste adicional com áudio habilitado e saída silenciada confirmou um AudioContext e sete osciladores reais, sem erro de JavaScript; a qualidade auditiva permanece sem avaliação física.
- Sem compensação de latência para hits e sem reconexão automática; balanceamento pede playtests de 2–4 pessoas.
- Hurtboxes e alcances são volumes simplificados de gameplay, não colisão pixel a pixel.
- Vite sinaliza bundle acima de 500kB, principalmente Phaser: aproximadamente 1,31 MB bruto/370kB gzip. O aviso não impede build.
- npm informa a política local de scripts de instalação do esbuild; assets/build/testes executaram normalmente.

