# HashLink 08 — declaração herdada e escritor de tmod

**21/10/2026 — concluída no primeiro elo causal novo.** Base sincronizada: `main`, `2ddb57ffe99886f2f4148008d2c7f3dca6b59da2`. Um agente, uma desserialização em memória e um escritor/corpo inédito examinado. A missão foi preparada em 20/10; esta execução ocorreu após a meia-noite, em America/Sao_Paulo.

## Resposta

**CONFIRMADO nos metadados:** o `tmod` lido do receptor `pr.Game` é **herdado de `libs.Process`**, não declarado diretamente em `pr.Game`. É um campo F64 de instância. O tipo `pr.Game` tem índice 146, seu tipo-base `libs.Process` tem índice 121; a declaração e o campo resolvido no receptor têm índice **7**, contado a partir de zero.

**CONFIRMADO no escritor:** `libs.$Process._update` (`f@620`) grava esse campo no objeto recebido. A origem imediata é o **parâmetro F64 da função multiplicado pelo campo `speedMod` do mesmo objeto**. O produto é calculado no índice 10 e escrito em `tmod` no índice 14. Não há outra transformação entre esse produto e a atribuição.

Esse é um escritor tipado de `libs.Process`, compatível com a declaração herdada por `pr.Game`. A análise **não observou uma execução nem rastreou um chamador passando uma instância concreta de `pr.Game`**. Não demonstra a origem anterior do parâmetro, sua unidade, valor efetivo, cadência/FPS ou a política global de tempo/pausa. O nome `speedMod` e a multiplicação não bastam para afirmar uma relação com tempo real.

Elo novo: **parâmetro numérico e `speedMod` da instância → produto local em `f@620` → campo herdado `libs.Process.tmod`**. O encaminhamento posterior por `pr.Game.postUpdate` para `SpriteLib.TMOD` foi comprovado na [HashLink 07](DEAD_CELLS_HASHLINK07_REPORT.md); aquele corpo não foi reaberto.

## Preparação, autorização e ferramenta

Lidos AGENTS, task atual e missão detalhada. Contexto, decisões, regras de concorrência e relatório 07 consultados nesta sequência foram conferidos como inalterados; novo estado do projeto e ambas as lanes conferidos. Sol **IDLE**; nos inventários disponíveis, somente este chat NARULEM ativo e somente `/root` executando. Isso não monitora executores externos não registrados.

Autorização direta do usuário para a 08. Origem Steam e igualdade da instalação/cópia já verificadas na sequência anterior, segundo declaração do usuário e comparação de hashes; a cópia exata foi novamente conferida antes/depois. Não se reabriu o bloqueio histórico nem se presumiu autenticação online da licença. Instalação original e `deadcells_gl.exe` não acessados nesta missão. O rótulo comercial “35.8” continua não comprovado pelos metadados de versão vazios.

Reutilizado **CrashLink 0.0.9 / Python 3.12.14**, sem instalação nem repetição de REA 01/Ghidra/fixtures. Wheel SHA256 `d6e0f73e9706c7a15faa9a88d6352e5ae61f047089b0cb523e6fc788503b8290`, reconferido; **69 arquivos instalados iguais ao wheel**. Leitor existente reutilizado sem edição; extensão pontual passada ao interpretador em memória com `-I -B`. Audit hook recusa escrita/mutação, rede e subprocessos; alvo aberto em `rb`. Essa restrição de processo não é uma sandbox do sistema operacional.

Uma desserialização HLB v5, com `search_magic=False` e `init_globals=False`, consumiu exatamente o recurso em memória. Nenhum bytecode, dump, pseudocódigo ou asset persistido/publicado. O relatório descreve observações em palavras próprias, sem reproduzir código do jogo.

## Identidade do campo e cobertura

A partir do **tipo do receptor** registrado para `f@687`, sem abrir suas instruções, a cadeia de herança foi resolvida por metadados: `pr.Game` declara 53 campos próprios e deriva de `libs.Process`, que declara 16 e não tem outro ancestral nesse registro. A resolução concatena campos herdados antes dos próprios. Há uma única declaração `tmod` na cadeia; sua identidade de objeto de metadados foi comparada à lista de campos próprios do ancestral, além do nome/tipo/índice.

O filtro de escrita exigiu essa **mesma declaração**, com o índice resolvido para cada tipo receptor compatível: ancestrais de `pr.Game` ou seus descendentes. Dois tipos satisfizeram o filtro: `pr.Game` e `libs.Process`. Não houve busca ampla por todos os campos homônimos, nem interpretação de outros subsistemas.

Indexação restrita a `SetField`/`SetThis` em **37.521 funções elegíveis**; oito corpos anteriormente examinados foram excluídos e bloqueados: `1867`, `1870`, `1182`, `1215`, `1178`, `1210`, `1924`, `687`. Triagem de referências não equivale a examinar os corpos dessas funções. Foram encontrados **dois locais tipados em dois candidatos**:

| Fonte nos metadados | Escrita, índice a partir de zero | Tratamento |
| --- | --- | --- |
| `f@620`, `libs.$Process._update` | 14, receptor `libs.Process`, campo 7 | Único escritor examinado; origem imediata e guardas locais conferidas. |
| `f@597`, `libs.Process.init` | 20, receptor `libs.Process`, campo 7 | Somente referência tipada; corpo e valor não examinados. |

Não reconstruídos aliases dinâmicos, reflexão, escritas nativas, receptores sob outros tipos ou corpos excluídos. Não se afirma que esses sejam todos os escritores possíveis. A referência em `init` não prova qual seja o valor inicial; parar no primeiro elo comprovado dispensou abrir o segundo candidato.

## Evidência localizada em f@620

A assinatura registra um objeto `libs.Process`, um parâmetro **F64**, um parâmetro anulável e retorno Void. O método tem 60 operações; foram exibidas apenas janelas locais **0–16**, com a conclusão limitada ao trecho **0–14**. Os dois índices posteriores à atribuição não foram seguidos. Nenhum chamador ou outro corpo foi aberto.

| Localização | Observação e conclusão |
| --- | --- |
| Índices 0–3 | Tratamento do argumento anulável e verificação de receptor não nulo antes das leituras de instância; sem redefinição do parâmetro numérico. |
| Índices 4–8 | Leitura de `paused` e `destroyed`. O desvio de `paused` verdadeiro chega ao retorno 8; se não pausado, `destroyed` falso permite seguir ao índice 9, e verdadeiro retorna. Isso caracteriza guardas locais, não uma política global de pausa. |
| Índices 9–10 | Leitura de `speedMod` do receptor e multiplicação pelo parâmetro F64 recebido. O resultado fica no registrador usado para escrever `tmod`. |
| Índices 11–14 | O parâmetro local também recebe o produto; há tratamento/gravação do indicador `rendering` em outro registrador. O produto não é sobrescrito antes da atribuição ao campo 7 `tmod`, no índice 14. |

A auditoria de definições do registrador numérico, desde a entrada até a escrita, encontrou apenas a atualização local no índice 11, **posterior** à multiplicação. Os destinos dos desvios foram conferidos: índice 0 → 3, índice 5 → 8, índice 7 → 9; o retorno está no índice 8. Assim, no caminho local que alcança a escrita, o produto usa o parâmetro de entrada, não um valor calculado anteriormente na função.

**Alta confiança** na declaração herdada, na compatibilidade tipada, no produto local e nas guardas. **Não comprovados:** chamadores de `f@620`, produtor/unidade do parâmetro, escritores/valores de `speedMod`, valores runtime dos indicadores, ordem efetiva de atualização, relógio, segundos/ms, FPS real ou renderização. Não investigados `elapsedTime`, `wantedFPS`, combate, dano ou hitboxes. O próximo elo não foi aberto.

## Integridade, custo e encerramento

Cópia selecionada: `deadcells.exe` em `Downloads/Dead.Cells(v35.8+ALL.DLC) By G.A/Dead.Cells.v35.8.ALL.DLC/`, **18.080.256 bytes**. SHA256 **antes e depois iguais**: `3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`. Recurso somente em memória: offset **388.880**, **17.686.448 bytes**, SHA256 `09a74c75bb083aead0b12c18ecd16eb39fc18412db7e6bde84b3b3fcea644fdc`. Jogo, VM e DLLs não executados; sem patch, injeção ou bypass.

Horários de **21/10/2026, America/Sao_Paulo (UTC−03)**: início da missão **00:38:02**; análise encerrada **00:43:02**. Parsing **26,125 s**; sessão do alvo **171,578 s**; CPU Python **29,516 s**. Pico de working set amostrado **1.705.185.280 bytes**, aproximadamente 1,59 GiB, abaixo do limiar de revisão de 2 GiB, sem limite rígido do SO. Processo encerrou com código 0. Um escritor/corpo examinado, abaixo dos tetos 2/3; uma única desserialização. Créditos/tokens não medidos. Documentação/publicação feitas em seguida dentro do limite de 45 minutos.

Nenhum temporário de análise criado em disco, nenhuma tentativa de limpeza e zero bytes liberados. Preservados os bloqueios anteriores, ferramentas existentes e seis atlas antigos não rastreados. Nenhuma alteração em jogo, código, arte, runtime, gameplay, servidor, saves ou testes NARULEM. PR #6/#7 e relatórios anteriores preservados.

Entrega documental: este relatório, resumo no PROJECT_STATE, atualização mínima do roteiro, prompt original arquivado e lane Codex **IDLE**. Verificação de diff, links e preservação do prompt; commit/push e conferência remota no fechamento. Build/testes de gameplay não necessários para esses documentos. **HashLink 09 não iniciada.**
