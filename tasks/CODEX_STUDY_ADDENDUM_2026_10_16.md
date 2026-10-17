# Codex addendum — estudo obrigatório de body mechanics

Status: **CONCLUÍDO / original LFS remoto verificado / aplicado à Foundation02**
Owner: **CODEX**
Lane: **VISUAL / CHARACTER / ANIMATION**

O usuário forneceu uma nova referência em vídeo sobre full-body action/body mechanics e pediu que ela seja estudada também pelo Codex.

## Ler antes de continuar

1. `docs/MOTION_REFERENCE_STUDY_FULL_BODY_ACTION_2026_10_16.md`
2. `docs/references/motion/full_body_action_shot_transcript_2026-10-16.txt`
3. `docs/CHARACTER_ARTICULATION_DIRECTION.md`
4. `docs/ANIMATION_PRODUCTION_STRATEGY.md`
5. depois voltar à task atual `tasks/CODEX_CURRENT_TASK.md`.

## O que extrair

Estudar principalmente:

- posing como comunicação de uma ideia clara;
- blocking rough antes de polish;
- antecipação, hold, release e recovery;
- COG/centro de massa conduzindo o corpo;
- apoio dos pés e perna de suporte/impulso;
- contraste compressão/extensão;
- spacing e timing, não somente interpolação;
- silhueta e negative space;
- fluxo corpo inteiro em vez de membros isolados;
- ordem `block -> review -> refine key poses -> breakdowns/spacing -> polish`.

Não copiar a coreografia, personagem, poses específicas ou ação do tutorial. Extrair princípios de mecânica e workflow.

## Atenção especial: ombros

O tutorial permite em alguns momentos deslocamentos agressivos de shoulder controls para melhorar a silhueta numa câmera específica. **Não aplicar isso literalmente no Narulem.**

A Foundation 02 já recebeu feedback negativo por ombros/braços deslocados e anatomia quebrada. Para Narulem, clareza de silhueta NÃO pode ser obtida deslocando o ombro para fora da região anatômica ou transformando os braços num anel em volta do tronco.

A mecânica deve funcionar em frente, 3/4, lado e costas, porque o corpo será reutilizado.

## Arquivo de vídeo

Fonte original fornecida pelo usuário: `videoplayback.mp4`.

Metadados conferidos na sessão de estudo:

- duração aproximada: 63m15s;
- resolução: 640×360;
- 24 fps;
- SHA256 original: `c3edea8817ca552c440a514dd6c3485b0816341ec53b85bde1be2bfa31779d41`;
- tamanho original aproximado: 122 MiB.

O conector GitHub do chat não consegue transferir diretamente esse binário grande a partir do attachment. Quando o arquivo estiver disponível no ambiente do Codex/local git, armazenar em:

`docs/references/motion/full_body_action_shot_2026-10-16.mp4`

Preferir Git LFS para o original. Se for necessário usar um encode de estudo menor, deixar explícito que é `PROXY`, preservar o hash do original acima e não alegar que o original foi enviado.

Depois do upload, verificar o remoto e registrar commit/hash real.

## Entrega do estudo Codex

Antes de continuar a produção visual:

- confirmar que leu transcript + estudo;
- registrar em poucas linhas o que muda no workflow do herói/animações;
- não alterar gameplay;
- não executar Proxy 05c até a Foundation 02 ser aprovada;
- usar as lições de body mechanics nos testes de deformação e nas poses de validação da Foundation 02;
- parar normalmente na condição definida pela task principal.

## Registro Codex

Leitura integral concluída e referência visual coberta até 63:15,8, com revisão densa dos playbacks finais. Método e observações em `docs/MOTION_REFERENCE_STUDY_FULL_BODY_ACTION_2026_10_16.md`.

Original enviado no commit `a64a886aceb238ccba222dbc2e30e90f58ea9a41`, em `main`. Pointer remoto e os 126.904.855 bytes do objeto LFS foram lidos do GitHub e conferidos com o SHA256 esperado. Evidência: `docs/references/motion/full_body_action_shot_2026-10-16.verification.json`. Não foi usado encode proxy.

Aplicação: revisão do apoio/centro do corpo e amplitude dos ombros/cotovelos em quatro vistas, seguida por um teste curto de compressão e recuperação sem ataque. Anatomia continua visível no material neutro; a tarefa principal permanece limitada à Foundation02.

Aplicação concluída: 122 amostras 3D passaram em articulação, interseção e apoio; dez poses conferidas nas quatro vistas, braços neutros e poses revisados, exercício original de compressão/recovery exportado com stepping. Resultados e limites: `docs/HERO_CHARACTER_FOUNDATION_02_REVIEW.md`. Parada para avaliação estética; Proxy 05c não iniciado.
