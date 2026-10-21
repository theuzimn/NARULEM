# HashLink 15 — de emitTile à interface de renderização

**21/10/2026 — CONCLUÍDA.** Base sincronizada: `main`, `66ba13d7c5e247617d6e84bad40309e9956bae03`. Um agente, **uma desserialização e seis corpos inéditos**, nenhum corpo anterior reaberto. Somente documentação; executável íntegro e jogo não executado.

## Resultado e fronteira

**Demonstrado o encaminhamento estático de `Drawable.emitTile` até uma chamada virtual à interface `Driver.draw`, passando por `RenderContext.drawTile` e `Engine.renderBuffer`.** Estão identificados receptores tipados, argumentos e guardas, e não apenas nomes de métodos.

No caminho examinado, o contexto prepara estado visual com dimensões, deslocamentos, coordenadas UV, transformação e textura. Quando necessário, solicita a construção de um buffer reutilizável e seu upload; quando o buffer já existe e o teste `isDisposed` retorna falso, pula essa preparação. Em seguida fornece buffer e índices à engine. Não foi demonstrada uma fila de sprites ou um batch que agregue múltiplos tiles nesse caminho.

A fronteira é **a chamada à interface do driver, não sua implementação concreta nem um comando GPU comprovado**. Os corpos de driver, OpenGL/DirectX e shaders não foram abertos. Nenhuma execução, rasterização, apresentação ou pixel do monitor foi observado. O retorno verdadeiro de `drawTile` e os contadores da engine não constituem confirmação de pixels.

## Continuidade e método

AGENTS, task Codex e prompt detalhado lidos, assim como o relatório 14. Contexto, estado, decisões e regras de sincronização já lidos nesta continuidade foram conferidos como inalterados na sincronização; somente task e prompt 15 chegaram na nova base. Sol **IDLE**, apenas este chat NARULEM ativo nos inventários disponíveis e somente o agente raiz executando. Não há monitoramento de executores externos não registrados.

A procedência Steam e a correspondência da cópia autorizada com o original haviam sido verificadas após declaração do usuário. Nesta missão só a cópia foi lida, com SHA256 antes/depois; original Steam e EXE GL não acessados. Não se afirma nova autenticação online da licença ou confirmação do rótulo comercial “35.8”.

Reutilizados **CrashLink 0.0.9 e Python 3.12.14**. Wheel conferido e **69 arquivos instalados iguais byte a byte ao wheel**. Nenhuma instalação, alteração de ferramentas ou repetição da REA 01. Leitor fornecido em RAM, `-I -B`, alvo aberto por `rb`; audit hook recusa escrita/mutação, rede e subprocessos. Restrição de processo, **não sandbox do SO**. Nenhum jogo, VM, DLL, patch ou hook do jogo executado; nenhum bypass, asset extraído, dump, arquivo HLB ou pseudocódigo proprietário publicado.

Uma desserialização HLB v5, `search_magic=False`, `init_globals=False`, consumo exato do recurso. Inventário do módulo: 37.529 funções, 477 nativos e 25.210 tipos. A triagem foi **local às referências de saída dos métodos escolhidos**, sem interpretação do módulo inteiro, outras cenas, combate, personagens ou drivers. Corpos anteriores bloqueados para novas janelas. O relatório usa descrições e diagrama autorais.

## 1. Contrato de entrada e emitTile

A [HashLink 14](DEAD_CELLS_HASHLINK14_FALLBACK_FRAME_REPORT.md) comprovou a chamada direta `HSprite.draw → Drawable.emitTile` em `1923:136`, passando o objeto, o contexto recebido e `rawTile`. Essa evidência foi reutilizada; `f@1923` não foi reaberta. Não demonstra que um HSprite concreto percorreu esse caminho numa partida.

`f@1408`, **h2d.Drawable.emitTile**, tem 16 operações, assinatura `Drawable, RenderContext, Tile → Void`; o corpo inteiro foi examinado.

| Posições | Evidência |
| --- | --- |
| 0–10 | Se o tile recebido não é nulo, segue ao encaminhamento. Se nulo, cria um objeto e chama o construtor de Tile, `f@1359`, substituindo a referência local. Corpo do construtor não aberto; não foi examinado conteúdo de textura. |
| 11–12 | Após verificar o contexto, chama **diretamente `h2d.RenderContext.drawTile`, f@2757**, passando contexto, Drawable e tile local nessa ordem. |
| 13–15 | Testa o retorno Bool de drawTile, mas os dois caminhos encerram emitTile com retorno Void. Nenhum identificador de quadro apresentado ou confirmação de GPU é retornado aqui. |

Logo, o tile original é encaminhado quando não nulo; há substituição local quando nulo. Essa distinção impede afirmar identidade incondicional do tile em todas as chamadas.

## 2. drawTile: estado visual, condições e buffer

`f@2757`, **h2d.RenderContext.drawTile**, recebe `RenderContext, Drawable, Tile` e retorna Bool. Das 556 operações declaradas, **245 posições foram exibidas**, com inventário de desvios em 64–463 e auditorias de definições. Não reconstruído todo o cálculo de recorte ou filtros.

### Dados e guardas anteriores ao pedido

- **0–15 e 64–79:** há caminhos relacionados a `inFilter`; no trecho sem filtro, são lidos campos de transformação e posição do Drawable. Não analisado shader completo ou comportamento global de filtros.
- **130–145 e 270–281:** comparações envolvendo limites e `curWidth/curHeight` podem retornar **false antes do pedido**. Demonstrada a existência dessas rejeições locais, sem generalizar a fórmula completa de visibilidade/recorte.
- **282–289:** lê **`Tile.innerTex`**, chama `beginDraw` (`f@2758`) com o contexto e o Drawable recebidos, a textura e parâmetros auxiliares. Se beginDraw retorna falso, drawTile também retorna falso.
- **327–398:** prepara campos de matriz e UV no estado `baseShader`, a partir de dimensões/deslocamentos/UV do tile e transformação/posição do Drawable. Há dependência de dados comprovada; isso ainda é preparação de estado no lado CPU, não execução de shader.
- **399:** chama `RenderContext.beforeDraw`, `f@2755`.

Auditorias de definições explícitas em **0–555** não encontraram reatribuição dos registradores dos argumentos Drawable e Tile. Isso sustenta o encaminhamento local; não exclui mutação do conteúdo por aliases ou callbacks.

### Reutilização e preparação do buffer

| Posições | Evidência e limite |
| --- | --- |
| 400–405 | Consulta `fixedBuffer`. Se nulo, segue à construção. Se presente, chama `Buffer.isDisposed` (`f@1419`, corpo não aberto); retorno falso salta diretamente para **542**, evitando a construção e o upload deste trecho. |
| 406–424 | Solicita um novo Buffer por `f@1425`, grava-o em **RenderContext.fixedBuffer, campo 20**, e cria um vetor tipado `ArrayBytes_Single`. Construtores e helpers não abertos. |
| 440–455 e 526–535 | As amostras mostram adições de escalares F32 ao vetor. O inventário local registra **32 chamadas a ArrayBytes_Single.push em 442–535**; não foi publicada a sequência de valores, nem aberto o corpo de push. |
| 536–541 | Lê novamente fixedBuffer e chama **Buffer.uploadVector, f@1422**, fornecendo o vetor, inteiros 0 e 4 e argumento opcional nulo. O registrador do vetor só é definido pela criação em 423 no intervalo auditado até 541. |
| 542–553 | Lê **ctx.engine**, **ctx.fixedBuffer** e **engine.mem.quadIndexes**; chama **Engine.renderBuffer, f@2587**, com essas referências e argumentos auxiliares. |
| 554–555 | Após retorno normal de renderBuffer, retorna verdadeiro. Isso não prova que renderBuffer chamou o driver, pois ele próprio tem saídas e guardas. |

É comprovável a **solicitação de preparação/upload e posterior encaminhamento do buffer à engine**, com reutilização condicionada. Não foi provada agregação de múltiplos tiles em um batch, fila assíncrona, flush, quantidade real de draw calls ou custo de GPU. A chamada a renderBuffer aparece neste próprio caminho, sem exigir que uma fila seja presumida pelo nome emitTile.

## 3. beginDraw e beforeDraw: contexto e callbacks

### beginDraw — f@2758

110 operações, todas examinadas. Sua assinatura recebe contexto, Drawable, Texture, Bool e referência opcional.

- **4–11:** se `onBeginDraw` existe, chama a closure com o Drawable. Retorno falso encerra beginDraw com false; ausência da closure ou retorno verdadeiro permitem continuar. Destino e efeitos da closure não investigados.
- **16–104:** compara/prepara listas e estado de shaders, com chamadas virtuais de atualização e chamada direta a `initShaders`; também há caminho de erro. Foram observados apenas os encaminhamentos/guardas deste método, **sem entrar nos corpos dos shaders, compilador ou initShaders**.
- **105:** grava o argumento de textura em **RenderContext.texture, campo 15**.
- **106–109:** registra stride e **currentObj, campo 24**, com o Drawable recebido, e retorna true.

O registrador do argumento Texture não possui redefinições explícitas no corpo. A ligação local **Tile.innerTex → argumento de beginDraw → ctx.texture** está demonstrada sob as condições anteriores e retorno normal. Não é garantia contra efeitos indiretos nem prova de textura efetivamente amostrada na GPU.

### beforeDraw — f@2755

104 operações declaradas; examinadas **0–31 e 78–103**, 58 posições.

| Posições | Evidência |
| --- | --- |
| 0–10 | Usa ctx.texture; quando nula, chama `Texture.fromColor` (`f@1338`) e guarda o resultado. Depois atribui a referência a **baseShader.texture__**. Corpo da fábrica não aberto; não se afirma conteúdo visual observado. |
| 13–27 | Consulta `currentObj.smooth` ou `defaultSmooth` e pede ajuste de filtro à textura. Sem concluir qualidade visual real ou comportamento interno do setter. |
| 78–83 | Fornece buffers, shader compilado e lista corrente a **ShaderManager.fillParams**, `f@2647`; corpo não aberto. |
| 84–87 | Chama **Engine.selectMaterial**, `f@2584`, usando o campo `pass` do contexto. |
| 88–102 | Chama **Engine.uploadShaderBuffers**, `f@2585`, três vezes com o campo `buffers` e seletores inteiros distintos. Implementação e efeitos no dispositivo não examinados. |

A preparação do estado e os pedidos à engine são comprovados. A transformação exata desses campos em dados enviados ao dispositivo depende de métodos não abertos; não se afirma que fillParams ou uploadShaderBuffers tenham sido executados numa sessão.

## 4. uploadVector: fronteira do buffer gerenciado

`f@1422`, **h3d.Buffer.uploadVector**, 51 operações, todas examinadas.

- **0–15:** resolve um deslocamento opcional e percorre a cadeia `Buffer.next` quando necessário.
- **16–29:** condiciona o processamento à quantidade restante e à existência de um segmento; há caminho de erro para segmento ausente.
- **30–36:** obtém **Buffer.buffer**, tipado `h3d.impl.ManagedBuffer`, e chama **ManagedBuffer.uploadVertexBuffer, f@1294**, com posição ajustada, quantidade, o vetor recebido e uma referência de deslocamento.
- **37–49:** ajusta deslocamento/quantidade e avança pela cadeia; não descrita uma política completa de alocação.
- O vetor de entrada não tem redefinições explícitas em 0–50.

**Demonstrada entrega dos argumentos à API do buffer gerenciado.** `f@1294` tem 11 operações por metadados, mas seu corpo não foi aberto, pois os seis corpos já foram destinados à cadeia principal. Nada prova aqui transferência concluída para memória de GPU, sincronização do dispositivo ou sucesso real de upload.

## 5. renderBuffer: chamada virtual à interface do driver

`f@2587`, **h3d.Engine.renderBuffer**, 78 operações, todas examinadas. Recebe Engine, Buffer, Indexes, inteiro e duas referências opcionais.

| Posições | Evidência localizada |
| --- | --- |
| 8–11 | Chama `Indexes.isDisposed` (`f@1289`, corpo não aberto); retorno verdadeiro termina o método antes de qualquer chamada ao driver neste corpo. |
| 16–54 | Calcula intervalos usando campos do Buffer e argumentos; pode percorrer `next`, esgotar o intervalo ou retornar. Não presume que todo pedido gere uma chamada de desenho. |
| 55–58 | Requer quantidade positiva e retorno verdadeiro de **Engine.selectBuffer, f@2586**. Corpo de selectBuffer não aberto; sua decisão interna permanece desconhecida. |
| 59–65 | Lê **Engine.driver, campo 0, tipo h3d.impl.Driver (202)**; lê **Indexes.ibuf, campo 1**, contrato `Virtual[bits, count, res]`; encaminha esse buffer de índices e valores de intervalo ao **slot virtual 13**, identificado pelo protótipo como **Driver.draw, f@1315**. |
| 66–71 | Após retorno normal da chamada virtual, atualiza campos **drawTriangles** e **drawCalls** da engine. São escritas locais de contadores, não medidas observadas da GPU nem do monitor. |
| 72–77 | Avança pela cadeia de buffers ou termina. |

O registrador do argumento Indexes não tem redefinições explícitas em 0–77. O argumento Buffer, por outro lado, é reatribuído durante a travessia: **não afirmar que todos os segmentos são o mesmo objeto**. O encaminhamento de `ctx.fixedBuffer` é a entrada desse processamento.

A resolução de `2587:65` identifica uma **chamada virtual** no receptor declarado Driver. **Não comprova qual implementação concreta ocupa o slot em runtime.** O corpo do protótipo `f@1315` não foi aberto; sua contagem de operações não foi usada para presumir ausência de efeito. Nenhum driver concreto, API gráfica, shader ou mecanismo de apresentação foi investigado.

## 6. Diagrama autoral

Setas sólidas: chamadas/encaminhamentos locais comprovados, ainda sujeitos às guardas indicadas. Pontilhadas: decisões de callback, destino dinâmico ou efeitos que não foram resolvidos/observados.

```mermaid
flowchart TD
  HS["HSprite.draw 1923:136<br/>prova anterior, corpo não reaberto"] --> EM["Drawable.emitTile f1408<br/>tile original ou substituto se nulo"]
  EM -->|"1408:12"| DT["RenderContext.drawTile f2757<br/>guardas de limites; dados do tile e Drawable"]
  DT -->|"Tile.innerTex, contexto e objeto"| BD["beginDraw f2758"]
  BD -. "callback pode vetar; efeitos desconhecidos" .-> CB["onBeginDraw"]
  BD -->|"retorno normal verdadeiro"| ST["ctx.texture / currentObj<br/>estado de transformação e UV"]
  ST --> BF["beforeDraw f2755"]
  BF --> SH["Pedidos fillParams, selectMaterial,<br/>uploadShaderBuffers; corpos não abertos"]
  DT -->|"buffer ausente ou isDisposed verdadeiro"| NEW["Construção e gravação de fixedBuffer<br/>vetor F32 para upload"]
  NEW --> UP["Buffer.uploadVector f1422"]
  UP -->|"1422:36"| MB["Pedido ManagedBuffer.uploadVertexBuffer f1294"]
  MB -. "implementação não examinada" .-> MU["Transferência efetiva ao dispositivo desconhecida"]
  DT -->|"buffer reutilizado ou preparação retorna"| EN["Engine.renderBuffer f2587<br/>buffer + quadIndexes + intervalo"]
  EN --> GU["Índices válidos, intervalo positivo,<br/>selectBuffer retorna verdadeiro"]
  GU --> VI["Chamada virtual 2587:65<br/>Driver.draw, slot 13"]
  VI -. "implementação concreta não resolvida" .-> DR["Driver / comando GPU: não comprovado"]
  DR -. "execução e apresentação não observadas" .-> PX["Rasterização, apresentação e pixels: desconhecidos"]
```

O grafo não é um trace runtime. As duas ramificações de preparação/reutilização mostram condições locais; callbacks e chamadas não abertas podem alterar o estado. As lacunas da 14 sobre a identidade de uma instância de animação concreta e ativação do fallback continuam preservadas.

## 7. Cobertura, candidatos e limites

| Corpo inédito | Operações declaradas | Posições exibidas, inclusivas | Contagem |
| --- | ---: | --- | ---: |
| `1408 Drawable.emitTile` | 16 | 0–15 | 16 |
| `2757 RenderContext.drawTile` | 556 | 0–15, 64–79, 130–145, 270–317, 327–429, 440–455, 526–555 | 245 |
| `2758 RenderContext.beginDraw` | 110 | 0–109 | 110 |
| `2755 RenderContext.beforeDraw` | 104 | 0–31, 78–103 | 58 |
| `1422 Buffer.uploadVector` | 51 | 0–50 | 51 |
| `2587 Engine.renderBuffer` | 78 | 0–77 | 78 |

**Seis corpos inéditos, 558 posições exibidas**, mais metadados, inventário de desvios e auditorias locais de definições. Uma desserialização; nenhuma segunda necessária. Corpos anteriores não reabertos, incluindo HSprite.draw, f@1210 e f@1178.

Candidatos relevantes vistos **somente por referências/metadados**, sem interpretação de seus corpos:

| Candidato | Relação observada / motivo de não abrir |
| --- | --- |
| `1359 Tile constructor`; `1425 Buffer constructor` | Pedidos de criação em 1408:9 e 2757:420; prioridade foi encaminhamento, não política de construção/alocação. |
| `1419 Buffer.isDisposed`; `1289 Indexes.isDisposed` | Retornos usados como guardas; detalhes internos não necessários para provar o pedido condicionado. |
| `1294 ManagedBuffer.uploadVertexBuffer` | Destino direto em 1422:36; fronteira de upload declarada, orçamento de corpos encerrado. |
| `2586 Engine.selectBuffer` | Guarda direta em 2587:57; decisão concreta não estudada. |
| `1315 Driver.draw` | Protótipo do slot 13 em 2587:65; não entrar em implementação de driver. |
| `2747 initShaders`, `1430/2759 updateConstants`, `2647 fillParams` | Apenas chamadas de preparação; shaders/compilador fora do recorte. |
| `2584 selectMaterial`; `2585 uploadShaderBuffers` | Pedidos diretos de beforeDraw; efeitos internos não demonstrados. |
| `1338 Texture.fromColor`, setters de textura/material e helpers de arrays | Referências auxiliares; sem extrair conteúdo ou seguir implementações não necessárias. |

**CONFIRMADO:** entrega local de objeto/tile/contexto; condições de veto; preparação de estado visual; caminho de criação/upload e caminho de reutilização; pedido a buffer gerenciado; pedido à engine; chamada virtual à interface Driver.draw e contadores posteriores.

**INCONCLUSIVO:** instância concreta e overrides; efeitos de callbacks; equivalência de estado entre chamadas com mutações indiretas; todo o cálculo de filtros/recorte; implementação de construtores/guardas/helpers; bytes efetivamente transferidos; fila/batch global; API gráfica ou driver concreto; execução da GPU; pixels; FPS, latência, timings de ataques ou custos de renderização reais.

O resultado avança além do nome emitTile, mas **não transforma uma chamada estática em prova de execução**. Nenhuma recomendação de implementação ou alteração de gameplay foi executada.

## 8. Integridade, recursos e entrega

| Item | Resultado |
| --- | --- |
| EXE autorizado | 18.080.256 bytes |
| SHA256 antes **e depois** | `3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025` |
| Recurso somente em RAM | offset 388.880; 17.686.448 bytes |
| SHA256 recurso | `09a74c75bb083aead0b12c18ecd16eb39fc18412db7e6bde84b3b3fcea644fdc` |
| SHA256 wheel CrashLink | `d6e0f73e9706c7a15faa9a88d6352e5ae61f047089b0cb523e6fc788503b8290` |
| Parsing | 29,813 s; uma desserialização |
| Sessão do leitor / CPU no registro final | 150,250 s / 31,031 s |
| Pico working set observado até fechamento | 1.725.366.272 bytes, aproximadamente 1,61 GiB |
| Saída | Código 0; SHA256 após igual ao inicial |

Horários de **21/10/2026, America/Sao_Paulo (UTC−03)**: início da missão **17:58:16**; leitor **17:58:50**; análise encerrada **18:01:21**. Documentação e publicação em seguida, sob o teto de **19:13:16** (75 minutos). Memória acompanhada por amostragem, sem ultrapassagem observada de 2 GiB; não é limite rígido do SO. Créditos/tokens não medidos.

Nenhum novo temporário de análise em disco; nenhuma tentativa de limpeza, zero bytes liberados. Temporários anteriores bloqueados, ferramentas e seis atlas antigos não rastreados preservados. Jogo, original Steam, cliente/servidor, gameplay, assets, saves, interiores, pasta `sprites de textura`, PR #6/#7, outras lanes e relatórios anteriores intactos.

Entrega exclusivamente em **cinco documentos**: relatório com diagrama, PROJECT_STATE, roteiro, task Codex IDLE e prompt integral arquivado. Validação local passou: diff sem erros, **41 links locais pertinentes existentes**, prompt integral preservado, histórico anterior intacto e escopo documental exato. Commit/push e conferência dos cinco blobs remotos no fechamento. Build e testes de gameplay não se aplicam à alteração documental.

**Missão arquivada; lane Codex IDLE. Não iniciar HashLink 16 automaticamente.**
