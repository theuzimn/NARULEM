# Weapon Proxy 05 — peso e articulação do espadão

**POLISH — candidata renderizada, aprovação estética pendente.** Somente o piloto. Base preservada: Proxy 04, commit `b3e97391935a96c177b083e7f8546877c8018ced` (fonte SHA256 `81f04b30fdc785b618d817383a5404e9daa4a215b80566e7d47a425e774cd84a`).

## Referências conferidas antes da autoria

A prancha oficial `references/weapon_proxy05_motion_board.png` foi recebida como anexo, aberta e inspecionada visualmente. PNG 1448×1086, SHA256 `695a91c238a72e62f03bf75dea0939e1aee787088fac6bd50014cfd367131d76`. O SVG truncado foi excluído; substituição e desbloqueio confirmados no GitHub em `b3e9739`. A imagem efetivamente recebida tem oito painéis, agrupando carga, três direções de corte, follow-through, guardas e variante rotacional. O elenco maior descrito na missão é vocabulário, não uma solicitação de clips extras.

Influência aplicada: base ampla/baixa, preparação sustentada na perna traseira, plantio antes da descarga, extensão dos braços e reorganização do equilíbrio após o arco. Prancha conceitual não fornece colisões ou anatomia válidas automaticamente. As poses não foram copiadas literalmente e a variante giratória não foi implementada.

O estudo esportivo `MOTION_REFERENCE_STUDY_2026_10_15.md` forneceu relações de timing: Ref A/baseball para load/plant/pelve antes das mãos; Ref D/golfe para separação pelve–peito e continuação; Ref G/tênis para recuperação/overlap controlado. Os vídeos privados não foram reabertos nesta missão nem copiados para o repositório.

## Autoria incremental

Receita `tools/character_pipeline/weapon_proxy05.py`, orientações/IK em `weapon_proxy05_poses.json`, fonte editável existente `art/weapons/proxy01/greatsword.blend`. Reutiliza a base espacial do Proxy 04 e o detector inalterado `weapon_proxy04_clearance.py`; não reconstrói personagem/arma. Os guias conservam o prefixo `CLEARANCE04 | ` por serem os mesmos volumes de autoria, invisíveis no render e sem ligação com hitboxes do jogo.

- Ataque 01: arco lateral, carga sustentada e aceleração tardia, finalização ampla e retorno elevado por fora.
- Ataque 02: ascendente oblíquo, carga baixa, extensão ascendente e absorção antes de reorganizar a guarda.
- Ataque 03: descendente diagonal, preparação alta mais longa, descarga curta e retomada controlada por fora do tronco.

O tempo autoral é remodelado por curvas monotônicas próprias de cada ataque. O playback continua 24 FPS/1×: preparação e recuperação ocupam mais tempo, a descarga acelera. A pelve começa a abrir antes da lâmina; pé dianteiro estabelece apoio e mantém a base durante a frenagem; calcanhar traseiro acompanha a pelve com ponta ancorada. Lombar e tórax inclinam em oposição controlada, com compensação milimétrica da pelve para manter a posição do peito e a amplitude das mãos. Peito e cabeça recebem respostas contidas em fases diferentes durante a absorção. Não há simulação dinâmica de massa/força; a impressão de peso é uma decisão de animação sujeita à avaliação do usuário.

Não foram adicionados ossos ou alteradas malhas/proporções. O rig de 30 ossos com lombar/tórax já permite o passe; os braços são resolvidos para os grips mundiais com comprimentos fixos. O espaçamento das mãos continua 190 mm. Guarda e defesa não são regravadas. Sem VFX, blur, shake, trails, hit-stop, texturização final ou integração ao gameplay.

## Validação e saída

Fonte final SHA256 `f813b12135a757a2e9786fe6a171c7cccde8833961f2ac2fad29960c02f9ef96`.

- Fonte salva e reaberta: **1.797 amostras a cada 1/8 de quadro**, 21 volumes/204 pares por amostra, zero colisões reprovadas e erro máximo de grip inferior a 0,001 mm.
- Duas regiões de proximidade (pescoço/braço direito do ascendente, antebraço esquerdo/pomo do descendente): **66 amostras adicionais a 1/64 de quadro**, sem colisões reprovadas. Amostragem não é prova matemática contínua; as mesmas costuras anatômicas locais explícitas do Proxy 04 permanecem.
- Detector e seus limites não mudaram; o hash coincide com os 228 casos adversariais do Proxy 04. Essa suíte histórica não foi repetida. `detector-provenance.json` distingue reutilização de nova execução.
- Auditoria estrutural confirmou malhas/pesos, materiais, câmera, 30 ossos de repouso, 20 guias ocultos e outras oito fontes idênticos. Curvas da guarda/defesa preservadas; seus pixels finais também foram comparados e são idênticos aos04.
- Todas as poses dos três ataques foram inspecionadas nas pranchas pixeladas, junto do diagnóstico superior/lateral/oblíquo em 3D. Paleta anterior de 32 cores, alpha binário, enquadramento sem corte e grips mantidos. Sem retoque de sprites para esconder colisão.

| Ataque | Duração 04 → 05 | Excursão mão/peito 04 → 05 | Pico projetado do grip 04 → 05 |
|---|---|---|---|
| attack_01 | 1,83 → 2,25 s | 1,052814 → 1,052820 m | 136,8 → 231,3 px/s |
| attack_02 | 1,83 → 2,25 s | 1,029294 → 1,029254 m | 147,1 → 250,9 px/s |
| attack_03 | 2,00 → 2,50 s | 0,998121 → 0,998181 m | 175,5 → 307,8 px/s |

Excursão comparada em 401 fases correspondentes por clip, para evitar perda de máximos ao comparar grades de44/48 com54/60 quadros. A curva espacial mundial foi preservada com desvio máximo de 2,2 mm entre os arquivos interpolados, abaixo de 0,2 pixel na câmera fixa; esse limite compara trajetórias, não é tolerância de colisão. As medidas dos quadros exportados permanecem no manifest como descrição da amostragem, sem fingir que grades diferentes capturam os mesmos extremos. A movimentação relativa das mãos não foi encurtada para obter clearance.

Os picos de velocidade são diferenças entre quadros projetados, não estimativas de massa/força. A alteração de timing aumenta a descarga mesmo com preparação e recovery maiores. O efeito estético de peso/overlap permanece sujeito ao usuário; o personagem continua um proxy segmentado/graybox, sem passe de malha, novos ossos ou animação dinâmica física.

Chromium percorreu196 quadros04 e 228 quadros05 em cinco painéis: 1×/0,5×, pausa, stepping nos dois lados, independência, retenção da pose final, hashes e viewport 390 px passaram sem erros JavaScript/overflow. A página também respondeu porHTTP no Vite existente. Capturas inspecionadas; gráfico ajustado para legibilidade móvel. Evidências: `validation.json`, `source-preservation-audit.json`, `close-passes-validation.json`, `detector-provenance.json`, `geometry-evidence.json` e `browser-validation.json`, junto da galeria.

Prévia final: `client/public/art-review/weapon-proxy05/index.html`, comparando 04/05 por clip, no mesmo tempo decorrido, com 1×/0,5×, pause, stepping independente, pranchas e curvas de velocidade projetada de ponta/grip. Essas curvas são px/s na câmera fixa; não medem massa/força. Ataques 54/54/60 quadros a 24 FPS; guarda 24/12 e defesa 36/24 preservadas.

Reprodução:

```text
blender -b -t 2 --python-exit-code 1 --python tools/character_pipeline/weapon_proxy05.py -- --bake --render
python tools/character_pipeline/pack_weapon_proxy05.py
blender -b -t 2 --python-exit-code 1 --python tools/character_pipeline/audit_weapon_proxy05_source.py
blender -b -t 2 --python-exit-code 1 --python tools/character_pipeline/review_weapon_proxy05_geometry.py -- --extract
python tools/character_pipeline/review_weapon_proxy05_geometry.py
blender -b -t 2 --python-exit-code 1 --python tools/character_pipeline/check_weapon_proxy05_close_passes.py
node tools/character_pipeline/check_weapon_proxy05.mjs
```

Para preservar edição manual, usar `--export-only --render` no lugar de `--bake --render`. Temporários da missão em `test-results/weapon-proxy05`; nenhuma operação usa saves. Outras oito famílias, servidor, gameplay, dano, stamina, hitboxes e combo permanecem fora do escopo. Parar após apresentar o piloto; aprovação estética continua sendo do usuário.

**Fechamento remoto — 16/10/2026:** produção enviada a `main` e `codex/weapon-proxy05`, commit `864554ea46c49a274eef2a8b5e5e4e1cd92a9f07`. HEAD remoto e conteúdo dos 40 arquivos conferidos, incluindo 18 binários e a referência PNG; SVG corrompido ausente. `delivery-validation.json` registra hashes e verificação. Lane Codex IDLE, aguardando aprovação estética.

**Limpeza local BLOCKED:** revisão automática recusou a exclusão antes da execução com `blocked by policy`, sem motivo adicional. Nenhum arquivo removido; **0 bytes liberados**. Permanecem 303 arquivos / 42.686.979 bytes em `test-results/weapon-proxy05`, nove logs / 71.741 bytes e um cache / 35.259 bytes: **313 arquivos / 42.793.979 bytes**. Levantamento somente leitura confirmou pasta dentro do checkout e zero reparse points. Não contornar a recusa. Preview, fontes e saves preservados; pendências antigas 01/02/03/04 não foram repetidas.
