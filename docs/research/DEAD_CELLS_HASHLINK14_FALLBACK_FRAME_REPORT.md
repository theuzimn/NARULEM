# HashLink 14 — seleção do fallback e solicitação de quadro

**21/10/2026 — CONCLUÍDA, somente análise estática e documentação.** Base: `main`, `f4af426a2b0aeea3a222074051d9672816aaa253`. Um agente, uma desserialização e **seis corpos inéditos**. Nenhum corpo anterior reaberto, jogo não executado e SHA256 da cópia preservado.

## Resultado

O fallback de `HSprite.sync` é escolhido quando o teste identificado como `std.math_isnan`, aplicado a `SpriteLib.TMOD`, retorna verdadeiro. Nesse ramo, o avanço encaminhado é o produto de `RenderContext.elapsedTime` e `Timer.wantedFPS`; no outro ramo é uma nova leitura de `TMOD`. Guardas anteriores e `AnimManager.needUpdates` ainda controlam se haverá chamada a `AnimManager._update`. Esse predicado foi consolidado da [06R](DEAD_CELLS_HASHLINK06R_REPORT.md), sem repetir seu corpo.

**Não demonstrada chamada resolvida `f@1210 → f@1178`.** A nova indexação encontra chamadas dos dois métodos ao **mesmo contrato estrutural virtual `setFrame(I32)`**, não uma chamada de um para o outro. O resultado negativo vale para o filtro descrito abaixo, não para toda possibilidade de execução indireta.

Há avanços novos na ponta visual: `HSprite.get_anim` pode construir um gerenciador ligado à visão virtual do próprio sprite; `HSprite.setFrame` grava o índice recebido e procura seus dados de quadro; `HSprite.draw` usa os dados do quadro para configurar o tile e solicita `Drawable.emitTile`. **O elo entre o receptor virtual usado por uma instância de animação concreta e esse HSprite permanece condicionado.** Tampouco foram provados execução concreta do fallback, comando efetivamente enviado à GPU, renderização ou pixels exibidos.

## Método, autorização e preservação

AGENTS, task atual e prompt detalhado conferidos. Contexto, decisões, estado, concorrência e relatórios 06R/12/13 já lidos nesta continuidade foram reaproveitados após conferir que a sincronização só trouxe a task e o prompt 14. Consultados ainda os registros 04/05 e o inventário pertinente da 07. Sol **IDLE**; inventários disponíveis mostraram somente este chat NARULEM ativo e o agente raiz em execução. Isso não monitora executores externos não registrados.

Usada somente a cópia autorizada de `deadcells.exe`. A declaração de origem Steam e a correspondência original/cópia já haviam resolvido o bloqueio operacional de procedência. Original Steam e EXE GL não foram acessados nesta missão; não há nova autenticação online de licença ou comprovação do rótulo comercial “35.8”.

Reutilizados **CrashLink 0.0.9 / Python 3.12.14**, sem instalação, alteração das ferramentas ou repetição da REA 01. Wheel reconferido e **69 arquivos instalados iguais byte a byte ao wheel**. Leitor fornecido em RAM com `-I -B`, alvo aberto por `rb`; audit hook recusa escritas/mutações, rede e subprocessos. São restrições do processo, **não sandbox do sistema operacional**. Nenhum jogo, VM ou DLL executado; nenhum patch, bypass, extração de assets, arquivo HLB, dump ou pseudocódigo proprietário publicado.

Uma desserialização HLB v5, `search_magic=False`, `init_globals=False`, consumo exato do recurso: **37.529 funções, 477 nativos, 25.210 tipos**. Indexações percorrem apenas referências solicitadas e não interpretam todos os corpos. Corpos antigos ficaram bloqueados para novas janelas. Descrições e diagrama abaixo são autorais.

## 1. Condições de seleção e de encaminhamento

Índices são posições no bytecode, a partir de zero, não endereços nativos, quadros exibidos ou unidades de tempo.

| Etapa | Evidência já registrada | Condição e limite |
| --- | --- | --- |
| Chegar ao sprite | HashLink 13: cena/contexto 2D → `Scene.render/sync` → `Object.sync` → slot virtual 10 dos filhos; HSprite associa esse slot a `f@1924`. | Requer instância alcançada, guardas da travessia e despacho apropriado. Mesma classe base não prova identidade entre contextos 2D e 3D. |
| Entrar em `HSprite.sync` | 06R, `1924:0–4`: guardas de `syncOnlyIfVisible`/`visible` permitem retorno antecipado. | O registro anterior não expõe a expressão booleana completa; não foi reaberto o corpo para inventar ou reformular esse detalhe. |
| Obter gerenciador | 06R, `1924:5–8`: sincroniza a base, verifica `_animManager`, usa getter. | Sem gerenciador, o caminho de atualização estudado não prossegue. Efeitos da travessia/callbacks podem preceder a escolha de tempo. |
| Escolher a fonte | 06R, `1924:9–20`: testa `TMOD` por `std.math_isnan`. | Teste falso: lê `TMOD` novamente. Teste verdadeiro: multiplica `ctx.elapsedTime` por `wantedFPS`. Não existe prova de que uma das alternativas seja sempre escolhida em jogo. |
| Efetivamente atualizar | 06R, `1924:21–24`: lê `needUpdates`; falso evita a chamada; verdadeiro passa o F64 a `f@1210`. | Escolher/calcular o fallback não basta para executar o avanço. |
| Avançar a instância | HashLink 05: `1210:23–86,116–123`. | Pausa local, acumulador, cursor, limites e comparação de quadro ainda condicionam a solicitação; não é avanço incondicional a cada sync. |

Identidades preservadas: `TMOD` é F64, campo 5 do tipo estático 586 / global 94; `wantedFPS` é campo 5 do tipo 1152 / global 573; `elapsedTime` é campo 2 herdado pelo contexto 2D, tipo 277. O contador de sincronização da engine, o cursor da sequência, `HSprite.frame` e pixels do monitor são coisas distintas.

Para afirmar fallback **em uma sessão concreta**, faltariam ao menos a instância e o despacho realmente alcançados, resultado das guardas, existência do gerenciador, valor de `TMOD` no teste, valores de `elapsedTime`/`wantedFPS`, `needUpdates` e condições da instância de animação. Nada disso foi observado em execução. Não se deduz unidade, FPS real ou resultado finito do nome de um campo.

### Escritores próximos que ajudam a interpretar o predicado

Filtro exato de escritas de `TMOD`: **seis locais em seis fontes**, zero erros reportados, sem truncamento.

| Fonte e posição | O que foi efetivamente visto nesta missão |
| --- | --- |
| `pr.Game.pause`, `670:3` | Corpo novo inteiro, 5 operações: chama `Process.pause` (`f@610`, corpo não aberto) e grava a constante **0.0** em TMOD. Zero não é NaN. Se persistir até o teste, seleciona o ramo TMOD; não prova pausa de todas as animações nem descreve efeitos da chamada anterior. |
| `pr.Game.postUpdate`, `687:3` | Somente inventário; prova anterior da 07 encaminha o `tmod` da instância. Corpo não reaberto. |
| `TitleScreen.postUpdate`, `6497:3` | Somente referência de escrita; origem/valor não examinados. |
| Construtor de `EndScoreMode`, `13924:5` | Somente referência de escrita; origem/valor não examinados. |
| `ui.Loading.sync`, `5667:12` | Corpo novo inteiro, 15 operações: no caminho com `allocated` verdadeiro e `loadingFlow.visible` verdadeiro, após verificação de nulidade, grava **Timer.dt × Timer.wantedFPS**; depois chama `Object.sync` no índice 13 com o contexto recebido. Quando uma das guardas booleanas falha, pula a escrita e chega à sincronização base. Não há restauração de TMOD neste corpo. |
| `f@37994:49586` | Somente inventário; nenhuma janela de inicialização aberta/ampliada. |

O produto escrito por Loading depende de valores não observados; **não foi demonstrado que sempre seja finito ou não-NaN**. A presença de um contexto de render não força o fallback. Nenhuma origem concreta de NaN foi comprovada nesta missão; não se atribui esse valor à pausa ou à inicialização por suposição. Ordem global entre escritores e ocorrência real continuam abertas.

Filtro de `needUpdates` (tipo 186): sete escritas em sete fontes — `9023:282`, `1216:9`, `1180:6`, `1181:63`, `1182:50`, `1183:94`, `1210:612`. Somente o construtor `f@1216` foi interpretado aqui e grava **false**. As demais são metadados; nomes de métodos não autorizam concluir seus valores. Criar o gerenciador não prova atualização habilitada.

## 2. Prioridade: relação entre f@1210 e f@1178

A indexação procurou referências diretas, virtuais com protótipo resolvido e closures nominais a `f@1178` nas 37.529 funções. Retornou **10 locais diretos em sete fontes**, zero virtuais resolvidos, zero closures, zero erros reportados e sem truncamento:

| Fonte | Índices da referência direta | Inspeção de corpo |
| --- | --- | --- |
| `f@26427`, sem nome resolvido | 16 | Não aberto |
| `f@26428`, sem nome resolvido | 4 | Não aberto |
| `f@26462`, sem nome resolvido | 6 | Não aberto |
| `f@26938`, `LightningWallChallenge.onCooldownEnd` | 256 | Não aberto |
| `f@30355`, `DeathSickle.initGfx` | 53 | Não aberto |
| `f@22207`, `MedusaHead.onExecute` | 63 | Não aberto |
| `f@35945`, `WiggleWhip.updateChainHitPos` | 903, 924, 946, 962 | Não aberto |

**`f@1210` não aparece nesse resultado.** Esses candidatos não foram seguidos: armas/inimigos e seus comportamentos estão fora da pergunta. O filtro não cobre exaustivamente aliases, reflexão, mutações nativas, resolução dinâmica ou chamadas de closures por valores.

A indexação de saídas dos dois métodos encontrou:

- `f@1210`: contrato estrutural virtual **tipo 187, campo/método 2, `setFrame(I32) → Void`**, nos índices **122, 216, 391, 534 e 598**. Somente o caminho até 122 tem interpretação anterior na HashLink 05; os demais são metadados, sem presumir condições equivalentes.
- `f@1178`: o mesmo contrato no índice **86**, conforme a prova anterior da HashLink 04.
- O filtro desse contrato retorna **13 locais em nove fontes**, sem truncamento/erros: `8793:359`, `1177:105`, `1178:86`, `1181:190`, `1182:177`, `1183:91`, `1189:116`, `1197:21` e os cinco locais de 1210.

**Campo virtual 2 não é o índice global 1178 nem um slot equivalente da tabela nominal de HSprite.** `f@1178` é `AnimManager.setFrame`; o método concreto nominal `HSprite.setFrame` tem índice **1916**. A conclusão correta é convergência em um contrato de sprite, com despachos condicionados, sem prova de cadeia serial `1210 → 1178` ou de inlining.

## 3. Novos elos do contrato ao sprite

### Construção e identidade local

`HSprite.get_anim` (`f@1913`, 17 operações, todas vistas) retorna o gerenciador existente ou o cria. No caminho de criação, **3–6** consultam o cache virtual: se ausente, produzem e armazenam uma visão **tipo 187 do próprio HSprite**; se presente, reutilizam a referência, sem provar sua origem global. **7** chama o construtor `f@1216` com essa visão; **8** armazena o gerenciador. Há callback opcional `onAnimManAlloc` em **9–14**, sem análise de seus possíveis efeitos. Como `sync` já verifica a existência do gerenciador antes do getter, esse ramo de construção não demonstra alocação dentro do caminho de sync estudado.

`AnimManager` construtor (`f@1216`, 29 operações, todas vistas) grava **false em needUpdates no índice 9**, **1 em genSpeed no índice 11** e **o argumento virtual recebido em spr no índice 27**. Logo, está provada a ligação local entre HSprite, sua visão virtual e o gerenciador criado, não apenas compatibilidade de nomes.

**Limite de identidade:** `AnimManager.spr` e `AnimInstance.spr` têm ambos tipo 187, mas são campos de objetos distintos. O filtro do escritor de `AnimInstance.spr` encontrou somente `1215:38` para esse receptor exato. Esse construtor antigo não foi reaberto; seu registro anterior não foi usado como prova de igualdade entre os dois campos. Assim, a solicitação da instância estudada em 05 não foi ligada por análise de aliases a uma instância concreta de HSprite nesta missão. Callbacks, outros implementadores do contrato e mutações intermediárias permanecem limites.

### Escrita lógica e busca dos dados do quadro

`HSprite.setFrame` (`f@1916`, 89 operações, todas vistas):

| Posições | Observação autoral |
| --- | --- |
| 0–1 | Lê o quadro anterior e grava imediatamente o argumento I32 em **HSprite.frame, campo 30**. |
| 2–7 | Guardas de `destroyed`, biblioteca nula ou grupo nulo podem conduzir ao retorno. **A escrita lógica já ocorreu antes delas.** |
| 9–34 | Procura grupo na biblioteca, consulta sua coleção de quadros e os limites do índice; no caminho válido obtém `FrameData`, gravado em **campo 31**. Não foram extraídos dados ou sequências de assets. |
| 35–49 | Quando os dados obtidos são nulos, há caminho de erro. Texto proprietário não transcrito. |
| 50–77 | Com mudança de página, consulta a página da biblioteca e sua textura, chama `h2d.Tile.setTexture` (`f@1239`) no índice 73 e atualiza `lastPage` em 77. Corpo de setTexture não aberto. |
| 78–87 | Callbacks opcionais `onPageChange` e `onFrameChange`; efeitos não rastreados. |
| 88 | Retorno. |

Filtro exato de escritores de `HSprite.frame`: **um local, 1916:1**, zero erros, sem truncamento. Não é prova universal contra aliases, nativos ou outros tipos estáticos. O resultado demonstra a atribuição local do quadro solicitado quando esse método é o destino. **Não transforma lastFrame, frame ou callback em confirmação de pixels.** Um índice gravado pode coexistir com retorno antecipado ou erro de dados.

### Preparação do tile e fronteira de apresentação

`HSprite.draw` (`f@1923`, 138 operações declaradas) foi examinado em **70 posições**, mais inventário de desvios e definições do parâmetro de contexto:

- **0–7:** se destruído, sem biblioteca, sem grupo ou sem `frameData`, desvia para o caminho de tile existente em **76**. **Não é retorno antecipado**; não confundir essas condições com as guardas do setter.
- **8–19:** no caminho com dados disponíveis, lê `frameData` e `rawTile`; passa `x/y` a `Tile.setPosition` (`f@1244`, índice 14) e `wid/hei` a `Tile.setSize` (`f@1245`, índice 19). Corpos desses métodos não abertos.
- **75–95:** junção/alternativa com dimensões do tile existente e condições de pivô; não reconstruída a política completa de pivô.
- **124–136:** posições de deslocamento são gravadas no tile; em **136** chama diretamente **`h2d.Drawable.emitTile`, f@1408**, fornecendo o próprio objeto, o parâmetro de contexto recebido e `rawTile`.
- Auditoria de definições explícitas do registrador do contexto **0–137**: nenhuma redefinição. Não é análise exaustiva de efeitos por alias.
- O corpo de **emitTile não foi aberto**. Tampouco se rastreou quem despacha `draw` em uma árvore concreta. A ocorrência de `sync` não prova por si só que este `draw` acontecerá.

A fronteira comprovada é uma **chamada estática de solicitação à API de desenho**, não emissão de comando GPU confirmada, execução do renderer ou exibição. Mesmo no caminho sem `frameData`, o corpo contém uma alternativa baseada no tile existente; não se afirma que um quadro inválido sempre deixe de produzir qualquer pedido visual.

## 4. Diagrama causal e fronteiras

Setas sólidas representam chamadas/encaminhamentos locais comprovados nos corpos ou registros citados. Pontilhadas indicam identidade, despacho, ocorrência ou efeito ainda condicionados. Nós de decisão não afirmam valores em execução.

```mermaid
flowchart TD
  SC["Cena 2D: setter → ctx.elapsedTime → render/sync<br/>HashLink 13"] --> OS["Object.sync encaminha contexto ao slot dos filhos"]
  OS -. "filho concreto e despacho/guardas" .-> HS["HSprite.sync f1924<br/>06R: visibilidade e gerenciador"]
  TW["TMOD: Game.postUpdate; pause=0;<br/>Loading: dt × wantedFPS sob guardas"] --> TM["Campo global SpriteLib.TMOD"]
  TM --> NAN{"Teste std.math_isnan"}
  HS --> NAN
  NAN -->|"falso: nova leitura TMOD"| ADV["F64 escolhido"]
  NAN -->|"verdadeiro"| FB["ctx.elapsedTime × wantedFPS"]
  FB --> ADV
  ADV --> NEED{"needUpdates verdadeiro?"}
  NEED -->|"sim: chamada direta 1924:24"| UP["AnimManager._update f1210"]
  UP -->|"05: caminho condicionado"| CUR["acumulador → cursor → quadro lógico"]
  CUR -->|"1210:122"| VF["Contrato virtual 187 / campo 2<br/>setFrame(I32)"]
  MAN["AnimManager.setFrame f1178"] -->|"1178:86; caminho 04"| VF
  GET["HSprite.get_anim f1913"] --> CT["Ctor f1216 guarda visão virtual de HSprite<br/>em AnimManager.spr; needUpdates=false"]
  CT -. "não prova igualdade com AnimInstance.spr" .-> VF
  VF -. "se receptor e binding forem HSprite" .-> SET["HSprite.setFrame f1916"]
  SET --> FR["frame escrito antes das guardas"]
  FR -->|"caminho válido"| FD["frameData; página/textura solicitada ao tile"]
  FD -. "mesmo sprite, dados preservados e draw chamado" .-> DR["HSprite.draw f1923<br/>configura rawTile com dados do quadro"]
  DR -->|"1923:136, contexto encaminhado"| EM["Pedido Drawable.emitTile f1408"]
  EM -. "corpo não examinado" .-> GPU["Comando efetivo ao renderer/GPU: não comprovado"]
  GPU -. "execução não observada" .-> PIX["Renderização e pixels exibidos: não comprovados"]
```

**Não há seta `f@1210 → f@1178`.** O grafo conecta evidências locais e explicita as condições necessárias; não representa uma captura de execução, frequência real ou cadeia ininterrupta de identidades comprovadas.

## 5. Orçamento de corpos e cobertura

| Corpo inédito | Operações declaradas | Janelas exibidas, inclusivas | Finalidade |
| --- | ---: | --- | --- |
| `1913 HSprite.get_anim` | 17 | 0–16 | Binding local do gerenciador |
| `1916 HSprite.setFrame` | 89 | 0–88 | Quadro lógico, dados, página e callbacks |
| `1216 AnimManager constructor` | 29 | 0–28 | Receptor virtual e condição inicial |
| `670 Game.pause` | 5 | 0–4 | Escrita zero em TMOD |
| `5667 Loading.sync` | 15 | 0–14 | Escrita condicionada antes de sync da base |
| `1923 HSprite.draw` | 138 | 0–23, 64–95, 124–137 | Dados do quadro, alternativa e solicitação de desenho |

**Seis corpos inéditos / 225 posições exibidas**, mais metadados e a auditoria de desvios/definições de contexto em draw. Nenhum corpo anterior reaberto ou ampliado. Draw foi a sexta seleção por esclarecer a fronteira de solicitação visual; seu corpo completo não foi transcrito/interpretado. Os demais candidatos listados ficaram em metadados. Filtros exatos não são análise completa do jogo.

## 6. Conclusões e lacunas

**CONFIRMADO:** predicado local do fallback consolidado; pausa escreve zero; Loading pode fornecer TMOD antes da travessia; criação do gerenciador preserva visão virtual do HSprite e inicia needUpdates falso; ambos os métodos de AnimManager solicitam o mesmo contrato virtual; HSprite grava o índice e consulta seus dados; draw tem pedido direto de emitTile com o contexto recebido.

**INCONCLUSIVO:** seleção real do fallback; escritor/ocorrência concreta de NaN; valores/unidades/FPS; política total de pausa; todos os caminhos de _update; igualdade entre receptores da instância e do gerenciador; destino dinâmico concreto de cada solicitação; efeitos de callbacks; ordem global entre escritores; draw efetivamente chamado; implementação de emitTile, comando GPU, renderização e pixels; ponte 3D até HSprite; timing/resultado de ataques específicos.

A ausência de referência resolvida `1210 → 1178` não é prova de impossibilidade por todos os caminhos. A convergência no contrato virtual resolve a ambiguidade de nomenclatura sem fabricar essa ligação. Os resultados não requerem copiar código ou conteúdo e não alteram NARULEM. Nenhuma nova pesquisa é iniciada.

## 7. Integridade, tempo e encerramento

| Item | Valor verificado |
| --- | --- |
| Cópia EXE, tamanho | 18.080.256 bytes |
| SHA256 EXE antes **e depois** | `3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025` |
| Recurso somente em RAM | offset 388.880; 17.686.448 bytes |
| SHA256 recurso | `09a74c75bb083aead0b12c18ecd16eb39fc18412db7e6bde84b3b3fcea644fdc` |
| SHA256 wheel CrashLink | `d6e0f73e9706c7a15faa9a88d6352e5ae61f047089b0cb523e6fc788503b8290` |
| Parsing | 26,469 s; uma desserialização |
| Sessão Python do alvo | 318,938 s; CPU 39,766 s |
| Pico working set observado | 1.706.057.728 bytes, aproximadamente 1,59 GiB |
| Fechamento | Leitor encerrado com código 0; hash após igual ao inicial |

Horários de **21/10/2026, America/Sao_Paulo (UTC−03)**: missão iniciada **17:08:30**, leitor iniciado **17:09:57**, análise encerrada **17:15:16**. Documentação e publicação em seguida sob o teto de **18:23:30** (75 minutos). Limite de memória acompanhado por amostragem, sem ultrapassagem observada de 2 GiB; não imposto pelo SO. Créditos/tokens não medidos.

Nenhum novo temporário de análise em disco; nenhuma limpeza tentada, zero bytes liberados. Ambiente e temporários antes bloqueados preservados, assim como os seis atlas antigos não rastreados. Nenhuma alteração em executável, ferramentas, gameplay, código, assets, saves, interiores, `sprites de textura`, PR #6/#7 ou outras lanes.

Entrega limitada a **cinco documentos**: este relatório com diagrama, resumo em PROJECT_STATE, roteiro da pesquisa, task Codex IDLE e prompt integral arquivado. Validação local passou: diff sem erros, 38 links locais pertinentes existentes, prompt integral preservado, histórico anterior intacto e escopo documental exato. Hashes Git dos cinco documentos e HEAD remoto são conferidos no fechamento do commit/push. Build e testes de gameplay não se aplicam a esta mudança documental.

**Missão arquivada; lane Codex IDLE. Não iniciar HashLink 15 automaticamente.**
