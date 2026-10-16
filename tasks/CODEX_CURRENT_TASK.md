# Codex — tarefa atual

Status: **READY**
Owner: **CODEX**
Lane: **VISUAL / WEAPON ANIMATION POLISH**

# Missão: Weapon Proxy 05b — parry instantâneo + calibrar peso dos ataques 01/02

## Contexto confirmado

O Proxy 05 foi renderizado e validado tecnicamente. O usuário avaliou a prévia e deu feedback estético claro:

- `attack_03` foi o primeiro golpe que comunicou uma melhora grande de peso: preparação alta sustentada por ~1–1,5 s, seguida de descarga rápida/forte e impacto legível. **Preservar esse ataque como referência positiva.** Não reautorá-lo nesta missão salvo necessidade mínima de comparação/empacotamento.
- `attack_01` e `attack_02` ainda parecem um objeto leve/isopor sendo balançado de forma reta. O problema não é simplesmente falta de lentidão; falta contraste entre carga, aceleração, descarga e absorção corporal.
- a animação visual de parry/defesa está lenta demais: hoje parece gastar ~1–2 s levantando a espada. Para parry isso está errado. A resposta deve parecer praticamente instantânea, com a lâmina chegando à frente do corpo muito cedo.

Base atual: `docs/WEAPON_PROXY_05_REVIEW.md` e `client/public/art-review/weapon-proxy05/index.html`.

## Objetivo

Fazer uma micro-iteração somente no espadão:

1. regravar/refinar a animação visual de parry/defesa para resposta imediata;
2. recalibrar `attack_01` e `attack_02` usando os princípios de timing que funcionaram em `attack_03`;
3. preservar `attack_03` como benchmark positivo;
4. manter gameplay, hitboxes e regras lógicas intocados.

## Parry / defesa — regra principal

O parry não deve ter wind-up longo.

Direção visual:

- no input visual, a espada deve **snapar** para a posição defensiva à frente do personagem;
- pouca ou nenhuma antecipação: 0–2 quadros de preparação, se necessária para não parecer erro de pose;
- alvo preferido em 24 FPS: atingir a pose defensiva principal em aproximadamente **3–6 quadros (0,125–0,25 s)**;
- limite duro: **até 12 quadros / 0,5 s** para a espada já estar claramente à frente e pronta visualmente;
- depois da chegada rápida pode existir settle/hold/recovery curto, mas a proteção visual não pode depender desse tempo posterior;
- evitar arco bonito porém lento, pose teatral ou preparação de ataque antes do bloqueio;
- a sensação desejada é quase de “teleporte controlado” da arma para a guarda, sem literalmente quebrar rig/clearance.

### Pose-alvo visual enviada pelo usuário

A referência visual mais recente do usuário define melhor a intenção do parry:

- personagem firme, levemente abaixado e com base aberta;
- espadão **já atravessado na frente do tronco**, em diagonal ascendente;
- mãos próximas da linha central do corpo, sem o cabo ficar jogado muito para trás;
- lâmina cobrindo visualmente peito/ombro e criando uma barreira imediata;
- cotovelos flexionados para absorção, não braços totalmente estendidos;
- tronco compacto e preparado para receber impacto;
- sem grande arco preparatório antes de chegar nessa guarda;
- a leitura no primeiro instante deve ser claramente “defesa/parry”, não “começo de ataque”.

Não copiar detalhes cosméticos/personagem da imagem; usar somente composição corporal, orientação da lâmina e leitura defensiva.

IMPORTANTE: isto é **somente animação/apresentação**. Não alterar janela lógica de parry, perfect parry, cooldown, stamina, hitbox, servidor ou regras de combate. Se o clip visual estiver acoplado a timing lógico que impeça a mudança, registrar `BLOCKER` para a lane Sol em vez de mudar gameplay.

## Ataque 03 = benchmark positivo

Usar `attack_03` do Proxy 05 como exemplo interno do que o usuário aprovou em princípio:

- preparação perceptível;
- energia acumulada antes da fase ativa;
- forte diferença de velocidade entre preparação e descarga;
- aceleração tardia;
- sensação de o corpo inteiro liberar a energia;
- impacto com consequência corporal;
- follow-through/recovery que absorve a massa.

Não copiar a trajetória espacial do ataque 03 para os outros. Copiar apenas a **gramática temporal e corporal**.

## Ataque 01 e ataque 02 — correção

Ambos ainda parecem “isopor reto”. Corrigir sem mascarar o problema reduzindo playback global.

Requisitos:

- aumentar o contraste `load -> release`;
- permitir um pequeno momento de arma atrasada enquanto base/pelve começam;
- tornar a fase ativa nitidamente mais rápida que a preparação;
- mostrar pés/base estabilizando antes da descarga;
- pelve iniciar e peito/ombros responderem com defasagem controlada;
- braços/mãos não moverem a lâmina em velocidade quase uniforme;
- evitar sensação de arrastar a espada no ar como um leque;
- depois do pico, torso/ombros/pelve devem absorver e reorganizar o equilíbrio;
- mudanças de direção não podem ocorrer instantaneamente sem custo corporal;
- preservar as trajetórias aprovadas: `attack_01` lateral pesado, `attack_02` ascendente oblíquo;
- preservar clearance/self-collision e grips.

## Não fazer

- não alterar `attack_03` artisticamente nesta missão;
- não mexer nas outras famílias;
- não adicionar VFX, shake, blur, trail ou hit-stop para esconder motion fraco;
- não alterar gameplay/parry window/dano/stamina/cooldown/hitbox/combo/servidor/saves;
- não reconstruir personagem/arma/rig;
- não propagar o resultado automaticamente.

## Prévia obrigatória

Criar comparação clara:

- parry/defesa antes vs depois, em 1× e stepping;
- `attack_01` Proxy 05 vs 05b;
- `attack_02` Proxy 05 vs 05b;
- `attack_03` Proxy 05 exibido como **referência positiva preservada**, sem reautoria;
- mostrar tempo até a pose principal do parry em frames e segundos;
- manter saída sem VFX para julgar movimento cru.

## Critérios de aceitação

- parry chega à guarda visual muito cedo e não parece um ataque sendo preparado;
- em no máximo 0,5 s a espada já está claramente posicionada à frente;
- a pose principal do parry lê visualmente como uma barreira diagonal à frente do tronco, com corpo compacto e base firme;
- attack_01/02 mostram carga, aceleração, descarga e absorção com contraste semelhante ao princípio que funcionou no attack_03;
- attack_01/02 deixam de parecer espada leve/isopor movida em velocidade quase constante;
- attack_03 permanece visualmente idêntico como benchmark;
- clearance e grips continuam válidos;
- nenhuma regra de gameplay muda.

## Stop condition

Parar após publicar a prévia comparativa e aguardar avaliação estética do usuário. Não propagar para outras armas nem iniciar VFX.