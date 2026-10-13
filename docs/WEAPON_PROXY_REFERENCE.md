# WEAPON_PROXY_REFERENCE.md — Referências para proxies 3D de armas

Atualizado em 2026-10-13.

## Objetivo

Este documento acompanha a tarefa Codex de criação de proxies 3D e animações de armas.

As referências foram geradas no chat como **conceitos visuais** para orientar principalmente:

- silhueta;
- proporção;
- leitura da categoria;
- comprimento relativo;
- posição aproximada de grip;
- diferença visual entre famílias.

Elas NÃO são modelos finais de item e NÃO definem textura/material/raridade oficial.

## Quadro principal

`docs/references/weapon_proxy_reference_board.webp`

O quadro contém:

- espada — referência A;
- espada — referência B;
- espadão;
- adaga;
- foice;
- machado;
- pá;
- varinha;
- cajado;
- manoplas.

As duas imagens de espada são alternativas da mesma família; o Codex deve criar **um único proxy funcional de espada**, escolhendo uma silhueta-base simples e adequada à animação.

## Regra de proxy

Os modelos desta fase devem ser graybox/placeholder:

- cor neutra/cinza;
- sem textura final;
- sem minério específico;
- sem runas/VFX finais;
- geometria suficiente para leitura de peso, alcance e grip;
- baratos de alterar.

O objetivo é testar animação antes de investir em modelos finais de Ferro do Vale, Lunarita, Noctélio, Asterita, drops de bosses etc.

## Regra de animação

A arma nunca deve parecer um objeto animado independentemente do personagem.

O personagem e a arma são uma única performance. Quadril, torso, ombros, braços, mãos, base dos pés e centro de massa devem responder à família usada.

## Regra 3D -> pixel

3D é fonte/autoria. A revisão visual 2D precisa passar pelo pipeline low-res/pixel.

Manter fonte 3D editável e gerar saída pixelada para inspeção antes de considerar a família validada.

## Escopo

Este quadro é apenas referência da missão atual. Ele não altera automaticamente as famílias canônicas já existentes nos dados de gameplay. Mudanças de arsenal oficial exigem decisão separada.
