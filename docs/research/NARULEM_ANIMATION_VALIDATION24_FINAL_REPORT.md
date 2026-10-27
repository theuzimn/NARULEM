# Animation Validation 24 — relatório final de aceitação delimitada

**Resultado vigente — QA final26/10/2026: G2/G3 PASS; Validation24 5/5; campanha100% operacional,30/30.** Ver [apêndice de QA final](#qa-final-g2-e-g3--26102026-brt). Os registros anteriores abaixo são históricos. Nenhuma aprovação estética.

**26/10/2026 — ENCERRADA PARCIAL,3/5 gates PASS. Placar96% operacional;28/30 critérios, não100%.** G2 com falha reproduzível na função pura para triagem do Sol; G3 bloqueado para execução atual do Animation Lab completo. Nenhuma aprovação estética. Codex retorna IDLE; nenhum próximo estudo autorizado.

A fase A Study23 foi publicada e verificada em [ea48dfa](https://github.com/theuzimn/NARULEM/commit/ea48dfa06197c80242f57824a7351c96dcdcbcbc), seis documentos relidos na main. A transição para fase B foi registrada/verificada em [2b130c2](https://github.com/theuzimn/NARULEM/commit/2b130c252a971fbfafab82dbc8a5401db285ff1b). Só depois começou esta auditoria. O PASS da Study23 é diagnóstico visual, não aprovação do Lab.

## 1. Gates e decisão

|Gate|Estado|Pontos|Evidência e limite|
|---|---|---:|---|
|G1 rastreabilidade19–23→NARULEM|PASS|2|Matriz abaixo liga fontes, princípios e código atual, separando existente/proposta/lacuna|
|G2 relógio/frames|FAIL / BLOCKER SOL|0|25 casos versionados passam em adaptador Node; matriz adicional20 casos,19PASS/1FAIL. Fronteira de frame fracionário não é estável com delta zero. Sem alteração da lógica|
|G3 prévia visual do Animation Lab|BLOCKED — ambiente|0|Pixels próprios vistos na23 e duas capturas históricas do Lab abertas agora; nenhum percurso atual UI→WorldScene→Phaser→pixels executado|
|G4 plano de produção seguro|PASS|2|Prioridades, famílias, owners, contratos e regressões delimitados|
|G5 relatório de aceitação auditável|PASS|2|Fontes/blobs, testes PASS/FAIL/BLOCKED, reproduções, limitações e placar explícitos; não significa aprovação funcional de todo o Lab|

Cálculo: baseline40 estimado +25 gates19–23×2 +3 gates24×2 = **96%**. Falhas não ganham pontos pelo simples fato de existir relatório. Os gates de pesquisa anteriores preservam seus limites estáticos/visuais. Não há percentagem de qualidade artística ou cobertura de um executável.

## 2. Ambiente e reconciliação

Checkout `C:\Users\mathe\Documents\ChatGPT\Narulem`: somente `.git`; `git status --short --branch` mostra `No commits yet on master`; `git remote -v` não retorna remoto. **Checkout não recuperado**, nenhum reset/clone/sobrescrita. GitHub lido/publicado pelo conector autorizado, base `2b130c252a971fbfafab82dbc8a5401db285ff1b`. Sol IDLE confirmado.

Node local **v24.22.1**. Não encontrados `vitest`, `typescript`, `phaser`, `vite` ou `esbuild` no runtime de dependências disponível: resolução retornou `MODULE_NOT_FOUND`. Nenhum pacote instalado. `client/package.json` não existe; pacote real é o da raiz. A ausência de dependências não significa defeito no repositório.

O nó interativo recusou importação `data:text/javascript...` (`Unsupported import specifier`) e avaliação por Function (`Code generation from strings disallowed for this context`). Não se insistiu nessa API: execução normal do Node CLI foi usada em pasta temporária exclusiva da missão. Isso não altera restrições de limpeza anteriores, que não foram tocadas.

Para os testes, fonte real `lab-clock.ts` passou somente por remoção de tipos com `node:module.stripTypeScriptTypes(...,{mode:"strip"})`, depois salva como módulo temporário. Corpos/aritmética preservados; nenhum segundo relógio implementado. Os testes TypeScript versionados tiveram imports de Vitest substituídos por um adaptador explícito para `node:test`/`node:assert/strict`. **Não foram executados Vitest, typecheck, lint, build ou a fixture completa** nesta sessão. Isso é distinto do histórico aprovado de20/10.

Temporários próprios: `C:\Users\mathe\AppData\Local\Temp\narulem-validation24-2xOOJo` com apenas `lab-clock.mjs`, `original-tests.mjs`, `jules-tests.mjs`, `matrix-tests.mjs`. Reprodutibilidade preservada nos fontes remotos e apêndices abaixo; limpeza somente depois de publicação verificada. Nenhum save, EXE, HLB, DLL, asset ou arquivo de outro projeto acessado/modificado nesta fase.

## 3. Fontes reais e ligação da implementação

Todos os blobs abaixo foram lidos na base da fase B. Números de linhas referem-se a essa base, não ao histórico de19/10.

|Arquivo|Blob|
|---|---|
|[lab-clock.ts](../../client/src/game/lab-clock.ts)|cc44cbd14d9e110504e8dada0d8c9316a569b20b|
|[lab-clock.test.ts](../../tests/lab-clock.test.ts)|4a54f0768c37661020372b4197bad0a0e858c5b9|
|[lab-clock-jules-qa02.test.ts](../../tests/lab-clock-jules-qa02.test.ts)|b5228a502f802e83cd67b846b11086a7f9484145|
|[WorldScene.ts](../../client/src/game/WorldScene.ts)|f7049a5ae2a6b47bfd265711ca671790069bf6ac|
|[presentation-lab.ts](../../client/src/presentation-lab.ts)|f0ca7e547cbd9c3812c928e70973ee9a2feecaf1|
|[presentation-types.ts](../../client/src/presentation-types.ts)|5bedbf82947991ea3669d2a797c2756fd2b344c0|
|[animation-library-preview.ts](../../client/src/game/animation-library-preview.ts)|0d3a316040acb5a41f0a07398b22c96c72f94c4f|
|[foundation-preview.ts](../../client/src/game/foundation-preview.ts)|3fd357cfc392dddcd3ee9fa23cc1da8079b2f065|
|[animation-library.ts](../../client/src/animation-library.ts)|e3a4ec10a7b3559d2be74821217f9de34544f11a|
|[main.ts](../../client/src/main.ts)|9de0993184770983d8945d3f5fcfac9e22817852|
|[actors.ts](../../client/src/game/actors.ts)|6218396ba81b8bd82f836b7c42f2d928d72cb649|
|[fixture QA01](../../tests/animation-lab-qa01.ts)|7868cf918ec68e4cab52629bd9fbceb2235fa49c|
|[package.json](../../package.json)|bcc166fefe3c739a72581fd2ef0f8d0864ab1324|

Auditoria auxiliar estritamente documental ajudou a conferir UI→cena→Phaser; execução dos testes e inspeção visual foram feitas pelo agente principal. Nenhuma alteração concorrente nas fontes.

### Caminho confirmado no código, não como execução atual

1. `presentation-lab.ts:23–27,37–40`: UI emite configure/step/restart/speed. `main.ts:41` encaminha à cena; `ui.ts:98` fornece callback.
2. `WorldScene.ts:113` usa `stepLabClock`;114 zera elapsed/frame em restart, **não força playing=true**. A flag pode continuar pausada, inclusive após one-shot.
3. `labDurations():160–167`: Library/Foundation usam1000/fps em ms. Beta com arma/ataque compatível reparte startup em3frames,active em3 e recovery em2; outros usam fps. Não converter FPS estático em tempo autoritativo de dano.
4. `WorldScene.ts:179–191`: único módulo clock alimenta os modos; Library respeita loop do manifesto; Beta/Foundation usam preview cíclico conforme contrato histórico. `main.ts:53` acumula delta quando limita cadência; `WorldScene.ts:325` o encaminha ao Lab.
5. Library `:72` atribui `startFrame+frame`; `:88–90` lê frame/textura do objeto independentemente. Foundation `:54,69–72` também converte atlas→índice local. Beta `actors.ts:102,109` aplica review; `WorldScene.ts:201–205` lê/valida frame atribuído.
6. Telemetria `WorldScene:183,195,205`→`main:56`→`ui:340`→`presentation-lab:102–112`. UI separa quadro solicitado, objeto Phaser, FPS autoria/render. O painel conta de1; dados contam de0. A barra mede fração de **quadros**, não necessariamente fração de tempo em durações variáveis.
7. `WorldScene.ts:123,170`: labActor depende de player no snapshot; sem ele updateLab retorna. Portanto uma página estática com PNGs não é execução desse caminho.
8. `animation-library-preview.ts` valida atlas64×80, manifesto, count/fps/loop/status/pivot/juntas. PNG Proxy02 144×128 usado no estudo não deve ser colocado nesse loader por suposição. `animation-library.ts` rejeita asset em entrada PLANNED; placeholder não deve fabricar sprites.

Documento [TIMING19](../ANIMATION_LAB_TIMING_2026_10_19.md) é histórico: dizia que opcionais não eram preenchidos. Código atual e [QA01](../ANIMATION_LAB_QA01_REPORT.md) mostram integração posterior. Não reabrir como bug a entrega já concluída.

```mermaid
flowchart LR
  UI["UI do Lab: configure / step / restart"] --> WS["WorldScene: prévia local"]
  D["delta da cena + speed + durações em ms"] --> C["lab-clock original"]
  WS --> C
  C --> R["quadro solicitado"]
  R --> P["Image Phaser: atribuir atlas"]
  P --> T["leitura independente do frame/textura"]
  T --> UI
  P -. "não reexecutado nesta sessão" .-> X["pixels no Animation Lab"]
  PNG["PNGs originais"] --> V["Study23: pixels e stepping observados"]
  V -. "não substitui integração" .-> X
```

## 4. Matriz de rastreabilidade — G1

|Evidência anterior reutilizada|Princípio autoral|Destino real NARULEM|Estado / teste|
|---|---|---|---|
|[19](DEAD_CELLS_HASHLINK19_ATTACK_INPUT_REPORT.md), gates1–4: comando/guardas/identidade/pedido são elos separados|Separar intenção, aceitação lógica e apresentação|UI emite comando local; WorldScene.labCommand controla somente prévia; options.weaponId/animation/libraryId existem|EXISTENTE para Lab; não prova pipeline autoritativo de input do jogo. Testar HUD sem equipar arma real em fixture futura|
|[20](DEAD_CELLS_HASHLINK20_COMBAT_PHASES_REPORT.md), gates1–4: fase, cancelamento tentado, impacto e FX não são equivalentes|Relógio visual não decide dano|labDurations Beta usa tempos por fase; lab-clock é preview; frame pedido≠impacto|EXISTENTE leitura de dados; testes de dano/multiplayer não executados. Marcadores visuais futuros exigem contrato Sol|
|[21](DEAD_CELLS_HASHLINK21_LOCOMOTION_REPORT.md), estados físicos e escolha visual condicionais|Fase de locomoção não substitui COG/apoio/estado físico|Library.run mostra export, Foundation compara por fase; direction faz flip, não física|EXISTENTE como ferramenta; transição run→stop/dash/aterrissagem runtime é LACUNA, não importada de terceiro|
|[22](DEAD_CELLS_HASHLINK22_WEAPON_CLIPS_REPORT.md), seleção/callbacks/velocidade por estilos|Identidade de família separada da taxa de reprodução|weaponId+getWeapon na seleção Beta; catálogo possui weaponFamily; Library guarda fps/loop por asset|EXISTENTE no recorte; grupos/stance/variações futuras são PROPOSTOS. Não copiar taxonomia ou código de terceiro|
|[23 complemento](NARULEM_ANIMATION_STUDY23_GAME_FEEL_REPORT.md#complemento-visual--26102026)|Legibilidade antes de VFX; gesto e clearance antes de pixels|PNGs v3/v4/stop e Proxy02 originais; checklist e pontos0/5/6/7/8/9/11/15/19|OBSERVADO em inspetor; nenhuma edição. Repetir no Lab só com ambiente funcional|
|QA01 e implementação atual|Solicitado, objeto e rasterização são medidas diferentes|telemetria opcional+leitores reais de objeto+mensagem explícita na UI|CÓDIGO confirmado; histórico de108comparações não recontado como testes atuais|

Hashes dos relatórios reutilizados:19 `a090f8e0609f4128ae86671a2b11348b285d641f`;20 `414d1ffb5580740959862b601da740a088648cab`;21 `f9997a563f74659ba6ca2f8726520efe40f5e4b6`;22 `1411f20c0ab5a3bd733c1b950fff843401d43ea0`;23 após checkpoint `f494da6aa10be001a25787a4ed309ec716659132`. Somente os resumos/gates pertinentes foram reutilizados; não houve análise binária nova.

## 5. Testes realmente executados — G2

Comandos em pasta temporária isolada, Node24.22.1:
- `node --test original-tests.mjs`: **9/9 PASS**, exit0.
- `node --test jules-tests.mjs`: **16/16 PASS**, exit0.
- `node --test matrix-tests.mjs`: **19/20 PASS,1FAIL**, exit1. Um dos20 é emissão do relatório de resultados, não teste comportamental; são18 checks comportamentais PASS+1FAIL nessa matriz.
- Probe mínimo separado reconfirmou a falha; exit0 porque imprime resultados, sem asserção. Não confundir exit0 com aprovação do valor impresso.

**Não são25 Vitest desta sessão.** São os25 corpos versionados executados via adaptador de matchers explicitado abaixo. O histórico QA01 relata25Vitest/108comparações em20/10; só é prova histórica.

|Grupo atual|Resultado|
|---|---|
|Delta250ms versus15×16ms+10ms, run24FPS/dagger30/espadão18/stop24, velocidades0,5×/1×/2×|12PASS para equivalência dos dois particionamentos|
|Durações variáveis[60,60,60,20,20,20,100,100], totais180/240/440/1000ms,0,5×/1×/2×|PASS equivalência|
|One-shot: saturar/pausar e permanecer no último quadro|PASS|
|Pausa, entradas delta/speed negativos ou não finitos, ausência de mutação|PASS|
|Stepping loop e limites one-shot|PASS nos casos selecionados|
|250ms a24FPS→frame6|PASS|
|Retomar estado de step com delta0 a30FPS|**FAIL:13 fronteiras internas retornam quadro anterior**|
|Vitest original, typecheck/lint/build, beta4-browser, integração realPhaser, mobile atual|BLOCKED/NÃO EXECUTADOS por checkout/dependências ausentes|

Valores observados para delta250ms:
|Clip|0,5×:elapsed/frame|1×|2×|
|---|---|---|---|
|run24FPS|125/3|250/6|500/11|
|dagger30FPS|125/3|250/7|500/15|
|greatsword18FPS|125/2|250/4|500/9|
|stop24FPS|125/3|250/6|500/11|

Índices base0. **Equivalência entre particionamentos não garante correção absoluta da fronteira**: o resultado24FPS/500ms é11, enquanto a fronteira nominal racional seria12. A soma dos doubles pode posicionar esse início em500,00000000000006. Isso é outro sinal da mesma questão numérica, não defeito visual runtime medido.

### BLOCKER SOL — VALIDATION24-CLOCK-BOUNDARY

Fonte: `lab-clock.ts`, `labFrameAt` subtrai durações sucessivamente; `stepLabClock` soma durações para obter início; tolerância existente trata somente wrap de loop, não toda fronteira interna.

Reprodução confirmada:
```js
const durations = Array(16).fill(1000 / 30);
const selected = stepLabClock(
  { elapsed: 0, frame: 2, playing: false }, 1, durations, false
);
// { elapsed: 100, frame: 3, playing: false }
const resumed = advanceLabClock(
  { ...selected, playing: true }, 0, 1, durations, false
);
// { elapsed: 100, frame: 2, playing: true }  <-- retrocede sem tempo
```
`labFrameAt(100,durations)` retorna2. Com delta16ms, o mesmo estado retornaframe3/elapsed116; **não afirmar que toda retomada visível falha**. O risco é idempotência/consistência em fronteira; não foi reproduzido no Phaser. Matriz encontrou13casos (quadros selecionados3..15 a30FPS), não13bugs independentes.

Percurso plausível no código: Próximo pausa+step→WorldScene113 grava elapsed/frame; Reproduzir habilita playing; próximo update180/190 consulta clock. Isso justifica triagem e regressão pelo **Sol**, não alteração pelo Codex.

Aceitação PROPOSTA ao Sol: definir política de fronteira, incluir teste step→resume sem tempo, limites internos24/30FPS e near-boundary legítimo; manter fix de loop/one-shot/pausa/deltas longos. Reexecutar25casos oficiais em Vitest e matriz adicional; depois testar efeito no Lab. Não prescrever patch numérico às cegas, não mexer em combate. **G2 recebe0 enquanto esse caso não tiver decisão/correção verificada.**

## 6. Pixels e prévias — G3 bloqueado para integração atual

A fase A já inspecionou runv3/v4/stopv2 e adaga/espadão originais, com controles de playback amostrados1×/0,5× e stepping. Reutilizados, sem repetir ou conceder pontos de Lab por isso.

Nesta fase foram recuperadas viaBase64 e **abertas visualmente duas capturas originais históricas**:
- [Library desktop](../../test-results/animation-lab-qa01/library-desktop.png),blob `16eb35e8393091e72f983f735589de738ed4bec5`: v4 no painel comparativo, rótuloPOLISH, quadro1/16 solicitado e no objeto; autoria24FPS; screenshot mostra2×selecionado e estado pausado. Confirma aparência dessa captura, não playback2× hoje.
- [Beta attack desktop](../../test-results/animation-lab-qa01/beta-attack-desktop.png),blob `2d5f0786151a99fc4347beeb2c9d111ff3f9c054`: arma vertical e postura de ataque, quadro2/8 solicitado/no objeto, autoria variável por fase, startup. É Betaattack1, **não** Proxy02attack_03.

[Resultado histórico](../../test-results/animation-lab-qa01/browser-results.json),blob `89a5e780fd014f2e01257b2d2945b4f4f8eaed04`,data20/10/2026T04:36:43.528Z,relata108comparações e Canvas headless/software. [QA01](../ANIMATION_LAB_QA01_REPORT.md),blob `0a5d87a3e2ab630f73424d3ee8d931bd13750e88`, contextualiza desktop/mobile/isolamento. Seus resultados **não são reexecução em26/10**.

Fixture real depende de Vite, Phaser, módulos do cliente/servidor e player no snapshot; usa banco `:memory:`. Ela foi lida, **não executada**. Não usar um cliente sem snapshot, sprite canvas isolado, screenshot ou telemetria inventada para simular esse teste. Ausência de checkout funcional/dependências limita o gate conforme PROMPT6. **G3=0**, mesmo havendo evidência visual histórica e estudo atual de pixels.

## 7. Plano de produção/QA original — G4

Nenhuma mudança de código ou contrato é autorizada por este plano; são propostas para decisão posterior. Pipeline permanece rig+polimento para locomoção e poses/spacing autorais para golpes, sem geração indiscriminada nem cópia de terceiros.

|Prioridade|Trabalho / dono|Aceitação e regressão|
|---|---|---|
|P0|Sol: triagem do clock-boundary|Caso mínimo e vizinhanças passam, política declarada,25testes oficiais+matriz; nenhuma regra de gameplay alterada para consertar preview|
|P0|Recuperação dirigida de checkout/dependências autorizada em tarefa própria; Codex executa QA|Preservar únicos; instalação só necessária/aprovada; cliente/fixture isolada com save emRAM; não restaurar por reset|
|P0|Codex: Lab real com locomoção+ataque|1×/0,5×,pausa,step/restart; solicitado→objeto→pixels observados; failure/PLANNED explicitamente indisponíveis; screenshots atuais|
|P1|Codex/arte: v4→stop por apoio|Reduzir descontinuidade de inclinação observada sem atrasar resposta; testar entrada em cada apoio,sem trocar física/COG por sprite|
|P1|Codex/arte: rápido(adaga de estudo) versus pesado(espadão)|Mão/lâmina legíveis em tamanho alvo; revisar hold8–11 e arco6→7; corpo participa da ação; não copiar exemploframeaframe|
|P1|Codex/rig: clearance e anatomia|Testar frente/3/4/lado/costas, membros/arma/cabo/mãos contra volumes; corrigir fonte3D antes de pixels/VFX|
|P2|Codex: variações por família e spritesheet|Reusar somente o que preserve stance/grip/alcance/linha de ação. Tags/IDs existentes; sem criar catálogo paralelo|
|P2|Codex QA; Sol contratos se necessários|One-shot/loop,flip,fonteausente,manifest inválido,atlasoffset,velocidade,timingvariável,mobile,retornoequipamento/região/posição invariantes|

**Famílias:** os dois casos estudados são contrastes visuais históricos, não autorização para promover adaga única a família canônica nem substituir versão atual do espadão. Arquitetura proposta: família→stance/grip/variante de clip/metadata de export; identidade e combate continuam Sol. O loaderLibrary64×80 não suporta automaticamente atlasProxy02144×128: adaptação deve ser missão explícita, sem forçar dados inválidos.

**Contrato existente a preservar:** AnimationLabCommand configure/step/restart; opções speed/direction/source/libraryId; telemetry.frame solicitado, spriteFrame opcional observado no objeto, authoredFps opcional, renderFpscadência. Todo novo evento de impacto/cancelamento/hitstop exige acordo Sol; nenhum consumidor visual assume autoridade por número de frame.

**Não regressão futura:** preservar servidores/saves/equipamento ao abrir/fecharLab; ausência de VFX não altera colisão; pausepreview não pausa mundo; palette/pixelização não escondem anatomia; placeholdernãoéclip; comparação histórica não troca runtime. Mobile390×844 é apenas alvo de QA futuro, não teste atual. Aprovação do usuário permanece necessária para estética.

## 8. Encerramento e retomada exata

Entregas: relatório, plano/placar, PROJECT_STATE, roadmap, archive e taskIDLE. **96%,não100%.** Somente documentação. Nenhuma automação, novaHashLink, reinstalação, correção de clock, servidor, contrato, asset, catálogo ou fonte Blender. Temporários antigos protegidos preservados.

Retomada futura, somente com nova instrução:
1. Sol decide/corrige VALIDATION24-CLOCK-BOUNDARY e publica regressões.
2. Recuperar ambiente de execução sem sobrescrever arquivos únicos, seguindo fixtureQA01.
3. Codex reexecuta relógio nos testes oficiais e Lab completo; registra requested/assigned/pixels para run e ataque,0,5×/1×,pausa/step/one-shot; revalidaG2/G3.
4. Só se ambos PASS, atualizar96→100; não recontarG1/G4/G5 nem repetir pesquisas19–23. Sem nova missão numerada automática.

Cota observada: começo sequencial1% usada/16% semanal; durante24,39%/22%; após matrizes,76%/28%. A investigação parou com reserva para publicação, sem tentar esgotar janela. Percentuais são compartilhados, não atribuição de custo exata. Histórico de limpeza bloqueada não foi contornado. Encerramento do próprio servidor emRAM e limpeza dos quatro próprios temporários serão realizados somente após conferência remota; não prometer limpeza de outros arquivos.

## Apêndice A — reprodução dos testes versionados sem dependências

Este adaptador cobre apenas os matchers usados pelos25corpos lidos. Não substitui Vitest no pipeline de produção. Reproduzir em diretório temporário, Node24:
1. Recuperar os três arquivos pelos blobs acima; preservar os fontes originais.
2. Remover tipos com `stripTypeScriptTypes(source,{mode:'strip'})`. Salvar o relógio em `lab-clock.mjs`, sem alterar corpo.
3. Nos testes já sem tipos, retirar somente as duas linhas de import e prepend:
```js
import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { advanceLabClock, labFrameAt, stepLabClock } from './lab-clock.mjs';
function expect(value) {
  return {
    toEqual(expected) { assert.deepStrictEqual(value, expected); },
    toBe(expected) { assert.strictEqual(value, expected); },
    toBeCloseTo(expected, p = 2) {
      assert.ok(Math.abs(value - expected) < Math.pow(10, -p) / 2);
    },
    toThrow(expected) {
      if (expected === undefined) assert.throws(value);
      else assert.throws(value, e => e.message.includes(expected));
    }
  };
}
```
4. Rodar `node --test original-tests.mjs` e `node --test jules-tests.mjs`.
O adaptador inicial dos9casos não tinha argumento em toThrow; esses9não passam mensagem esperada. Nos16Jules, a mensagem é conferida por includes, conforme acima. Não houve patch nos testes remotos.

## Apêndice B — matriz adicional executada

Código original de QA criado nesta missão; somente aqui documentado, não inserido na suíte/projeto. Nome do caso “direction irrelevant” testa independência estrutural/imutabilidade da função pura (que não recebe direction); **não testou flip no renderer**. Caso report matrix apenas imprime dados.
```js
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {advanceLabClock as advance,stepLabClock as step,labFrameAt} from './lab-clock.mjs';
const start={elapsed:0,frame:0,playing:true};
const clips={run:{fps:24,frames:16,loop:true},dagger:{fps:30,frames:16,loop:false},greatsword:{fps:18,frames:16,loop:false},stop:{fps:24,frames:20,loop:false}};
const outcomes=[];
for(const [id,c] of Object.entries(clips))for(const speed of [.5,1,2]){
 const d=Array(c.frames).fill(1000/c.fps);
 test(id+' '+speed+'x: 250ms vs 15x16+10ms',()=>{
  const one=advance(start,250,speed,d,c.loop);
  const many=[...Array(15).fill(16),10].reduce((s,dt)=>advance(s,dt,speed,d,c.loop),start);
  assert.equal(one.frame,many.frame);assert.ok(Math.abs(one.elapsed-many.elapsed)<1e-8);
  assert.equal(one.playing,many.playing);outcomes.push({id,speed,one,many});
 });
}
test('variable phases: partitions across boundaries and long interval',()=>{
 const d=[60,60,60,20,20,20,100,100];
 for(const speed of [.5,1,2])for(const total of [180,240,440,1000]){
  const a=advance(start,total,speed,d,true);
  let b=start;for(let left=total;left>0;left-=16)b=advance(b,Math.min(left,16),speed,d,true);
  assert.equal(a.frame,b.frame);assert.ok(Math.abs(a.elapsed-b.elapsed)<1e-8);
 }
});
test('one-shot completion + pause with real authored rates',()=>{
 for(const c of Object.values(clips).filter(c=>!c.loop)){
  const d=Array(c.frames).fill(1000/c.fps), a=advance(start,5000,1,d,false);
  assert.equal(a.frame,c.frames-1);assert.equal(a.playing,false);
  assert.deepEqual(advance(a,250,2,d,false),a);
 }
});
test('direction irrelevant to pure clock; input mutation absent',()=>{
 const d=[100,100,100];const s=Object.freeze({...start});Object.freeze(d);
 assert.deepEqual(advance(s,250,1,d,true),{elapsed:250,frame:2,playing:true});assert.equal(s.elapsed,0);
});
test('pause stable; nonfinite/negative delta and speed do not advance',()=>{
 const d=[100,100];
 for(const delta of [-10,NaN,Infinity])assert.equal(advance(start,delta,1,d,true).elapsed,0);
 for(const speed of [-10,NaN,Infinity])assert.equal(advance(start,10,speed,d,true).elapsed,0);
 const p={elapsed:150,frame:1,playing:false};assert.deepEqual(advance(p,250,.5,d,true),p);
});
test('step keeps exact frame at zero delta after resuming',()=>{
 const failures=[];
 for(const [id,c] of Object.entries(clips)){const d=Array(c.frames).fill(1000/c.fps);
  for(let frame=1;frame<c.frames;frame++){
   const selected=step({elapsed:0,frame:frame-1,playing:false},1,d,c.loop);
   const resumed=advance({...selected,playing:true},0,1,d,c.loop);
   if(resumed.frame!==selected.frame)failures.push({id,selected,resumed});
  }
 }
 console.log('BOUNDARY_COUNTEREXAMPLES '+JSON.stringify(failures));
 assert.equal(failures.length,0);
});
test('exact authored quarter-second boundary has frame6 at24FPS',()=>{
 const d=Array(16).fill(1000/24),result=advance(start,250,1,d,true);
 console.log('QUARTER_SECOND '+JSON.stringify(result));
 assert.equal(result.frame,6);
});
test('step loop wraps; one-shot limits',()=>{
 for(const [id,c] of Object.entries(clips)){const d=Array(c.frames).fill(1000/c.fps);
 const a=step({...start,frame:c.frames-1},1,d,c.loop);assert.equal(a.frame,c.loop?0:c.frames-1);
 const b=step(start,-1,d,c.loop);assert.equal(b.frame,c.loop?c.frames-1:0);assert.equal(a.playing,false);}
});
test('report matrix',()=>console.log('PARTITION_MATRIX '+JSON.stringify(outcomes)));

```

Saídas essenciais preservadas:9/9 exit0;16/16 exit0;20casos adicionais19PASS/1FAIL exit1; `selected={elapsed:100,frame:3,playing:false}`, `resumed={elapsed:100,frame:2,playing:true}`, `positiveDelta={elapsed:116,frame:3,playing:true}`, `labFrameAt(100,d)=2`, `fps24at500={elapsed:500,frame:11,playing:true}`. Registros exatos de asserções e dados permitem repetir sem instalar outro parser ou executar jogos.


## Registro de publicação e limpeza posterior

Checkpoint final de resultados: [96e4e4c](https://github.com/theuzimn/NARULEM/commit/96e4e4cf941d7865bb0371294398828496f54a3c), publicado na main e relido. Seis conteúdos coincidiram integralmente; blobs conferidos: relatório `c790f3f128d5cb1ca0156baaf133ade5e5147d73`, plano `12199858a92d444591832a6099243ff80db4f3d2`, PROJECT_STATE `08d22813e21ac31240059afaaeba1ec680e67fdc`, roadmap `c68509b1792085c8609e62c8f04ab623f783965d`, archive `bc609d20e3ed0448804c24ce761afc8b6828fcea`, taskIDLE `b484f8c2dbd668790b7e83b0595c1b6917facb78`. Esta nota posterior altera somente o blob do relatório.

Após a verificação, a aba criada para o estudo e o servidor em memória desta execução foram fechados; `ownServerClosed:true`, buffers zerados. Conferidos caminho absoluto e lista exata dos quatro arquivos próprios; removidos **20.527 bytes lógicos** e a pasta temporária ficou ausente. Não é medição de espaço físico liberado no SSD. Nenhum temporário antigo/protegido ou arquivo único foi removido. A reprodução útil permanece nos fontes remotos e apêndices do relatório.

Última leitura de cota antes desta nota: **88% usados na janela de cinco horas,29% na semanal**, com reserva preservada. Lane permanece IDLE,96% operacional; nada mais iniciado.


## QA final G2 e G3 — 26/10/2026 (BRT)

**Resultado atual: G2 PASS; G3 PASS. Validation24: 5/5. Campanha: 100% operacional, 30/30 gates. Codex IDLE.** O registro de falha anterior permanece como histórico; o patch do Sol foi validado sobre a fonte real, sem reescrever o relógio. Não há aprovação estética, conclusão de todos os assets ou cobertura integral do jogo.

### Fonte, ambiente e preservação

Base executada: [0b18c04b3866878ec76b4322932e1795d23ae9a5](https://github.com/theuzimn/NARULEM/commit/0b18c04b3866878ec76b4322932e1795d23ae9a5). Correção Sol [1cfc55a](https://github.com/theuzimn/NARULEM/commit/1cfc55afc0de2e1ab2c0408bb4bcd75ba06037d9); regressões [57cfd09](https://github.com/theuzimn/NARULEM/commit/57cfd0975852df2ebff8a4018473100968d5f2a1). Clock blob 233f54db0ca9b79bf64c37aa78dcb4ae0007418e.

A pasta antiga C:/Users/mathe/Documents/ChatGPT/Narulem continuou apenas com .git, sem commits/remoto; não foi apagada, substituída ou recuperada por cima. Git HTTPS retornou: “fatal: could not read Username for 'https://github.com': terminal prompts disabled”. Foi criada **uma única exportação integral autenticada** da árvore Git em C:/Users/mathe/AppData/Local/Temp/narulem-v24-final-2sXOMI/repo. Não é clone com histórico: 1.452 arquivos monitorados, 74.548.686 bytes, todos conferidos por tamanho e SHA-1 de blob; zero divergências. Cinco arquivos acima de1MB exigiram URLs de download retornadas pela Contents API, pois fetch_file Base64 devolveu conteúdo vazio. Nenhum URL temporário/token foi publicado. O ponteiro LFS do vídeo de referência foi preservado sem hidratação; o vídeo não foi necessário nem inspecionado nesta missão.

Node24.22.1, npm11.19.1, Vitest4.1.11, TypeScript5.9.3, Vite7.3.6, Phaser3.90.0, Playwright1.63.0 e Chromium headless shell153.0.8010.12/revisão1243. npm ci usou o lock integral, com cache somente nesse diretório. O browser necessário veio do CDN oficial Playwright e ficou isolado. O servidor usou localhost/127.0.0.1 e banco :memory:, login efêmero Validation24; nenhum save real. Aviso npm de postinstall esbuild não autorizado não impediu os comandos verificados. Nenhuma instalação global ou alteração de credenciais.

**Depois dos testes e antes das edições documentais, os 1.452 blobs originais foram recalculados: nenhuma alteração.** Somente dois novos arquivos de QA, logs/capturas próprios e os seis documentos da missão compõem esta entrega. Relógio, fixture histórica QA01, pacote/lock, gameplay, servidor, contratos, catálogos e assets originais preservados. Nenhum Dead Cells executado/analisado.

### G2 — testes oficiais e matriz adicional

|Comando executado no ambiente isolado|Resultado atual|
|---|---|
|npx --no-install vitest run tests/lab-clock.test.ts tests/lab-clock-jules-qa02.test.ts|**28/28 PASS**, exit0, inclui três regressões Sol|
|npx --no-install vitest run tests/animation-validation24-final.test.ts|**33/33 PASS**, exit0|
|npm run typecheck|PASS, exit0|
|npm run build|PASS, exit0; typecheck + Vite + compilação servidor|
|npm run lint|PASS global, exit0|

Os dois arquivos oficiais e a matriz importaram o módulo de produção **client/src/game/lab-clock.ts** através da resolução TypeScript/Vitest normal. Não foi usado adaptador Node nem cópia JS do algoritmo. A [matriz adicional](../../tests/animation-validation24-final.test.ts) cobre18/24/30/60FPS, ambos os sentidos de step em todos os16frames, loop/one-shot, resume com delta0, pausa, speed0/0,5/1/2, fronteiras anteriores/exatas/posteriores, fim do ciclo, frame final vs término, entradas inválidas, imutabilidade, durações variáveis e250ms único vs15×16+10ms e partições irregulares.

Oráculos literais independentes incluem18FPS/500ms→frame9;24FPS/250→6 e500→12;30FPS/100→3;60FPS/100→6 e250→15. Índices deste parágrafo começam em0. O caso histórico **step frame3/elapsed100, delta0 a30FPS agora permanece frame3**; o caso24FPS/500ms retorna12, não11. A tolerância limitada do patch não antecipou as fronteiras deliberadamente anteriores da matriz.

**G2 PASS, +2 pontos (96→98).** Não é prova universal de todos os doubles; são os cenários oficiais e a matriz documentada. Logs: [oficiais](../../test-results/animation-validation24-final/vitest-official.log), [matriz](../../test-results/animation-validation24-final/vitest-matrix.log), [typecheck](../../test-results/animation-validation24-final/typecheck.log), [build](../../test-results/animation-validation24-final/build.log), [lint](../../test-results/animation-validation24-final/lint.log). Build avisa bundle acima de500kB; aviso não fatal, sem otimização fora de escopo. Build/lint finais executados novamente após adicionar a nova fixture de QA, para cobri-la; não houve correção de fonte.

### G3 — execução integrada e pixels atuais

A [fixture final](../../tests/animation-validation24-final-browser.ts) deriva da fixture QA01 existente, mantida intacta. Alterações apenas no teste: diretório novo de evidências, usuário efêmero, teste de velocidades também em attack1, coleta/classificação de console errors. **Execução real Vite/Phaser/servidor em memória/Playwright**, sem galeria substituta ou mocks do relógio. Comando: npx --no-install tsx tests/animation-validation24-final-browser.ts. **Exit0, status passed,108 comparações de quadro solicitado/atribuído, sete capturas novas.** Resultado registrado em2026-10-27T01:10:18.790Z, equivalente a26/10/2026 22:10:18 BRT.

|Caso original|Quadros conferidos|Validação|
|---|---:|---|
|Beta idle|8|Solicitado/atribuído, frente/trás/restart/wrap; pausa e0,5/1/2×|
|Beta attack1|8|Mesmos controles e velocidades; atlas normal/combate; autoria “Variável por fase”|
|Foundation idle/walk/run|16+16+16|Frames, offset, controles; run a24FPS; pausa e velocidades|
|Library ART_run_athletic_v4|16|Frames, loop, pausa, velocidades|
|Library atlas agrupado walk|16|Offset startFrame e índice local|
|Library ART_walk_start_v2|12|Clamp e término automático retendo último quadro, velocidades|
|PLANNED idle_base|—|Sem sprite substituto; telemetria indisponível e transporte desabilitado|

Export Foundation deliberadamente abortado: UI mostrou indisponibilidade; reload recuperou. **Zero pageerrors e zero consoleerrors inesperados. Três ERR_FAILED esperados** foram registrados durante esse teste negativo e permanecem no JSON, sem ocultação. Ao fechar o Lab, região/equipamento/x do jogador continuavam iguais, sem mutação da fixture do servidor. Browser/Vite/servidor encerrados pelo finally.

As **sete imagens abaixo foram realmente abertas e inspecionadas nesta execução**. O ataque mostra corpo e espada; Foundation/run e Library mostram os personagens originais, com solicitados/atribuídos concordantes. One-shot captura12/12,600ms e botão Reproduzir; placeholder exibe PLANNED SEM EXPORT e não simula uma animação. Os controles e textos cabem em1440×900 e390×844 sem overflow horizontal; no mobile, o personagem é pequeno e o painel ocupa boa parte da tela — adequado à checagem funcional, limitado para julgamento estético fino.

|Captura atual|Conteúdo observado|
|---|---|
|[Ataque desktop](../../test-results/animation-validation24-final/beta-attack-desktop.png)|attack1 em2/8 solicitado e atribuído; autoria variável por fase|
|[Foundation desktop](../../test-results/animation-validation24-final/foundation-desktop.png)|run2/16,24FPS, comparação Beta|
|[Library desktop](../../test-results/animation-validation24-final/library-desktop.png)|run_v4 1/16; comparação dos corpos|
|[One-shot desktop](../../test-results/animation-validation24-final/one-shot-desktop.png)|walk_start_v2 terminou em12/12,600ms|
|[Planned desktop](../../test-results/animation-validation24-final/planned-desktop.png)|Sem export/sprite; transporte inativo|
|[Planned mobile](../../test-results/animation-validation24-final/planned-mobile.png)|Mesmo estado em390×844|
|[Library mobile](../../test-results/animation-validation24-final/library-mobile.png)|run_v4, controles e telemetria legíveis; personagem pequeno|

[Resultados detalhados e amostras de telemetria](../../test-results/animation-validation24-final/browser-results.json) · [log](../../test-results/animation-validation24-final/browser-run.log) · [ambiente, comandos e hashes SHA256/blob](../../test-results/animation-validation24-final/verification.json).

**G3 PASS, +2 pontos (98→100).** O readback de108frames prova correspondência lógica no objeto Phaser; as sete capturas provam pixels amostrados atuais. Não é alegação de comparação pixel a pixel para108frames, aprovação da fluidez de todos os clips, teste em telefone físico, GPU/WebGL ou benchmark. Velocidades no browser comprovam seleção/progressão/pausa; proporções exatas de wall time não foram medidas. Delta0 foi provado no clock real pelo Vitest, sem injetar artificialmente delta0 no Phaser. Pausa no browser compara estabilidade dos índices, não diretamente elapsed; a matriz Vitest cobre o estado temporal. A barra do placeholder PLANNED aparece cheia mesmo com export indisponível: detalhe visual registrado, sem alterar a UI. A matriz variável não é exaustiva de todas as fronteiras possíveis. Essas distinções preservam a validade delimitada do gate. Uma revisão auxiliar somente de leitura conferiu testes, logs e sete capturas, sem repetir execução.

### Decisão final e continuidade

G1/G4/G5 mantêm as provas da entrega anterior, sem repetir os estudos. G2/G3 agora PASS; **40 +2×30 =100% operacional** da campanha. Todos os30critérios estão satisfeitos segundo sua régua e os limites condicionais dos relatórios. **Arte, poses, clearance, todos os clips e produção final não estão automaticamente aprovados.** Planos de polimento continuam propostas para tarefa posterior autorizada.

Publicação exclusiva dos seis documentos previstos mais fontes QA/evidências originais. A task integral foi [arquivada](../../tasks/archive/2026-10-26-codex-animation-validation24-final-qa.md), lane Codex IDLE. Nenhuma alteração na lane Sol ou nos PRs6/7, nenhum agendamento, nenhuma missão seguinte. Cota monitorada de1% até76% na fase de preparação do fechamento, com margem preservada para commit e verificação. A confirmação de hashes/commit remoto e eventual limpeza do único workspace próprio serão registradas depois de efetivamente realizadas.



### Confirmação remota e limpeza — QA final

Entrega [7d70abc904a52c3703814011d26ac33bed2ca04a](https://github.com/theuzimn/NARULEM/commit/7d70abc904a52c3703814011d26ac33bed2ca04a) confirmada na main. Os24arquivos foram relidos:17textos coincidiram integralmente,7PNGs coincidiram após remover somente quebras de linha do transporte Base64; os24SHAs de blob também coincidiram com a árvore remota. O diff contém exclusivamente os seis documentos, dois novos testes e16artefatos de QA, sem mudanças de produção.

Browser/Vite/servidor encerrados; nenhuma instância node/Chromium com caminho do workspace encontrada na checagem posterior. A tentativa de remover exclusivamente C:/Users/mathe/AppData/Local/Temp/narulem-v24-final-2sXOMI foi rejeitada pela revisão automática: **CreateProcess Rejected — blocked by policy**. O comando Remove-Item -LiteralPath ... -Recurse -Force não foi executado. **Pasta temporária preservada, limpeza pendente; nenhuma tentativa por outro mecanismo.** Contém exportação, dependências, cache e browser isolados; evidências úteis já estão verificadas no GitHub. Checkout antigo e temporários protegidos não foram removidos. Última leitura de cota na publicação:94% da janela,45% semanal; encerramento com reserva, sem iniciar novas tarefas. CodexIDLE,100% operacional e sem aprovação estética.
