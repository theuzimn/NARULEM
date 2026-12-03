# Hero Body Blockout03 — NARULEM

Autor: Claude Code (direção artística). Data: 03/12/2026. Estado: **CANDIDATO v14 — aguardando aprovação estética do usuário.** Nada foi integrado ao jogo nem enviado ao GitHub.

## Pedido do usuário (03/12)
"É pra ficar igual à imagem" — as 4 vistas de `image(6).png` / `narulem_body_reference_exact.png`. A `image(6)` é a referência principal. As folhas lisas "Arcane" servem só de apoio anatômico. A anatomia da Foundation02 não deve ser reutilizada.

## Método (v10+ — ajustado à referência)
1. `measure_reference.py` mede, linha por linha de pixel, a silhueta das figuras da referência (frente careca, lado e costas). O resultado fica em `reference/silhouette.json`, com a máscara em `reference/mask.png`. Escala: 940 px = 1,84 m (1,957 mm/px).
2. `build_blockout03_v14.py` reconstrói o corpo a partir dessas medidas:
   - **Larguras** vêm da vista frontal: tronco, braços, mãos, pernas e cabeça (sem as orelhas).
   - **Profundidades** vêm da vista lateral: tronco, pernas e perfil da cabeça. O nariz vira uma crista na linha média.
   - O lado não mede abaixo da canela, porque a barra do ChatGPT cobre essa área no print. Ali a proporção é mantida a partir da última medida.
   - A musculatura interna (peitoral, abdômen, oblíquos, escápulas, trapézio, eretores, glúteos, quadríceps, panturrilhas) entra como relevo gaussiano da superfície.
   - Depois vêm a união por voxel, os fillets nas axilas, ombros, pescoço, tornozelos e punhos, e a conversão para facetas: colapso simétrico seguido de dissolução planar a 8°.
3. O render usa a mesma escala em pixels da referência. Em `comparacao_referencia.png`, a linha de cima é a referência e a de baixo é o modelo, com o **contorno vermelho da referência sobreposto**.

## Arquivos
- `v14/narulem_hero_body_blockout03.blend` — fonte atual (SHA-256 `C50959E0BBE138BBDFB0D14FEF658E12AE2A877AB3A72044E2D698FDEA577813`).
- `v14/comparacao_referencia.png`, `v14/blockout03_{frente,tres_quartos,lado,costas}.png`, `v14/blockout03_sheet.png`.
- Reproduzir: `blender -b --factory-startup --python build_blockout03_v14.py -- reference/silhouette.json reference/narulem_body_reference_exact.png v14 2200 8`.
- Histórico: `v01`–`v09` (primeira abordagem, a olho; a v09 foi apresentada e o usuário pediu fidelidade total) e `v10`–`v13` (ajuste à silhueta). De cada um ficou só a prancha ou a comparação; os `.blend` intermediários foram removidos porque são reproduzíveis.

## Resultado medido
Altura 1,833 m, largura 0,663 m (mãos incluídas), profundidade 0,287 m, cerca de 6.300 triângulos, simétrico. Frente e lado coincidem com o contorno da referência nas comparações.

## v15 (03/12, pedido do usuário): ombros, braços e esqueleto
- **Ombros um pouco mais para trás:** o centro dos braços segue 55% da linha central do tronco na vista lateral, cerca de 2 cm mais atrás. **Ombros um pouco mais baixos:** −1,4 cm no deltoide, diminuindo até zero perto do cotovelo. **Braços ~8% mais grossos.**
- **Esqueleto `HeroRig_Blockout03`:** 79 ossos, 74 deformantes. Pesos automáticos (heat), 0 vértices sem peso. Hierarquia:
  - `root` → `pelvis` → `spine_01..05` → `neck_01..02` → `head` → `jaw`, `eye.L/R` (os olhos não deformam; ficam prontos para os olhos futuros).
  - `clavicle` → `upper_arm` (+ `upper_arm_twist`) → `forearm` (+ `forearm_twist`) → `hand` → metacarpos `index/middle/ring/pinky_meta` → 3 falanges cada (`_01.._03`) + `thumb_01..03`.
  - `pelvis` → `thigh` (+ `thigh_twist`) → `shin` (+ `shin_twist`) → `foot` → `toe_big`, `toes_small`; `heel` (sem deformação, referência para o pivô do pé).
  - Convenção: o eixo Z local aponta para a frente; rotação +X dobra para a frente (cotovelo, quadril, coluna e dedos) e −X dobra o joelho.
- **Teste de poses** (`teste_poses_esqueleto.png`: guarda, agachamento, braços abertos): o esqueleto deforma o corpo inteiro. Problemas vistos: afundamento na axila com o braço muito levantado, vinco escuro atrás do joelho muito dobrado e dedos que se curvam como bloco, porque a malha ainda tem mãos de "luva". Esses pontos pedem pesos ajustados à mão e dedos modelados.
- Fonte: `v15/narulem_hero_body_blockout03.blend` (SHA-256 `BE0CCA1101A57AD7FEF7A737840409B9985BF4CB0B031486D72378027F42F04E`), receita `build_blockout03_v15.py` (mesmos argumentos da v14).

## Diferenças que ainda existem
- **Costas:** na referência, a figura de costas foi desenhada uns 6% maior que a de frente (ombros com 272 px contra 257 px). As duas vistas não batem entre si; segui a frente e o lado.
- **Abaixo da canela, de lado:** a área está tampada pela interface do print, então os pés seguem a proporção e não a medida.
- **Rosto:** volumes certos de perfil e de frente, mas sem olhos, boca ou cabelo. Por enquanto a cabeça é a versão careca da 1ª figura.
- **Mãos:** dedos fundidos (luva).
- **Facetas e linhas de construção:** os planos do desenho original (linhas pintadas, recortes dos músculos) foram aproximados por relevo e facetamento automático, não copiados plano a plano.
- Pequeno vinco residual na linha do quadril, na frente.
