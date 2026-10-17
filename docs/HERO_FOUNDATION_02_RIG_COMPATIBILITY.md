# Hero Foundation 02 — compatibilidade de autoria e retarget

Registro de estrutura em 16/10/2026. **POLISH; aprovação estética pendente.** Este documento descreve a compatibilidade de autoria prevista pela receita `tools/character_pipeline/hero_foundation02.py`. Não declara aprovação da malha, resultado final dos testes de deformação ou integração ao jogo.

## Fronteira da compatibilidade

A Foundation 02 usa uma armature de **23 ossos de autoria**, compartilhada pelas formas masculina e feminina. A cadeia atende à direção corporal do projeto, mas **não substitui diretamente** o rig de 24 ossos da Foundation 01 nem o derivado de 30 ossos de motion-v4/armas. Os nomes coincidentes são correspondências semânticas, não matrizes intercambiáveis.

Nenhum contrato de runtime, atlas jogável, ID de combate, lógica de arma, hitbox, servidor ou save foi alterado por esta preparação. Os 23 ossos existem na fonte Blender candidata; não constituem um novo esqueleto exigido pelo jogo. Se uma missão posterior precisar mudar contratos do runtime, essa fronteira deve ser registrada como `BLOCKER` antes da integração.

## Origem e isolamento

O levantamento persistente `art/characters/hero-foundation02/source-inspection.json` inspecionou estas fontes:

| Fonte | Estrutura observada | Papel nesta missão |
|---|---|---|
| `art/characters/npc-modular01/narulem_npc_modular01.blend` | 25 ossos | Origem técnica da superfície e da cadeia humana |
| `art/characters/foundation01/narulem_foundation01.blend` | 24 ossos | Comparação visual histórica, vestida |
| `art/characters/motion-v4/narulem_motion_v4.blend` | 30 ossos | Referência para mapear a cadeia anterior |
| `art/characters/hero-foundation02/narulem_hero_foundation02.blend` | 23 ossos na receita atual | Fonte independente desta candidata |

O construtor abre a fonte NPC como entrada e salva exclusivamente na pasta `hero-foundation02`. Os quatro auxiliares NPC `coat.L`, `coat.R`, `hair` e `bag` são removidos da **cópia candidata**, deixando 21 ossos corporais; dois auxiliares de torção dos antebraços completam os 23. Actions, módulos de roupa e sockets do catálogo NPC não são dependências da candidata. O módulo de cabeça angular e a superfície corporal são adaptados na cópia; o sistema de customização dos NPCs não é incorporado ao herói.

SHA256 da fonte NPC no levantamento: `6ddbb4c4e32c40060ce89dc6f2b7ac46d5f6d49c8bd7a524861f2725a9daf680`. A fonte NPC permanece intacta; a conferência de preservação também deve acompanhar a validação final da missão. Reexportar a fonte hero salva não reconstrói os NPCs. `--build` é uma reconstrução explícita da candidata e não deve substituir uma edição manual sem preservá-la primeiro.

## Cadeia de ossos

```text
root
└─ pelvis
   ├─ spine_lower → spine_upper → chest → neck → head
   │                              ├─ clavicle.L → upper_arm.L → forearm.L → hand.L
   │                              │                              └─ forearm_twist.L
   │                              └─ clavicle.R → upper_arm.R → forearm.R → hand.R
   │                                                             └─ forearm_twist.R
   ├─ thigh.L → shin.L → foot.L
   └─ thigh.R → shin.R → foot.R
```

Os ossos `forearm_twist.L/R` são filhos dos respectivos antebraços, sobre os mesmos segmentos de repouso. As mãos continuam filhas de `forearm.L/R`; o auxiliar distribui roll na superfície por pesos e não acrescenta comprimento à cadeia. A receita usa quaternions e alvos de juntas resolvidos na autoria, preservando comprimentos; isso não equivale a um conjunto completo de controles IK interativos para animadores.

## Pesos, orientação e corretivos de superfície

Os pesos corporais são calculados por difusão de calor sobre a superfície conectada (`ARMATURE_AUTO`) e normalizados após o tratamento de influências indevidas. A receita reduz a influência das pernas sobre a região lombar/costelas e a dos braços sobre a cintura. Os auxiliares de twist ficam fora do cálculo inicial para não competir com os antebraços coincidentes; em seguida recebem uma parcela progressiva dos pesos do antebraço. Grupos usados apenas por modificadores de superfície são identificados como `non skin` e não entram na soma dos pesos dos ossos.

`limb_bone()` orienta o roll a partir do plano real formado por ombro–cotovelo–punho ou quadril–joelho–tornozelo, comparado ao plano de repouso. Uma rotação que apenas alinha os eixos longitudinais não determina corretamente o lado da dobra. O retarget futuro deve conservar esta orientação dos planos, além dos alvos das mãos e dos pés.

A malha possui relaxamento local pós-deformação em cotovelos, joelhos, tornozelos e região lombar. O modificador `Physical crease relaxation | no subdivision` atua somente no grupo `Joint crease relaxation | non skin`, com fator 0,55 e 12 iterações. Ele desloca os vértices existentes, sem subdivisão, mantendo a topologia facetada. Trata-se de correção da superfície 3D avaliada, sem máscara de pixels ou simulação dinâmica de tecido.

A carga de duas mãos e as poses com braços baixos usam um corretivo local de axila editável. A propriedade `rig['axilla_corrective']` controla o fator do modificador `Axilla fold corrective | authored control` por `0.55 * load`, limitado ao grupo `Axilla corrective | non skin`. As actions `HERO02_greatsword_load`, `HERO02_neutral`, `HERO02_idle` e `HERO02_weight_study` gravam valor 1; as demais poses gravam 0. O controle faz parte da fonte e das actions salvas, de modo que a superfície corrigida é a mesma submetida à validação e ao render. Não deve ser descartado ao exportar ou retargetar a action.

Essas correções são específicas da fundação e dos testes autorados. Clips novos exigem nova revisão de deformação/clearance e podem precisar de ajustes de pose, pesos ou corretivos próprios. A existência dos modificadores não comprova ausência contínua de interpenetração e não substitui a inspeção 3D das novas animações.

## Mapeamento semântico com as fontes anteriores

| Função | Foundation 01 / derivado de 30 ossos | Foundation 02 | Trabalho posterior necessário |
|---|---|---|---|
| Deslocamento geral | `root` | `root` | Converter eixos e origem, preservando apoio |
| Pelve / quadril | `pelvis` | `pelvis` | Recalibrar altura, offset dos quadris e contrarrotação |
| Coluna | `spine`; no derivado, também `spine_lower` e `spine_upper` | `spine_lower` → `spine_upper` | Redistribuir flexão e twist; não copiar as três curvas antigas simultaneamente |
| Peito | `chest` | `chest` | Preservar a intenção de defasagem com a pelve em outro comprimento de torso |
| Pescoço / cabeça | `head`; `neck` auxiliar no derivado | `neck` → `head` | Resolver a hierarquia contínua nova e a orientação da cabeça |
| Cintura escapular | Ombros posicionados pela autoria dos braços; sem ossos `clavicle` próprios | `clavicle.L/R` | Derivar abertura, elevação e protração; não congelar as clavículas |
| Braço / cotovelo | `upper_arm.L/R`, `forearm.L/R` | Mesmos nomes | Retarget de alvos, comprimentos, eixos locais e poles dos cotovelos |
| Torção do antebraço | Sem par equivalente dedicado | `forearm_twist.L/R` | Distribuir roll de acordo com a empunhadura e validar a superfície |
| Punhos / mãos | `hand.L/R` | `hand.L/R` | Reposicionar grips e orientar punhos sem alongar os braços |
| Pernas / pés | `thigh.L/R`, `shin.L/R`, `foot.L/R` | Mesmos nomes | Recalibrar joelhos, alcance e contato do pé |
| Roupa, cabelo e bolsa | Lenço, abas, cabelo; `pouch` no derivado | Ausentes nesta fundação neutra | Trabalhar somente em missão futura de roupa/cabelo |

A Foundation 01 liga `upper_arm` diretamente a `chest`. A Foundation 02 intercala `clavicle`, portanto copiar `matrix_basis` ou curvas locais de braços não preserva a pose global. No derivado de 30 ossos, `spine_lower/upper` coexistem com `spine`, e `neck` não reproduz a cadeia da candidata. A presença de nomes iguais não elimina essas diferenças.

## Eixos, offsets e comprimentos

A fonte anterior foi autorada com frente em **+X**, lateral em **Y** e altura em **Z**. A nova base usa frente em **−Y**, lateral em **X** e altura em **Z**. Para correspondência geométrica inicial, a conversão de vetores é `(x, y, z) anterior → (y, −x, z) novo`, uma rotação de −90° em Z. Essa conversão alinha os eixos globais; não resolve os rolls de repouso nem os offsets locais de cada osso.

Exemplos arredondados do levantamento, em unidades de autoria equivalentes a metros:

| Segmento | Foundation 01 / motion-v4 | Foundation 02, repouso herdado da cadeia corporal NPC |
|---|---:|---:|
| Braço superior | 0,2955 | 0,3337 |
| Antebraço | 0,2851 | 0,2604 |
| Mão | 0,0869 | 0,1154 |
| Coxa | 0,4550 | 0,4110 |
| Canela | 0,4550 | 0,4303 |
| Lombar + parte superior da coluna | 0,4802 no conjunto antigo | 0,2000 + 0,2000 |

O ombro esquerdo de repouso anterior inicia aproximadamente em `(−0,049, +0,235, 1,494)`; na cadeia nova, em `(+0,235, 0, 1,490)`. A cabeça tem segmento de 0,3403 na fonte anterior e 0,2300 na nova cadeia. Essas diferenças exigem ajustar alvos e orientação na fonte, não aplicar uma escala uniforme aos canais antigos. A representação humana completa da nova base também deve ser preservada ao escolher câmera e pixelização.

## Sockets e gabarito de empunhadura

`hero_grip.L` e `hero_grip.R` são empties de autoria, parentados a `hand.L` e `hand.R`. A receita coloca cada referência no meio do segmento da mão em repouso. Eles não substituem automaticamente pivôs, projeções ou contratos de mãos dos exports anteriores.

O objeto `Two hand grip gauge | no gameplay` é um gabarito simples para inspecionar a relação das mãos nas poses de carga, guarda diagonal e follow-through. Ele não é o espadão final, não possui hitbox e não define alcance, dano ou janela de ataque. O retarget futuro deverá fixar papéis de mão principal/apoio, offsets sobre o cabo real e orientação dos punhos, validando contato e clearance em 3D.

## Continuidade após aprovação

**PLANEJADO, não executado nesta missão:** adaptar offline as intenções do Proxy 05c ao corpo aprovado, começando por apoio, pelve, coluna e ombros, e depois resolver mãos/arma. Medir alcance e apoio, validar deformação e clearance, renderizar e comparar pixels antes de propor qualquer integração.

O mapeamento acima reduz a investigação inicial, mas não é um retarget automático pronto nem uma garantia de que clips antigos funcionem sem ajuste. Esta missão termina na fundação e na sua prévia. O Proxy 05c permanece pendente; aprovação técnica da estrutura não concede aprovação estética ao corpo.

## Apoio e ombros após o estudo de referência

Os braços neutros foram baixados e o plano do cotovelo foi revisado sem mover livremente os ombros. A clavícula inicia no ponto transformado do tórax e mantém seu comprimento; o úmero inicia exatamente em sua extremidade. O relatório de 122 amostras também confere essas ligações, o centroide volumétrico corporal contra o apoio das solas e a deriva vertical das solas. A estimativa usa densidade uniforme, não é simulação de massa humana. O exercício original `HERO02_weight_study` aplica compressão, extensão rápida e recuperação com os pés plantados, sem ataque final.
