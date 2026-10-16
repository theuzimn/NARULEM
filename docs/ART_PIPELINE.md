# Pipeline de Arte e Animação — Narulem

## NPC modular 01 — piloto compartilhado (16/10/2026)

Fonte Blender dedicada, uma malha corporal/duas formas,25 ossos/11 sockets/33 módulos; seis composições com biblioteca comum. Cycles CPU 192×256 → nearest 96×128/até 64 cores,432 quadros de idle/gesto/caminhada, mais vistas e catálogo. Prévia isolada em `client/public/art-review/npc-modular01/index.html`. Fonte, reprodução e limites em [NPC_MODULAR_01_REVIEW.md](NPC_MODULAR_01_REVIEW.md). **POLISH**, sem integração ao jogo ou aprovação estética implícita.

## Espadão Proxy 05 — peso e articulação (15/10/2026)

Piloto incremental sobre o Proxy 04: mesma fonte `art/weapons/proxy01/greatsword.blend`, receita `tools/character_pipeline/weapon_proxy05.py`, referência oficial PNG conferida antes da autoria. Três ataques com preparação/carga, aceleração tardia, pelve antecipada e absorção lombar/tórax/cabeça. Malhas, rig de 30 ossos, detector e volumes do04 preservados; guarda/defesa idênticas. Não houve integração ao gameplay.

Fonte salva/reaberta validada em 1.797 amostras, mais 66 nas passagens próximas. Render 288×256 → nearest 144×128/32 cores, cinco clips/228 quadros. Comparação04/05 por ataque com1×/0,5×, pause, stepping, pranchas e curvas de velocidade projetada em `client/public/art-review/weapon-proxy05/index.html`. **POLISH; aprovação estética pendente.** Processo, limites e reprodução em [WEAPON_PROXY_05_REVIEW.md](WEAPON_PROXY_05_REVIEW.md).

## Espadão Proxy 04 — autoria 3D validada (15/10/2026)

O piloto atual usa `art/weapons/proxy01/greatsword.blend`, editado incrementalmente, e a receita `tools/character_pipeline/weapon_proxy04.py`. Os três ataques têm rotas espaciais distintas. O pipeline valida envelopes convexos das malhas avaliadas antes de renderizar: 21 volumes, 204 pares e regiões locais explícitas de costura das articulações. Os guias ficam ocultos no render e não são hitboxes de gameplay.

Fonte salva/reaberta → checagem a cada 1/8 de quadro → render 288×256 → nearest-neighbor 144×128, alpha binário e paleta anterior de 32 cores → cinco atlas e revisão individual em `client/public/art-review/weapon-proxy04/index.html`. São 196 quadros; gameplay e outras famílias permanecem preservados. Aprovação estética pendente. Resultados, reprodução e limites em [WEAPON_PROXY_04_REVIEW.md](WEAPON_PROXY_04_REVIEW.md). O texto PLANEJADO abaixo permanece como histórico da concepção do pipeline.

## Atualização confirmada — 12/10/2026

A Foundation01 e as versões motion-v2/v3/v4 já possuem fontes Blender reais e exports separados do gameplay. Portanto, PLANEJADO no texto histórico abaixo não significa que a fundação ainda precise ser recriada. Detalhes técnicos locais preservados em [ART_PIPELINE_LOCAL.md](ART_PIPELINE_LOCAL.md), [CHARACTER_FOUNDATION_01.md](CHARACTER_FOUNDATION_01.md) e [HEROIC_RUN_REVIEW.md](HEROIC_RUN_REVIEW.md). O runtime Beta0.4 conserva os sprites TypeScript existentes. V4 é a candidata atual em revisão estética, produzida na missão artística anterior; ver [ATHLETIC_RUN_REVIEW.md](ATHLETIC_RUN_REVIEW.md). A importação não alterou clips.

## Status

O pipeline 3D → pixel é **PLANEJADO** para a Beta 0.4 e deve ser validado tecnicamente antes de ser tratado como padrão definitivo.

## Objetivo

Usar 3D como ferramenta de autoria para conseguir:
- anatomia consistente;
- rig reutilizável;
- duas mãos/duas pernas legíveis;
- melhor grip de armas;
- poses fortes;
- animações mais fluidas;
- iteração rápida;
- sprites 2D finais coerentes.

O jogo continua sendo visualmente 2D/pixel.

## Fluxo alvo

```text
modelo 3D original
→ rig/esqueleto
→ animação
→ câmera ortográfica/controlada
→ render low-res
→ pixelização/quantização controlada
→ cleanup manual quando necessário
→ spritesheet/atlas
→ integração no Phaser
```

## Blender

Ferramenta preferencial para modelagem/rig/animação/export quando disponível.

Estrutura sugerida após sincronização do código:

```text
tools/
  character_pipeline/
    blender/
    scripts/
    exports/
    atlases/
    normals/
    masks/
```

Não exigir Blender em runtime.

## Personagem base

Rig alvo inclui pelo menos:
- root;
- pelvis;
- spine/chest;
- neck/head;
- clavículas;
- braços/antebraços/mãos L/R;
- coxas/canelas/pés L/R;
- bones auxiliares de cabelo/tecido/acessórios se úteis.

## Pontos de arma

Padronizar, conceitualmente:
- primary grip;
- secondary grip;
- weapon root/pivot;
- weapon tip;
- trail anchors.

Nomes exatos serão definidos no código/pipeline real.

## Render e pixelização

Princípios:
- tamanho final legível em gameplay;
- nearest-neighbor quando aplicável;
- evitar blur/antialiasing inadequado;
- agrupar valores e volumes;
- palette reduction controlada;
- cel/toon shading se ajudar;
- correção manual dos frames problemáticos.

O sprite final não deve parecer apenas um render 3D encolhido.

## Normal maps

Opcional/seletivo:
- personagem;
- bosses;
- árvores/rochas/estruturas importantes;
- metal/cristais.

Não normal-mapear ruído microscópico sem benefício.

## Animação

Qualidade > quantidade.

Toda animação importante deve considerar:
- anticipation;
- active/action;
- impact quando aplicável;
- follow-through;
- recovery;
- center of mass;
- secondary motion.

### Regra permanente — mão não fica presa ao peito

Para combate com arma, especialmente armas longas ou pesadas, o personagem não pode parecer um torso rígido com a arma girando ao redor da mão.

Requisitos:

- as mãos devem percorrer espaço visível durante a ação;
- cotovelos podem abrir e os braços devem estender de verdade quando o golpe pedir alcance;
- quadril, tronco e ombros acompanham a trajetória;
- o corpo deve transferir peso entre os pés e reposicionar o centro de massa;
- o grip acompanha a arma sem escorregar nem atravessar as mãos;
- a amplitude deve combinar com comprimento, massa aparente e alavanca da família;
- poses de ataque não devem manter as duas mãos permanentemente coladas ao esterno/peito;
- a arma não pode ser a única coisa que muda de posição.

Para armas pesadas, o descanso e a preparação devem comunicar peso antes do golpe. Um espadão, por exemplo, pode descansar baixo/diagonalmente para trás ou ao lado do corpo; a preparação desloca o peso e abre os braços, e o corte usa alcance amplo com extensão clara dos braços e follow-through longo. Não usar uma pose comprimida junto ao peito como padrão para todos os quadros.

Ataques pesados devem parecer mais lentos, longos e comprometidos do que armas leves. O personagem precisa parecer capaz de sustentar e controlar o objeto pela postura, e não prestes a tombar por uma distribuição de peso incoerente.

Esta regra vale daqui para frente para todas as famílias e deve ser verificada em frame stepping antes de aprovação estética.

### Regra permanente — cada família precisa atacar de acordo com a própria forma

Não reutilizar uma gramática de movimento só porque todos os objetos são tecnicamente “armas”. A animação deve comunicar visualmente como aquela silhueta funciona dentro do jogo.

Princípios obrigatórios:

- uma família com lâmina curva/lateral não deve parecer uma lança simplesmente avançando em linha reta;
- uma arma de haste longa não deve usar a mesma leitura corporal de uma adaga curta;
- uma arma de cabeça pesada deve mostrar a massa concentrada influenciando preparação e follow-through;
- uma arma longa e curva, como a foice do Narulem, deve priorizar arcos, varridas e alavanca visual coerentes com sua silhueta, em vez de ser empurrada para frente como se fosse um objeto de estocada;
- espada, espadão, machado, foice, cajado, adaga, manoplas, pá e demais famílias devem ter poses e trajetórias visualmente distinguíveis mesmo em graybox;
- cada `attack_01/02/03` deve fazer sentido com a silhueta da família e formar uma sequência coerente, não três rotações genéricas;
- a trajetória da arma deve nascer do corpo e do grip, não de rotação arbitrária do mesh;
- leitura de gameplay e coerência visual vêm antes de efeitos decorativos.

Isto é uma regra de design/animação do jogo, não uma instrução de uso real de armas. O objetivo é apenas manter a linguagem visual de cada família clara, original e crível dentro do Narulem.

Antes de aprovar uma família, revisar quadro a quadro e perguntar: “se o mesh estivesse cinza, sem VFX e sem nome, ainda daria para reconhecer que tipo de arma está sendo usada pelo movimento?” Se a resposta for não, a animação ainda está genérica demais.

### Regra permanente — trajetória precisa contornar o corpo

Personagem, mãos e arma existem em volume 3D antes da conversão para sprite. Uma animação não pode tratar o corpo como se fosse uma linha sem espessura.

Requisitos obrigatórios:

- arma, mãos e antebraços não podem atravessar barriga, peito, cabeça ou pernas durante a animação;
- a ida e a volta não devem usar exatamente a mesma linha se isso obrigar o rig a cruzar o torso;
- ataques amplos precisam ter deslocamento lateral/vertical real, não apenas rotação no mesmo plano estreito em frente ao personagem;
- preparação, fase ativa e recovery podem ocupar lados/alturas diferentes ao redor do corpo para manter trajetória limpa;
- tangências em que cabo, mão e torso se fundem visualmente devem ser evitadas;
- auto-interseção que já existe no 3D deve ser corrigida no 3D, nunca escondida por pixelização, VFX ou motion blur;
- frame stepping deve confirmar que grip, mãos e lâmina contornam o volume corporal de modo legível na câmera final.

Para armas grandes, a pose de preparação pode deslocar a arma para um dos lados, baixa/diagonal, em vez de manter tudo sobre o eixo central do peito. Os ataques também precisam variar direção, altura e linha de ação; três clips não podem ser apenas o mesmo corte repetido sobre a mesma reta.

### Regra permanente — volumes corporais de clearance/self-collision

Na cena de AUTORIA e VALIDAÇÃO das animações, o corpo deve ser tratado como um conjunto de volumes que não podem ser atravessados. O objetivo é impedir que arma, mãos ou membros “entrem” no personagem para completar uma pose.

Usar proxies simples de colisão/clearance acompanhando o rig, por exemplo:

- cabeça: esfera ou cápsula;
- tórax/abdômen/pelve: cápsulas ou volumes convexos simples;
- braços e antebraços: cápsulas por segmento;
- coxas e canelas: cápsulas por segmento;
- mãos e pés: volumes simples quando ajudarem a detectar interpenetração;
- arma/grip: validar a trajetória contra esses volumes.

Regras de aprovação:

- arma não atravessa cabeça, tronco, braços ou pernas;
- mãos/antebraços não atravessam tórax ou abdômen;
- braços e pernas não se cruzam de forma impossível dentro do mesmo volume corporal;
- se um movimento precisar trocar de lado, ele deve contornar o corpo em 3D;
- qualquer interpenetração evidente em frame stepping reprova o clip;
- esses volumes são guias de animação e podem ficar invisíveis no render final.

Isto NÃO altera hitbox/hurtbox de gameplay e NÃO exige colisão física no runtime. É uma ferramenta de qualidade do pipeline 3D para evitar bugs visuais antes da pixelização.

## Animation Lab

Planejado como ferramenta DEV para:
- escolher animação/arma/stance;
- play/pause;
- frame anterior/próximo;
- 0.25x/0.5x/1x/2x;
- mostrar frame atual;
- visualizar hitbox/hurtbox;
- mostrar grips/pivot/tip;
- visualizar normal map/lighting;
- capturar clips/strips para revisão.

## Regra de validação

Não produzir dezenas de animações em cima de um modelo/rig ruim.

Validar nesta ordem:
1. modelo/silhueta;
2. rig;
3. idle;
4. walk/run;
5. jump/dash;
6. stance;
7. combo de espada;
8. demais armas.

Se uma etapa estiver ruim, corrigir antes de escalar produção.
