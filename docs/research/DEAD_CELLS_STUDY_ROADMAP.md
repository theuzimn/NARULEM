# Dead Cells — continuação de pesquisa aplicada ao NARULEM

**20/10/2026. Plano de pesquisa, NÃO evidência adicional nem autorização de execução automática.**

Objetivo do usuário: estudar os sistemas de Dead Cells com profundidade suficiente para entender **por que seu movimento, animações, ataques e apresentação funcionam bem**, e aplicar **princípios originais** para evoluir NARULEM. A ambição é ampla, mas pesquisa integral de todo o executável não é uma pré-condição para avançar no jogo.

## Estado real das ferramentas

- **REA 01 + Ghidra (REA 6.7.0 / Ghidra 12.1.4):** sessão **funcionou**; comprovou loader nativo e arquivo HashLink HLB v5 incorporado ao recurso PE. O provider x86 examinava carregador/VM e **não expôs diretamente as rotinas do gameplay no módulo HLB**; análise do ataque ficou bloqueada por **cobertura de formato**, não por defeito geral do REA. A sessão foi encerrada. Isso **não prova** que as ferramentas ainda estejam rodando agora na máquina; checar ambiente local antes de retomá-las.
- **HashLink / CrashLink 0.0.9, Python 3.12.14:** parsing estático HLB v5 funcionou nas missões 02–05. A pesquisa 05 mostrou parâmetro F64 de avanço → acumulação → cursor → seleção de frame → solicitação virtual ao sprite. **Origem/unidade do valor, chamador, renderização e timing de ataques reais continuam desconhecidos.**
- **HashLink 06**, escopo já delimitado em `tasks/pending/2026-10-20-codex-hashlink06-caller-clock.md`, é a continuação prioritária de bytecode: localizar chamador direto de `f@1210` e o valor do parâmetro até o primeiro elo provado. Sem início automático enquanto houver tarefa Codex ativa.
- **REA nativo** pode voltar a ser útil para perguntas **especificamente nativas**, de loader/VM/interação com DLLs, **se** houver um alvo pertinente. **Não repetir REA 01** para procurar nomes de combate no stub x86 já examinado. Para comportamento do jogo expresso em HLB, preferir o leitor de bytecode ou fontes públicas oficiais.

[REA 01](DEAD_CELLS_REA_COMBAT01_REPORT.md) · [HashLink 02](DEAD_CELLS_HASHLINK02_REPORT.md) · [03](DEAD_CELLS_HASHLINK03_REPORT.md) · [04](DEAD_CELLS_HASHLINK04_REPORT.md) · [05](DEAD_CELLS_HASHLINK05_REPORT.md).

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

1. Apenas exemplares de procedência legítima e estudos permitidos; o arquivo histórico relatado como `deadcells.exe` **não teve autenticidade/procedência oficial comprovada**. Revalidar autorização e integridade antes de qualquer análise local. Não quebrar DRM, proteção ou controle de acesso, distribuir código/assets/dumps, ou criar engenharia reversa para obter conteúdo proprietário replicável.
2. Escrever descobertas **em palavras próprias** com confiança, limites e referências localizadas. Respeitar direitos autorais e marca; **não copiar** animações frame-a-frame, mapas, personagens, sprites, UI, sistemas expressos como código, áudio ou texto de Dead Cells.
3. Usar uma pergunta pequena por missão, teto de tempo definido, parar quando houver uma evidência nova útil. Evitar gastar horas para 'entender todo o jogo' como tarefa monolítica; priorizar implementação, benchmarks e testes próprios.
4. REA/Ghidra e CrashLink são ferramentas **com coberturas diferentes**. Não declarar que um "substitui" completamente o outro. O bloqueio anterior era específico do provider nativo não analisar diretamente o HLB.
5. O ambiente anterior tinha temporários com exclusão **BLOCKED BY POLICY**. Não tentar remover nem contornar; não reiniciar tarefas com conflitos nas lanes ou afetar arquivos do `INTERIOR HOUSE01`.
6. Priorizar o NARULEM como jogo original: nada de iniciar pesquisa indefinida antes de transformar descobertas em critérios e melhorias verificáveis.

## Gate atual

Em 20/10/2026, a branch `codex/interior-house01` entregou a casa no [PR #7](https://github.com/theuzimn/NARULEM/pull/7), draft e **sem merge**, com lane Codex IDLE **na branch**. A task canônica da `main` foi reconciliada posteriormente: `tasks/CODEX_CURRENT_TASK.md` agora referencia a **HashLink 06 autorizada, aguardando invocação manual**. Nenhum conteúdo da casa foi mesclado ou alterado por essa reconciliação. Ao mesclar PR #7 no futuro, preservar a lane mais recente da `main`, sem reativar HOUSE01.

**Próxima ação:** ao ser invocado manualmente, o Codex deve confirmar que não há outra execução simultânea, validar a procedência legítima do exemplar e, somente então, executar a **HashLink 06 limitada**; publicar relatório e voltar IDLE. Se o gate falhar, parar com BLOCKER e consultar apenas fontes públicas. **Não iniciar HashLink 07 automaticamente.**
