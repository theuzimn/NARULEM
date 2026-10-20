# HashLink 05 — progresso acumulado, cursor e solicitação de quadro

**19/10/2026 — pesquisa encerrada no primeiro elo novo sustentado.** Base sincronizada: `main`, `4353d9bce6d862bfe2bbe9dcca3b0fc6392c8864`. Um agente, uma desserialização em memória e **um corpo de função inédito** examinado. Entrega somente documental.

## Resposta à pergunta

**CONFIRMADO um elo local de avanço de animação até a solicitação visual.** Em `f@1210`, `libs.heaps.slib.AnimManager._update`, um parâmetro numérico participa da acumulação de progresso. Um caminho consome esse progresso, incrementa o cursor da instância, consulta um quadro na sequência e usa o valor obtido como argumento da interface virtual `setFrame` do sprite. Há dependência de valores, operações aritméticas, controle condicional e escrita de estado; a conclusão não decorre apenas do nome `_update`.

**A origem temporal externa permanece NÃO COMPROVADA.** O mesmo parâmetro também reduz uma duração de reprodução, o que sustenta sua interpretação como quantidade de avanço temporal/progresso. Não foram identificados seu chamador, relógio produtor, unidade, frequência de atualização ou equivalência com segundos. Não se afirma FPS, playback observado ou movimento efetivamente renderizado.

**Ligação com a HashLink 04: mesma interface visual, não chamada comprovada a `f@1178`.** O caminho encontrado faz uma solicitação virtual ao sprite dentro de `_update`. Não foi encontrada referência resolvida ao índice `f@1178` entre as chamadas da função examinada. Portanto, não é correto publicar uma cadeia `_update → f@1178`. O novo elo chega à mesma interface de solicitação de quadro documentada na 04, sem provar uma relação direta entre esses dois métodos ou presumir que houve inlining pelo compilador.

## Continuidade e escopo

A [REA 01](DEAD_CELLS_REA_COMBAT01_REPORT.md) identificou o carregador e HLB v5. A [HashLink 02](DEAD_CELLS_HASHLINK02_REPORT.md) demonstrou um predicado entre identificadores de golpes e grupo do sprite. A [HashLink 03](DEAD_CELLS_HASHLINK03_REPORT.md) demonstrou encaminhamento/armazenamento do grupo de animação. A [HashLink 04](DEAD_CELLS_HASHLINK04_REPORT.md) demonstrou uma solicitação de quadro e escrita de `lastFrame`, sem origem temporal comprovada.

Esses resultados foram usados como contexto, sem reabrir os corpos de `f@1867`, `f@1870`, `f@1182`, `f@1215` ou `f@1178`. O leitor desta missão bloqueou explicitamente a inspeção desses índices. Não repetida a busca de chamadores do predicado de arma, a análise nativa ou a fixture livre já validada.

AGENTS, contexto, estado, task Codex, lane Sol e relatório 04 foram conferidos; os documentos de contexto sem mudanças foram identificados pela comparação com o commit anterior. Sol estava **IDLE**, sem conflito. Nenhuma varredura ampla do repositório NARULEM.

Triagem pequena de metadados de `AnimManager` e `AnimInstance`, incluindo protótipos e bindings de métodos, por nomes de atualização/avanço/tick. Um candidato localizado: **`AnimManager._update`, `f@1210`, 614 operações declaradas**. Nenhum candidato correspondente na classe de instância nesse filtro. Não utilizada a expansão opcional para chamadores: **um caminho candidato, um corpo novo, zero expansões locais**.

Foram consultadas referências de campos/chamadas e janelas selecionadas do primeiro caminho relevante da função. Não reconstruído o corpo inteiro, todos os ramos ou um call graph do módulo. A presença de outros locais de leitura/escrita nas consultas não significa que suas condições e caminhos tenham sido estudados.

## Evidência localizada e confiança

Índices relativos a `f@1210`, começando em zero. A assinatura tem o receptor `AnimManager` e um parâmetro **F64**, além de retorno Void. As descrições abaixo são originais, sem código recuperado, pseudocódigo ou conteúdo de assets.

| Índices / relação | Evidência observada | Conclusão e limite |
|---|---|---|
| Assinatura; 23–24 | Lê `AnimInstance.paused`; o desvio por verdadeiro salta o trecho principal examinado. | Existe uma condição local de pausa. Não se afirma que toda a função fique sem efeitos quando pausada. |
| 25–31 | Lê `curFrameCpt`, combina o parâmetro F64 com `AnimManager.genSpeed` e `AnimInstance.speed`, acumula o resultado e grava `curFrameCpt`. | **Alta confiança:** o parâmetro influencia progresso armazenado. Não prova sua unidade ou origem externa. |
| 32–40 | Testa uma duração positiva, subtrai o mesmo parâmetro de `playDuration` e grava a duração. | Reforça a interpretação temporal/progresso; nomes e operações não demonstram que a unidade seja segundos. |
| 49–60 | Testa o acumulador contra um limiar unitário; no caminho de ultrapassagem estrita, consome uma unidade, incrementa `animCursor` e grava o cursor. | **Alta confiança:** acumulação e avanço discreto estão relacionados. Não inferidos FPS, cadência real ou política completa de recuperação de atrasos. |
| 61–86 | Consulta `frames`, cursor e limites. No caminho com índice válido, lê um inteiro da representação da sequência. Há transformação condicional do índice; não foi reconstruída toda a política de direção/repetição. | **Alta confiança local:** o cursor participa da escolha de um quadro. A sequência não foi extraída, listada ou interpretada como asset. |
| 116–122 | Lê `spr.frame`, compara com o quadro escolhido e, quando diferentes nesse ramo, fornece esse quadro ao campo virtual **2**, identificado como `setFrame`. | **Alta confiança:** solicitação visual com o valor derivado do avanço. O alvo concreto do despacho e seu efeito nos pixels não foram determinados. |
| 123 | Grava o mesmo valor de quadro em `AnimInstance.lastFrame`. | Escrita local confirmada; não equivale a confirmação de renderização. |

A dependência foi conferida também pelos registradores: o parâmetro de entrada não tinha redefinição antes de seus usos aritméticos; a referência de instância não era reatribuída no trecho até a solicitação; no caminho de leitura válida, o registrador que recebe o quadro da sequência não tinha nova definição antes de ser passado à chamada virtual. Essas verificações são locais, não uma prova de todos os caminhos possíveis ou de efeitos de callbacks.

O campo virtual 2 é o método `setFrame` da estrutura de sprite observada. **Não é o índice global `f@1178`.** A comparação desvia da solicitação quando o quadro já coincide, mas continua até a escrita local de `lastFrame`. Outras condições anteriores podem mudar o caminho alcançado; não foi observado o jogo em execução.

Relação nova sustentada, em palavras próprias:

**parâmetro de avanço → progresso acumulado → cursor discreto → escolha de quadro → solicitação virtual ao sprite.**

## Lacunas preservadas

- **Não comprovados:** relógio/chamador que fornece o parâmetro, unidade de tempo, valor real de delta, frequência/FPS, avanço em uma sessão real ou renderização efetiva.
- Nenhuma chamada direta `_update → f@1178` foi demonstrada; a conexão observada é com a interface visual já documentada.
- Não demonstrada a implementação concreta selecionada pelo despacho virtual, nem escrita final em `HSprite.frame` ou `groupName`.
- Não investigados input, impactos, hitboxes, dano, armas, bosses, regras de combate, assets ou código de renderização. Não se afirma que um ataque específico percorra o caminho observado.

O resultado é **positivo para a dependência local de progresso até o pedido de quadro**, mas **incompleto quanto à origem do tempo e à ligação direta com `f@1178`**. Essas fronteiras não foram preenchidas por inferência. A investigação parou nesse primeiro elo novo, sem gastar o orçamento restante com outras buscas.

## Recomendações originais para NARULEM

**PROPOSTAS para eventual missão futura, não implementadas:**

1. Documentar explicitamente a unidade do relógio usado pela prévia e distinguir tempo de apresentação, FPS de autoria e frequência de renderização. A revisão não deve deduzir duração apenas pelo nome de um contador ou quantidade de chamadas.
2. Avaliar a prévia com intervalos curtos regulares e com um intervalo maior equivalente, verificando a posição visual e a emissão de marcadores. Isso pode revelar dependência indevida da cadência do navegador sem copiar a política de acumulação do jogo estudado ou mudar autoridade de gameplay.

## Ambiente, integridade e recursos

Reutilizado **CrashLink 0.0.9 / Python 3.12.14** da venv existente. Wheel reconferido por SHA256; **69 arquivos do pacote instalado iguais byte a byte ao wheel**. Nenhuma reinstalação ou ferramenta nova. SHA256 do wheel:

`d6e0f73e9706c7a15faa9a88d6352e5ae61f047089b0cb523e6fc788503b8290`

Leitor original passado em memória ao Python via variável PowerShell e `-c`, com `-I -B`. Audit hook recusou escrita/mutação, rede e subprocessos; leitura do alvo por `rb`. São restrições do processo e isolamento de dependências, **não sandbox de sistema operacional**.

Mesmo `deadcells.exe`, **18.080.256 bytes**, SHA256 antes e depois:

`3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`

Recurso em memória no offset **388.880**, **17.686.448 bytes**, SHA256:

`09a74c75bb083aead0b12c18ecd16eb39fc18412db7e6bde84b3b3fcea644fdc`

Uma única desserialização v5, consumo exato do recurso, `search_magic=False`, `init_globals=False`, sem erro estrutural. Nenhum HLB, dump, pseudocódigo, bytes ou assets exportados. Procedência oficial do exemplar permanece não autenticada; jogo, VM e DLLs não executados, nenhum patch ou acesso a serviços do jogo.

Horários de **19/10/2026, America/Sao_Paulo (UTC−03)**: início **21:04:41**, análise encerrada **21:08:30**, documentação e envio em seguida, dentro do teto de 60 minutos. Parsing **28,656 s**; sessão do alvo **141,297 s**; CPU Python **28,750 s**. Pico de working set observado **1.705.619.456 bytes**, aproximadamente **1,59 GiB**. Uma instância, acompanhamento por amostragem em relação ao limiar de revisão de 2 GiB, sem ultrapassagem observada; não é limite rígido imposto pelo SO. Processo encerrou com código 0 e hash original preservado. Créditos/tokens não foram medidos de forma confiável.

**Limpezas anteriores bloqueadas respeitadas.** Nenhuma tentativa de exclusão, alteração de permissões ou contorno. `.hl02-work-20261019-0632` continua com **1.035 arquivos / 18.078.928 bytes**, igual ao inventário anterior. Nenhum novo temporário de análise criado no disco; zero bytes liberados. Os seis atlas antigos não rastreados foram preservados e não entram no commit.

## Entrega e encerramento da sequência

Somente relatório, resumo mínimo em PROJECT_STATE, missão integralmente arquivada e task Codex **IDLE**. Nenhuma alteração em gameplay, servidor, shared, cliente/runtime, multiplayer, contratos, testes, arte ou assets do NARULEM. Foundation02 reprovada preservada; Body Blockout03 e Proxy05c não iniciados.

Validação documental: `git diff --check` passou; o prompt arquivado coincide integralmente com a task de origem após normalização de quebras de linha. Commit/push e comparação dos quatro documentos retornados pelo GitHub com os blobs locais acompanham o fechamento. Não executados testes/build do jogo nesta entrega exclusivamente documental. **Quinta pesquisa planejada encerrada; não iniciar HashLink 06 ou qualquer tarefa automaticamente.**
