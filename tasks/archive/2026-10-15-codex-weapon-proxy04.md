# Codex — tarefa atual

Status: **DONE — aprovação estética pendente**
Owner: **CODEX**
Lane: **VISUAL / WEAPON ANIMATION POLISH**

# Missão: Weapon Proxy 04 — corrigir trajetória do espadão, auto-interseção e variedade de ataques

## Contexto

O usuário revisou o espadão piloto do Weapon Proxy 03. Houve melhora real em hand travel e duração, mas surgiu um erro visual grave: em partes do movimento, mãos/braços/arma voltam pela mesma faixa estreita em frente ao personagem e parecem atravessar a região da barriga/torso.

O golpe está lendo como se toda a trajetória existisse numa única linha/plano frontal muito estreito. Isso faz a arma retornar **por dentro do corpo** em vez de contornar o corpo com uma trajetória espacial coerente.

Esta missão deve corrigir esse problema antes de qualquer propagação para outras famílias.

## Leia primeiro

1. `AGENTS.md`
2. `docs/AI_CONTEXT.md`
3. `docs/PROJECT_STATE.md`
4. `docs/ART_PIPELINE.md`
5. `docs/WEAPON_PROXY_03_REVIEW.md`
6. este arquivo

Não faça varredura ampla do repositório.

## Objetivo

Revisar SOMENTE o espadão piloto para que:

- arma, mãos e antebraços nunca atravessem o torso/abdômen;
- a trajetória tenha deslocamento lateral real no espaço, não apenas uma linha frontal;
- preparação, fase ativa e recuperação usem lados/alturas diferentes ao redor do corpo;
- o espadão possa começar baixo e diagonal perto de um lado do quadril/perna, quando coerente;
- os ataques não sejam todos variações de um único corte vertical para cima;
- `attack_01`, `attack_02` e `attack_03` sejam visualmente distintos e componham uma sequência plausível para uma arma pesada dentro do jogo.

Não alterar gameplay, hitboxes, dano, stamina, cooldowns ou lógica de combo.

## Bug que deve desaparecer

Reprovar qualquer clip em que:

- mão/arma retornam pelo centro da barriga ou do peito;
- a arma cruza visualmente o torso como se não existisse volume corporal;
- o grip percorre praticamente a mesma linha reta na ida e na volta;
- toda a animação parece ocorrer sobre uma única “régua” em frente ao personagem;
- a arma só muda de ângulo enquanto a posição espacial das mãos continua presa;
- o personagem parece cortar apenas de baixo para cima em todos os ataques;
- os três ataques parecem o mesmo movimento com pequenas variações.

## Regra espacial obrigatória

Pensar o personagem e a arma em 3D antes da pixelização.

A trajetória precisa ter **profundidade/lateralidade** suficiente para contornar o corpo. O retorno não pode simplesmente inverter a mesma curva atravessando o torso.

Em frame stepping:

- o grip deve mudar de posição lateral e vertical;
- a lâmina deve passar ao redor do volume corporal, não através dele;
- mãos, antebraços e arma devem manter separação visual suficiente do torso;
- se houver cruzamento de frente para trás, ele precisa ocorrer por uma rota espacial coerente e legível na câmera 2D;
- evitar tangências em que mão, cabo e barriga se fundem num único bloco de pixels.

## Volumes corporais de clearance obrigatórios

Nesta missão, a cena de animação deve tratar o personagem como um conjunto de volumes NÃO atravessáveis para fins de autoria/validação.

Criar ou usar proxies simples acompanhando o rig para pelo menos:

- cabeça;
- tórax/abdômen/pelve;
- braços e antebraços;
- coxas e canelas;
- mãos/pés quando necessário para detectar interpenetração visual.

Esses volumes podem ser cápsulas, esferas ou formas simples. Eles não precisam aparecer no render final.

A arma, o cabo, as mãos e os membros devem respeitar esses volumes durante todo o clip. Se a trajetória precisar trocar de lado, ela deve contornar o corpo em 3D.

IMPORTANTE:

- isto NÃO altera hitbox/hurtbox de gameplay;
- não adicionar física/runtime nova ao jogo;
- é uma ferramenta de validação do Blender/pipeline;
- qualquer interpenetração clara em frame stepping reprova a animação.

## Direção do espadão

### Stance

Manter a leitura de arma pesada.

Preferir uma preparação que deixe o espadão:

- baixo/diagonal;
- deslocado para um dos lados do corpo;
- com as mãos fora do centro do peito;
- com base estável e centro de massa compatível.

Não manter a lâmina vertical colada ao torso como pose principal.

### Attack 01

Criar um ataque amplo com direção própria, usando deslocamento lateral claro. Pode ser um arco pesado de um lado para o outro, desde que seja coerente visualmente e não atravesse o corpo.

### Attack 02

Deve contrastar com Attack 01. Usar outra direção/altura/linha de ação, mantendo peso, duas mãos e hand travel. Não reciclar o mesmo arco simplesmente invertido se isso causar auto-interseção.

### Attack 03

Refazer o piloto atual de modo que mantenha a melhora de hand travel, mas elimine completamente o retorno por dentro do corpo. Deve ter preparação e finalização próprias, com trajetória legível e diferente dos dois ataques anteriores.

Os três ataques precisam ter variedade clara: por exemplo, mudança de lado, altura e sentido do arco. Não é necessário seguir um padrão específico de outra obra; criar movimentos originais adequados ao Narulem.

## Corpo inteiro

Preservar e melhorar as regras do Proxy 03:

- mãos viajam no espaço;
- braços estendem de verdade quando o arco pedir alcance;
- ombros, tronco e quadril acompanham;
- base/pernas compensam o peso;
- follow-through e recovery continuam longos;
- nenhuma mão fica presa ao esterno;
- nenhuma parte do espadão atravessa o corpo.

## Preview obrigatório

O usuário informou que no preview anterior conseguia perceber principalmente um ataque e não conseguia revisar bem os outros.

Nesta missão, a prévia deve permitir ver **separadamente**:

- `stance_idle`;
- `attack_01`;
- `attack_02`;
- `attack_03`;
- `defend_parry_test` se alterado.

Para `attack_01/02/03`, fornecer:

- reprodução 1x;
- opção ou material equivalente para frame stepping/spritesheet;
- identificação clara do nome do clip;
- comparação suficiente para perceber trajetória, hand travel e ausência de auto-interseção.

Não esconder os três ataques em um único preview difícil de inspecionar.

## Pixelização

Continuar o pipeline 3D -> low-res -> pixel.

A saída de revisão precisa continuar pixelada, mas a pixelização não pode mascarar:

- braço atravessando torso;
- arma atravessando corpo;
- grip quebrado;
- mão desaparecendo dentro do personagem;
- tangências confusas.

Se o erro existe no 3D, corrigir no 3D; não tentar “consertar” apenas no sprite final.

## Critérios de aceitação

- nenhuma auto-interseção visível de arma/mãos/braços com torso;
- nenhuma interpenetração clara com cabeça, braços ou pernas;
- volumes de clearance acompanham o rig e são usados na revisão;
- grip não cruza a barriga no retorno;
- trajetória usa espaço lateral/vertical de forma legível;
- stance mantém arma pesada fora do centro do peito;
- `attack_01`, `attack_02` e `attack_03` são claramente diferentes;
- não existem três ataques baseados no mesmo corte vertical;
- corpo inteiro participa;
- hand travel do Proxy 03 é preservado ou melhorado;
- saída pixelada continua legível;
- preview permite revisar cada ataque separadamente;
- gameplay permanece intacto.

## Não fazer

- não tocar nas outras famílias ainda;
- não criar armas finais/coloridas;
- não alterar servidor/stats/hitboxes;
- não propagar este padrão antes da aprovação estética;
- não usar VFX para esconder trajetória ruim;
- não iniciar nova família na mesma missão.

## Stop condition

Parar quando o espadão Proxy 04 estiver renderizado/pixelado, os três ataques puderem ser revisados individualmente e a auto-interseção estiver eliminada.

Mostrar a prévia e aguardar aprovação do usuário antes de qualquer propagação.


## Execução em andamento

Base `132acb9`, branch `codex/weapon-proxy04`. Produção somente do espadão. Auditoria auxiliar delimitada ao detector 3D e volumes de clearance: necessária para validar de forma independente a auto-interseção que o pipeline anterior não verificava. Nenhuma produção paralela de armas ou alteração de gameplay.

## Resultado — 15/10/2026

Espadão Proxy 04 produzido e validado: cinco clips/196 quadros, três trajetórias distintas, 1.541 amostras da fonte reaberta e 66 amostras locais adicionais sem colisões reprovadas. Detector: 228 controles. Outras oito armas, gameplay e saves preservados. Prévia individual 1×/stepping em `client/public/art-review/weapon-proxy04/index.html`. Detalhes e evidências em `docs/WEAPON_PROXY_04_REVIEW.md`. Parar neste piloto; aprovação estética pendente.

## Entrega e pendência operacional

Produção enviada a main no commit `3f0bd3b57191daf5257f3300e2c78841648fcd85` e verificada pelo HEAD remoto e pelos hashes dos 17 binários. Limpeza bloqueada pela revisão automática (`blocked by policy`, sem motivo adicional): 539 arquivos / 20.808.032 bytes ainda locais; 0 bytes liberados. Não houve nova tentativa nem remoção de temporários históricos. Aprovação estética continua pendente; não iniciar outras famílias.
