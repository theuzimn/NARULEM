# HashLink 10 — chamador de updateAll e formação do argumento F64

**21/10/2026 — CONCLUÍDA no primeiro elo causal novo.** Base sincronizada: `main`, `85d9837bf2570d725808e1c90b16ddc1beda2170`. Um agente, uma desserialização em memória e um corpo inédito examinado.

## Resposta

**CONFIRMADO:** `Boot.update` (`f@6131`) chama diretamente `libs.$Process.updateAll` (`f@617`) no índice **71**, contado a partir de zero. O argumento F64 vem do **produto local de `hxd.Timer.dt`, `hxd.Timer.wantedFPS` e `speed` do receptor `Boot`**, seguido de uma multiplicação pelo inteiro **1 convertido para F64**. O segundo argumento da chamada é nulo.

Os dois campos de Timer são lidos do **global 573**, tipado `hxd.$Timer`: campo 11 `dt` e campo 5 `wantedFPS`. `speed` é lido pelo índice 9 do receptor tipado `Boot`. Esses índices identificam metadados/campos, não valores de tempo ou FPS.

Elo novo: **leituras dos campos Timer e Boot → produto F64 local → chamada direta a `updateAll`**. Os encaminhamentos posteriores pertencem às [HashLink 09](DEAD_CELLS_HASHLINK09_REPORT.md), [08](DEAD_CELLS_HASHLINK08_REPORT.md) e [07](DEAD_CELLS_HASHLINK07_REPORT.md); nenhum desses corpos foi reaberto.

**NÃO COMPROVADOS:** escritores de `dt`, `wantedFPS` e `speed`, seus valores efetivos, unidades, relógio produtor, cadência/FPS real, comportamento global de pausa, renderização ou execução com Game concreto. Os nomes e o tipo F64 não demonstram segundos, milissegundos ou frames. A multiplicação observada não comprova uma normalização temporal de significado específico.

## Preparação e método

Autorização direta do usuário para a 10; AGENTS, task atual e missão detalhada lidos. Contexto, estado, decisões, concorrência e relatório 09 consultados nesta sequência foram conferidos como inalterados desde a entrega anterior. Sol **IDLE**; inventários disponíveis mostraram apenas este chat NARULEM ativo e `/root` executando. Não é monitoramento de executores externos não registrados.

Procedência Steam e igualdade original/cópia já verificadas na sequência anterior, conforme declaração do usuário e comparação de hashes. Nesta missão, somente a **cópia exata** de `deadcells.exe` foi lida; integridade conferida antes/depois. Original Steam e executável GL não acessados. Não se afirma autenticação online da licença nem comprovação do rótulo comercial “35.8”.

Reutilizados **CrashLink 0.0.9 / Python 3.12.14** e leitor existente, sem instalação, edição das ferramentas ou repetição de REA 01. Wheel SHA256 `d6e0f73e9706c7a15faa9a88d6352e5ae61f047089b0cb523e6fc788503b8290` reconferido; **69 arquivos instalados iguais ao wheel**. Consulta passada em memória com `-I -B`; audit hook recusa escrita/mutação, rede e subprocessos, e alvo aberto por `rb`. Restrição do processo, não sandbox do sistema operacional.

Uma desserialização HLB v5 com `search_magic=False`, `init_globals=False` e consumo exato do recurso. Nenhum script novo, bytecode, dump, pseudocódigo ou asset persistido/publicado. Evidências descritas em palavras próprias.

## Cobertura de referências

Busca pelo índice exato **617**. Os metadados associam o alvo ao binding do campo 9 do tipo 118, `libs.$Process`; isso é distinto de um índice global. Separadas chamadas diretas por índice, candidatos virtuais resolvidos pela hierarquia e referências explícitas de criação de closure.

Indexadas **37.518 funções elegíveis**. Excluídos e bloqueados para abertura os corpos `1867`, `1870`, `1182`, `1215`, `1178`, `1210`, `1924`, `687`, `620`, `617` e `597`. Essa indexação restrita de referências não é interpretação completa das funções ou do jogo.

| Fonte encontrada | Local | Cobertura |
| --- | --- | --- |
| `f@6131`, `Boot.update` | Índice 71, chamada direta com dois argumentos | Única fonte encontrada pelo filtro e único corpo examinado. |

**Uma chamada direta em uma fonte**, zero candidatos virtuais resolvidos para o alvo, zero referências explícitas de criação de closure para ele e zero erros de resolução reportados. Resultado não truncado. Não reconstruídos aliases de função, chamadas dinâmicas/reflexivas/nativas ou referências nos corpos excluídos; não se declara ausência universal de outros caminhos.

## Evidência no único corpo examinado

`Boot.update` recebe um receptor `Boot` e um parâmetro F64, retornando Void; possui 74 operações. `updateAll` recebe F64 e argumento anulável, sem um receptor de instância nessa chamada estática. A origem imediata abaixo não estabelece a origem anterior dos campos nem os efeitos das partes não interpretadas de `Boot.update`.

| Localização | Observação e conclusão |
| --- | --- |
| 13–17 | Carregamento do global 573, leituras de `dt` e `wantedFPS` e multiplicação dos dois valores F64. |
| 65 | O registrador inteiro usado adiante recebe a constante 1. |
| 66–67 | Leitura de `speed` do receptor `Boot` em registrador F64; multiplicação pelo produto anterior. |
| 68–69 | Conversão do inteiro 1 para F64 e multiplicação final. |
| 70–71 | Preparação de argumento nulo e chamada direta a `f@617`, usando como primeiro argumento o registrador F64 do produto final. |

Janelas exibidas: **13–17 e 57–71**, total de 20 posições. A janela 57–64 foi limitada à desambiguação do registrador inteiro reutilizado: valores anteriores 2/0 são sobrescritos por 1 no índice 65; não foram tratados como fatores numéricos dessa chamada. A auditoria do mesmo registrador também retornou uma definição anterior no índice 42, sem expansão de seu contexto.

Auditorias restritas de definições: registrador 6 em 0–66; 15 em 0–67; 8 em 13–17; 21 em 65–71; 22 em 65–69. Confirmadas as duas definições do primeiro produto nos índices 14/17, as leituras dos fatores e as multiplicações finais 67/69. Nenhuma redefinição explícita intermediária do produto inicial até seu uso. Não houve reconstrução geral de aliases ou efeitos indiretos.

Os desvios explícitos foram indexados em **0–71** para conferir a chegada à atribuição da constante 1: o desvio 44 chega a 65; os desvios 60 e 62 chegam a 63 e 64, respectivamente, antes de 65. Não há desvio explícito nesse recorte que entre depois de 65 e evite a atribuição antes da sequência final. As condições e funcionalidades não necessárias desses ramos não foram investigadas; exceções e execução real não foram demonstradas.

**Alta confiança** na chamada, identidade das leituras, tipos e dependência aritmética local. Sem abrir quem preenche os campos, quem chama `Boot.update`, o corpo de `updateAll` ou qualquer outra função. Não atribuir semântica temporal, política de pausa ou FPS a partir desses nomes/constantes. Parada no elo local comprovado.

## Integridade, custo e encerramento

Cópia: `deadcells.exe` em `Downloads/Dead.Cells(v35.8+ALL.DLC) By G.A/Dead.Cells.v35.8.ALL.DLC/`, **18.080.256 bytes**. SHA256 antes/depois iguais: **`3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`**. Recurso em memória: offset **388.880**, **17.686.448 bytes**, SHA256 `09a74c75bb083aead0b12c18ecd16eb39fc18412db7e6bde84b3b3fcea644fdc`. Jogo/VM/DLLs não executados; sem patch, bypass ou extração de assets.

Horários de **21/10/2026, America/Sao_Paulo (UTC−03)**: missão iniciada **10:57:55**; análise encerrada **11:01:13**. Parsing **25,078 s**, sessão do alvo **112,812 s**, CPU Python **29,969 s**. Pico de working set amostrado **1.705.766.912 bytes**, aproximadamente 1,59 GiB, abaixo do limiar de revisão de 2 GiB, sem limite rígido do SO. Processo encerrou com código 0. Um corpo e uma desserialização; documentação/publicação em seguida dentro do limite de 45 minutos. Créditos/tokens não medidos.

Nenhum temporário novo de análise em disco, nenhuma tentativa de limpeza e zero bytes liberados. Preservados temporários com exclusão bloqueada, ferramentas existentes, seis atlas antigos não rastreados, pasta `sprites de textura`, interiores e PR #6/#7 sem merge. Nenhuma alteração em código, arte, gameplay, assets, saves, cliente, servidor ou testes NARULEM. Relatórios anteriores intactos.

Entrega somente documental: relatório 10, estado, roteiro, prompt integral arquivado e lane Codex **IDLE**. Diff, links e preservação do prompt conferidos; commit/push e cinco documentos revalidados no GitHub no fechamento. Build/testes de gameplay não necessários. **HashLink 11 não iniciada.**
