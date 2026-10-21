# HashLink 09 — chamador de Process._update e argumento F64

**21/10/2026 — CONCLUÍDA no primeiro elo causal novo.** Base sincronizada: `main`, `36e195581942b1bc8dcd317f7736ddd3d78dfdf7`. Um agente, uma desserialização HLB em memória e um corpo inédito examinado.

## Resposta e fronteira

**CONFIRMADO:** `libs.$Process.updateAll` (`f@617`) chama diretamente `libs.$Process._update` (`f@620`) no índice **18**, contado a partir de zero. O argumento numérico é **o próprio parâmetro F64 recebido por `updateAll`**, encaminhado no mesmo registrador, sem cálculo/conversão local para formar esse argumento. O objeto passado ao primeiro argumento está tipado como **`libs.Process`**.

Elo novo: **parâmetro F64 de `updateAll` → chamada direta a `_update` com esse mesmo valor**. A atribuição posterior a `tmod`, incluindo `speedMod`, pertence à [HashLink 08](DEAD_CELLS_HASHLINK08_REPORT.md); o corpo de `f@620` não foi reaberto. O encaminhamento a `SpriteLib.TMOD` permanece evidência da [HashLink 07](DEAD_CELLS_HASHLINK07_REPORT.md), também preservada.

**NÃO COMPROVADOS:** quem fornece o parâmetro de `updateAll`, sua unidade, relógio produtor, valor efetivo, cadência/FPS, ordem runtime e execução desse caminho com uma instância concreta de `pr.Game`. O tipo-base é compatível, mas não identifica a classe concreta observada em execução. Nenhuma hipótese sobre segundos, milissegundos ou frames foi promovida a conclusão.

## Preparação e método

Autorização direta do usuário para a 09. AGENTS, task atual e missão detalhada lidos; contexto, estado, decisões, concorrência e relatórios 07/08 previamente consultados foram conferidos como inalterados desde a entrega 08. Ambas as lanes verificadas: Sol **IDLE**. Inventários disponíveis mostraram somente este chat NARULEM ativo e `/root` em execução; não é monitoramento de executores externos não registrados.

Origem Steam e igualdade original/cópia já verificadas na sequência anterior, conforme declaração do usuário e comparação de hashes. Nesta missão, somente a **cópia exata** de `deadcells.exe` foi lida e teve SHA256 reconferido antes/depois. Não acessados o original Steam nem `deadcells_gl.exe`; não se afirma autenticação online da licença ou confirmação do rótulo comercial “35.8”.

Reutilizados **CrashLink 0.0.9 / Python 3.12.14** e leitor existente, sem instalação, alteração de ferramenta ou repetição de REA 01. Wheel SHA256 `d6e0f73e9706c7a15faa9a88d6352e5ae61f047089b0cb523e6fc788503b8290` reconferido; **69 arquivos do pacote iguais ao wheel**. Extensão da consulta passada em memória ao Python com `-I -B`; audit hook recusa escrita/mutação, rede e subprocessos; alvo aberto em `rb`. Trata-se de restrição de processo, não sandbox do sistema operacional.

Uma desserialização HLB v5 com `search_magic=False`, `init_globals=False` e consumo exato do recurso. Nenhum dump, bytecode, pseudocódigo ou asset persistido/publicado. Evidências abaixo descritas em palavras próprias.

## Referências encontradas

O alvo foi identificado pelo índice de função **620**, não por coincidência de nome. Metadados o associam ao binding do campo 12 do tipo 118, `libs.$Process`; isso não é um índice de global. A busca distinguiu chamadas diretas por índice, candidatos de despacho virtual resolvidos pela hierarquia e referências de criação de closure.

Indexadas **37.519 funções elegíveis**, com dez corpos excluídos: os anteriores `1867`, `1870`, `1182`, `1215`, `1178`, `1210`, `1924`, `687`, `620`, além de `597` expressamente fora do escopo. A indexação procura referências; não interpreta esses milhares de corpos como uma análise completa do jogo.

| Fonte nos metadados | Local | Cobertura |
| --- | --- | --- |
| `f@617`, `libs.$Process.updateAll` | Índice 18, chamada direta com três argumentos | Único corpo examinado; argumento F64 e tipo do objeto conferidos. |
| `f@614`, `libs.Process.createChildProcess` | Índice 23, chamada direta com três argumentos | Somente referência indexada; corpo, argumentos e condições não examinados. |

Resultado do filtro: **duas chamadas diretas em duas fontes**, zero candidatos virtuais resolvidos para o alvo, zero referências explícitas de criação de closure para ele e zero erros de resolução reportados. Listagem não truncada. Esses zeros são limitados ao filtro: não excluem chamadas dinâmicas/reflexivas/nativas, aliases de função, receptores sob outros tipos ou referências nos corpos excluídos. Não se afirma cobertura exaustiva.

## Único corpo examinado: f@617

A assinatura de `updateAll` contém um parâmetro **F64**, um parâmetro anulável e retorno Void. O corpo tem 87 operações. A janela exibida foi apenas **12–18** (sete operações), terminando na chamada. Adicionalmente, foi feita uma busca restrita por definições explícitas do registrador numérico em **0–86**; não uma interpretação de todos os caminhos do método.

| Evidência localizada | Conclusão |
| --- | --- |
| Assinatura de `f@617` e tipo do registrador 0 | O registrador 0 corresponde ao parâmetro F64 de entrada. |
| Índice 18: referência direta a `f@620` | Chamada inequívoca ao alvo, não apenas referência nominal ou candidato virtual. |
| Índice 18: argumentos nos registradores 10, 0 e 1 | Objeto tipado `libs.Process`, mesmo parâmetro F64 de entrada e argumento anulável, respectivamente. |
| Busca por destinos explícitos no registrador 0 em 0–86 | Zero redefinições encontradas, sem truncamento; sustenta o encaminhamento local do parâmetro, inclusive sem uma reatribuição explícita posterior escondida por retorno de loop. |

A janela também contém preparação do registrador do objeto, com acesso a array/conversão e uma alternativa nula. As condições desses caminhos e o conteúdo da coleção não foram reconstruídos. Isso não comprova que o objeto seja Game, que seja não nulo em execução nem que a chamada aconteça numa sessão real. A busca de definições explícitas não reconstrói todos os possíveis efeitos de aliases/referências.

**Alta confiança** no chamador direto, posição do argumento, tipo F64 e encaminhamento local. Os produtores anteriores e outros chamadores ficaram fora do recorte. Não abertos `f@620`, `f@597`, o segundo candidato ou qualquer função de combate/animação. Parada sem iniciar o próximo elo.

## Integridade, custo e entrega

Cópia: `deadcells.exe` em `Downloads/Dead.Cells(v35.8+ALL.DLC) By G.A/Dead.Cells.v35.8.ALL.DLC/`, **18.080.256 bytes**. SHA256 antes/depois: **`3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`**, igual. Recurso em memória: offset **388.880**, **17.686.448 bytes**, SHA256 `09a74c75bb083aead0b12c18ecd16eb39fc18412db7e6bde84b3b3fcea644fdc`. Jogo/VM/DLLs não executados; sem patch, bypass, extração de assets ou alteração do executável.

Horários de **21/10/2026, America/Sao_Paulo (UTC−03)**: missão iniciada **06:52:39**, análise encerrada **06:55:21**. Parsing **25,437 s**, sessão do alvo **73,406 s**, CPU Python **30,250 s**. Pico de working set amostrado **1.705.975.808 bytes**, aproximadamente 1,59 GiB, abaixo do limiar de revisão de 2 GiB; não foi imposto limite rígido do SO. Processo terminou com código 0. Um corpo/uma desserialização; documentação e publicação em seguida dentro do teto de 45 minutos. Créditos/tokens não medidos.

Nenhum temporário novo de análise em disco, nenhuma tentativa de limpeza e zero bytes liberados. Preservados os bloqueios de limpeza anteriores, ferramentas, seis atlas antigos não rastreados, pasta `sprites de textura`, interiores e PR #6/#7 sem merge. Nenhuma alteração em código, arte, gameplay, assets, saves, cliente, servidor ou testes NARULEM.

Entrega somente documental: relatório 09, resumo no estado, roteiro atualizado, prompt integral arquivado e lane Codex **IDLE**. Diff, links e preservação do prompt conferidos; publicação e cinco documentos revalidados no GitHub no fechamento. Build/testes de gameplay não necessários. **HashLink 10 não iniciada.**
