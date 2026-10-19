# HashLink 04 — solicitação de quadro e atualização da instância

**19/10/2026 — encerrada no primeiro elo novo sustentado.** Base sincronizada: `main`, commit `531a0538d75d7cf2d0f5f38da6d273cbb9400b09`. Pesquisa estática local, somente leitura, um agente, uma desserialização e **um novo corpo de função** examinado.

## Pergunta e resposta

Há evidência localizada de atualização de estado/quadros ou encaminhamento visual por uma instância de animação, além de armazenar um identificador de grupo?

**SIM, no escopo estático.** Em `f@1178`, `libs.heaps.slib.AnimManager.setFrame`, existe um caminho que usa uma `AnimInstance` obtida da pilha do gerenciador, compara o campo `frame` de seu sprite com um valor de quadro e, quando diferentes, faz uma chamada à interface `setFrame` do sprite. Em seguida, uma operação de escrita grava esse valor em `AnimInstance.lastFrame`. Isso demonstra encaminhamento visual e alteração de estado da instância; não é apenas um nome de método ou uma leitura de identificador.

**NÃO COMPROVADO:** atualização baseada em tempo, incremento automático de quadros, frequência/FPS, execução real de playback, vínculo desse método com o loop do jogo, função concreta escolhida pelo despacho virtual, alteração efetiva dos pixels ou escrita final em `HSprite.frame`/`groupName`. A instância é obtida da pilha em um caminho estático; sua atividade em uma sessão real não foi observada. Não foi demonstrado que uma animação específica de ataque percorra esse caminho.

## Continuidade sem repetir a pesquisa

- **REA 01:** identificou carregador nativo e módulo HLB v5; não alcançou a lógica completa do jogo.
- **HashLink 02:** `f@1867` compara identificadores da cadeia de golpes com o grupo do sprite. Isso não demonstra playback ativo.
- **HashLink 03:** `f@1870` fornece `animId` a `f@1182`; há caminho para `f@1215`, que armazena o grupo e consulta a biblioteca. Não comprovou a escrita final no sprite; a busca limitada em `tool.Weapon` não resolveu chamadores de `f@1867`.

Fontes históricas: [REA 01](DEAD_CELLS_REA_COMBAT01_REPORT.md), [HashLink 02](DEAD_CELLS_HASHLINK02_REPORT.md), [HashLink 03](DEAD_CELLS_HASHLINK03_REPORT.md). Nesta missão, os corpos de `f@1867`, `f@1870`, `f@1182` e `f@1215` ficaram explicitamente excluídos do leitor. Não repetida a busca de chamadores nem a validação da fixture livre já concluída.

## Método e recorte

Lidos AGENTS, contexto atualizado, estado atual, task Codex, task Sol e relatório 03. Sol estava **IDLE**, sem missão concorrente. O histórico de contexto atualizado não ampliou o escopo da task.

Reutilizado **CrashLink 0.0.9 / Python 3.12.14** da venv existente, fora do checkout. SHA256 do wheel reconferido; **69 arquivos do pacote instalado comparados byte a byte com o wheel**:

`d6e0f73e9706c7a15faa9a88d6352e5ae61f047089b0cb523e6fc788503b8290`

Nenhuma instalação, atualização ou nova ferramenta. Leitor original passado ao Python por variável PowerShell e `-c`, com `-I -B`, sem criar script/cache de análise no disco. Audit hook recusou gravação, mutação de arquivos, rede e subprocessos. Isso é restrição do leitor e isolamento de dependências, **não uma sandbox de sistema operacional**.

Uma única desserialização do recurso em memória, com `search_magic=False` e `init_globals=False`; HLB **v5**, **17.686.448 bytes consumidos**, iguais ao tamanho do recurso, sem erro estrutural. Não gerado HLB separado, dump, pseudocódigo, projeto exportado ou listagem geral de funções.

Pesquisa de **metadados somente** nas classes autorizadas `AnimManager` e `AnimInstance`, com filtro de nomes de update/avanço/aplicação/quadro. Um candidato encontrado: `AnimManager.setFrame`, `f@1178`, **89 operações**. Não houve correspondência nesse filtro para os protótipos da instância; isso não demonstra ausência de atualização por outros métodos, closures ou chamadores. O tipo estático `$AnimInstance` foi reconhecido nos metadados, mas seu construtor não foi reaberto.

Somente o candidato `f@1178` teve leituras pontuais de campos, referências de chamadas e janelas locais de controle. **Um caminho candidato e um corpo novo**, abaixo dos limites de dois caminhos preferidos/quatro corpos. Nenhum call graph global, busca em `tool.Weapon`, outra família de classes ou inspeção detalhada de callee fora do recorte. A parada ocorreu assim que a relação abaixo ficou sustentada.

## Evidência e confiança

Todos os índices são operações relativas a **`f@1178`**, começando em zero; não são endereços x86. Descrições em palavras próprias, sem código recuperado.

| Índices | Observação localizada | Interpretação e limite |
|---|---|---|
| 0–6 e 88 | Lê `AnimManager.destroyed`, testa o booleano e consulta o comprimento de `stack`; há desvios para o retorno final. | Existem guardas locais. Não significa que a função seja chamada pelo loop ou que todo caminho alcance a aplicação visual. |
| 19–28 | Lê um elemento do armazenamento da pilha e o trata como `libs.heaps.slib._AnimManager.AnimInstance`. | A referência de instância usada adiante vem da pilha do gerenciador; não foi inferida uma política completa de prioridade/atividade. |
| 30 e 34 | Lê `AnimInstance.frames`. | São leituras de estrutura; não provam, isoladamente, avanço temporal. Nenhum conteúdo de frames/assets foi extraído. |
| 80–83 | Obtém `AnimInstance.spr`, lê o campo inteiro `frame` e compara com o valor de quadro local. O desvio por igualdade segue para a operação 87. | Condição verificável para evitar a solicitação desse ramo quando os valores já são iguais. |
| 84–86 | Obtém novamente o mesmo sprite e realiza `CallMethod` pelo campo virtual **2**, com esse sprite como receptor e o valor de quadro como argumento. | Na estrutura `Virtual` observada, o campo 2 é **`setFrame`**. Há uma chamada real no bytecode, não apenas correspondência nominal. O índice concreto `f@...` da implementação invocada permanece desconhecido. |
| 87 | `SetField` grava **`AnimInstance.lastFrame`** na mesma referência de instância, usando o valor de quadro enviado no ramo anterior. | **Escrita confirmada**, distinta da leitura de `spr.frame`. Esse estado local não comprova que o sprite efetivamente mudou ou foi renderizado. |

**Confiança alta** na relação local: instância da pilha → comparação do quadro → solicitação à interface do sprite → gravação de `lastFrame`. A igualdade salta a chamada desse ramo, mas ainda alcança a escrita de estado local. Condições anteriores podem selecionar outros caminhos, e exceções/execução real não foram estudadas.

O receptor da operação 86 é uma estrutura **Virtual**: o índice 2 identifica um campo de método dessa estrutura. Não foi confundido com um índice global de função nem com o slot de vtable de um objeto nominal. O leitor não resolveu uma implementação concreta; o nome da interface foi obtido dos metadados de campos. Não se afirma que uma chamada dinâmica tenha sido observada.

A novidade termina no **encaminhamento visual e na escrita de estado da instância**. Continua faltando o elo de execução temporal e o efeito final na implementação do sprite/renderização. Não foi perseguido para preencher o orçamento ou transformar um resultado estático em alegação de playback.

## Implicações originais para revisão visual do NARULEM

**PROPOSTAS, não implementadas, sem mudança de contratos ou gameplay:**

1. Em uma futura revisão do Lab, distinguir “quadro solicitado” de “quadro efetivamente apresentado”, usando a observação do renderer como evidência separada. Um registro local de último quadro não deve, sozinho, aprovar a entrega visual.
2. Incluir na avaliação do frame stepping a repetição do mesmo quadro: a pose exibida deve permanecer estável, sem avanço aparente ou disparo visual duplicado causado apenas pela repetição do comando. Trata-se de uma propriedade a avaliar no Lab original, sem reproduzir implementação do jogo estudado.

## Integridade, recursos e limpeza

Alvo local: `deadcells.exe`, **18.080.256 bytes**. SHA256 antes da desserialização e após a análise, idêntico ao das missões anteriores:

`3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`

Recurso em memória: offset **388.880**, tamanho **17.686.448 bytes**, SHA256:

`09a74c75bb083aead0b12c18ecd16eb39fc18412db7e6bde84b3b3fcea644fdc`

Procedência oficial do exemplar continua não comprovada. Jogo, VM, DLLs e instaladores não executados. Nenhum patch, bypass, acesso à rede do jogo, extração de assets ou persistência do bytecode. Nenhuma mudança em gameplay, servidor, shared, cliente/runtime, contratos, personagens, armas ou assets do NARULEM.

Horários de **19/10/2026, America/Sao_Paulo (UTC−03)**: início **20:31:18**, análise encerrada **20:33:51**; documentação e entrega em seguida, dentro do teto de 60 minutos. Medições do leitor: parsing **28,859 s**, sessão do alvo **85,109 s**, CPU **28,547 s**. Pico de working set observado: **1.706.889.216 bytes**, aproximadamente **1,59 GiB**. Uma instância do parser; consumo acompanhado em relação a um limiar de revisão de 2 GiB, sem ultrapassagem observada. Isso foi acompanhamento por amostragem, não um limite rígido imposto pelo sistema operacional. Processo encerrado com código 0 e hash original reconfirmado. Não há medição confiável de créditos/tokens da missão.

**Limpeza anterior BLOCKED respeitada:** não solicitado apagar, alterar permissões ou contornar a recusa em `.hl02-work-20261019-0632`. Inventário permanece **1.035 arquivos / 18.078.928 bytes**, igual ao registrado anteriormente. Nenhum novo temporário de análise no disco; zero bytes liberados. Os seis atlas antigos não rastreados continuam preservados e fora da entrega.

## Entrega e parada

Entrega somente documental: relatório, adendo mínimo em PROJECT_STATE, esta missão arquivada com o prompt original e task Codex **IDLE**. `git diff --check` passou; o prompt arquivado foi comparado ao conteúdo original do commit de base, sem perda. A confirmação do commit/blobs no GitHub acompanha a resposta final de entrega; não executados testes/build do jogo, pois a mudança é exclusivamente documental.

Sem bloqueio de parser; limites de cobertura e ausência de observação dinâmica explicitados. Foundation02 permanece reprovada esteticamente; Hero Body Blockout03 e Proxy05c não iniciados. **Parar; não iniciar HashLink 05 ou outra tarefa automaticamente.**
