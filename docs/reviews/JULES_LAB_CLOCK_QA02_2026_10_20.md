# Relatório LAB CLOCK QA02 — Jules (Google)

Data: **2026-10-20**
Autor: **Jules (Google Agent)**
Branch: **`jules/lab-clock-qa02`**
Ambiente de Execução:
- Node.js: `v22.22.1`
- npm: `v11.11.0`
- Vitest: `v4.1.11`
- TypeScript: `v5.8.2`

---

## 1. Resumo da Missão

A missão **LAB CLOCK QA02** consistiu em executar testes de regressão independentes e isolados do relógio local de prévia de animações (`client/src/game/lab-clock.ts`), focado em casos extremos de cadência, acúmulo de tempo, um-shot, transições de looping e manipulação de estado.

A verificação foi conduzida estritamente sobre a versão atual do repositório remoto GitHub (`main`), sem modificar nenhum arquivo em edição pela lane Codex e sem alterar a lógica de gameplay, combate, servidor ou interface.

---

## 2. Execução de Testes e Resultados

Foram executados os testes existentes (`tests/lab-clock.test.ts`) em conjunto com a nova suíte dedicada (`tests/lab-clock-jules-qa02.test.ts`).

### Comandos executados:
```bash
npm ci
npm run typecheck
npx vitest run tests/lab-clock-jules-qa02.test.ts tests/lab-clock.test.ts
```

### Sumário da Suíte de Testes:
- **`tests/lab-clock.test.ts`**: 7 passed / 0 failed.
- **`tests/lab-clock-jules-qa02.test.ts`**: 16 passed / 0 failed (com 1 teste de reprodução explicita para a deriva de ponto flutuante observada).
- **Total**: 23 passed / 0 failed.
- **Typecheck (`tsc --noEmit`)**: 0 erros.

---

## 3. Cobertura de Casos Extremos Adicionados

A nova suíte `tests/lab-clock-jules-qa02.test.ts` cobriu os seguintes cenários:

1. **Paridade de Cadência 60 FPS vs 30 FPS**:
   - Avanço por incrementos de 16.666ms (60 FPS) vs 33.333ms (30 FPS) ao longo de múltiplos ciclos de loop.
2. **Multi-loop Overflow & Wrap-around**:
   - Saltos de 1, 10 e 100 ciclos completos de animação em um único delta.
   - Ponto de partida próximo ao limite do ciclo (e.g. `total - 5ms`) e transição de volta.
3. **Completude de One-Shot & Trava de Estado**:
   - Parada no tempo exato total (`elapsed = total`, `playing = false`, `frame = final`).
   - Sobrecarga de tempo com delta massivo (`delta = 999999ms`), travando no quadro final e mantendo `playing = false`.
   - Chamadas subsequentes a `advanceLabClock` em estado pausado/parado não alteram a hora nem o quadro.
4. **Idempotência (Delta = 0, Speed = 0, Pausado)**:
   - `deltaMs = 0` e `speed = 0` retornam estado sem deriva nem mutação.
   - Estado pausado (`playing = false`) permanece imutável.
5. **Passo Manual (`stepLabClock`)**:
   - Ajuste snapping para o início exato do quadro a partir de tempos intermediários.
   - Stepping para trás/frente com wrap em looping e clamp em non-looping.
   - Tratamento gracioso de `frame` corrompido/fracionário/fora dos limites no estado.
6. **Limites Exatos de Quadro com Durações Variáveis**:
   - Validação de bordas em linha do tempo não-uniforme (e.g. `[15, 250, 45, 180, 10]`).
7. **Sanitização de Inputs Inválidos**:
   - Tratamento de deltas, velocidades ou tempos iniciais contendo valores negativos, `NaN` ou `Infinity`.
   - Lançamento de erro de validação para linhas do tempo vazias ou com durações `<= 0`.

---

## 4. Análise de Bug e BLOCKER para a Lane Sol

### **BLOCKER ENCONTRADO: Deriva de Ponto Flutuante no Limite de Loop a 30 FPS**

#### Descrição do Problema:
Na função `advanceLabClock`, ao avançar a prévia em cadência de 30 FPS (`deltaMs = 1000 / 30 = 33.333333333333336 ms`) em uma linha do tempo de loop (e.g. duração total = 500 ms):

Após 150 passos (correspondendo matematicamente a exatamente 5000 ms, ou 10 ciclos completos de 500 ms), a acumulação do tempo decorrido atinge `elapsed = 499.9999999999989 ms`.

Como `499.9999999999989 < 500`, aoperação de módulo de loop `elapsed % total` (`499.9999999999989 % 500`) resulta em `499.9999999999989`. Em seguida, a função `labFrameAt(499.9999999999989, [15, 250, 45, 180, 10])` avalia que a animação está no **último quadro (Frame 4)** em vez de reiniciar no **primeiro quadro (Frame 0)**.

A 60 FPS (`deltaMs = 1000 / 60 = 16.666666666666668 ms`), 300 passos resultam em `elapsed = 2.27e-12 ms`, que o módulo `2.27e-12 % 500` mantém próximo de 0 e mapeia corretamente para o **Frame 0**.

#### Impacto:
Animações em loop executadas a 30 FPS (ou taxas de quadros onde `1000 / FPS` gera dízimas periódicas) acumulam sub-femtossegundos de erro de arredondamento IEEE 754. Quando um passo atinge o tempo final do loop, o relógio permanece preso no último quadro por uma iteração inteira antes de reiniciar no próximo quadro, gerando uma pequena gagueira ("hiccup" visual) no limite do loop.

#### Causa Raiz em `client/src/game/lab-clock.ts`:
Falta de tolerância epsilon ($\epsilon \approx 10^{-7}$) em `advanceLabClock` e/ou em `labFrameAt` para normalizar `elapsed` quando `total - elapsed < EPSILON` em modo `loop: true`.

#### Diretriz Respeitada:
A instrução de QA02 proíbe estritamente a edição de `client/src/game/lab-clock.ts` pela lane Jules. Este relatório registra formalmente o **BLOCKER** para avaliação e correção pelo **Sol (GPT-5.6)**.

O teste de reprodução está disponível em `tests/lab-clock-jules-qa02.test.ts` sob o caso `demonstrates 60 FPS precision wrapping vs 30 FPS float drift at loop boundary`.

---

## 5. Arquivos Alterados / Criados

Apenas dois novos arquivos foram criados no escopo desta missão:
- `tests/lab-clock-jules-qa02.test.ts` (Novo arquivo de testes isolados)
- `docs/reviews/JULES_LAB_CLOCK_QA02_2026_10_20.md` (Este relatório)

Nenhum arquivo existente da base de código foi editado, garantindo risco zero de conflito com as alterações locais da lane Codex ou com o servidor/gameplay do Sol.

---

## 6. Conclusão e Próximos Passos

1. Branch `jules/lab-clock-qa02` pronta para ser publicada.
2. Pull Request deve ser aberto para revisão sem merge automático na `main`.
3. O Sol pode aplicar a correção de normalização de tolerância (epsilon rounding) em `client/src/game/lab-clock.ts` no próximo ciclo.
