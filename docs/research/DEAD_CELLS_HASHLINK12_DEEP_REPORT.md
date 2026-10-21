# HashLink 12 DEEP — fonte, transformação e propagação do tempo

**21/10/2026 — CONCLUÍDA, análise estática delimitada.** Base sincronizada: `main`, `978183d76ca4812bb653f9ee983c1afd6630e237`. Um agente, uma desserialização, **11 corpos inéditos e uma ampliação necessária de corpo anterior**. Nenhuma execução do jogo ou alteração de código/assets.

## Resultado principal

Foi reconstruído um caminho causal além do primeiro escritor: **importação nativa `std.sys_time` → diferença entre leituras → tratamento condicionado pelo limite e pelo fator de suavização → `currentDT` → `dt` → produto em `Boot.update` → entrada de `Process.updateAll`**. Os últimos elos reutilizam as provas anteriores, sem reinterpretar seus corpos.

Três escritores tipados detectáveis de `currentDT` foram encontrados e examinados: atualização, reset e um trecho com padrão de inicialização. A diferença grande **não é simplesmente limitada a `maxDeltaTime`**: no ramo que não satisfaz a comparação, a função preserva `currentDT` e escreve um valor de referência em outro campo, `Timer.elapsedTime`. Isso importa porque `dt` recebe `currentDT`, não esse outro campo.

Também foram demonstrados valores de configuração, ordem local do loop, um caminho de renderização forçada, reset durante retomada e escrita/restauração de `Boot.speed`. **Unidade e implementação do relógio nativo, FPS efetivo e comportamento completo em execução continuam desconhecidos.** A pesquisa não é uma reprodução do sistema do jogo.

## Método, procedência e limites operacionais

Autorização direta do usuário para a missão DEEP. AGENTS, task atual e prompt detalhado lidos; contexto, estado, decisões, concorrência e relatórios anteriores desta sequência reaproveitados/conferidos. Sol **IDLE**; inventários disponíveis mostraram somente este chat NARULEM ativo e `/root` executando. Nenhum subagente criado. Isso não monitora executores externos não registrados.

A origem Steam e a igualdade entre original/cópia já haviam sido verificadas na sequência anterior, após declaração do usuário. Nesta missão foi lida **somente a cópia autorizada**; original Steam e executável GL não acessados. Não se afirma autenticação online da licença nem confirmação do rótulo comercial “35.8”.

Reutilizados **CrashLink 0.0.9 / Python 3.12.14**, sem instalação ou repetição da REA 01. Wheel SHA256 `d6e0f73e9706c7a15faa9a88d6352e5ae61f047089b0cb523e6fc788503b8290` reconferido; **69 arquivos instalados iguais ao wheel**. Consulta em memória com `-I -B`, alvo em `rb` e audit hook recusando escrita/mutação, rede e subprocessos. Trata-se de restrição do processo, não de sandbox do sistema operacional. Nenhum jogo, VM ou DLL do alvo foi executado.

Uma desserialização HLB v5, `search_magic=False`, `init_globals=False`, com consumo exato do recurso. Reutilizado o mesmo objeto em RAM durante toda a análise. Nenhum script novo, dump, bytecode, asset ou pseudocódigo proprietário persistido/publicado. As descrições abaixo são factuais, em palavras próprias; índices são posições de operação **a partir de zero**, não endereços nativos nem tempos.

## Inventário tipado e cobertura

Global **573** aponta para o tipo **1152, `hxd.$Timer`**. Campos F64 relevantes: `wantedFPS` 5, `maxDeltaTime` 6, `smoothFactor` 7, `lastTimeStamp` 8, `elapsedTime` 9, `dt` 11 e `currentDT` 12. `frameCount` 10 é I32. `Boot` é tipo 1243, com `speed` F64 no índice 9.

Foram indexadas referências específicas em **37.529 funções**, sem excluir os corpos antigos da indexação nesta missão. Exigidos tipo exato do receptor e índice do campo em `SetField`/`SetThis`; homônimos sob outros tipos não foram confundidos. Isso **não equivale a interpretar todas essas funções**. Foram diferenciadas escritas de campo e substituição do global 573; nenhuma `SetGlobal` correspondente foi encontrada.

| Escritor de `currentDT` | Posição | Resultado da interpretação local |
| --- | --- | --- |
| `f@5996`, `hxd.$Timer.update` | 27 | Resultado condicionado da diferença de leituras e da suavização. |
| `f@5999`, `hxd.$Timer.reset` | 8 | Recíproco de `wantedFPS`, também encaminhado a `dt`. |
| `f@37994`, nome não resolvido | 46797 | Recíproco de `wantedFPS` em trecho com padrão de inicialização. |

**Três escritas em três fontes, sem truncamento.** Nas três, o carregamento adjacente do global 573 foi confirmado na janela interpretada, não usado sozinho como prova. Não encontrada escrita `SetThis` para esse campo. A ordem de execução do grande corpo sem nome não foi estabelecida; seu padrão de atribuições não basta para provar que é o primeiro código executado.

Outros campos causalmente relevantes, no mesmo filtro:

| Campo | Escritas detectadas — função:posição | Cobertura |
| --- | --- | --- |
| `wantedFPS` | `6119:63`; `37994:46770` | Ambas examinadas: constante 60. |
| `smoothFactor` | `6119:35`; `37994:46776` | Ambas examinadas: 0 em `Boot.init`, 0,95 no trecho de inicialização. |
| `maxDeltaTime` | `6119:38`; `37994:46773` | Ambas examinadas: 0,1 em `Boot.init`, 0,5 no trecho de inicialização. |
| `lastTimeStamp` | `5996:11`; `5998:2`; `5999:2`; `37994:46779` | Recebem resultado da mesma importação nativa. |

Não reconstruídos todos os aliases, acessos dinâmicos/reflexivos/nativos, receptores sob outros tipos ou mutações indiretas. Zero substituições do global não elimina inicialização por constantes ou mecanismos da VM. Portanto, o inventário é completo **para o filtro descrito**, não prova ausência universal de outros escritores.

## Fonte e cálculo de `currentDT`

Em **`Timer.update`, `f@5996`, índices 4–11**, a chamada à importação **`std.sys_time`, `f@6457`, retorno F64**, fornece a leitura atual. A função subtrai `lastTimeStamp`, grava a diferença em `Timer.elapsedTime` e atualiza `lastTimeStamp` com a nova leitura. A assinatura identifica a fronteira nativa; sua implementação não foi aberta.

Em **12–34**, há dois caminhos:

- Quando a diferença é menor que `maxDeltaTime`, a escrita de `currentDT` combina essa diferença com o `currentDT` anterior, ponderada por `smoothFactor` (**17–27**). Para valores finitos e fator 0, a contribuição do histórico desaparece; isso descreve a aritmética local, não uma medição em execução.
- Quando a comparação não é satisfeita, **29–34** escrevem **`1 / wantedFPS` em `Timer.elapsedTime`**. Esse ramo não escreve `currentDT`. A cópia posterior `currentDT → dt`, já comprovada na [HashLink 11](DEAD_CELLS_HASHLINK11_REPORT.md), mantém o valor anterior de `currentDT` nesse caminho.

Assim, não foi observado um clamp de `currentDT` para `maxDeltaTime`, nem substituição incondicional de `dt` pela diferença recém-medida. O trecho também não impõe um mínimo zero à diferença. Tratamento completo de valores não finitos, monotonicidade, resolução e unidade da fonte nativa não foram demonstrados.

O trecho **`f@37994:46768–46797`** contém configuração 60 / 0,5 / 0,95, leitura do relógio, zeragem de `elapsedTime`/`frameCount` e valores recíprocos para `dt`/`currentDT`. **`Boot.init`, `f@6119:33–38,61–63`**, escreve 0 / 0,1 / 60 nos campos correspondentes. A indexação dos desvios em `Boot.init:0–64` não encontrou saltos/retornos explícitos nesse intervalo. Se esse método é executado, essas escritas substituem os valores anteriores; **não se conclui que 0,95 seja a suavização efetivamente usada no jogo**. Ordem global de inicialização, exceções e valores runtime não foram observados.

`wantedFPS = 60` é uma **constante de configuração encontrada**, usada tanto como divisor no reset quanto como fator no caminho de atualização. Não é medição de 60 FPS, nem prova isolada de unidade em segundos ou de taxa de autoria dos sprites.

## Reset, retomada e pausa

**`Timer.reset`, `f@5999:0–10`**, renova `lastTimeStamp` com a importação nativa e atribui `1 / wantedFPS` a `currentDT` e `dt`. Seu corpo não redefine `elapsedTime` ou `frameCount`. **`Timer.skip`, `f@5998:0–2`**, apenas renova `lastTimeStamp`: não equivale ao reset dos dois campos de avanço.

| Alvo indexado | Chamadores diretos encontrados | Interpretação nesta missão |
| --- | --- | --- |
| `Timer.reset`, 5999 | `pr.Level.resume`, `2343:42` | Trecho local examinado. |
| `Timer.skip`, 5998 | `6297:13` sem nome; `Main.initGame`, `5647:4` | Apenas referências, corpos não abertos. |
| `Timer.update`, 5996 | `hxd.App.mainLoop`, `6115:0`; `Boot.forceRender`, `6134:3` | Ambos examinados. |

Listas não truncadas; zero candidatos virtuais ou closures nominais adicionais resolvidos para esses alvos, sem erros de resolução reportados. A busca por chamadas diretas/slots/closures não resolve aliases de funções nem todas as invocações dinâmicas.

Em **`pr.Level.resume`**, a posição 0 chama `libs.Process.resume`; a posição 42 chama `Timer.reset`, após chamadas de apresentação e reset do profiler. Foram conferidas as janelas **0–15 e 27–42** e os desvios explícitos de 0–43: os desvios listados são locais e não saltam o índice 42. Não foram interpretadas as chamadas intermediárias, o corpo de `Process.resume` ou o restante da rotina. Exceções/efeitos indiretos podem impedir a chegada; não se afirma execução incondicional no jogo real.

A [HashLink 08](DEAD_CELLS_HASHLINK08_REPORT.md) já demonstrou que os campos **`paused`/`destroyed`** guardam a atualização de `Process.tmod`. Essa prova foi reutilizada. Em conjunto, há evidência de **guarda por processo** e de **reinicialização temporal em um caminho de retomada**. Não há prova de que toda pausa pare o relógio global, de que todos os menus usem esse caminho, ou de como eventos nativos de foco/suspensão são tratados.

**Inferência limitada:** renovar a referência do relógio na retomada é compatível com evitar que todo o intervalo suspenso entre na próxima diferença. A finalidade exata e o comportamento de todas as pausas não foram medidos.

## Ordem de atualização e diferença em relação ao render

**`Boot.mainLoop`, `f@6132:0`**, chama diretamente **`hxd.App.mainLoop`, `f@6115`**. Dentro deste último, a ordem local observada é:

1. `Timer.update` na posição 0.
2. Checagem de eventos; guarda `isDisposed` com retorno possível.
3. Leitura de `Timer.dt` e chamada virtual de `update`, slot 4, em **7–9**.
4. Nova guarda `isDisposed`; nova leitura de `Timer.dt` em **13–14**, encaminhada às solicitações `h2d.Scene.setElapsedTime` e `h3d.scene.Scene.setElapsedTime` em **17/20**.
5. Solicitação a `h3d.Engine.render` em **24**.

O tipo estático App resolve o slot 4 para sua base; os metadados de **Boot** demonstram a sobrescrita do mesmo slot por **`Boot.update`, `f@6131`**. Isso sustenta o despacho quando o receptor concreto é Boot, sem tratar resolução estática como observação runtime. O corpo base de `update` não foi aberto. `Boot.mainLoop` ainda chama o profiler após o retorno da base; isso não comprova apresentação física de um quadro.

A prova anterior de [HashLink 10](DEAD_CELLS_HASHLINK10_REPORT.md) mostra que `Boot.update` lê os campos Timer e forma a entrada de `updateAll` com **`dt × wantedFPS × Boot.speed`**, seguida de multiplicação por 1 convertido para F64. Não foi necessário reabrir esse corpo. A nova evidência fornece a ordem local anterior a essa operação.

**`Boot.forceRender`, `f@6134:0–22`**, possui outro caminho: sinaliza `isInForceRender`, chama `Timer.update`, encaminha `dt` ao setter da cena 2D e solicita render. Depois obtém o callback de loop, solicita substituí-lo por nulo, chama `System.mainLoop` e solicita restaurá-lo. Não há chamada direta a `Boot.update` ou `Process.updateAll` nesse corpo. **Os corpos internos de Engine/System não foram abertos**; logo, não se afirma ausência de atualização indireta nem semântica completa desse mecanismo.

Consequência comprovada: existem **dois locais diretos distintos que pedem atualização de Timer**, e um pedido de render não prova por si só que a cadeia de processos foi executada. Cadência de apresentação, VSync, pixels/GPU e ordem global entre todos os caminhos continuam fora da evidência.

`Timer.elapsedTime` e **`RenderContext.elapsedTime` são campos de objetos diferentes**. Os setters de cena foram identificados como chamadas, mas seus corpos não foram abertos. Portanto, ainda falta comprovar a ponte até o `RenderContext` usado no fallback de `HSprite.sync`; não ligar esses campos apenas pela igualdade de nome. A segunda leitura de `dt` no loop também não garante igualdade com a primeira após todos os efeitos da chamada virtual.

## `Boot.speed`: origem imediata e restauração

O filtro tipado encontrou **oito escritas em oito fontes**, sem truncamento:

| Fonte:posição | O que foi confirmado |
| --- | --- |
| `$Boot.__constructor__`, `6258:1` | Inicializa `speed` com 1; janela 0–6 examinada. |
| `Boot.slowMo`, `6125:30` | Atribui diretamente seu segundo argumento F64; corpo examinado. |
| Closure sem nome, `6535:2` | Restaura `speed` para 1; corpo examinado. |
| `6538:3`, `6539:2`, `6542:2` | Escritas indexadas; valores/contextos não interpretados. |
| `Boot.slowMoTweenie`, `6126:47` | Escrita indexada; corpo não aberto. |
| `Boot.cancelSlowMo`, `6127:1` | Escrita indexada; o nome não foi usado para presumir seu valor. |

Em **`Boot.slowMo`**, o caminho de escrita pode retornar antes conforme a comparação com a velocidade existente e uma opção booleana; outra opção permite consultar `disableSlowMo`. Há tratamento de tween anterior antes de atribuir `speed`. **Não foi identificado clamp numérico na atribuição local**: o valor vem do argumento, cujos produtores não foram seguidos para combate ou outros sistemas.

Nas posições **38–39**, o método cria a closure `f@6535` vinculada ao próprio Boot e a entrega a `libs.Delayer.addS`, junto com seu primeiro argumento F64. O corpo dessa closure escreve 1 em `speed`. Assim, o vínculo **registro de callback → escritor de restauração** está comprovado; momento de execução, unidade do argumento de agendamento e funcionamento interno do Delayer não. O nome `addS` não é prova de segundos.

Em combinação com a HashLink 10, `Boot.speed` é um **multiplicador posterior à produção de `dt` nesse caminho de processos**. Isso não significa que seja o único fator do jogo, que todo efeito visual o siga ou que zerá-lo equivalha à pausa global. `speedMod` por processo é outro fator já documentado na HashLink 08. Não investigados os gatilhos de câmera lenta em ataques, valores de duração ou curvas de outros escritores.

## Diagrama causal autoral

Setas contínuas mostram dependências locais comprovadas; a ligação pontilhada explicita a lacuna de instância/agendamento entre provas anteriores. Não representa rastreamento de uma execução real.

```mermaid
flowchart TD
    N["Importação std.sys_time: F64; unidade desconhecida"] --> D["Diferença para lastTimeStamp"]
    D --> C["Comparação com maxDeltaTime"]
    C -->|"menor"| S["Combinação com histórico e smoothFactor"]
    S --> T["currentDT"]
    C -->|"comparação não satisfeita"| H["Mantém currentDT; altera Timer.elapsedTime"]
    H --> T
    R["Reset: nova leitura; referência 1 / wantedFPS"] --> T
    T --> DT["dt"]
    DT --> B["Boot.update: fatores wantedFPS e Boot.speed"]
    B --> A["Process.updateAll → Process._update"]
    A --> P["Guardas paused/destroyed; fator speedMod → Process.tmod"]
    P -. "instância concreta e agendamento não observados" .-> G["Game.postUpdate lê tmod → SpriteLib.TMOD"]
    G --> HS["HSprite.sync: seleção condicionada e needUpdates"]
    RC["Fallback: RenderContext.elapsedTime × wantedFPS; ponte da cena não comprovada"] --> HS
    HS --> AM["AnimManager._update: avanço → solicitação de quadro"]
    DT --> SC["Loop / forceRender: solicitações de tempo à cena e render"]
```

Evidências reutilizadas, sem abrir novamente corpos: [05](DEAD_CELLS_HASHLINK05_REPORT.md), [06R](DEAD_CELLS_HASHLINK06R_REPORT.md), [07](DEAD_CELLS_HASHLINK07_REPORT.md), [08](DEAD_CELLS_HASHLINK08_REPORT.md), [09](DEAD_CELLS_HASHLINK09_REPORT.md), [10](DEAD_CELLS_HASHLINK10_REPORT.md) e [11](DEAD_CELLS_HASHLINK11_REPORT.md). A ligação direta `f@1210 → f@1178` continua não comprovada; solicitação visual não equivale a quadro exibido.

## Certezas e lacunas

| Classificação | Conclusão | Limite prático |
| --- | --- | --- |
| CONFIRMADO, alta confiança estática | Fonte imediata é uma importação nativa; diferenças alimentam o caminho de `currentDT`. | Não identifica implementação, unidade ou monotonicidade nativa. |
| CONFIRMADO | Três escritores de `currentDT` no filtro tipado, todos examinados. | Não elimina aliases/nativos/reflexão. |
| CONFIRMADO | Ramo fora do limite preserva `currentDT`; reset é diferente de skip. | Não constitui teste de hitch, suspensão ou pausa em execução. |
| CONFIRMADO | `Boot.init` escreve configuração 60 / 0,1 / 0; inicialização genérica usa outros valores. | Não prova ordem global de inicialização ou FPS efetivo. |
| CONFIRMADO | Ordem local Timer → update virtual → pedidos de cena/render, com guardas. | Despacho depende do receptor; chamadas podem ter efeitos não estudados. |
| CONFIRMADO | Multiplicador `Boot.speed`, atribuição por argumento e callback de restauração a 1. | Outros cinco escritores e gatilhos/durações não interpretados. |
| INFERIDO | Recíproco e multiplicação por `wantedFPS` são compatíveis com uma escala temporal de referência. | Não chamar isso de segundos ou frames normalizados sem comprovação adicional. |
| INFERIDO | Reset na retomada evita carregar integralmente o intervalo anterior à nova referência. | Política completa de pausa/foco não estabelecida. |
| DESCONHECIDO | Ponte dos setters de cena até `RenderContext.elapsedTime`, valores runtime e apresentação real. | Não afirmar igualdade entre atualização, renderização e avanço visível. |
| DESCONHECIDO | Relação com janelas de ataque, input, hitboxes, dano ou netcode. | Nenhum desses sistemas foi investigado nesta missão. |

## Registro dos corpos efetivamente interpretados

| Função | Janelas inclusivas | Situação |
| --- | --- | --- |
| 5996 `Timer.update` | 0–34 | Ampliação necessária da função anterior; 35–38 reaproveitados do relatório 11. |
| 5999 `Timer.reset` | 0–11 | Novo. |
| 37994 sem nome | 46768–46797 | Novo, apenas 30 posições de um corpo com 52.623 operações. |
| 6119 `Boot.init` | 33–38; 57–63 | Novo; índice de desvios 0–64 para controle local. |
| 6115 `hxd.App.mainLoop` | 0–25 | Novo. |
| 5998 `Timer.skip` | 0–3 | Novo. |
| 6134 `Boot.forceRender` | 0–22 | Novo. |
| 6258 `$Boot.__constructor__` | 0–6 | Novo. |
| 6125 `Boot.slowMo` | 0–40 | Novo. |
| 6132 `Boot.mainLoop` | 0–4 | Novo. |
| 6535 closure sem nome | 0–3 | Novo. |
| 2343 `pr.Level.resume` | 0–15; 27–42 | Novo; índice de desvios 0–43. |

Total: **232 posições em janelas exibidas**, mais indexações restritas de referências/controle. Métodos incidentalmente nomeados nas chamadas não foram abertos. Checkpoints comunicados por blocos de até três corpos. Não foi necessária a segunda desserialização nem esgotar as duas horas: a cadeia prioritária, cálculos e arredores relevantes foram cobertos; as lacunas estão explicitadas, sem sugerir cobertura integral.

## Implicações genéricas para NARULEM — propostas, não implementação

- Manter contratos explícitos para tempo do relógio, tempo de simulação e tempo de apresentação, com unidade declarada e telemetria separada. Nome de campo ou FPS desejado não substitui contrato.
- Testar de forma própria sequências de deltas regulares, um intervalo longo, pausa/retomada e escalas temporais, verificando tanto o valor de entrada quanto o quadro solicitado. Evitar pressupor que descarte, clamp e preservação de histórico sejam equivalentes.
- Distinguir pedido extra de render de avanço da simulação. Um repaint não deve acidentalmente duplicar ações autoritativas.
- Preservar a autoridade do servidor e a separação já existente do Animation Lab. Qualquer alteração futura exige missão e validação próprias; não transportar fórmulas, constantes ou implementação de Dead Cells para NARULEM.

Nenhum teste, relógio, combate, asset ou implementação NARULEM foi modificado por estas propostas.

## Integridade, custo e encerramento

Cópia: `deadcells.exe` em `Downloads/Dead.Cells(v35.8+ALL.DLC) By G.A/Dead.Cells.v35.8.ALL.DLC/`, **18.080.256 bytes**. SHA256 antes/depois iguais: **`3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`**. Recurso somente em RAM: offset **388.880**, **17.686.448 bytes**, SHA256 `09a74c75bb083aead0b12c18ecd16eb39fc18412db7e6bde84b3b3fcea644fdc`.

Horários de **21/10/2026, America/Sao_Paulo (UTC−03)**: missão iniciada **11:35:12**; processo leitor iniciado **11:37:05**; análise encerrada **12:14:27**. Parsing **32,360 s**; duração de parede do processo **2.241,860 s**, incluindo espera entre consultas; CPU Python **51,188 s**. Maior pico de working set observado **1.698.336.768 bytes**, aproximadamente **1,58 GiB**, abaixo do limite de parada de 2 GiB observado, sem limite rígido do SO. Processo encerrado normalmente com código 0. Documentação/publicação realizadas em seguida sob o teto de duas horas. Créditos/tokens não medidos.

Sem novo BLOCKER técnico. Sem temporários novos de análise em disco, nenhuma tentativa de limpeza e zero bytes removidos. Preservados o ambiente anterior com limpeza bloqueada, os seis atlas antigos não rastreados, relatórios anteriores, outras lanes, PR #6/#7 sem merge, interiores, `sprites de textura` e todo código/arte/gameplay/assets/saves do NARULEM. Não executados build/testes do jogo, por ser entrega exclusivamente documental.

Entrega: este relatório, resumo em PROJECT_STATE, roteiro atualizado, prompt integral arquivado e lane Codex **IDLE**. Validação de diff, links e preservação do prompt; commit/push e comparação dos cinco documentos com os blobs remotos no fechamento. **Parar; nenhuma HashLink 13 automática.**
