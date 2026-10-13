# Corrida heroica v3 — revisão de 05/10/2026

`ART_run_heroic_v3` é a revisão da corrida após o usuário considerar a v2 curvada e animalesca. O alvo é um protagonista humano, atlético, heroico e elegante. **POLISH significa candidato em revisão; a estética ainda não foi aprovada.**

## O que mudou

- Quadril mais alto e compressão menor no contato. A passada conserva recuperação de calcanhar, joelho conduzindo, extensão traseira e fase aérea.
- Lombar e tórax seguem uma linha mais alinhada; peito aberto, sem dobrar excessivamente a coluna. Cabeça mais próxima do eixo do tronco.
- Braço traseiro abre mais o cotovelo e passa junto ao quadril; o dianteiro trabalha abaixo do ombro. Reduzida a aparência de mãos recolhidas diante do peito.
- Oposição de quadril e ombros mais contida; cabeça compensa e cabelo, lenço, abas e bolsa continuam com atraso.
- Mesmo ciclo de **16 quadros / 24 FPS** da v2 e Foundation 01. A mudança está nas poses, não em acelerar a reprodução.

A autoria usa inclinação lombar de aproximadamente 10–16° e tórax 3° mais aberto, contra a combinação mais curvada da v2. Esses são parâmetros do rig, não uma avaliação biomecânica ou aprovação artística. A inspeção visual deve prevalecer.

## Arquivos e acesso

- Fonte editável: `art/characters/motion-v3/narulem_motion_v3.blend`.
- Receita: `tools/character_pipeline/motion_v3.py`, com solver Blender legível em `motion_rig.py`.
- Render real: `art/characters/motion-v3/frames/ART_run_heroic_v3/`, RGBA 256×320.
- Atlas: `art/exports/motion-v3/` e `client/public/assets/characters/motion-v3/`, 1024×80, 32 cores, alpha binário, nearest, sem recentralizar quadros.
- Galeria: `test-results/art-motion-v3/index.html`. Cópia independente em `client/public/art-review/motion-v3/index.html`.
- Com o Vite existente ativo: `/art-review/motion-v3/index.html`. Sem servidor, abrir `VER_ANIMACOES.cmd` ou a cópia HTML acima.

A galeria permite pausa, anterior/próximo, scrub, 1×/0,5×, juntas, espelho e comparação com Intense v2/Foundation 01. Os GIFs `v2-v3-1x.gif` e `v2-v3-0.5x.gif` mostram a versão recusada à esquerda e a candidata à direita, com mesma escala e câmera. Os outros comparativos preservam Beta 0.4/Foundation como histórico.

## Preservação e biblioteca

Foundation 01, os nove exports v2 e o atlas Beta 0.4 foram preservados. A v3 possui sua própria pasta e arquivo Blender; o arquivo incorpora as actions anteriores, mas o manifesto v3 exporta apenas a corrida revisada. Não há troca do corpo de gameplay.

O catálogo contém 247 entradas: 224 IDs de animação pedidos, dez transições, três referências Foundation e dez candidatos (nove v2 + corrida v3). São 234 destinos PLANNED e 13 exports POLISH; zero APPROVED. Destinos canônicos e candidatos versionados não são contados como 247 animações produzidas.

`art/animation-library/catalog.json` é a fonte do catálogo; a Bible e o Lab usam sua cópia sincronizada. O destaque do Lab é v3. A condição de v2 registra a rejeição estética do usuário. Aéreo/dash têm receitas WIP optativas em `motion_v2.py --include-drafts`, sem renders/exports; continuam PLANNED. Não misturar esses rascunhos com os nove clips v2 entregues.

## Reprodução e edição manual

Os comandos partem da raiz do projeto. Blender 5.2.2 LTS está instalado fora do PATH em `C:/Program Files/Blender Foundation/Blender 5.2/blender.exe` nesta máquina.

```text
blender --background --python tools/character_pipeline/motion_v3.py -- --render
python tools/character_pipeline/pack_motion_v2.py --source art/characters/motion-v3 --out client/public/assets/characters/motion-v3 --exports art/exports/motion-v3 --qa test-results/art-motion-v3
python tools/character_pipeline/review_heroic_run.py
python tools/character_pipeline/sync_animation_catalog.py --import-motion art/exports/motion-v3/manifest.json
```

O construtor reconstrói a candidata. **Após edição manual, exportar o `.blend` salvo, sem reconstruir:**

```text
blender --background art/characters/motion-v3/narulem_motion_v3.blend --python-exit-code 1 --python tools/character_pipeline/export_motion_v2.py -- --source art/characters/motion-v3/narulem_motion_v3.blend --render
```

Depois, executar pack, revisão e sincronização. O exportador confere os metadados das actions e não salva sobre a fonte artística. O packer recebe caminhos explícitos por versão. Guardar cópia de trabalho antes de reconstruir; nunca sobrescrever uma versão aprovada.

## Validação e limites

`blender-validation.json` verifica o `.blend` real reaberto: 30 ossos, pesos, curvas, juntas projetadas, comprimentos de pernas, fechamento do ciclo, interpolação e enquadramento. `export-validation.json` verifica PNG/atlas/alpha/paleta/quadros/GIFs; `heroic-review.json` registra a comparação no mesmo timing. A v3 passou sem erros ou avisos na auditoria Blender. Todas as 16 poses foram inspecionadas na prancha.

Uma instabilidade de orientação encontrada durante a caminhada v2 foi corrigida: `to_track_quat` em uma direção quase vertical podia inverter o rosto. O solver agora preserva o roll do osso de repouso; a v3 também mantém quaternions consecutivos no mesmo hemisfério. Isso evita rotações longas entre poses equivalentes.

Continuam os limites do modelo segmentado: sem rig IK interativo completo para artista, dedos individuais, novo normal map ou armas 3D produzidas. O torso tem pesos distribuídos entre lombar/tórax; não é uma simulação muscular. O jogo e seus saves permanecem na Beta 0.4, sem mudanças de velocidade, dano, stamina ou servidor.

Próximo ponto: revisar a silhueta e a cadência da v3, então levar a direção humana aceita para run start/stop/quick turn e continuar o Pass 1. Armas e estados extensos aguardam suas passagens; não fabricar dezenas de animações finais antes dessa revisão.
