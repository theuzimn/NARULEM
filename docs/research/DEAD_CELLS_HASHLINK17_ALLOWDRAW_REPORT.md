# HashLink 17 — condição de habilitação de DirectXDriver.allowDraw

Data: 24/10/2026, BRT. **CONCLUÍDA NO RECORTE ESTÁTICO; LIMITAÇÕES EXPLÍCITAS.**
Base documental remota: `3e7d93b6263a600ad869883bf26c5c244eee2ddd`, branch `main`.
Owner: Codex. Um agente, sem subagentes. Não iniciar HashLink 18 automaticamente.

## Resposta à pergunta

**Reset não habilita desenho.** Em `DirectXDriver.reset f@30715:0–1`, uma constante booleana falsa é escrita em `this.allowDraw`. O construtor também escreve falso, conforme a evidência já publicada na HashLink 16.

**A escrita que pode habilitar desenho está em `selectMaterial f@30743:346–353`.** Se esse bloco for alcançado, compara `Pass.culling` (campo 10, tipo enum 242) com o valor carregado do **global 10911**, do mesmo tipo. A comparação diferente grava verdadeiro; a comparação igual grava falso em `this.allowDraw` (campo 27, Bool).

Há uma condição anterior decisiva: **o retorno em 30 preserva o valor anterior de allowDraw** quando quatro comparações de estado/cache coincidem. Portanto, chamar selectMaterial não equivale a recalcular ou habilitar desenho em toda chamada.

O global 10911 foi identificado como operando tipado, **não como um construtor nominal específico do enum**. Seu nome, inicializador e valor concreto em execução não foram demonstrados. Não atribuir a ele nomes como “Both” por expectativa sobre APIs gráficas. A missão determina parar na fronteira de inicialização global fora do recorte.

Combinando com a [HashLink 16](DEAD_CELLS_HASHLINK16_DRIVER_DISPATCH_REPORT.md), um valor verdadeiro permite superar a guarda inicial de `DirectXDriver.draw f@30760:0–2`, **se draw observar esse valor no mesmo receptor**. Isso é uma condição local para alcançar o pedido `directx.draw_indexed`; não prova sequência real de chamadas, aceitação da API, trabalho executado pela GPU ou pixels apresentados.

## Recuperação, sincronização e procedência

- O diretório atual `C:/Users/mathe/Documents/ChatGPT/Narulem` continha apenas `.git`: branch master sem commits, sem remoto e sem arquivos de trabalho. Não havia alterações locais a sobrescrever nesse diretório. Não foi presumida a existência do antigo `outputs/narulem-github` nem dos arquivos do usuário jessi.
- O Git HTTPS do terminal falhou com `fatal: could not read Username for 'https://github.com': terminal prompts disabled`, após informar que a interatividade estava desativada. **O checkout Git completo não foi restaurado/sincronizado pelo terminal.** A leitura da main e a publicação documental foram encaminhadas pela conexão GitHub já autorizada, com base remota explícita e atualização de ref sem force. Não foi criada história local substituta nem clone/ZIP do projeto.
- Leituras: AGENTS, AI_CONTEXT, PROJECT_STATE, lane Codex, relatório 16 e roteiro pertinente. A lane Sol estava IDLE. Nenhuma outra missão foi iniciada.
- O usuário renovou a autorização desta pesquisa e apontou a cópia recuperada. A procedência Steam/duplicação já declarada e registrada no projeto foi reaproveitada, agora com **nova verificação local de identidade**. Não foi feita nova comparação com uma instalação Steam após a reinstalação, nem comprovado o rótulo comercial “35.8”.
- Arquivo efetivamente lido: `C:/Users/mathe/Downloads/Dead.Cells(v35.8+ALL.DLC) By G.A/Dead.Cells.v35.8.ALL.DLC/deadcells.exe`.
- Tamanho: **18.080.256 bytes**. SHA-256 antes e depois: **`3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`**. Igual ao esperado pela missão e ao das pesquisas anteriores.
- Recurso HLB v5 reaproveitado por localização já comprovada: offset **388.880**, tamanho **17.686.448**, SHA-256 **`09a74c75bb083aead0b12c18ecd16eb39fc18412db7e6bde84b3b3fcea644fdc`**. A identidade do recurso também foi conferida antes do parsing; nenhuma extração persistente.

## Ferramentas e método

REA 6.7.0, Ghidra 12.1.4 e comunicação MCP haviam sido confirmados nesta sessão antes da missão: 207 ferramentas, identidade alinhada e nenhum alvo aberto. Não foi repetida a REA 01 nem aberto o executável no Ghidra.

Para HLB foi usado **CrashLink 0.0.9 / Python 3.12.14**, em `C:/Users/mathe/Tools/Narulem/crashlink-0.0.9/Scripts/python.exe`. Importação bem-sucedida; **69 arquivos do pacote** comparados byte a byte com o wheel preservado da recuperação. SHA-256 do wheel: `d6e0f73e9706c7a15faa9a88d6352e5ae61f047089b0cb523e6fc788503b8290`. Nenhuma reinstalação.

O leitor original da máquina antiga não estava presente nesse checkout vazio. Foi usado um leitor limitado transmitido ao Python pela linha de comando, sem arquivo de script, servidor ou dump persistente. Auditoria Python recusava aberturas para escrita e eventos de rede, subprocessos, carregamento por ctypes e mutações de arquivos; execução com `-B` evitou cache de bytecode Python. **Isso é uma restrição no processo, não uma sandbox garantida pelo sistema operacional.**

Uma única desserialização, em RAM, consumiu integralmente os 17.686.448 bytes: **37.529 funções, 477 nativas, 25.210 tipos**. Nenhum alvo, VM HashLink ou DLL do jogo foi executado. O parser interpreta dados; não executa os corpos HLB.

As posições abaixo são índices de opcode base zero. Identificadores E17-A a E17-E são rótulos locais deste relatório, não IDs emitidos pelo MCP. Descrições e diagrama são autorais; não são dumps ou código decompilado.

## Matriz dos três escritores

| Escritor | Receptor/campo | Origem imediata | Guarda e efeito | Evidência |
|---|---|---|---|---|
| Construtor f@30764:13 | DirectXDriver, campo 27 / allowDraw | falso | Inicialização observada no recorte anterior; não habilita desenho | HashLink 16, seção B; corpo não reaberto |
| reset f@30715:0–1 | r0 / this, DirectXDriver, campo 27 / Bool | Bool falso em r1 → SetThis | Primeiras instruções, sem salto ou chamada anterior; desabilita quando esse trecho executa | E17-A |
| selectMaterial f@30743:346–353 | r0 / this, DirectXDriver, campo 27 / Bool | Pass.culling diferente do global 10911 | Alcançando o bloco: diferente → verdadeiro; igual → falso. Pode ser evitado pelo retorno de cache em 30 | E17-B/C |

O receptor da escrita é nominalmente o `this` do método, não um global compartilhado de todos os drivers. Não foi demonstrado que toda chamada de selectMaterial e todo draw usem uma mesma instância. Reflexão, aliasing entre chamadas, mutações indiretas/nativas e concorrência não foram excluídos globalmente.

## E17-A — reset desabilita antes da preparação

Em **0**, `Bool` produz falso; em **1**, `SetThis` escreve o campo 27. Não existe guarda local anterior à atribuição. Isso não afirma que reset seja sempre chamado ou termine com sucesso.

Em **4–9**, reset atribui o padrão de 32 bits **0xFFFFFFFF** aos campos `currentMaterialBits`, `currentStencilMaskBits` e `currentStencilOpBits`. Esses são três dos estados usados pelo atalho de selectMaterial. Não se demonstrou que esse padrão impossibilite toda coincidência com valores de entrada; não se presume habilitação automática após reset nem invalidação completa de todos os caches.

As posições 10–26 apareceram como contexto da janela. Não foram seguidas suas dependências nem investigados shaders. A chamada do construtor a reset e a tentativa de recuperação em present são evidências herdadas da 16, sem reabrir esses corpos.

## E17-B — retorno antecipado e estado preservado

Em **0–21**, selectMaterial verifica o argumento Pass e prepara quatro valores:

- bits do Pass, com OR de **0x20000000** quando `hasScissor` está verdadeiro;
- bits de operação de stencil, ou **0xFFFFFFFF** quando stencil é nulo;
- bits de máscara de stencil, ou o mesmo padrão quando stencil é nulo;
- `Pass.colorMask`.

Em **22–29**, compara-os, respectivamente, com `currentMaterialBits`, `currentStencilOpBits`, `currentStencilMaskBits` e `currentColorMask`. Qualquer diferença salta para **31**. Se todas as comparações forem iguais, **30 retorna**, antes da escrita de allowDraw e sem reavaliar diretamente `Pass.culling` nesse caminho.

Em **31–34**, o caminho de atualização já grava os quatro campos de cache. Ele ainda precisa atravessar preparação de estados e chamadas para chegar a 353. **Atualizar esses caches não prova que a atualização de allowDraw foi concluída.** Não se investigou a relação global entre a codificação de bits e o campo culling; alterar somente culling não pode ser declarado suficiente para invalidar o atalho com esta evidência.

## E17-C — predicado imediato da escrita

| Posições | Operações observadas | Interpretação localizada |
|---|---|---|
| 346–348 | NullCheck, Field, GetGlobal | Verifica Pass; lê seu campo culling em r34; carrega global 10911 em r35; ambos enum 242 |
| 349 | JNotEq, destino 352 | Diferença entre os operandos seleciona o ramo verdadeiro |
| 350–351 | Bool falso, JAlways para 353 | Igualdade produz falso |
| 352 | Bool verdadeiro | Diferença produz verdadeiro |
| 353 | SetThis | Grava r5 em this.allowDraw |

Destinos calculados como índice atual + 1 + deslocamento, conforme o formato interpretado pelo disassembler instalado. Os dois predecessores diretos da escrita convergem com um booleano definido; não há um terceiro valor indefinido nesse bloco.

A origem imediata do operando de comparação está comprovada como **global 10911**; seu inicializador e valor nominal permanecem na fronteira da pesquisa. Não foi aberto um corpo global grande para completar essa identidade.

## E17-D — alcance e limites da preparação

O inventário de saltos/retornos de f@30743 mostra retorno explícito em **30** e retorno final em **510**. Isso identifica o atalho normal, **não garante término de chamadas/loops nem ausência de exceção**.

As janelas **35–79** e **246–294** expõem consulta/reutilização ou preparação condicionada de estado de profundidade/stencil antes da etapa raster. Há um caminho local que reutiliza estado não nulo e salta de **78 para 280**. No caminho que solicita preparação, **246** chama f@18304, cuja assinatura recebe `dx.DepthStencilDesc` e retorna `Abstract`; seu corpo não foi aberto. **294** pode solicitar `directx.om_set_depth_stencil_state`.

Em **295–301**, consulta `rasterStates` por uma chave derivada dos bits. Um resultado não nulo salta diretamente de **301 para 346**: **o cache raster não evita o recálculo de allowDraw**, diferentemente do atalho completo em 30.

Na falta desse estado, **302–345** prepara um descritor, chama **f@18273:340** com `dx.RasterizerDesc`, recebe um `Abstract` e o entrega ao cache antes de alcançar 346. O corpo de f@18273 não foi aberto, e não se afirmou sucesso de criação nativa. Nesse trecho não há teste do retorno de f@18273 que escolha diretamente o booleano de allowDraw: o predicado local continua sendo a comparação de culling.

Depois da escrita, **354–357** compara o estado raster atual e pode solicitar `directx.rs_set_state`. Assim, a escrita verdadeira ocorre **antes desse pedido condicionado**, não é uma confirmação de que ele foi aceito. A preparação restante após 360 não foi interpretada.

As janelas omitidas e corpos chamados não autorizam conclusão sobre todos os erros, inicialização global, sucesso dos recursos, reentrância ou efeitos indiretos. A passagem local descrita depende de referências válidas e retorno normal das operações que a antecedem.

## E17-E — ligação com draw e fronteira de confiança

A HashLink 16, sobre o mesmo SHA-256, já estabeleceu:

1. construção local Engine → DirectXDriver e compatibilidade do slot draw;
2. retorno em `f@30760:0–2` quando allowDraw é falso;
3. pedido de binding de índices quando necessário;
4. solicitação tipada a `directx.draw_indexed` em **16–19**.

A nova evidência fornece o produtor booleano que faltava. **Se o mesmo driver chegar à escrita verdadeira, mantiver esse valor até a leitura de draw e o caminho prosseguir normalmente, a guarda de allowDraw não veta a solicitação.** Um reset posterior, uma seleção com igualdade ou uma instância diferente invalidam essa premissa. Não foi demonstrada a ordem concreta entre esses eventos em uma execução do jogo.

`Engine.ready`, sucesso de criação/dispositivo, upload de vértices, callback do loop e apresentação pertencem a outras perguntas. **allowDraw não foi provado equivalente à prontidão global do renderer.**

```mermaid
flowchart TD
  C[Construtor: evidência 16] --> F[allowDraw falso]
  R[reset: 0–1] --> F
  S[selectMaterial] --> Q{Quatro estados iguais ao cache?}
  Q -->|sim: retorno 30| K[Preserva allowDraw anterior]
  Q -->|não: 31| P[Preparação e chamadas: retorno normal necessário]
  P --> V{Pass.culling diferente do global 10911?}
  V -->|não: 350| F
  V -->|sim: 352| T[allowDraw verdadeiro: 353]
  T -.->|mesmo receptor e valor preservado| D[draw: guarda inicial superada]
  F --> X[draw retorna se observar falso]
  D -->|sob guardas e retorno normal: evidência 16| N[Pedido directx.draw_indexed]
  N -.->|não comprovado| G[Desenho aceito, execução GPU e pixels]
```

## Cobertura, orçamento e pontos em aberto

| Corpo novo | Janelas inclusivas interpretadas/exibidas | Posições |
|---|---|---:|
| f@30715 / reset | 0–26 | 27 |
| f@30743 / selectMaterial | 0–79 e 246–360 | 195 |

**2/6 corpos inéditos; 222 posições em janelas; 1/1 desserialização.** Adicionalmente, inventário de saltos/retornos do mesmo selectMaterial e consultas de assinaturas; nenhum outro corpo interpretado. Construtor/draw/present e demais funções da 16 não foram reabertos.

Leitor: início **16:13:55 BRT**, encerramento aproximadamente **16:16:34 BRT**, **158,828 segundos**; parsing **9,531 segundos**. A investigação terminou muito antes do teto de 60 minutos ao responder o predicado local e atingir as fronteiras documentadas. O processo do leitor terminou; identidade final do executável novamente igual.

Medidor compartilhado observado: **13% → 32%** na janela de cinco horas; **26% → 29%** na semanal, entre preparação e término da análise. Esses números incluem consumo compartilhado, não representam custo exclusivo nem tempo desta missão. Documentação/publicação têm margem separada; não se buscou consumir a cota.

Permanecem desconhecidos:

- identidade nominal/inicialização do global 10911 e valores de culling efetivamente usados;
- invariante entre culling e bits que mantém o atalho de cache coerente;
- sequência real selectMaterial/reset/draw, identidade concreta comum e mutações indiretas;
- sucesso de preparação de recursos e todos os caminhos excepcionais;
- aceitação do pedido, execução GPU, apresentação e pixels.

Isso não é bloqueio do parser nem divergência de binário. São limites explícitos de cobertura estática. A limitação operacional do Git do terminal foi tratada pela publicação via conexão GitHub, sem alegar recuperação completa do checkout.

## Aplicação original proposta para NARULEM — não implementada

Separar na telemetria própria: decisão de elegibilidade, motivo de veto, geração dos recursos, uso de cache, pedido emitido e confirmação observável de apresentação. Um contador de pedidos não deve representar pixels exibidos.

Testes futuros podem verificar reset seguido de nova preparação; repetição de estado que preserva a decisão; alteração de cada entrada que determina a elegibilidade; isolamento entre duas instâncias de renderer; e interrupção da preparação entre atualização do cache e conclusão da decisão. São critérios originais de teste, **não diagnóstico de bug atual do NARULEM**, implementação ou transplante do fluxo proprietário.

## Preservação e entrega

Entrega restrita a cinco documentos: este relatório, PROJECT_STATE, roteiro, prompt integral arquivado e lane Codex IDLE. Validação documental: conteúdo preservado fora das inserções, escopo dos cinco caminhos, links novos, confronto dos arquivos e hashes de blobs com o remoto e commit publicado em main sem force.

Nenhum código, gameplay, asset, save, fonte Blender, PR #6/#7 ou outra lane foi modificado. Não foi enviado executável, HLB, dump, script privado, referência licenciada ou segredo. Não foi realizada limpeza de temporários antigos bloqueados; nenhum temporário de análise persistente foi criado, **0 bytes de limpeza declarados**. Não houve build/teste de gameplay por ser entrega documental. **Codex IDLE; não iniciar HashLink 18 automaticamente.**
