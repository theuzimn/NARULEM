# Animation Lab — correção da fronteira numérica de quadro (Sol, 26/10/2026)

## Status

**Patch de função pura e regressões publicados na main; QA completo ainda pendente.** Não declarar o gate Validation24-G2 como PASS sem execução dos testes oficiais no checkout íntegro, nem o G3 como concluído. Placar da campanha permanece **96% operacional, 28/30 gates** até revalidação.

- Código: [`client/src/game/lab-clock.ts`](../client/src/game/lab-clock.ts), commit [`1cfc55a`](https://github.com/theuzimn/NARULEM/commit/1cfc55afc0de2e1ab2c0408bb4bcd75ba06037d9).
- Testes versionados: [`tests/lab-clock.test.ts`](../tests/lab-clock.test.ts), commit [`57cfd09`](https://github.com/theuzimn/NARULEM/commit/57cfd0975852df2ebff8a4018473100968d5f2a1).
- [Falha relatada na Validation24](research/NARULEM_ANIMATION_VALIDATION24_FINAL_REPORT.md#blocker-sol--validation24-clock-boundary).

## Defeito e causa

A versão anterior de `labFrameAt` encontrava o quadro por subtrações sucessivas de durações fracionárias, enquanto `stepLabClock` localizava o começo de quadro somando durações. Como ambas as operações arredondam `number` em sequências diferentes, o instante selecionado pelo step pode ser classificado no quadro anterior.

Exemplo real da Validation24, `Array(16).fill(1000/30)`:

- `stepLabClock({elapsed:0,frame:2,playing:false},1,durations,false)` → `{elapsed:100,frame:3,playing:false}`.
- `advanceLabClock({...selected,playing:true},0,1,durations,false)` **anterior** → `frame:2`, retrocedendo sem tempo.
- O defeito adicional a 24 FPS classificava `elapsed:500` como quadro 11 em vez de 12, por divergência de fronteira.

## Alteração delimitada

`labFrameAt` agora compara o `elapsed` com **limites cumulativos de quadro**, computados na mesma ordem de soma utilizada por `stepLabClock`. Em cada fronteira, usa tolerância somente para arredondamento de double:

```ts
const roundoff=16*Number.EPSILON*Math.max(1,Math.abs(time),Math.abs(boundary));
const durationLimit=Math.min(durations[index],durations[index+1])*1e-6;
const tolerance=Math.min(roundoff,durationLimit);
if(time<boundary-tolerance)return index;
```

A tolerância não modifica o tempo, o FPS, as durações, a API, o estado do servidor ou qualquer regra de combate. O limite superior proporcional à menor duração adjacente impede aceitar uma distância significativa antes do quadro.

## Testes e transparência

- **Adicionados à suíte Vitest versionada** três casos: `step → resume(delta=0)` em 18/24/30/60 FPS para cada quadro e tanto loop quanto one-shot; fronteiras exatas e imediatamente anteriores/posteriores; quarto de segundo e 500ms a 24FPS.
- **Executados nesta sessão, isoladamente:** Node.js v22.16.0, reproduzindo fielmente os corpos atuais das três funções em módulo `.mjs` temporário, com testes via `node:test`. Resultado **10/10 subtests PASS, 0 falhas, exit0**. Os grupos incluem os quatro FPS, todos os índices 1–15 para `step→resume` e seus limites próximos, pausa, velocidade, delta longo vs particionado, loop, one-shot, durações inválidas e tempo variável. É uma **réplica de funções** e não execução do `.ts` da main, Vitest ou do jogo.
- **Simulação auxiliar antes da publicação:** 166 verificações de fronteira em JavaScript, sem falhas; comparativo antigo/novo: `30FPS/100ms` quadro `2→3`; `24FPS/500ms` quadro `11→12`. Não confundir com testes de integração.
- **Não executados aqui:** Vitest oficial, `npm run typecheck`, `npm run lint`, `npm run build`, Phaser/WorldScene/Animation Lab browser. O checkout local da máquina do usuário segue reportado incompleto e as dependências não estão disponíveis nesta sessão; nenhum resultado desses pode ser inferido.

## Handoff e aceitação

**Sol** encerra o patch lógico. **Codex**, mediante autorização explícita e ambiente íntegro, deve executar Vitest e os testes adicionados, revalidar a matriz de Validation24 G2, inspecionar Lab com locomoção + ataque para G3, captura visual/telemetria sem criar dados, e publicar aceitação final. Se G2 não passar sob o runner oficial ou houver regressão, devolver BLOCKER Sol; não pontuar pela mera existência deste patch. **Não executar outra pesquisa HashLink.** As lanes permanecem separadas; artes/status POLISH não foram alterados.

