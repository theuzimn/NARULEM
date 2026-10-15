# Codex — tarefa atual

Status: **READY**
Owner: **CODEX**
Lane: **VISUAL / WEAPON ANIMATION POLISH**

# Missão: Weapon Proxy 05 — peso, inércia e impacto visual do espadão

## Contexto

O Weapon Proxy 04 resolveu o problema estrutural principal: três ataques distintos, trajetória contornando o corpo, volumes de clearance/self-collision e ausência de interpenetrações reprovadas na validação técnica.

O usuário agora aprovou essa fundação como suficientemente boa para continuar, mas identificou um problema estético importante: **o espadão ainda parece leve demais, como se fosse um pedaço de isopor**. A arma é grande, porém sua massa aparente não está sendo vendida pela animação.

Esta missão é um passe de peso/inércia SOMENTE no espadão. Não propagar para outras famílias e não adicionar o pacote final de VFX ainda. Primeiro provar que o movimento cru, graybox/pixel, já comunica massa.

## Leia primeiro

1. `AGENTS.md`
2. `docs/AI_CONTEXT.md`
3. `docs/PROJECT_STATE.md`
4. `docs/ART_PIPELINE.md`
5. `docs/WEAPON_PROXY_04_REVIEW.md`
6. este arquivo

Não fazer varredura ampla do repositório.

## Objetivo

Fazer o espadão parecer realmente pesado sem depender de VFX para esconder animação fraca.

Preservar tudo que já foi conquistado no Proxy 04:

- trajetórias distintas de `attack_01/02/03`;
- clearance/self-collision;
- mãos viajando no espaço;
- braços com extensão real;
- arma contornando o corpo;
- três ataques visualmente diferentes;
- stance baixa/lateral;
- nenhuma alteração de gameplay.

## Problema que deve desaparecer

Reprovar qualquer versão em que:

- a lâmina mude de direção instantaneamente como um objeto sem massa;
- o personagem consiga iniciar/parar o espadão sem esforço visual;
- mãos, braços e torso acompanhem tudo em sincronia perfeita, sem sensação de inércia;
- o golpe mantenha velocidade quase uniforme do começo ao fim;
- a arma pare seca no final do arco;
- o recovery pareça simplesmente “voltar para a pose” em vez de recuperar controle de um objeto pesado;
- o espadão pareça tão fácil de mover quanto uma espada leve.

## Direção de peso/inércia

Não resolver apenas diminuindo o FPS ou deixando tudo lento.

A sensação de peso deve nascer do **timing desigual e da relação corpo ↔ arma**:

- antecipação perceptível antes do movimento principal;
- início com resistência/inércia, como se o corpo precisasse colocar a massa em movimento;
- aceleração clara durante o arco;
- fase ativa mais rápida que a preparação, sem transformar a arma em objeto leve;
- desaceleração/follow-through depois do ponto de maior velocidade;
- o corpo deve absorver e controlar o final do arco;
- pequenas defasagens entre quadril, torso, ombros, mãos e ponta da arma quando visualmente úteis;
- centro de massa e apoio dos pés devem compensar a massa aparente;
- mudança de direção precisa exigir preparação: evitar reversão imediata;
- recovery longo o bastante para vender controle do peso, mas sem tornar a animação cansativamente lenta.

O objetivo é que, mesmo sem cor, partículas, shake ou trail, o observador pense: “isso é pesado”.

## Ataques

Revisar `attack_01`, `attack_02` e `attack_03` do Proxy 04.

Cada um deve manter sua direção atual:

- `attack_01`: arco lateral pesado;
- `attack_02`: ascendente oblíquo;
- `attack_03`: descendente diagonal.

Não trocar novamente a gramática espacial aprovada. O foco é timing, aceleração, inércia, follow-through e recuperação corporal.

A stance/defesa só devem ser ajustadas se necessário para manter continuidade de peso com os ataques.

## Comparação obrigatória

A prévia deve permitir comparar Proxy 04 vs Proxy 05 separadamente para `attack_01/02/03`.

Mostrar:

- reprodução 1× com timing autoral real;
- 0,5× para inspeção;
- pausa e frame stepping;
- identificação clara do clip;
- spritesheet/prancha equivalente;
- se possível, uma visualização simples da velocidade da ponta ou do grip ao longo do tempo para confirmar que o movimento não ficou com velocidade uniforme.

Não usar VFX, shake, blur ou trilhas nesta prévia principal. Precisamos julgar o peso da animação em estado cru.

## Critérios de aceitação

- espadão deixa de parecer leve/isopor;
- preparação comunica esforço e massa;
- arco possui aceleração e desaceleração legíveis;
- mudanças de direção não são instantâneas;
- corpo inteiro absorve o final do golpe;
- follow-through é convincente;
- recovery comunica retomada de controle da arma;
- pés/quadril/tronco/ombros/mãos continuam participando;
- nenhuma colisão/auto-interseção reintroduzida;
- três ataques continuam distintos;
- saída pixelada continua legível;
- nenhuma mudança em dano, stamina, hitbox, cooldown, combo, servidor ou saves.

## Não fazer

- não adicionar VFX final nesta missão;
- não adicionar screen shake/hit-stop ao gameplay ainda;
- não mexer nas outras oito famílias;
- não criar arma final/texturizada;
- não alterar lógica de combate;
- não sacrificar os volumes de clearance para conseguir poses mais dramáticas;
- não mascarar peso ruim diminuindo apenas o playback global.

## Próxima etapa planejada, fora desta missão

Depois de o usuário aprovar o peso cru do espadão, uma missão separada poderá testar game feel visual original do Narulem: trail, partículas, impacto, shake, timing visual e outros efeitos, mantendo sincronização com os contratos de combate.

## Stop condition

Parar quando o espadão Proxy 05 estiver renderizado/pixelado, os três ataques puderem ser comparados individualmente com o Proxy 04 e a sensação de peso puder ser avaliada sem VFX.

Mostrar a prévia e aguardar aprovação estética do usuário antes de qualquer propagação ou passe de efeitos.