# Hero Foundation 03 — produção, rig, animações e exportação (Claude, 03/12/2026)

**Estado: CANDIDATO — aguardando revisão estética do usuário.** Nada foi integrado ao runtime, ao catálogo canônico, ao Animation Lab, a loaders, ao servidor ou a contratos. Branch: `claude/hero-foundation03` (sem merge em `main`).

Missão autorizada pelo usuário em 03/12/2026 (chat do Claude), depois de aprovar a aparência do Blockout03 v15. Divisão vigente: Claude = arte/visual; Codex = engenharia (D-018). O Codex não recebeu tarefas.

## Fase 0 — contexto
- `NARULEM_VISUAL_MASTER_HANDOFF.md` (main@b70433a, blob `daa5fec8…`, SHA-256 `2f0f39ef…494c`) foi lido integralmente. ACK enviado no Brain Link (`BL-NARULEM-VISUAL-HANDOFF-CLAUDE-20261203T071420Z-0b5f`, com correção de hash em `…071434Z-c6bd`). Missão registrada em `BL-NARULEM-HERO-FOUNDATION03-CLAUDE-20261203T071421Z-7e58`. Reserva `branch__narulem__claude_hero-foundation03.lock`.
- Restrições aplicadas: Foundation02 rejeitada; nada copiado de Dead Cells/terceiros; clearance de autoria não é hitbox; o personagem do jogo não foi substituído.

## Fase 1 — corpo (preservando o Blockout03 v15)
Fonte: `art/characters/hero-foundation03/hero_foundation03.blend` (SHA-256 `9c0557782b3b24fc51977cbd844d78d458e6761ae8804ff941d69cab2bd01c13`). Receita: `tools/character_pipeline/hero_foundation03/hf03_body.py`, derivada da receita v15. A silhueta continua medida da `image(6)` (`reference/silhouette.json`, 1,957 mm/px).
- **Mãos e dedos modelados de verdade:** palma com volumes tenar/hipotenar, quatro dedos com 3 falanges cada e polegar com 3 segmentos, em pose relaxada (dedos levemente curvados). Remesh próprio (1,2 mm) para os dedos não se fundirem. Substitui a "luva" da v15.
- **Rosto e crânio:** planos de órbita, arcada, têmpora, maçã, sulco nasolabial, lábios, linha da boca, queixo, ângulo da mandíbula e occipital. A face inferior da mandíbula foi reduzida (menos faixa escura no pescoço).
- **Transições:** suavização ampliada dos perfis medidos (menos faixas horizontais nas pernas e no tronco) e punho arredondado (o antebraço não termina mais em "remo").
- Malha: 5.106 vértices, 10.216 triângulos, 1,833 m, facetada (dissolução planar 8°).
- Revisões em `client/public/art-review/hero-foundation03/review/`: `views_sheet.png` (4 vistas) e `closeups_sheet.png` (mão por 3 ângulos, rosto frente/3⁄4/lado).

## Fase 2 — rig `HeroRig_Blockout03` (87 ossos, 74 deformantes)
- Hierarquia v15 mantida (coluna ×5, pescoço ×2, cabeça, mandíbula, olhos, clavículas, twists de braço/antebraço/coxa/canela, metacarpos + 12 falanges, polegar ×3, pé, dedão, dedos menores, calcanhar), agora **alinhada aos dedos modelados**.
- **Controles IK/FK** (não deformantes): `foot_ik.L/R` + `knee_pole.L/R` (IK de 2 ossos na canela, com Copy Rotation do pé) e `hand_ik.L/R` + `elbow_pole.L/R`. Influência por propriedade no objeto: `ik_legs` (padrão 1) e `ik_arms` (padrão 0 = FK). Ângulos de polo calibrados automaticamente contra a pose de repouso (erro ≤ 0,24 mm nas pernas, 1,3 mm nos braços).
- **Pesos:** heat weights, suavização (3+2 passes) e normalização. Limpeza de influência do braço e da clavícula sobre o tórax (829 vértices). **Correção do quadril:** a articulação do quadril estava na altura da virilha, o que fazia a parte de baixo da pelve pendurar como saia quando a perna balançava; foi subida 7,8 cm (posição anatômica), e 221 vértices passaram a seguir a coxa. Deformação com preservação de volume (dual quaternion).
- **Convenções:** eixo Z local aponta para a frente; +X flexiona para a frente (coluna, quadril, ombro, cotovelo, dedos); o joelho flexiona em −X; no pé e nos dedos do pé, +X levanta a ponta. A abdução usa Z, com o sinal resolvido por lado no script.
- **Testes extremos** (`hf03_review.py`, `review/deformation_report.json`, pranchas `extremos_sheet_a/b.png`): razão de volume em relação ao repouso e pares de faces que se interpenetram (BVH, ignorando faces vizinhas; o repouso já tem 118 pares, por causa da mão inserida no antebraço):

| Pose | Volume | Pares novos |
|---|---:|---:|
| Braços erguidos (clavícula 25° + braço 125°) | 1,22 | 0 |
| Cotovelos 145° | 1,01 | 282 (antebraço encosta no bíceps, contato esperado) |
| Agachamento profundo | 0,98 | 332 (coxa–panturrilha e coxa–abdômen) |
| Torção de tronco/cabeça + mandíbula | 1,00 | 10 |
| Punho + dedos fechados | 1,00 | 339 (dedos uns contra os outros, contato esperado) |
| Chute + passada | 0,99 | 79 |
| Braço cruzado | 1,00 | 98 |

**Limitações conhecidas:** com o braço acima de ~110°, a axila forma uma "membrana" que infla o volume (1,22); isso pede ossos auxiliares de axila ou shape keys corretivas. O agachamento profundo achata a coxa em blocos. Os contatos medidos não distinguem contato anatômico de atravessamento real; a revisão visual continua necessária.

## Fase 3 — animações candidatas (`hero_foundation03_anim.blend`, receita `hf03_anim.py`)
Autoria original por keyframes (sem mocap nem poses de terceiros), com pernas em IK (pé plantado, calcanhar/ponta, alcance garantido baixando a pelve) e braços em FK. Revisadas em vista lateral (a vista do jogo) e em 3⁄4, com correções iterativas: corrida menos agachada e mais humana, braços alternados, rolamento apoiado no chão, lâmina mantida no plano lateral e articulação do quadril.

| Animação | Quadros @24 | Notas |
|---|---:|---|
| Idle com respiração | 48 (loop) | Peito/clavículas/cabeça respiram; leve troca de peso; dedos vivos |
| Caminhada | 32 (loop) | Contato de calcanhar, toe-off, balanço oposto dos braços, rotação de pelve |
| Corrida atlética | 16 (loop) | Tronco ereto (sem inclinação "feral"), quadril alto, voo, braços em ±48° |
| Início da corrida | 14 | Empurrão do pé de trás, inclinação, knee drive → fase 0 da corrida |
| Parada da corrida | 18 | Plantio de frenagem, peso para trás, reorganização dos pés, assentamento |
| Salto | 20 | Antecipação (agacha, braços atrás) → impulso (braços acima, ponta dos pés) → recolhimento no ar |
| Aterrissagem | 14 | Pés à frente → impacto absorvido por quadril/coluna → recuperação |
| Esquiva (rolamento) | 20 | Mergulho, rolamento completo da pelve (FK), contato com o chão por quadro-chave, levantada |
| Postura de combate (espada) | 32 (loop) | Pés escalonados, espada em guarda alta, respiração |
| Ataque básico de espada | 24 | Carga acima do ombro → hold → descarga linear (7–10) → impacto/overshoot → recuperação |

A espada é um proxy original simples (lâmina 0,78 m), preso a `hand.R`; o punho é resolvido para a lâmina ficar no plano lateral. Não altera frame data, janelas, dano ou regras de combate.

## Fase 4 — exportação Blender → sprites (prova de conceito, `hf03_export.py`)
- Câmera ortográfica lateral (personagem olhando para a direita), fundo transparente, material cel em 4 faixas, sol único.
- **Mesmo contrato do Foundation01/motion-v4:** render 256×320 → **64×80 por nearest** (amostra central), **pivô (32,76)** nos pés, alpha binário, **paleta global única de 24 cores** (k-means) + contorno de 1 px.
- Uma tira por animação (`frames×64 × 80`) e um JSON no formato do Animation Lab (id, frames, fps, loop, baseline, status BLOCKOUT, 15 juntas por quadro, pivô, SHA-256 do atlas). Sem registro no catálogo, que é integração do Codex.
- Ataque e postura com espada usam **célula de prévia 144×128** (pivô 72,124), como os proxies de arma. Não são carregáveis pelo loader Library, que exige 64×80; isso fica como **PROPOSTA de contrato** para o Codex.
- Verificação de borda: nenhuma animação 64×80 toca a borda da célula, exceto **4 quadros da esquiva**, onde as pernas estendidas tocam (precisa ajuste de pose ou célula maior).
- Prévias: GIFs 1× e 0,5× (zoom 4×) em `previews/`, gerados por um codificador GIF próprio. Página `client/public/art-review/hero-foundation03/index.html` com play/pausa, quadro a quadro, 1×/0,5×/0,25×, zoom e spritesheet. Testada no navegador (sem erros de console).

## Fase 5 — bibliotecas externas (Quaternius, PixelFX)
**Não executada nesta rodada.** Priorizei terminar e revisar as fases 1–4. Testar exige baixar pacotes e conferir a licença de cada recurso específico, e não deixei isso pela metade. Fica como próxima etapa, sem compras.

## Reprodução
```text
blender -b --factory-startup --python tools/character_pipeline/hero_foundation03/hf03_body.py -- tools/character_pipeline/hero_foundation03/reference/silhouette.json <image6.png> <out> 2200 8
blender -b <out>/hero_foundation03.blend --python tools/character_pipeline/hero_foundation03/hf03_review.py -- <out>/review
blender -b <out>/hero_foundation03.blend --python tools/character_pipeline/hero_foundation03/hf03_anim.py -- <out>/hero_foundation03_anim.blend
blender -b <out>/hero_foundation03_anim.blend --python tools/character_pipeline/hero_foundation03/hf03_export.py -- <out>/export
```
Blender 5.2.3 LTS. A referência `image(6)` não é versionada (uso privado do usuário, sem verificação de direitos de redistribuição); só as medidas derivadas estão no repo. O builder recria a fonte: não rodá-lo por cima de uma edição manual futura sem preservá-la antes.

## Histórico preservado
`art/characters/hero-blockout03/`: fonte do Blockout03 v15, receitas v14/v15, medição da referência, comparação com a silhueta e teste de poses do esqueleto (versão que o usuário aprovou visualmente).

## Pendências
1. Revisão estética do usuário de cada clip (tudo é BLOCKOUT/candidato).
2. Axila com braço muito alto; achatamento no agachamento profundo; quatro quadros da esquiva tocando a borda.
3. Rosto ainda sem olhos/boca modelados; cabelo, roupa e identidade do viajante ainda não foram feitos.
4. Contrato 144×128 para armas e registro no catálogo/Animation Lab: proposta para o Codex.
5. Fase 5 (Quaternius/PixelFX).
6. Versão feminina e retarget/biblioteca por família de armas (Proxy05c etc.) só depois da aprovação.
