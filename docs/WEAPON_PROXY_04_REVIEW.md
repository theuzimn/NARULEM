# Weapon Proxy 04 — espadão piloto

**POLISH — validação técnica concluída; aprovação estética pendente (15/10/2026).** Somente o espadão. A missão corrige as trajetórias que atravessavam o corpo no Proxy 03 e distingue os três ataques no espaço. Nenhuma promoção ao gameplay ou propagação para outras famílias.

## Direção e fonte

Fonte editável: `art/weapons/proxy01/greatsword.blend`. Receita incremental: `tools/character_pipeline/weapon_proxy04.py`, com chaves de orientação/IK em `weapon_proxy04_poses.json`. O construtor original do personagem não é executado. Malhas, materiais e câmera permanecem os existentes; a arma continua graybox.

- `attack_01`: arco lateral, carga no lado próximo, extensão dianteira e passagem para o lado oposto; retorno elevado por fora.
- `attack_02`: corte ascendente oblíquo, carga baixa lateral, extensão em altura e recuperação pelo lado próximo.
- `attack_03`: preparação alta lateral, corte descendente diagonal e retorno baixo que contorna o volume do tronco.
- `stance_idle` e `defend_parry_test`: guarda baixa lateral comum, defesa e absorção compatíveis com essa guarda.

As mãos conduzem o movimento, com rotação de quadril/tórax, abertura dos ombros, passo de compensação e apoio do pé traseiro. O encaixe do cabo foi reposicionado dentro dos dedos existentes (100 mm no eixo local da mão), afastando-o das braçadeiras. O espaçamento dos grips continua 190 mm. Não foram alongados braços/pernas nem reduzidos volumes para liberar a arma.

## Clearance de autoria

`weapon_proxy04_clearance.py` constrói 21 envelopes convexos conservadores a partir das malhas avaliadas: cabeça, pescoço/gola, tórax, abdômen, pelve, braços, antebraços, mãos, coxas, canelas, pés e quatro regiões da arma. São 204 pares por amostra. SAT inclui normais de faces e produtos vetoriais das arestas; contenção completa também reprova. A divisão do torso preserva os pontos na fronteira.

Os 20 guias persistentes no Blender ficam invisíveis no render. Tórax/abdômen compartilham um guia de torso atualizado por Geometry Nodes; a gola também acompanha suas deformações. Isso é somente autoria offline: não cria hitboxes, física ou código no jogo.

Há regiões locais explícitas para costuras de articulações do modelo segmentado e contato dos dedos com o cabo. Todos os vértices da interseção devem permanecer dentro da região local; nenhum par de membros é ignorado por inteiro. Mão contra lâmina/guarda e antebraço contra qualquer peça da arma não recebem exceção. A tolerância numérica é 0,02 mm. A costura rígida do cotovelo foi medida em 111,975 mm a partir da junta e limitada a 115 mm; um testemunho externo a esse raio deve reprovar a exceção. Essas regiões anatômicas não são tolerâncias numéricas.

O otimizador de autoria mantém 3 mm de reserva dentro das regiões de costura, mas não aprova clips. A aprovação técnica usa a fonte salva e reaberta, com amostragem a cada 0,125 frame. Isso não é prova matemática de colisão contínua entre amostras. Aprovação estética depende do usuário.

## Revisão e reprodução

A comparação estrutural da candidata salva com o commit `12d3defbdfd6cec9168bbbf3706accf5a2264100` confirmou malhas/pesos, materiais, câmera, configuração de render e ossos de repouso preservados. As outras oito fontes são byte a byte idênticas. A herança de escala dos ossos passou para `NONE`, para que os segmentos não herdem deformação do pai; as dimensões em repouso não mudaram.

Amplitude da mão principal relativa ao peito, medida em 3D nos quadros exportáveis da fonte reaberta:

| Ataque | Amplitude 03 → 04 | Comprimento do percurso 03 → 04 |
|---|---|---|
| attack_01 | 1,021 → 1,049 m | 3,409 → 3,429 m |
| attack_02 | 1,023 → 1,029 m | 3,368 → 2,960 m |
| attack_03 | 0,985 → 0,995 m | 2,821 → 3,275 m |

Amplitude é a maior distância entre duas posições da mão relativas ao peito. O segundo golpe mantém alcance maior e percorre uma rota total mais curta; não se afirma aumento de todas as medidas. A projeção 2D depende da direção do arco e é registrada separadamente no manifest.

Destino da prévia: `client/public/art-review/weapon-proxy04/index.html`. Cada clip tem painel próprio, reprodução 1×, pausa, reinício, anterior/próximo, slider, spritesheet e GIF individual. A comparação com Proxy 03 usa o mesmo tempo decorrido e segura a pose final do clip mais curto. Saída pixelada por nearest-neighbor, alpha binário e a paleta anterior de até 32 cores; sem VFX ou correção de penetração no sprite.

```text
blender -b --python-exit-code 1 --python tools/character_pipeline/weapon_proxy04.py -- --bake --render
python tools/character_pipeline/pack_weapon_proxy04.py
blender -b --python-exit-code 1 --python tools/character_pipeline/validate_weapon_proxy04.py
blender -b --python-exit-code 1 --python tools/character_pipeline/audit_weapon_proxy04_source.py
blender -b --python-exit-code 1 --python tools/character_pipeline/check_weapon_proxy04_close_passes.py
blender -b --python-exit-code 1 --python tools/character_pipeline/review_weapon_proxy04_geometry.py -- --extract
python tools/character_pipeline/review_weapon_proxy04_geometry.py
node tools/character_pipeline/check_weapon_proxy04.mjs
```

Para preservar edições manuais, usar `--export-only --render` no lugar de `--bake --render`. O bake grava uma candidata temporária e só substitui a fonte oficial após o gate da fonte reaberta. Os renders intermediários ficam em `test-results/weapon-proxy04`, fora do Git.

## Resultado

Fonte oficial atualizada: SHA256 `81f04b30fdc785b618d817383a5404e9daa4a215b80566e7d47a425e774cd84a`. Cinco clips, 196 quadros: guarda 24/12 fps, ataques 44/24, 44/24 e 48/24, defesa 36/24. As durações são exclusivamente visuais.

- Fonte salva e reaberta: **1.541 amostras, 204 pares por amostra, zero colisões reprovadas**. Grips com erro máximo inferior a 0,001 mm; comprimentos dos membros preservados. Costuras locais das articulações seguem as regras explicitadas acima.
- Duas passagens próximas receberam mais 66 amostras a cada 1/64 de quadro, também sem colisões reprovadas. Isso aumenta a cobertura local, sem equivaler a prova contínua de todo o clip.
- Detector passou em 228 casos adversariais, incluindo contenção completa, rejeição de redução dos volumes e um ponto de interseção fora do limite local do cotovelo.
- Todos os quadros pixelados foram inspecionados nas cinco pranchas, junto das três vistas de diagnóstico. Arcos lateral/ascendente/descendente distintos, retorno por fora e extensão visível. Não foram usados VFX ou retoques no sprite para esconder colisões.
- Chromium offline percorreu 196 quadros; reprodução 1× independente, pausa, stepping, reinício, retenção da pose final, hashes e viewport de 390 px passaram, sem erros JavaScript. A galeria também respondeu por HTTP no Vite existente em 5173, sem iniciar servidor de jogo.
- Malhas/pesos, materiais, câmera, ossos de repouso e as outras oito armas preservados. Nenhuma mudança em gameplay, servidor, dano, stamina, hitboxes, lógica de combo, saves, catálogo ou assets jogáveis.

Evidências versionadas junto da galeria: `validation.json`, `source-preservation-audit.json`, `detector-validation.json`, `close-passes-validation.json`, `browser-validation.json` e `geometry-evidence.json`. O modelo ainda é o proxy segmentado/graybox; testes técnicos não aprovam estética. Parar neste piloto e aguardar avaliação do usuário.

Entrega de produção confirmada em `main` e `codex/weapon-proxy04`, commit `3f0bd3b57191daf5257f3300e2c78841648fcd85`. HEAD remoto conferido após o push; 17 binários (fonte, atlas, GIFs, pranchas e diagnóstico) comparados byte a byte/SHA256 com os blobs de `origin/main`. `delivery-validation.json` registra o envio. Lane Codex IDLE, aguardando somente avaliação estética.

**Limpeza local BLOCKED:** revisão automática recusou a remoção antes da execução com `blocked by policy`, sem motivo adicional. Nenhuma exclusão realizada: 0 bytes liberados. Permanecem 439 arquivos / 20.521.042 bytes em `test-results/weapon-proxy04`, 98 logs / 235.222 bytes e dois caches / 51.768 bytes: **539 arquivos / 20.808.032 bytes**. Os dois logs do Vite em uso foram excluídos da lista de limpeza. Alvos foram conferidos dentro do checkout, sem reparse points; não contornar a recusa. Pendências 01/02/03 continuam separadas. Fontes, prévia e saves preservados.
