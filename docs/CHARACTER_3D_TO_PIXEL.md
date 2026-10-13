# Personagem 3D → pixel

**Continuidade atual, 05/10/2026:** a primeira fundação 3D real foi executada e reaberta no Blender 5.2.2 LTS. Fonte oficial do candidato: `art/characters/foundation01/narulem_foundation01.blend`. São somente idle/walk/run, em comparação no Lab. Consulte [Character Foundation 01](CHARACTER_FOUNDATION_01.md) para comandos, evidências e limitações. As seções abaixo descrevem o pipeline legado da Beta 0.4; não execute a geração de 51 actions como continuação da missão ART 01.

## O que foi efetivamente usado

Nesta Beta 0.4, a produção executada foi: **poses articuladas em TypeScript → rasterização de pixels → atlas/albedo → normais aproximadas 2.5D → Phaser**. Isso é o fallback previsto para a ausência de Blender. O jogo não instala nem depende de Blender.

Os scripts abaixo foram validados sintaticamente com Python. **Não foram executados dentro de Blender, não há arquivo `.blend` fabricado ou render 3D apresentado como concluído.** A qualidade artística e compatibilidade da fundação Blender requerem validação antes de substituir os sprites distribuídos.

## Fundação offline preparada

`tools/character_pipeline/build_character.py` constrói uma cena limpa separada, modelo original por segmentos, armature nomeada, pesos rígidos editáveis, 51 actions a partir das poses compartilhadas, câmera ortográfica, iluminação de área e exportação opcional. Tem como alvo Blender 4.x com EEVEE Next. O modelo inicial é um bloco articulado para continuação por um artista, não um modelo final esculpido.

```sh
npm run assets
blender --background --python tools/character_pipeline/build_character.py -- --out work/blender
blender --background --python tools/character_pipeline/build_character.py -- --out work/blender --render --animation idle
# Depois da revisão do idle, renderize todas as faixas:
blender --background --python tools/character_pipeline/build_character.py -- --out work/blender --render
python tools/character_pipeline/pack_sheets.py --source work/blender --out work/blender/packed
```

O empacotador exige Pillow. O comando não sobrescreve `client/public/assets`. Primeiro revise os candidatos em `work/blender/packed` e ajuste manualmente sua silhueta, contraste, peças, ancoragem e custo.

## Geometria e rig

Os pixels são convertidos em unidades de cena: X = `(x−32)/40`; Z = `(80−y)/40`. O plano lateral é XZ, com braços e pernas distantes separados em profundidade. Nomes: `root`, `spine`, `head`, `upper_arm.L/R`, `forearm.L/R`, `thigh.L/R`, `shin.L/R`. As juntas vêm de `test-results/beta4/rig-poses.json`, regenerado pelo projeto.

O rig usa poses de segmentos e pesos rígidos, adequados à revisão do blockout; a próxima etapa de produção é malha contínua, pesos ajustados, IK de mãos/pés e ações tridimensionais refinadas. Cabelo, capa e acessórios precisam de geometria própria nessa etapa. O rig 2D já contém offsets secundários para roupa e cabelo.

## Câmera e imagem

Câmera ortográfica frontal ao plano lateral, escala 2, resolução fonte 256×320 (4×), fundo transparente, grade final 64×80, 8 colunas. O empacotador reduz por vizinho mais próximo e limita o albedo a 32 cores. Normais não recebem quantização de paleta; o exportador prepara normais em espaço da câmera, codificadas RGB e sem transformação tonal durante esse passe. **A convenção Y da normal deve ser verificada no Light2D antes da integração final.**

`manifest.json` armazena frames/FPS/loop de autoria. No combate jogável, as janelas reais vêm do servidor; não altere dano para ajustar o filme. O Animation Lab mapeia a duração dos quadros de ataque para a preparação, janela ativa e recuperação da arma selecionada.

Referência técnica consultada: [PoseBone.matrix e canais de pose, API oficial Blender](https://docs.blender.org/api/4.5/bpy.types.PoseBone.html). O uso dessa API no script ainda precisa ser exercitado no executável Blender.
