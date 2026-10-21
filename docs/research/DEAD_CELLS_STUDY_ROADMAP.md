# Dead Cells — continuação de pesquisa aplicada ao NARULEM

**20/10/2026. Plano de pesquisa, NÃO evidência adicional nem autorização de execução automática.**

Objetivo do usuário: estudar os sistemas de Dead Cells com profundidade suficiente para entender **por que seu movimento, animações, ataques e apresentação funcionam bem**, e aplicar **princípios originais** para evoluir NARULEM. A ambição é ampla, mas pesquisa integral de todo o executável não é uma pré-condição para avançar no jogo.

## Estado real das ferramentas

- **REA 01 + Ghidra (REA 6.7.0 / Ghidra 12.1.4):** sessão **funcionou**; comprovou loader nativo e arquivo HashLink HLB v5 incorporado ao recurso PE. O provider x86 examinava carregador/VM e **não expôs diretamente as rotinas do gameplay no módulo HLB**; análise do ataque ficou bloqueada por **cobertura de formato**, não por defeito geral do REA. A sessão foi encerrada. Isso **não prova** que as ferramentas ainda estejam rodando agora na máquina; checar ambiente local antes de retomá-las.
- **HashLink / CrashLink 0.0.9, Python 3.12.14:** parsing estático HLB v5 funcionou nas missões 02–05, 06R, 07, 08, 09 e 10. A pesquisa 05 mostrou parâmetro F64 de avanço → acumulação → cursor → seleção de frame → solicitação virtual ao sprite. A 06R demonstrou que `HSprite.sync` (`f@1924`) chama diretamente `AnimManager._update` (`f@1210`) e escolhe o avanço entre `SpriteLib.TMOD` e `RenderContext.elapsedTime × Timer.wantedFPS`. A 07 confirmou que `pr.Game.postUpdate` (`f@687`) encaminha seu campo de instância `tmod` para `SpriteLib.TMOD`. A 08 resolveu a declaração herdada de `libs.Process` e a escrita tipada em `libs.$Process._update` (`f@620`), a partir do produto do parâmetro F64 por `speedMod` da instância. A 09 confirmou a chamada direta de `libs.$Process.updateAll` (`f@617`) a `f@620`, encaminhando seu próprio parâmetro F64. A 10 confirmou que `Boot.update` (`f@6131`) fornece a `f@617` o produto de `Timer.dt`, `Timer.wantedFPS` e `Boot.speed`, seguido de multiplicação por 1 convertido para F64. **Escritores/valores desses campos, unidades, relógio, FPS real, renderização e timing de ataques continuam não comprovados.**
- **HashLink 06 inicial:** bloqueada por procedência antes de analisar. Com a informação de instalação Steam e hashes idênticos da instalação original/cópia, **HashLink 06R** foi executada e encerrada em relatório próprio, sem apagar o BLOCKER histórico.
- **HashLink 07 concluída:** um escritor/corpo novo examinado, cópia preservada e parada no primeiro elo local. [Relatório](DEAD_CELLS_HASHLINK07_REPORT.md) e [missão arquivada](../../tasks/archive/2026-10-20-codex-hashlink07-tmod-writers.md); Codex IDLE. Não iniciar HashLink 08 automaticamente.
- **REA nativo** pode voltar a ser útil para perguntas **especificamente nativas**, de loader/VM/interação com DLLs, **se** houver um alvo pertinente. **Não repetir REA 01** para procurar nomes de combate no stub x86 já examinado. Para comportamento do jogo expresso em HLB, preferir o leitor de bytecode ou fontes públicas oficiais.

[REA 01](DEAD_CELLS_REA_COMBAT01_REPORT.md) · [HashLink 02](DEAD_CELLS_HASHLINK02_REPORT.md) · [03](DEAD_CELLS_HASHLINK03_REPORT.md) · [04](DEAD_CELLS_HASHLINK04_REPORT.md) · [05](DEAD_CELLS_HASHLINK05_REPORT.md) · [06 — BLOCKER histórico](DEAD_CELLS_HASHLINK06_REPORT.md) · [06R — achado confirmado](DEAD_CELLS_HASHLINK06R_REPORT.md).

## Roteiro incremental por pergunta e ganho prático

| Prioridade | O que queremos aprender | Evidência necessária | Aplicação ORIGINAL possível no NARULEM |
|---|---|---|---|
| 1. Tempo / animação | Quem fornece o valor de avanço e qual é sua relação com a atualização dos quadros? | Chamador e rastreamento estático curto; sem presumir segundos/FPS | Ajustar critérios de QA do Animation Lab já implementado, somente se trouxer descoberta nova |
| 2. Entrada → decisão de combate | Onde ficam a aceitação do input, bloqueios, fila ou estado do golpe? | Separar comandos de jogador, estado e solicitação visual; análise pontual, sem afirmar efeito runtime | Revisar buffer/cancel windows/telemetria com contratos servidor autoritativo próprios |
| 3. Ataque / colisão / impacto | A janela de acerto depende de estado lógico, frame visual ou eventos? | Funções e condições concretas; evitar inferir timings e dano a partir de nomes | Definir testes que garantam sincronização entre animação e regras de dano, sem delegar autoridade ao sprite |
| 4. Movimento / responsividade | Que propriedades fazem salto, dash, aceleração, aterrissagem e transições parecerem responsivos? | Observação de jogo adquirido legalmente, documentação pública ou análise limitada de funções | Protótipo original com input buffer/coyote-time/dash/parry e testes de sensação de controle |
| 5. Apresentação / camadas | Como o jogo obtém profundidade, silhueta, timing visual e leitura do ambiente? | Dev talks/artigos oficiais e comparação de princípios visuais, sem extrair assets | Polimento de cenário, parallax consistente, pose-to-pose e efeitos originais |

Essas etapas **não precisam ser pesquisas REA sucessivas**: perguntas artísticas e de game feel geralmente rendem mais com documentação dos autores, observação lícita do gameplay e testes A/B originais no NARULEM.

## Regras e limites

1. Apenas exemplares de procedência legítima e estudos permitidos. O usuário declarou origem Steam e duplicação da instalação; Codex informou hashes SHA-256 idênticos da cópia e da Steam em 20/10/2026, inclusive `deadcells.exe` correspondente ao histórico 02–06R. Isso resolve a condição operacional daquela pesquisa, sem comprovar todos os termos/permissões ou o rótulo comercial '35.8'. Revalidar autorização e integridade antes de qualquer análise local. Não quebrar DRM, proteção ou controle de acesso, distribuir código/assets/dumps, ou criar engenharia reversa para obter conteúdo proprietário replicável.
2. Escrever descobertas **em palavras próprias** com confiança, limites e referências localizadas. Respeitar direitos autorais e marca; **não copiar** animações frame-a-frame, mapas, personagens, sprites, UI, sistemas expressos como código, áudio ou texto de Dead Cells.
3. Usar uma pergunta pequena por missão, teto de tempo definido, parar quando houver uma evidência nova útil. Evitar gastar horas para 'entender todo o jogo' como tarefa monolítica; priorizar implementação, benchmarks e testes próprios.
4. REA/Ghidra e CrashLink são ferramentas **com coberturas diferentes**. Não declarar que um "substitui" completamente o outro. O bloqueio anterior era específico do provider nativo não analisar diretamente o HLB.
5. O ambiente anterior tinha temporários com exclusão **BLOCKED BY POLICY**. Não tentar remover nem contornar; não reiniciar tarefas com conflitos nas lanes ou afetar arquivos do `INTERIOR HOUSE01`.
6. Priorizar o NARULEM como jogo original: nada de iniciar pesquisa indefinida antes de transformar descobertas em critérios e melhorias verificáveis.

## Gate atual

Em **20/10/2026**, HashLink 06R concluiu a identificação do chamador e da origem imediata do argumento de `f@1210` ([relatório](DEAD_CELLS_HASHLINK06R_REPORT.md)). A missão original HashLink 06 permanece historicamente arquivada com bloqueio de procedência anterior à comparação Steam/cópia.

O **estudo HashLink 07 foi concluído**, sem ampliar para o relógio completo. A [lane Codex](../../tasks/CODEX_CURRENT_TASK.md) está **IDLE**, e a [tarefa está arquivada](../../tasks/archive/2026-10-20-codex-hashlink07-tmod-writers.md). Sol IDLE confirmado no início. PR #6 e [PR #7](https://github.com/theuzimn/NARULEM/pull/7) foram preservados; não houve merge.

**HashLink 08 concluída em 21/10/2026:** uma desserialização e um escritor/corpo novo examinado. `tmod` é herdado de `libs.Process`; `f@620` escreve o produto do parâmetro numérico por `speedMod`, sob guardas locais. [Relatório e limites](DEAD_CELLS_HASHLINK08_REPORT.md); [prompt arquivado](../../tasks/archive/2026-10-20-codex-hashlink08-game-tmod-producer.md). Parada no primeiro elo comprovado, sem abrir chamadores nem concluir unidade/relógio ou comportamento runtime. A [lane Codex](../../tasks/CODEX_CURRENT_TASK.md) está **IDLE**. Relatórios anteriores preservados. **Aguardar nova missão explícita; sem HashLink 09 automática.**

**HashLink 09 concluída em 21/10/2026:** `libs.$Process.updateAll` (`f@617`) chama diretamente `f@620` com seu próprio parâmetro F64 e objeto tipado `libs.Process`. Duas fontes diretas indexadas; um único corpo examinado, uma desserialização. [Relatório](DEAD_CELLS_HASHLINK09_REPORT.md) e [prompt arquivado](../../tasks/archive/2026-10-21-codex-hashlink09-update-input.md). Permanecem desconhecidos produtor/unidade do parâmetro de `updateAll`, relógio/FPS e execução com Game concreto. Lane Codex **IDLE**; nenhuma alteração no jogo/NARULEM além de documentação. **Aguardar nova missão explícita; não iniciar HashLink 10 automaticamente.**

**HashLink 10 concluída em 21/10/2026:** `Boot.update` (`f@6131`) chama diretamente `f@617` com produto local de `Timer.dt`, `Timer.wantedFPS` e `Boot.speed`, seguido de multiplicação por 1 convertido para F64. Uma fonte direta encontrada no filtro, um corpo novo e uma desserialização. [Relatório](DEAD_CELLS_HASHLINK10_REPORT.md) e [prompt arquivado](../../tasks/archive/2026-10-21-codex-hashlink10-updateall-input.md). Escritores dos campos, unidades, relógio/FPS e execução concreta não comprovados. Lane Codex **IDLE**; somente documentação alterada. **Aguardar nova missão explícita; não iniciar HashLink 11 automaticamente.**
