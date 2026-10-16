# Codex — tarefa atual

Status: **READY**
Owner: **CODEX**
Lane: **VISUAL / WEAPON ANIMATION POLISH**

# Missão: Weapon Proxy 05c — parry instantâneo + primeiro passe pose-to-pose dos três ataques

## Contexto confirmado

O Proxy 05 foi renderizado e validado tecnicamente, mas a avaliação estética mostrou um limite do método atual:

- `attack_03` chegou mais perto do objetivo porque tem carga perceptível e uma descarga mais forte, porém o usuário avalia que ele chegou a aproximadamente **45%** do resultado desejado; a fase ativa ainda está lenta demais e a espada não ganha velocidade suficiente para parecer um golpe de verdade;
- `attack_01` e `attack_02` continuam parecendo um objeto leve/isopor balançado com interpolação uniforme;
- o parry/defesa visual continua lento demais e precisa chegar à guarda quase instantaneamente;
- o usuário decidiu adotar uma estratégia permanente híbrida: movimentos básicos continuam no pipeline atual; **ataques terrestres e aéreos devem receber acabamento pose-to-pose/quadro por quadro por família de arma**.

Leia também `docs/ANIMATION_PRODUCTION_STRATEGY.md` e trate-a como regra ativa.

Base atual:

- `docs/WEAPON_PROXY_05_REVIEW.md`
- `client/public/art-review/weapon-proxy05/index.html`
- `docs/ANIMATION_PRODUCTION_STRATEGY.md`

## Objetivo

Fazer a primeira aplicação real da nova estratégia no espadão:

1. tornar o parry visual praticamente instantâneo;
2. reautorizar `attack_01`, `attack_02` e a fase ativa de `attack_03` com controle pose-to-pose/quadro por quadro;
3. preservar a ideia positiva do `attack_03` — carga alta + descarga — mas **não preservar seu timing atual como intocável**;
4. manter gameplay, hitboxes e regras lógicas intocados.

## Regra de autoria para os ataques

Não usar a interpolação automática como acabamento final da fase ativa.

O Blender/rig continua sendo usado para anatomia, grip, trajetória, clearance e blocagem, mas o movimento final deve ser construído e julgado como sequência de poses fortes.

Estrutura desejada:

```text
LOAD / ANTICIPAÇÃO
→ HOLD quando fizer sentido
→ RELEASE
→ poucas poses fortes na fase ativa
→ IMPACT / OVERSHOOT
→ FOLLOW-THROUGH
→ RECOVERY
```

Para este piloto, começar testando **3–4 poses/quadros principais na fase explosiva do corte** de cada ataque. Isto não é um limite absoluto: se 5 forem necessários para leitura, use 5; se 3 forem suficientes, não adicionar intermediários só para suavizar.

Requisitos:

- spacing manual claro entre poses;
- grande diferença de velocidade entre preparação e descarga;
- menos in-betweens na parte rápida;
- a lâmina pode viajar muito espaço entre dois frames se isso melhorar impacto e continuar legível;
- preservar anatomia, grip e clearance;
- validar em 1× e stepping;
- não usar VFX para mascarar motion fraco.

## Parry / defesa

O parry não precisa virar um ataque frame-by-frame completo. Ele continua como movimento funcional de resposta rápida, mas pode usar sparse/stepped keys.

Direção visual:

- 0–2 quadros de preparação no máximo se realmente necessário;
- alvo preferido em 24 FPS: pose defensiva principal em **3–6 quadros (0,125–0,25 s)**;
- limite duro: **12 quadros / 0,5 s** para a espada já estar claramente à frente;
- depois da chegada rápida pode existir settle/hold/recovery curto;
- sem arco teatral, sem longa levantada de espada;
- leitura imediata: “defesa/parry”.

### Pose-alvo do parry

- base firme e levemente abaixada;
- espadão atravessado na frente do tronco, em diagonal;
- mãos próximas da linha central;
- cotovelos flexionados;
- tronco compacto;
- lâmina funcionando visualmente como barreira;
- sem wind-up de ataque antes da guarda.

IMPORTANTE: isto é somente apresentação. Não alterar parry window, perfect parry, cooldown, stamina, hitbox, servidor ou regras de combate. Se houver acoplamento lógico que impeça a mudança visual, registrar `BLOCKER` para a lane Sol.

## Attack 01 — lateral

Problema atual: movimento uniforme e leve.

Correção:

- carga legível;
- base/pelve iniciam antes da lâmina;
- breve atraso da arma;
- fase ativa curta e muito mais rápida;
- 3–4 poses fortes como ponto de partida para o corte principal;
- follow-through e recovery absorvem a massa;
- preservar a trajetória lateral já aprovada estruturalmente.

## Attack 02 — ascendente oblíquo

Problema atual: ainda parece a arma sendo arrastada pelo ar.

Correção:

- preparar baixo;
- apoio firme antes da descarga;
- subida da lâmina em poucos frames fortes;
- maior spacing no trecho rápido;
- pelve/peito/ombros com defasagem controlada;
- recovery reorganiza a base;
- preservar a trajetória ascendente oblíqua.

## Attack 03 — descendente diagonal

O conceito atual é parcialmente positivo, mas não está aprovado como final.

Preservar:

- preparação alta;
- hold/carga perceptível;
- sensação de energia acumulada;
- descarga corporal forte.

Corrigir:

- **aumentar claramente a velocidade da espada na fase ativa**;
- reduzir intermediários do corte;
- usar 3–4 poses fortes como ponto de partida para o trecho explosivo;
- tornar o impacto mais seco e imediato;
- manter follow-through/recovery depois da descarga;
- não transformar a preparação em lenta demais só para vender peso.

O objetivo é que a sequência pareça `carregou -> soltou -> bateu`, e não `carregou -> deslizou a espada -> terminou`.

## Regra de custo / reutilização

Este é o conjunto do **espadão como família**, não de um item específico.

Quando aprovado, os ataques poderão ser reutilizados pelos espadões normais do jogo. Armas híbridas ou realmente especiais podem ganhar animações extras em tarefa futura. Não propagar agora.

## Não fazer

- não mexer em outras famílias;
- não adicionar VFX, shake, blur, trail ou hit-stop;
- não alterar gameplay/parry window/dano/stamina/cooldown/hitbox/combo/servidor/saves;
- não reconstruir personagem/arma/rig;
- não produzir biblioteca completa do jogo nesta missão.

## Prévia obrigatória

Criar comparação clara:

- parry antes vs depois, 1× + stepping;
- `attack_01` Proxy 05 vs 05c;
- `attack_02` Proxy 05 vs 05c;
- `attack_03` Proxy 05 vs 05c;
- mostrar visualmente as poses-chave/frames usados na fase ativa de cada ataque;
- mostrar duração da carga, fase ativa e recovery em frames/segundos;
- manter saída sem VFX.

## Critérios de aceitação

- parry chega à guarda em no máximo 0,5 s e idealmente muito antes;
- a pose de parry lê como barreira imediata;
- os três ataques mostram key poses fortes e spacing intencional;
- a fase ativa de cada golpe é nitidamente mais rápida que a preparação;
- `attack_03` mantém a boa ideia de carga, mas agora a lâmina realmente dispara;
- `attack_01/02` deixam de parecer isopor/leque;
- clearance e grips continuam válidos;
- nenhuma regra de gameplay muda.

## Stop condition

Parar após publicar a prévia comparativa e aguardar avaliação estética do usuário. Não propagar para outras armas, inimigos ou bosses ainda.