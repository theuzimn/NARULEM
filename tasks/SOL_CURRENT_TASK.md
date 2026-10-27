# Sol Current Task — ACTIVE: Animation Lab clock boundary correction

**Status:** ACTIVE — Sol, 26/10/2026 (BRT).
**Owner:** GPT-6 Sol / lógica, função pura e regressão.
**Motivo:** solicitação de verificar se a correção prometida foi implementada; realizar a correção agora.

## Escopo

Corrigir exclusivamente a fronteira de representação numérica no relógio local de apresentação do Animation Lab, `client/src/game/lab-clock.ts`; acrescentar testes de regressão em `tests/lab-clock.test.ts`. Não tocar gameplay, multiplayer, servidor, lógica de combate, `shared/`, assets nem lane Codex.

**Bug documentado:** [Validation24](../docs/research/NARULEM_ANIMATION_VALIDATION24_FINAL_REPORT.md#blocker-sol--validation24-clock-boundary) — `stepLabClock` em 30fps seleciona frame3/elapsed100; `advanceLabClock` com delta0 o classifica como frame2. A função `labFrameAt` subtrai durações, o step soma, e os resultados divergem por arredondamento; casos de24fps também podem cair um frame antes de fronteiras internas.

## Regras de aceitação

- Unificar método de fronteira cumulativa, com tolerância limitada a erros insignificantes de floating point, não alterar elapsed real e preservar near-boundary legítimo.
- Provar regressão step→resume delta0 em18/24/30/60fps, incluindo frames finais de one-shots; verificar fronteiras exatas e valores abaixo delas; preservar long-delta, loop e pausa.
- Verificar ferramentas disponíveis; se sem checkout e Vitest, não alegar que rodou suíte oficial. Publicar evidências de testes isolados de código equivalente e exigir Vitest/QA do laboratório no ambiente íntegro.
- Registrar commit/hash, atualizar estado e devolver esta lane IDLE. Deixar Validation24 G2 ainda pendente de validação oficial e G3 bloqueado até lab/browser real, sem elevar placar automaticamente.
