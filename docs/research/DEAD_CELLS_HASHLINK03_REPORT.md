# HashLink 03 — chamadores do predicado e seleção visual

**19/10/2026 — pesquisa encerrada no primeiro elo novo sustentado.** Base: `main`, `840da9d707e2c90509f725f9860e0382294925b6`. Continuação da [HashLink 02](DEAD_CELLS_HASHLINK02_REPORT.md), sem repetir o estudo do carregador ou o corpo de `f@1867`.

## Resposta à pergunta

**Quem consulta `tool.Weapon.isPlayingAttackAnim` (`f@1867`)? NÃO IDENTIFICADO no recorte autorizado pesquisado.** A busca de referências nos métodos declarados de `tool.Weapon` não encontrou chamada resolvível para esse índice. Isso não demonstra que o método esteja sem uso: chamadores externos, subclasses e closures não resolvidas permanecem fora da cobertura.

**Onde há evidência de seleção da animação? CONFIRMADO um caminho local de encaminhamento e armazenamento do identificador.** `tool.Weapon.dynOnAttackAnim` (`f@1870`) lê `animId` de um parâmetro e o fornece a `AnimManager.play` (`f@1182`). No gerenciador existe uma chamada ao construtor de `AnimInstance` (`f@1215`) com seu parâmetro de nome; o construtor armazena o argumento em `group` e consulta a tabela de grupos visuais. Há chamadas, argumentos e operações de campo observáveis, além dos nomes.

**NÃO COMPROVADO:** qual rotina escolhe inicialmente o golpe/elemento de `strikeChain`; ligação de um chamador ao predicado `f@1867`; escrita final em `owner.spr.groupName`; início efetivo do playback, avanço de frames, input, dano, impacto, cancelamentos ou máquina de estados completa. Não se afirma que toda chamada percorra o caminho observado nem que o nome do grupo prove uma animação em movimento.

## Método, integridade e escopo

Um agente, computador local do usuário, CrashLink **0.0.9**, Python **3.12.14**. Reutilizada a venv da HashLink 02 em `.hl02-work-20261019-0632`; nenhuma reinstalação, ferramenta adicional, elevação de privilégio ou limpeza. A origem/licença e a fixture livre já haviam sido validadas na missão anterior e não foram pesquisadas/testadas novamente.

Antes do uso, SHA256 do wheel confirmado e **69 arquivos do pacote instalado comparados byte a byte com seu conteúdo**. Wheel:

`d6e0f73e9706c7a15faa9a88d6352e5ae61f047089b0cb523e6fc788503b8290`

O leitor auxiliar desta missão foi passado ao Python em memória, via variável PowerShell e `-c`, com `-I -B`. Não criado um novo script no disco. Um audit hook recusou gravação de arquivos, mutações, rede e criação de subprocessos; a leitura do alvo ocorreu por `rb`. Esse isolamento de dependências e essas restrições **não equivalem a uma sandbox de sistema operacional**.

Alvo: o mesmo `deadcells.exe`, **18.080.256 bytes**. SHA256 antes e depois:

`3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`

O hash idêntico permite reutilizar a localização do recurso comprovada anteriormente: offset **388.880**, tamanho **17.686.448 bytes**. SHA256 do recurso em memória:

`09a74c75bb083aead0b12c18ecd16eb39fc18412db7e6bde84b3b3fcea644fdc`

Uma única desserialização com `search_magic=False` e `init_globals=False`: HLB **v5**, consumo exato de **17.686.448 bytes**, sem erro estrutural. Não extraído arquivo HLB. Não executados jogo, VM, DLLs, decompilador, compilador ou ferramentas de patch. A procedência oficial desse exemplar continua não autenticada pelo nome de sua pasta.

### Busca de chamadores

O protótipo de `f@1867` em `tool.Weapon` informa **slot virtual 27**. Esse número é específico da tabela de métodos e não pode ser confundido com um índice de campo ou com um identificador de função global.

Recorte da consulta: **66 protótipos da classe; 65 métodos pesquisados**, excluindo o corpo de `f@1867`. Foram verificados **15.364 locais de operação somente para localizar referências**, sem apresentar os corpos desses métodos ou analisá-los semanticamente em detalhe. Não foram percorridos semanticamente os 37.529 corpos do módulo, pesquisadas outras famílias ou construído um índice global/call graph.

A consulta tratou separadamente:

- chamadas por índice de função e referências de criação de closure com índice explícito;
- `CallThis`, `CallMethod` e `VirtualClosure`, resolvendo o slot pelo tipo estático do receptor e seus protótipos/herança;
- `CallClosure`, cuja função efetiva depende do valor da closure e **não foi resolvida**.

Resultado: **zero referências resolvidas para `f@1867` nesse recorte; 25 locais de `CallClosure` sem alvo determinado**. Nenhum candidato de chamador foi confirmado. Resolução pelo tipo estático tampouco comprova o alvo de todos os despachos virtuais em execução. Procurar todos os chamadores no jogo exigiria ampliar o recorte; essa investigação não foi feita.

### Única pesquisa adicional de seleção visual

Conforme a condição prevista na missão para ausência de chamador, foi feito um filtro pontual dos protótipos da **mesma classe**, por nomes relativos a animação/playback, excluindo o predicado já conhecido. Cinco correspondências; saída limitada às primeiras três. Duas eram candidatas de som e não tiveram seus corpos abertos. A candidata visual `f@1870` foi examinada; seguiram-se apenas duas chamadas diretamente relacionadas à seleção (`f@1182` e `f@1215`).

Total de **três funções novas examinadas em detalhe**, abaixo do limite de quatro. Não repetida a análise dos getters de velocidade nem do predicado da HashLink 02. Referências a outros métodos citadas em chamadas não significam que seus corpos foram examinados em detalhe.

## Evidência local, sem código recuperado

Os índices abaixo começam em zero e são relativos a cada função HLB, não endereços x86. A evidência publicada é uma descrição original de operações e relações, sem pseudocódigo ou dump.

| Função | Evidência e condição observada | Confiança / limite |
|---|---|---|
| `f@1870` — `tool.Weapon.dynOnAttackAnim`, 65 operações | Índices 0–2: consulta `animId` e desvia para o final quando o identificador é nulo. Índices 3–7: lê `owner`, tipado `en.Hero`, e `spr`, tipado `HSprite`, e chama o getter de gerenciador. Índices 9–12: lê `animId` novamente e usa o mesmo registrador como argumento da chamada direta a `f@1182`. | **Alta** para o teste de nulidade e encaminhamento do identificador. A origem do parâmetro de golpe e o corpo do getter não foram investigados. |
| `f@1182` — `libs.heaps.slib.AnimManager.play`, 180 operações | Índices 41–43: aloca uma instância, obtém `AnimManager.spr` e chama diretamente `f@1215`, fornecendo sprite e o registrador do parâmetro de nome. Há leituras de `groupName` nos índices 55, 74 e 159; não foram confundidas com escrita. | **Alta** para a chamada e seus operandos; **limitada** para condições globais de alcance. Não reconstruído todo o fluxo de controle nem provado que esse caminho execute para toda entrada. |
| `f@1215` — `libs.heaps.slib._AnimManager.$AnimInstance.__constructor__`, 83 operações | Índices 38–39: grava o sprite recebido em `spr` e o nome recebido em `group`. Índice 43: lê esse grupo. Índices 49–55: acessa `SpriteLib.groups` e faz consultas de existência/obtenção usando o grupo. | **Alta** para armazenamento e referência de lookup. Não lidos os assets nem a implementação da tabela; não inferidos conteúdo, quantidade ou duração de frames. |

Mapa enxuto das relações observadas:

```mermaid
flowchart LR
  A["f@1870: parâmetro animId"] -->|"argumento de chamada direta"| B["f@1182: AnimManager.play"]
  B -->|"caminho local: construtor + nome"| C["f@1215: AnimInstance.group"]
  C -->|"consulta por identificador"| D["SpriteLib.groups"]
```

O mapa termina na seleção/consulta de um identificador de grupo. **Não há uma aresta comprovada deste caminho para uma escrita em `HSprite.groupName` ou para `f@1867`.** A semelhança dos identificadores com os campos lidos na HashLink 02 sugere relação de apresentação, mas não fecha a cadeia de chamada/estado. O getter de gerenciador chamado por `f@1870` não teve seu corpo examinado; a identidade interna do objeto retornado não foi reconstruída.

Não foram inspecionados valores específicos de clips, poses, sprites, efeitos, bibliotecas de imagens, mapas, sons, dados de dano ou saves. A única novidade reivindicada é o encaminhamento do ID de animação e seu armazenamento/consulta na camada de apresentação, com as condições locais acima.

## Aplicação original proposta, sem implementação

**PROPOSTO para uma missão futura de preview:** testar no Animation Lab uma animação pausada e uma troca de clip, registrando separadamente identificação do clip e avanço observado do quadro. Um nome válido com playhead parado não deveria ser apresentado ao revisor como movimento efetivamente observado. Isso pode melhorar a evidência de revisão visual sem alterar contratos, decisões de dano ou autoridade do servidor. Nenhuma implementação foi feita nesta missão.

## Recursos, duração e preservação

Início da missão: **10:25:59 UTC**. Análise encerrada às **10:30 UTC**; documentação e envio em seguida, dentro do teto de 60 minutos. Sessão do alvo: **137,625 s** de parede; parsing **26,953 s**; CPU Python **27,422 s**. Pico de working set observado: **1.705.877.504 bytes**, aproximadamente **1,59 GiB**. Uma instância do parser, uma desserialização, sem degradação severa observada. O processo encerrou com código 0 e confirmou novamente o hash do executável. Não há medição confiável de créditos/tokens desta missão.

**Bloqueio anterior de limpeza respeitado:** nenhuma tentativa de apagar, alterar permissões ou contornar a recusa em `.hl02-work-20261019-0632`. Inventário final continua em **1.035 arquivos / 18.078.928 bytes**, igual ao início registrado. Nenhum novo temporário de análise criado no disco; zero bytes liberados. O bytecode permaneceu somente em memória. Os seis atlas antigos não rastreados no checkout foram preservados e excluídos do commit.

Dead Cells não foi executado nem modificado. Não houve alteração em gameplay, servidor, shared, cliente/runtime, contratos, assets ou arte do NARULEM. Foundation02 e Proxy05c permaneceram parados.

## Entrega e condição de parada

Entrega somente documental: este relatório, resumo mínimo em PROJECT_STATE, missão arquivada com o prompt original preservado e task Codex **IDLE**. Não há bloqueio de parser; existe **limite de cobertura** para chamadores externos, closures e escrita final no sprite. A missão encerrou ao demonstrar um elo novo, sem ampliar a pesquisa para consumir o orçamento restante.

Validação documental: `git diff --check` passou e o prompt arquivado foi comparado com o original do commit de base, sem perda de conteúdo. Não executados testes/build do jogo, pois não houve mudança de código ou assets. O commit e a comparação dos quatro documentos retornados pelo GitHub com os blobs locais são informados na resposta final de entrega. **Parar; não iniciar outra missão.**
