# Conteúdo e licenças — Beta 0.3

## Referência de animação — 12/10/2026

O usuário forneceu nove imagens (sete únicas) e um vídeo de Dead Cells como material de estudo. O estudo está em `docs/REFERENCE_DIRECTION_2026_10_05.md` e `docs/REFERENCE_VIDEO_STUDY.md`, com identificação e hashes das fontes. O canal/autor original do vídeo não foi estabelecido; não atribuir a gravação aos desenvolvedores do jogo sem evidência. O material orienta princípios de pose e movimento para autoria original; nenhum sprite, rig, modelo, áudio ou clip dele foi incorporado ao runtime de NARULEM. Capturas e leitor de análise permanecem na pasta privada `../../work/dead-cells-study/`, externa à raiz empacotada do jogo. Não são assets redistribuíveis do projeto.

PyAV 19.0.1 foi usado somente para leitura da fonte, instalado na pasta de trabalho `../../work/video-analysis-deps/`. Pillow faz pranchas de análise. Essas ferramentas e a gravação não entram no pacote/runtime do jogo. O MP4 não foi localizado no caminho original na retomada de 12/10; os quadros e índices anteriores foram preservados.

## Adição ART 01 — 05/10/2026

O modelo, materiais, rig e três ciclos de `art/characters/foundation01/` foram construídos originalmente para NARULEM, por `tools/character_pipeline/foundation01.py`, sem modelos, texturas ou animações baixados. Blender 5.2.2 LTS é ferramenta local de autoria/render; Python com Pillow é usado no empacotamento. Nenhum executável dessas ferramentas é incorporado ao jogo. A referência visual fornecida pelo usuário orienta o design; não foi recortada para formar sprites. Assets Beta anteriores e seus créditos são preservados abaixo.

Pixel art, poses, armas, ícones, cenários, textos e efeitos procedurais foram criados para Narulem. Os PNGs distribuídos são gerados por `scripts/generate-assets.ts` a partir das receitas editáveis em `scripts/art/`. Não foram extraídos de outros jogos. Música e efeitos são síntese original em Web Audio, sem samples baixados.

## Fontes locais

### Referência de estudo de movimento — 16/10/2026

Vídeo original `docs/references/motion/full_body_action_shot_2026-10-16.mp4`, fornecido pelo usuário, armazenado no repositório privado via Git LFS por pedido explícito. Tutorial de full-body action apresentado por Alex, com rig Bakir/Agora conforme o próprio vídeo e transcript. Usado como referência de mecânica e processo; não é asset do jogo, nem fonte de sprites, poses traçadas, modelos, áudio ou coreografia para Narulem. A incorporação privada como referência não declara uma licença de redistribuição pública. Integridade e limites do estudo estão em `docs/MOTION_REFERENCE_STUDY_FULL_BODY_ACTION_2026_10_16.md`.

- **Cinzel**, Copyright 2020 The Cinzel Project Authors. Títulos e nomes cerimoniais. Projeto indicado na licença: https://github.com/NDISCOVER/Cinzel. Arquivo e licença completos em `client/public/assets/fonts/Cinzel-Variable.ttf` e `Cinzel-OFL.txt`.
- **Alegreya Sans**, Copyright 2013 The Alegreya Sans Project Authors. Interface e textos de leitura. Projeto indicado na licença: https://github.com/huertatipografica/Alegreya-Sans. Pesos Regular e Medium, com `AlegreyaSans-OFL.txt` na mesma pasta.
- Ambas sob **SIL Open Font License1.1**. Arquivos obtidos do repositório oficial Google Fonts (`ofl/cinzel` e `ofl/alegreyasans`). As licenças acompanham a distribuição; nenhuma fonte externa é requisitada em tempo de jogo. Fontes não modificadas.

## Código de terceiros

Execução: Phaser3.90 (MIT), ws (MIT). Desenvolvimento: Vite, Vitest, tsx, concurrently, ESLint e @napi-rs/canvas. TypeScript e Playwright usam Apache-2.0. Versões exatas em `package-lock.json`; licenças integrais acompanham os pacotes instalados em `node_modules`.

A entrega não impõe uma licença de publicação ao conteúdo original do jogo. A escolha de licença/distribuição permanece com seu proprietário. Preserve os avisos e licenças das fontes e bibliotecas ao distribuir.


A Beta 0.3 acrescenta arte original de Elyra em `scripts/art/elyra.ts`, poses em `shared/animation-data.ts` e cartografia SVG em `client/src/world-map.ts`. A referência de qualidade a Dead Cells não implica uso de seus assets, marcas ou conteúdo. Consulte `docs/ART-DIRECTION.md`.
