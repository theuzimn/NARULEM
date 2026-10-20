# Animation Lab — auditoria, relógio local e contrato de observação (19/10/2026)

Status: **FASE SOL — LÓGICA/CONTRATO PUBLICADOS; TESTES E REVISÃO VISUAL AINDA PENDENTES DE EXECUÇÃO.**  
Base: `main` em 19/10/2026, após encerramento de HashLink 05 (`52081c3`).

## Motivação e fronteira de autoria

As missões REA 01 / HashLink 02–05 identificaram, **apenas estaticamente e de forma parcial**, relações entre identificadores de animação, seleção de quadros e estado de instância num programa de terceiro. Não demonstraram o playback em execução, a origem/unidade de seu relógio ou funcionamento completo de combate. **A implementação aqui é uma solução original para o NARULEM**, projetada a partir do código e dos requisitos do nosso Animation Lab; não contém código ou assets recuperados de Dead Cells.

**Fronteira imutável:** prévia é apresentação local. Não altera combate, hitbox/tempo autoritativo de golpes, inputs ao servidor, persistência, arma equipada, multiplayer ou regras de dano. O `Animation Lab` continua visível apenas como ferramenta local.

## Auditoria do código antes da mudança

- `client/src/presentation-lab.ts`: botões Pausar/Reproduzir, Anterior/Próximo, Reiniciar, velocidades 0.25×/0.5×/1×/2×, linha de progresso e telemetria. O componente só emite comandos e apresenta estados.
- `client/src/presentation-types.ts`: `AnimationLabOptions`, `AnimationLabCommand`, `AnimationLabTelemetry`; mantido o campo `frame` existente (índice local selecionado, base zero).
- `client/src/game/WorldScene.ts`: os três caminhos Beta 0.4, Foundation 01 e Library compartilham `labElapsed`/`labFrame`. `labDurations()` retorna durações **em milissegundos**. A Beta respeita durações variáveis de fases de ataque, quando configuradas; exportações usam `1000/fps`.
- Problema CONFIRMADO em `WorldScene.updateLab()` anterior: ambos os caminhos de reprodução aplicavam `Math.min(delta,100)`. Isso **descartava** a fração acima de 100 ms, inclusive quando o limitador de FPS acumulava delta em `client/src/main.ts`. Logo, uma atualização de 250 ms avançava no Lab apenas 100 ms.
- `client/src/game/animation-state.ts` governa a apresentação normal do ator fora do Lab. **Não alterado.** `server/` e `shared/` **não alterados**.
- `client/src/game/animation-library-preview.ts` e `foundation-preview.ts` atribuem frames a `Phaser.GameObjects.Image`. Dados de sprite/objeto não são prova isolada dos pixels exibidos pela GPU/canvas.

## Entrega do Sol — implementada no código

1. **Relógio de prévia** em `client/src/game/lab-clock.ts`, com funções puras `advanceLabClock`, `stepLabClock` e `labFrameAt`. Entrada `deltaMs` é a duração recebida da cena em **milissegundos**, multiplicada pelo speed do controle de prévia. FPS de autoria é metadado separado; frequência de renderização também.
2. `WorldScene.updateLab()` usa o mesmo relógio nos três modos. Eliminado o descarte de delta acima de 100 ms. A posição resulta do tempo total acumulado e das durações dos quadros, não de contar quantas vezes o navegador chamou update. Loops usam módulo da duração total; one-shots da biblioteca retêm o último quadro e pausam. **Preservado o comportamento histórico de preview cíclico da Beta 0.4**, mesmo se o clip de gameplay for one-shot; isso não muda gameplay.
3. O comando de passo manual usa `stepLabClock`: pausa, anda exatamente um quadro, respeita loop ou limite do one-shot e posiciona o relógio no começo do quadro selecionado.
4. `AnimationLabTelemetry` aceita novos campos **opcionais**, retrocompatíveis: `spriteFrame` (índice local efetivamente atribuído ao objeto Phaser, se inspecionado), `authoredFps` (quando relevante) e `renderFps`. O `frame` anterior segue sendo **quadro solicitado**. Campos opcionais **não são automaticamente preenchidos** nesta etapa. `spriteFrame` não significa prova de rasterização em tela.
5. Casos de teste **adicionados, mas não executados neste ambiente**: `tests/lab-clock.test.ts`, abrangendo delta longo versus particionado, tempos desiguais por quadro, velocidade, pausa, loop, one-shot, stepping e durações inválidas.

## Critérios de validação local antes de considerar concluído

Executar no checkout sincronizado com Node >=24 e dependências do repositório:

- `npm run typecheck`
- `npx vitest run tests/lab-clock.test.ts`
- `npm run lint` (pelo menos arquivos afetados, caso escopo operacional limite suite)
- `npm run test:beta4` ou revisão equivalente pertinente, **se** houver ambiente/navegador preparado; não considerar executado sem evidência

Revisão interativa em navegador — **Codex, após sincronização**:
- Animações Beta/Foundation/Library com export real: em 1×, 0.5× e pausa; usar Próximo, Anterior e Reiniciar. One-shot deve segurar o quadro final, loop deve ciclar.
- Comparar tempo acumulado com incrementos de 16+16+... ms versus um intervalo maior equivalente (ex.: total 250 ms), incluindo velocidades 0.5× e 2×. Solicitar observação sem assumir que requestAnimationFrame represente o relógio real.
- Comparar FPS de autoria, duração por quadro e FPS de renderização; valores são conceitos **diferentes**. Em golpes Beta, duração variável por fase tem prioridade sobre FPS estático.
- Confirmar que o **índice local solicitado** corresponde ao frame **atribuído ao objeto Phaser**; indicar claramente que isso não prova pixels renderizados. Se não for observável, mostrar `indisponível` em vez de inventar confirmação.
- Preview de biblioteca PLANNED ou sem asset continua como placeholder, sem sprites fictícios.
- Cliente normal, combate/multiplayer e equipamento real permanecem não alterados. Compatibilidade mobile e browser será verificada visualmente, não inferida do teste de lógica.

## Contratos / fronteira para Codex

**Sol possui:** `client/src/game/lab-clock.ts`, lógica do relógio, significado de `AnimationLabTelemetry`, testes de estado e regras de não autoridade.

**Codex pode integrar visualmente, na missão delimitada:** `presentation-lab.ts`, estilos do Lab e leitores locais do frame presente em `actors.ts`, `foundation-preview.ts`, `animation-library-preview.ts`, e ponto de preenchimento da telemetria em `WorldScene.ts`, desde que sem recriar relógio, mudar frame logic nem contrato do servidor. A lane Sol deve estar IDLE e alterações da Sol publicadas antes de Codex editar arquivo compartilhado.

O Codex deve mostrar **“quadro solicitado”**, **“quadro no sprite Phaser”** (ou “não disponível”), **“FPS de autoria”** quando aplicável e **“FPS renderizado pelo navegador”**, sem chamar valor de sprite de “pixels realmente exibidos”.

## Riscos e honestidade

- Quedas longas de FPS deixarão de criar câmera-lenta artificial no Lab, mas poderão pular quadros intermediários **visuais**. Isso não autoriza inferir quais VFX/markers precisam emitir múltiplas vezes; não inventar eventos de gameplay. Pausar ao voltar de aba inativa, caso desejado, exige decisão específica futura.
- Ainda não houve teste de build, Vitest, browser nem render neste chat; **código versionado não significa aprovação funcional/estética**.
- Arte Foundation02 reprovada esteticamente, Body Blockout03 não iniciada e Weapon Proxy05c pendente. Nada aqui os aprova ou os promove a runtime.
