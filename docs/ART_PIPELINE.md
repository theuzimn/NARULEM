# Pipeline de Arte e Animação — Narulem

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
