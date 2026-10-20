# Animation Lab QA01 — integração visual e conferência dos quadros

Entrega de 20/10/2026. Lane Codex; trabalho individual. Escopo: inspetor e leitura de telemetria da prévia, sem alterar relógio, combate ou assets.

**Resultado:** integração funcional e QA do navegador aprovados no recorte; ressalva no lint global do checkout local descrita abaixo. Nenhum erro de lógica do relógio encontrado nos testes executados.

## Base e validação do Sol

A primeira sincronização trouxe `96d38d3`. Antes de editar a UI, passaram `npm run typecheck`, os sete testes originais de `tests/lab-clock.test.ts` e ESLint focalizado nos arquivos do Sol. Isso foi uma validação limitada àquela base, não prova da ausência de outras regressões.

Após interrupção da sessão e novo “continue”, a `main` avançou para `35f1ed8`, incluindo a correção do Sol para erro de precisão no limite de loop a 30 FPS (`3b2e7ae`). A atualização foi incorporada por fast-forward, preservando os arquivos visuais locais. Sol e Jules estavam IDLE; nenhuma alteração concorrente nos arquivos de UI desta missão. Os testes foram repetidos na base integrada: **25/25 aprovados**, incluindo os nove do Sol e os 16 do Jules. O Codex não reimplementou nem modificou o relógio ou seus testes.

Comandos de validação:

**Na base final:** typecheck aprovado; 25 testes aprovados; lint focalizado aprovado; fixture de navegador repetida e aprovada com 108 comparações e zero erros de página. `git diff --check` passou e o prompt arquivado foi comparado integralmente à task original. O lint global tem a ressalva abaixo.

- `npm run typecheck`.
- `npx --no-install vitest run tests/lab-clock.test.ts` na primeira base; na final, `npx --no-install vitest run tests/lab-clock.test.ts tests/lab-clock-jules-qa02.test.ts`.
- ESLint focalizado na integração e fixture; `npm run lint` na base final.
- `npx --no-install tsx tests/animation-lab-qa01.ts`: browser com cliente atual servido pelo Vite e banco `:memory:`.
- `npx --no-install tsx tests/animation-lab-qa01.ts --review`: servidor isolado para inspeção interativa no navegador do Codex. O modo não abre saves reais.

**Ressalva / BLOCKER do lint global local para triagem do Sol:** `npm run lint` terminou com quatro erros `no-undef` para `document` em `test-results/motion-reference-2026-10-16/study-video.mjs`, linhas 13, 14 e 20 (duas ocorrências). É um artefato antigo fora desta entrega; não foi editado, excluído ou incluído no commit. Não se trata de falha dos 25 testes nem de evidência de regressão do relógio. ESLint focalizado nos arquivos de UI, fixture e relógio/contratos é a validação pertinente desta entrega; não declarar o lint global local aprovado nem alterar configuração geral por conta própria. O CI aprovado anteriormente no remoto não cobria esse arquivo local ignorado pelo Git.

## O que mudou

O inspetor separa **quadro solicitado**, **quadro atribuído ao objeto Phaser**, **FPS de autoria**, **FPS de render**, duração do quadro e tempo da prévia em ms. A contagem apresentada começa em 1; o contrato continua zero-based. O tempo da prévia é a posição dentro do clip: volta no loop e fica no término do one-shot. Velocidade × permanece um controle separado.

O frame atribuído vem de `Image.frame.name` e da textura realmente presente **depois** de aplicar o quadro. Foundation e Library expõem leitores pequenos, com conversão do atlas por `startFrame` e validação do intervalo. A Beta lê `actor.image`, valida a textura e converte a linha do atlas normal/combate. Não utiliza `labFrame` ou `actor.frame` para fabricar a confirmação. Um nome não numérico, uma textura incompatível ou índice fora do intervalo retorna indisponível.

FPS de autoria vem dos manifestos ou de `ANIMATIONS`; nos ataques Beta com duração por fase, o campo informa **“Variável por fase”**, com nota de que a duração do quadro prevalece. FPS de render usa a medição existente da cadência da cena. O texto esclarece **“Objeto atualizado ≠ pixels na tela confirmados”**: nenhum contador isolado comprova rasterização, GPU ou apresentação física do monitor.

Placeholder PLANNED e falha de export não reutilizam uma medição antiga. Frame atribuído e autoria ficam indisponíveis, enquanto o FPS da cena pode continuar sendo medido. Pequeno ajuste de quebra de texto no inspetor evita overflow horizontal.

## QA do navegador

Fixture reproduzível: [tests/animation-lab-qa01.ts](../tests/animation-lab-qa01.ts). Não altera estados do servidor para facilitar o teste. O mundo é descartável, em memória, com áudio desligado e Canvas. Após fechar o Lab, região, posição X e equipamento do jogador permanecem iguais.

| Recorte | Conferência automatizada |
|---|---|
| Beta idle / attack1 | 8 + 8 quadros; atlas de combate e normal; duração por fase |
| Foundation idle / walk / run | 16 quadros por clip; conversão das três linhas do atlas |
| Library `ART_run_athletic_v4` | 16 quadros; loop e comparação visual existente |
| Library `ART_foundation01_walk` | 16 quadros; offset do atlas compartilhado |
| Library `ART_walk_start_v2` | 12 quadros; one-shot, retenção do último e limites do stepping |
| Falha de export / PLANNED | Indisponibilidade explícita, recuperação por reload, ausência de sprite substituto |

**108 comparações de quadros solicitados/atribuídos.** Reproduzir/pausar, 0.5×/1×/2×, anterior/próximo e reiniciar exercitados nos três modos. Comparações de estado não substituem inspeção visual: sete capturas foram abertas e examinadas, incluindo desktop 1440×900 e viewport 390×844, com teste de ausência de overflow na página e no inspetor. Em 390 px a comparação de três corpos permanece pequena; o painel usa rolagem vertical. Nenhum novo enquadramento ou trabalho de personagem foi feito.

Também houve inspeção interativa no navegador do Codex: ataque Beta no quadro 4/8 e fase ativa; Foundation run no quadro 16/16 após passo anterior; Library one-shot em 2× chegando a 12/12, tempo 600 ms e botão Reproduzir. As capturas automatizadas mostram o mesmo contrato em desktop/mobile. O navegador interativo tinha viewport menor; não é teste de celular físico.

O teste de **250 ms versus deltas particionados** foi executado na função pura do Sol. Não há hook existente para injetar esse delta na cena sem instrumentar a execução; não foi inventado um segundo relógio nem manipulada a simulação. O browser demonstrou avanço pelos controles, mas não foi uma medição de precisão de tempo real ou benchmark de FPS. Build completo e suíte de gameplay não foram repetidos pelo Codex; a validação local focalizada não é uma aprovação estética da arte.

Evidências: [resultado estruturado](../test-results/animation-lab-qa01/browser-results.json), [Beta](../test-results/animation-lab-qa01/beta-attack-desktop.png), [Foundation](../test-results/animation-lab-qa01/foundation-desktop.png), [Library](../test-results/animation-lab-qa01/library-desktop.png), [one-shot](../test-results/animation-lab-qa01/one-shot-desktop.png), [PLANNED](../test-results/animation-lab-qa01/planned-desktop.png), [Library mobile](../test-results/animation-lab-qa01/library-mobile.png), [PLANNED mobile](../test-results/animation-lab-qa01/planned-mobile.png).

## Preservação e encerramento

Não editados `lab-clock.ts`, testes do Sol/Jules, contratos, servidor, shared, combate, multiplayer, saves, armas ou assets. As mudanças lógicas incorporadas vieram do remoto, não desta autoria. Foundation02 continua reprovada esteticamente; nenhuma nova arte, HashLink06 ou Proxy05c iniciada.

A sessão inicial executou os testes em 19/10 à noite (UTC−03); a retomada em 20/10 foi solicitada por “continue”. Houve intervalo entre os comandos, por isso não se afirma conclusão em menos de 60 minutos de tempo corrido. A retomada se limitou à sincronização necessária, validação da base atual e fechamento desta mesma entrega.

Temporários com limpeza previamente bloqueada e seis atlas antigos não rastreados foram preservados e excluídos do commit. A aba interativa foi fechada. **Encerramento do servidor de revisão BLOCKED:** o controle automático de aprovação recusou enviar Enter ao terminal da fixture, exigindo aprovação indisponível na sessão. Nenhum contorno ou exclusão foi tentado; zero bytes liberados. As capturas finais são evidências persistentes, não novas artes.

Conferência somente de leitura após a recusa: processo da revisão ainda escutava exclusivamente em loopback, portas 5173/61204 (PID 19528 nesta sessão). Os servidores e o Chromium das duas execuções automatizadas foram encerrados normalmente pela fixture. Não confundir a pendência do modo interativo com os processos dos testes concluídos.

Missão integralmente arquivada; lane Codex retorna a **IDLE**. Publicação e verificação remota abrangem código, fixture, relatório e capturas. Parar após esta entrega; a aceitação técnica do inspetor não aprova os personagens.
