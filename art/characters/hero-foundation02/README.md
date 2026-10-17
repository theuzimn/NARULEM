# Hero Foundation 02 — fonte de autoria

**POLISH / aprovação estética pendente.** Corpo neutro masculino/feminino, sem roupa ou cabelo final e sem substituição do personagem jogável.

`narulem_hero_foundation02.blend` contém a superfície compartilhada (2930 vértices / 5168 polígonos), duas formas, cabeça facetada, armature de 23 ossos, dois sockets de mão, idle e estudo de compressão/recovery de 24 quadros a 12 fps cada, e dez poses de revisão. As actions de revisão não são ataques finais.

O modelo foi adaptado da superfície do NPC Modular 01, em fonte independente. O `.blend` dos NPCs não é alterado. A geometria do torso/membros, forma feminina, pesos, materiais e poses foram revisados para esta candidata. Leia o relatório e o mapeamento em `docs/HERO_FOUNDATION_02_RIG_COMPATIBILITY.md`; a cadeia anterior de 24/30 ossos não aceita cópia direta de curvas.

## Reproduzir a revisão

Na raiz do repositório, usando Blender 5.2 e Python com Pillow:

```text
blender -b -t 2 --python-exit-code 1 --python tools/character_pipeline/hero_foundation02.py -- --validate --render --old
python tools/character_pipeline/pack_hero_foundation02.py
node tools/character_pipeline/check_hero_foundation02.mjs
```

Esses comandos reabrem a fonte salva. `--build` reconstrói explicitamente a candidata a partir da fonte NPC; não usar sobre edições manuais únicas. O teste do navegador usa a página offline e exige o Vite existente em 127.0.0.1:5173 para a comparação exata do canvas. Não requer servidor do jogo nem saves.

`validation.json` é a evidência da fonte reaberta: 122 amostras, comprimentos, continuidade das juntas/clavículas, apoio, centroide corporal aproximado, fechamento dos dois clips e interseções da malha/cabeça. `source-inspection.json` registra o levantamento das três fontes anteriores. Nenhum teste finito garante todos os movimentos futuros.

O controle `axilla_corrective` na armature aplica uma correção geométrica local nas poses de braços baixos e de carga. Cotovelos, joelhos, tornozelos e lombar têm relaxamento localizado sem subdivisão. São correções reais da superfície antes do render; não há máscara de corpo, VFX ou disfarce por pixelização. Novos clips precisam de revisão de deformação própria.

Prévia final: `client/public/art-review/hero-foundation02/index.html`. A missão termina na avaliação estética; Proxy 05c permanece pendente.
