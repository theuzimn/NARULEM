# HashLink 13 — ponte entre tempo da cena, contexto e sincronização do sprite

**21/10/2026 — CONCLUÍDA.** Base sincronizada: `main`, `086dfe4a1d4892e9ee91506b8017e834e6193c34`. Um agente, uma desserialização HLB em RAM e **oito corpos inéditos**, sem reabrir corpos anteriores. Somente documentação; jogo não executado e executável intacto.

## Resposta e alcance

**Ponte estática 2D demonstrada, sob as condições de despacho e de sincronização:** `h2d.Scene.setElapsedTime` copia seu argumento F64 diretamente para `ctx.elapsedTime`. `Scene.render` lê o mesmo campo `ctx` da cena e o encaminha a `Scene.sync`; esta chama `h2d.Object.sync` com o contexto recebido. A travessia encaminha essa mesma referência ao slot virtual `sync` dos filhos. Os metadados de `HSprite` vinculam esse slot a `HSprite.sync`, cujo consumo de `elapsedTime` no fallback foi demonstrado na HashLink 06R.

Não é apenas semelhança de nomes: estão identificados **campos, tipos, argumentos e encaminhamentos locais**. Entretanto, a cadeia depende de o filho alcançado despachar para `HSprite.sync`, passar pelas guardas e selecionar o ramo alternativo. **Ativação desse caminho em uma sessão concreta: INCONCLUSIVA**, porque não houve execução nem observação de objetos reais.

O setter 3D também foi comprovado, mas escreve no contexto da **própria cena 3D**. O corpo de `Boot.render` examinado solicita apenas o render 2D. **Não demonstrada uma ponte do contexto 3D até `HSprite.sync`**; compartilhar uma classe base não significa compartilhar uma instância.

## Método e preservação

Autorização direta para HashLink 13. AGENTS, task atual e prompt detalhado lidos. Contexto/estado/decisões/sincronização e relatórios 06R/12 já consultados nesta continuidade foram conferidos como inalterados na sincronização; o avanço da `main` trouxe somente a task e seu prompt. Sol **IDLE**; inventários disponíveis mostraram somente este chat NARULEM ativo e `/root` executando, sem subagentes. Isso não monitora executores externos não registrados.

Procedência Steam e identidade original/cópia haviam sido verificadas após declaração do usuário. Nesta missão foi acessada **somente a cópia autorizada**, com SHA256 reconferido antes/depois. Original Steam e executável GL não acessados. Não se afirma autenticação online da licença ou comprovação do rótulo comercial “35.8”.

Reutilizados **CrashLink 0.0.9 / Python 3.12.14**, sem instalação ou repetição da REA 01. Wheel SHA256 `d6e0f73e9706c7a15faa9a88d6352e5ae61f047089b0cb523e6fc788503b8290` reconferido; **69 arquivos do pacote iguais ao wheel**. Consulta passada em memória com `-I -B`, alvo aberto em `rb` e audit hook recusando escrita/mutação, rede e subprocessos. Restrição do processo, não sandbox do sistema operacional.

Uma desserialização HLB v5 com `search_magic=False`, `init_globals=False` e consumo exato do recurso. Mesmo parse mantido em RAM até o fechamento. Corpos previamente estudados bloqueados para abertura; somente seus metadados e evidências documentadas foram reutilizados. Não executados jogo/VM/DLLs, não alteradas ferramentas, não extraídos assets e não persistidos scripts novos, bytecode, dumps ou pseudocódigo proprietário. A documentação usa descrições próprias e referências localizadas.

## Identidade dos campos e filtro de referências

Índices abaixo são posições de campos/operações, a partir de zero, **não valores de tempo ou endereços nativos**.

| Tipo | Relação confirmada por metadados |
| --- | --- |
| 275, `h3d.impl.RenderContext` | Declara `time` F64 no campo 1, `elapsedTime` F64 no campo 2 e `frame` I32 no campo 3. |
| 277, `h2d.RenderContext` | Herda diretamente de 275; mantém esses índices. |
| 1237, `h3d.scene.RenderContext` | Também herda de 275; mantém esses índices. |
| 274, `h2d.Scene` | Campo 30 `ctx`, tipo 277. Herda de `h2d.Layers` (128), que herda de `h2d.Object` (125). |
| 1227, `h3d.scene.Scene` | Campo 21 `ctx`, tipo 1237. |
| 185, `libs.heaps.slib.HSprite` | Herda de `h2d.Drawable` (172), por sua vez derivado de `h2d.Object` (125); sobrescreve `sync`, slot 10, com `f@1924`. |

Foram indexadas referências específicas em **37.529 funções**, separando leituras (`Field`/`GetThis`) e escritas (`SetField`/`SetThis`) pelo tipo exato do receptor e índice resolvido. Base e derivados foram consultados separadamente para cobrir o campo herdado. Não foi feita interpretação global dos corpos.

| Receptor de `elapsedTime` | Leituras | Escritas | Fontes distintas |
| --- | --- | --- | --- |
| Tipo 277, contexto 2D | 16 | 1 | 12 |
| Tipo 275, contexto base | 0 | 1 | 1 |
| Tipo 1237, contexto 3D | 2 | 1 | 3 |

**21 referências no total; listas não truncadas e zero erros de resolução reportados.** Os três escritores foram examinados:

| Escritor | Posição | Origem imediata comprovada |
| --- | --- | --- |
| `h2d.Scene.setElapsedTime`, `f@2777` | 2 | Argumento F64 recebido, gravado no `ctx` 2D da cena. |
| `h3d.scene.Scene.setElapsedTime`, `f@6167` | 2 | Argumento F64 recebido, gravado no `ctx` 3D da cena. |
| `h3d.impl.$RenderContext.__constructor__`, `f@2744` | 10 | Recíproco do resultado de `hxd.$System.getDefaultFrameRate`, `f@30680`. |

No construtor base, **7–10** produzem esse valor inicial. O corpo de `getDefaultFrameRate` não foi aberto: **não assumir 60, segundos, nem igualdade com `Timer.wantedFPS`**. Referências diretas ao construtor base foram localizadas em `h2d.$RenderContext.__constructor__` (`2840:7`) e `h3d.scene.$RenderContext.__constructor__` (`6223:0`); esses dois corpos não foram interpretados.

Entre os leitores, os relevantes à ponte são `HSprite.sync` (`1924:17`, prova anterior), `h2d.Scene.render` (`2779:13`, novo), `h3d.scene.Object.syncRec` (`6153:4`) e `h3d.scene.RenderContext.start` (`6191:20`). Os dois últimos ficaram apenas no inventário, pois a continuação prioritária era a entrega do contexto 2D ao HSprite.

Demais leitores 2D indexados, **sem abrir seus corpos**: `SpriteBatch.sync` (`1413:8`), `Console.sync` (`5902:56`), `KeyFrames.sync` (`14437:9`), `TextInput.draw` (`5921:183`), `MetaList.sync` (`14835:56`), `ListEntry.sync` (`14845:3`), `ComboCount.sync` (`5359:20,31,78,95,108`), `Count.sync` (`5368:3`) e `LifeBar.sync` (`5390:122,149`). Nenhuma lógica desses sistemas foi investigada.

Também foram indexadas escritas de `Scene.ctx`: uma por tipo, nos candidatos `h2d.$Scene.__constructor__` (`2835:8`) e `h3d.scene.$Scene.__constructor__` (`6248:42`). Corpos/valores não examinados. Esse inventário não prova ausência universal de substituição do contexto por aliases, nativos ou reflexão.

**Limites do filtro:** não há reconstrução exaustiva de aliases, mutações nativas/reflexivas, outros tipos estáticos ou subtipos não consultados. A identidade entre o contexto escrito por um setter e lido por render pressupõe a mesma instância de cena e ausência de substituição/mutação interveniente; as referências locais foram comprovadas, uma execução concreta não.

## Encaminhamento do valor e do contexto

### 1. Do loop aos setters

Chamadas diretas indexadas, sem truncamento:

| Alvo | Chamadores e posições |
| --- | --- |
| Setter 2D, `2777` | `hxd.App.mainLoop`, `6115:17`; `Boot.forceRender`, `6134:8`. |
| Setter 3D, `6167` | `hxd.App.mainLoop`, `6115:20`. |
| `h2d.Scene.render`, `2779` | `hxd.App.render`, `6111:5`; `Boot.render`, `6130:2`. |

Zero candidatos virtuais/closures adicionais resolvidos para esses três alvos no filtro, sem erros de resolução. Chamadas indiretas e overrides não resolvidos permanecem fora dessa garantia. Os corpos 6115/6134 não foram reabertos: a [HashLink 12](DEAD_CELLS_HASHLINK12_DEEP_REPORT.md) já demonstrou que passam `Timer.dt` e solicitam render depois.

Em **`2777:0–3`** e **`6167:0–3`**, cada setter lê o próprio `ctx`, verifica que não é nulo e copia o argumento F64 para seu campo 2. Não há aritmética, conversão ou redefinição explícita do argumento. Auditoria do registrador de entrada nos dois corpos retornou zero definições. Portanto, **o setter não introduz multiplicador, clamp ou relógio novo**.

Isso distingue `Timer.dt` (valor fornecido pelo loop), `Timer.elapsedTime` (outro campo estudado na 12) e `RenderContext.elapsedTime` (destino no contexto da cena). Os dois campos chamados `elapsedTime` não foram equiparados.

### 2. Da solicitação de render à cena 2D

Em **`h3d.Engine.render`, `f@2607:0–6`**, o retorno de `Engine.begin` pode encerrar o método com falso antes do despacho. Se passa pela guarda, a posição **5** chama o membro 0 do argumento estrutural **`Virtual[render]`**, passando a própria engine; depois solicita `Engine.end`. Os corpos de begin/end e as operações nativas de apresentação não foram abertos.

A HashLink 12 mostrou a conversão do receptor do aplicativo para essa interface ao pedir render. Os metadados de Boot identificam seu método `render`, e **`Boot.render`, `6130:0–3`**, lê `s2d` e chama diretamente `h2d.Scene.render` com a engine recebida. A resolução para Boot depende do objeto concreto fornecido. **Slot 0 da interface estrutural e slot 1 da classe Boot são espaços distintos**; não foram confundidos como o mesmo índice.

O restante de `Engine.render` (**7–48**) consulta a importação `std.sys_time` e atualiza campos da engine `lastTime`/`realFps`. Isso é distinto da escrita do contexto pelos setters, e não demonstrou um produtor novo de `RenderContext.elapsedTime`. O nome `realFps` não é uma medição feita nesta pesquisa; nenhuma frequência, unidade nativa, sincronização com monitor ou exibição de pixels foi confirmada.

### 3. Da cena à travessia

Em **`h2d.Scene.render`, `f@2779`**, o contexto vem do mesmo campo 30 usado pelo setter. As posições **3–15** incrementam `ctx.frame` e acumulam `ctx.elapsedTime` em `ctx.time`. As posições **20–21** passam o contexto da cena diretamente a **`Scene.sync`, `f@2780`**.

`Scene.sync` faz chamadas de preparação e, em **4**, encaminha seu argumento de contexto sem redefinição explícita a **`h2d.Object.sync`, `f@1387`**. Os efeitos internos de preparação (`onAdd`, `checkResize`) não foram abertos; preservação absoluta contra efeitos indiretos não é garantida por uma auditoria de registradores.

Em `Scene.render`, o teste de lista de filhos vazia está em **22–27**, **depois** da atualização dos contadores e de `Scene.sync`. Quando esse teste retorna, não são alcançadas as solicitações `ctx.begin` / `drawScene` / `end` em **30/33/36**. Assim, avanço dos contadores do contexto e pedido de sincronização não são prova de desenho efetivo.

### 4. Da travessia ao slot de HSprite

Em **`Object.sync`, `1387:5–7`**, o objeto registra o contador `ctx.frame` em `h2d.Object.lastFrame`. Durante a travessia, **26–29** comparam o `lastFrame` do filho ao contador do contexto: igualdade evita aquela chamada de sincronização. Em **33**, o filho é receptor de uma chamada virtual ao slot **10**, recebendo **o mesmo registrador de contexto de entrada**. A auditoria de 0–53 encontrou zero redefinições explícitas desse argumento.

O tipo estático do filho é `h2d.Object`; seu slot 10 resolve para o método base. Os metadados de `HSprite` sobrescrevem esse slot com **`f@1924`**. Logo, **se o filho concreto usa essa implementação e passa pela guarda**, a chamada encaminha o contexto a `HSprite.sync`. A mesma regra permite a propagação pelos objetos intermediários que preservam o contrato; não foi demonstrado o comportamento de todos os overrides intermediários.

Uma busca por chamadas que resolvem nominalmente para `f@1924` retornou **zero diretas, zero virtuais resolvidas pelo tipo estático e zero closures**. Isso **não significa que HSprite.sync não seja chamado**: o ponto 1387:33 é tipado como base e o override só é determinado pelo receptor concreto. A evidência é o contrato de despacho mais os metadados, não uma chamada direta com índice 1924.

`ctx.frame` e `h2d.Object.lastFrame` são contadores/guardas dessa sincronização. Não equivalem ao índice do quadro de animação nem a `AnimInstance.lastFrame` estudado anteriormente. Uma nova invocação de `Scene.render` incrementa o contador lógico; isso não mede um quadro físico do monitor.

### 5. Consumo no fallback — prova anterior preservada

A [HashLink 06R](DEAD_CELLS_HASHLINK06R_REPORT.md) comprovou, sem reabertura nesta missão, que `HSprite.sync` recebe um **`h2d.RenderContext`** e pode usar seu campo 2 `elapsedTime`, multiplicado por `Timer.wantedFPS`, quando o teste local de `SpriteLib.TMOD` indica NaN. Há guardas de visibilidade/existência do gerenciador e de `needUpdates`. No outro ramo, o valor vem de `SpriteLib.TMOD`.

Esta missão fecha a **ponte estrutural 2D** que faltava entre setter e argumento de sincronização. Não comprova que `TMOD` seja NaN numa cena específica, que todos os sprites usem o fallback, nem que cada render avance uma animação. As origens e fatores do ramo `TMOD` permanecem os documentados anteriormente, sem nova análise de combate/processos.

## Diagrama causal autoral

Linhas sólidas: dependências locais comprovadas ou provas anteriores identificadas. Linha pontilhada: despacho condicionado ao objeto/ramo em execução, cuja ocorrência concreta permanece **INCONCLUSIVA**.

```mermaid
flowchart TD
    DT["Timer.dt — origem estudada na HashLink 12"] --> LOOP["App.mainLoop / forceRender: setters e solicitação de render"]
    LOOP --> S2["Setter 2D: argumento → Scene.ctx.elapsedTime"]
    LOOP --> S3["Setter 3D no mainLoop → contexto 3D separado"]
    LOOP --> ENG["Engine.render: guarda begin; interface render"]
    ENG -. "receptor Boot" .-> BOOT["Boot.render → h2d.Scene.render"]
    S2 --> CTX["Contexto 2D da mesma cena"]
    BOOT --> CTX
    CTX --> SC["Scene.sync → Object.sync; mesmo argumento de contexto"]
    SC --> CHILD["Filho: guarda lastFrame; slot virtual sync"]
    CHILD -. "dispatch para HSprite e guardas satisfeitas" .-> HS["HSprite.sync — prova 06R"]
    HS --> SELECT["Seleção local conforme SpriteLib.TMOD"]
    SELECT -->|"TMOD não NaN"| TM["Valor TMOD"]
    SELECT -->|"TMOD NaN"| FB["Contexto.elapsedTime × wantedFPS"]
    TM --> NEED["needUpdates e demais guardas"]
    FB --> NEED
    NEED --> AM["AnimManager._update → solicitação de quadro — provas 06R/05"]
    S3 --> U["Ponte 3D → HSprite não demonstrada"]
```

Não se demonstra uma execução completa de ponta a ponta, vínculo direto `f@1210 → f@1178`, GPU/pixels ou equivalência entre tempo de update e exibição. [HashLink 05](DEAD_CELLS_HASHLINK05_REPORT.md) descreve o avanço até a solicitação visual, com seus limites.

## Fatos, hipóteses e desconhecidos

| Classificação | Conclusão | Limite |
| --- | --- | --- |
| CONFIRMADO | Setters 2D/3D copiam o argumento para o campo herdado correto, em seus próprios contextos. | Não prova identidade entre instâncias 2D/3D ou unidade temporal. |
| CONFIRMADO | Render 2D passa o contexto à sincronização; a travessia preserva o argumento ao chamar o slot dos filhos. | Chamadas/overrides podem ter efeitos indiretos não estudados. |
| CONFIRMADO, condicional | Slot de HSprite e tipo do argumento permitem ligar o caminho 2D ao consumidor já estudado. | Depende do filho concreto, das guardas e do ramo escolhido. |
| CONFIRMADO | `Boot.render` inspecionado solicita apenas render 2D; Engine pode retornar antes do despacho. | Não é inventário de todos os usos de cenas 3D ou caminhos de render. |
| CONFIRMADO | Construtor base fornece valor inicial por recíproco do retorno de `getDefaultFrameRate`. | Valor/unidade do retorno e execução dos construtores não observados. |
| HIPÓTESE compatível | O fallback fornece avanço visual a sprites quando TMOD está indisponível no teste NaN. | Finalidade inferida; frequência e casos concretos não medidos. |
| INCONCLUSIVO | Este fallback foi usado por um sprite específico numa sessão real. | Não houve execução; conteúdo da árvore, NaN e guardas reais desconhecidos. |
| INCONCLUSIVO | Contexto 3D alimenta HSprite neste caminho. | Encontrado setter 3D, mas o consumidor recebe contexto 2D; nenhuma ponte demonstrada. |
| DESCONHECIDO | FPS/unidade reais, cadência do monitor, frame exibido e efeitos completos de suspensão/pausa. | Nomes de campos, retornos e solicitações não substituem observação de runtime. |

## Corpos e janelas realmente examinados

| Corpo novo | Janelas inclusivas | Motivo |
| --- | --- | --- |
| 2777, setter 2D | 0–3 | Escrita direta e identidade do contexto. |
| 6167, setter 3D | 0–3 | Distinguir os dois contextos. |
| 2779, render 2D | 0–15; 16–31; 32–37 | Leitura/encaminhamento do contexto e ordem local. |
| 2780, Scene.sync | 0–5 | Passagem à travessia. |
| 1387, Object.sync | 0–15; 16–31; 32–47; 48–53 | Guarda e despacho dos filhos. |
| 6130, Boot.render | 0–3 | Ligação do aplicativo ao render 2D. |
| 2607, Engine.render | 0–15; 16–31; 32–47; 48 | Guarda e interface de despacho; distinguir métricas da engine. |
| 2744, construtor base do contexto | 0–14 | Terceiro escritor tipado detectado. |

**Oito corpos inéditos, 174 posições exibidas**, uma desserialização. Auditorias adicionais só de definições nos mesmos corpos: argumento 1 em 2777/6167/2780/1387/2607, sem redefinição explícita. Demais funções nomeadas ficaram em metadados ou evidências anteriores. A investigação continuou além do primeiro escritor até encaminhamento, guardas e despacho; encerrou com a pergunta principal delimitada e o teto de corpos respeitado. Não foi necessária a segunda desserialização.

## Implicações originais possíveis — sem implementação

Para o NARULEM, o ganho é separar critérios verificáveis: valor enviado ao contexto, instante de sincronização, quadro solicitado e frame efetivamente apresentado. Um contador de travessia não deve ser exibido como FPS ou quadro de animação. Testes próprios podem distinguir cena vazia, render recusado, sincronização repetida e animação pausada, sem transportar código, constantes ou regras de Dead Cells. **Nenhuma alteração ao Lab, relógio, gameplay ou assets foi realizada ou autorizada por estas propostas.**

## Integridade, custo e fechamento

Cópia: `deadcells.exe` em `Downloads/Dead.Cells(v35.8+ALL.DLC) By G.A/Dead.Cells.v35.8.ALL.DLC/`, **18.080.256 bytes**. SHA256 antes/depois: **`3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`**, igual. Recurso apenas em RAM: offset **388.880**, **17.686.448 bytes**, SHA256 `09a74c75bb083aead0b12c18ecd16eb39fc18412db7e6bde84b3b3fcea644fdc`.

Horários de **21/10/2026, America/Sao_Paulo (UTC−03)**: início da missão **13:59:35**, processo leitor iniciado **14:01:33**, análise encerrada **14:05:31**. Parsing **25,375 s**, duração do processo **237,766 s**, CPU Python **50,734 s**. Maior pico de working set observado **1.706.024.960 bytes**, aproximadamente **1,59 GiB**, abaixo da parada em 2 GiB observados; não é limite rígido do SO. Processo encerrado normalmente com código 0. Documentação e publicação em seguida, dentro dos 90 minutos. Créditos/tokens não medidos.

Sem novo BLOCKER técnico. Sem temporários novos de análise em disco; nenhuma limpeza tentada, zero bytes removidos. Preservados os temporários protegidos, ferramentas, relatórios anteriores, seis atlas antigos não rastreados, outras lanes, PR #6/#7 sem merge, interiores, `sprites de textura` e todo código/assets/gameplay/saves NARULEM. Build/testes do jogo não executados por ser entrega exclusivamente documental.

Entrega limitada aos cinco documentos: relatório, PROJECT_STATE, roteiro, prompt integral arquivado e task Codex **IDLE**. Diff, links e integridade do prompt conferidos; commit/push e comparação dos cinco blobs locais/remotos no fechamento. **Parar; não iniciar HashLink 14 automaticamente.**
