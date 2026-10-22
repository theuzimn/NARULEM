# HashLink 16 DEEP — despacho do driver e fronteira nativa

Data: 21/10/2026, BRT. **ENCERRADA COM RESULTADO PARCIAL E MARGEM DE COTA.** Lane Codex IDLE; nenhuma continuação automática. Base sincronizada: `c0ea659153a33a3b9f37af76a34e30ea54f6105e`.

## Resultado

Foi demonstrado um caminho estático de construção de `DirectXDriver`, sua atribuição a `Engine.driver` e a resolução compatível do slot 13 para `DirectXDriver.draw`. Esse corpo solicita as importações `directx.ia_set_index_buffer` e `directx.draw_indexed`, sob guardas. Separadamente, `System.mainLoop` solicita o slot de apresentação do driver de `Engine.CURRENT` quando a engine está pronta; `DirectXDriver.present` solicita `directx.present`.

Isso amplia a fronteira da [HashLink 15](DEAD_CELLS_HASHLINK15_EMIT_TILE_REPORT.md) até **importações nativas nomeadas e tipadas**. Não comprova execução do boot, identidade do receptor em todos os caminhos, sucesso da API, comando efetivamente executado pela GPU ou pixels exibidos. Inicialização completa, política de `allowDraw`, envio de vértices e ligação exata do callback do loop ficaram pendentes.

## Método, identidade e parada

- Um agente; CrashLink 0.0.9 / Python 3.12.14 existentes, sem reinstalação ou repetição da REA 01. Os 69 arquivos instalados conferidos contra o wheel permaneceram iguais; SHA256 do wheel: `d6e0f73e9706c7a15faa9a88d6352e5ae61f047089b0cb523e6fc788503b8290`.
- Uma desserialização HLB v5 em RAM: 37.529 funções, 477 nativas, 25.210 tipos e 45.297 strings. Sem extração persistente, execução do jogo/VM/DLL, patches, bypass, assets ou código proprietário publicado. O leitor usou auditoria Python contra escrita/rede/subprocessos; isso não equivale a isolamento por sandbox do sistema operacional.
- Cópia autorizada: `Dead.Cells.v35.8.ALL.DLC/deadcells.exe`, sob a pasta de Downloads informada pelo usuário. Tamanho: 18.080.256 bytes. Origem Steam e identidade entre original/cópia foram resolvidas anteriormente; não se repetiu aquela investigação nem se comprovou rótulo comercial por metadados.
- **SHA256 antes = depois:** `3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`.
- Recurso HLB: offset 388.880, tamanho 17.686.448, consumido integralmente; SHA256 `09a74c75bb083aead0b12c18ecd16eb39fc18412db7e6bde84b3b3fcea644fdc`.
- Início operacional 22:16:08 BRT; leitor de 22:17:06 a 22:21:29 BRT (UTC 01:17:06–01:21:29 de 22/10). Parsing 28,531 s; sessão do leitor 262,0 s, CPU 44,609 s. Pico observado 1.706.762.240 bytes, abaixo de 2 GiB; amostragem não é monitoramento contínuo.
- **7/40 corpos novos, 169 posições exibidas, 1/3 desserializações; nenhum corpo anterior reaberto.** Consultas de assinatura, herança, referências e escritores são metadados, não interpretação de corpos adicionais.

O medidor compartilhado da conta passou de **2% para 29%** na janela de 300 minutos e de **93% para 97%** na semanal entre os checkpoints de abertura e 22:21:20 BRT. Esses percentuais não medem exclusivamente esta missão nem correspondem a horas de trabalho consumidas. A investigação foi encerrada imediatamente pelo risco de esgotar a cota semanal, preservando o restante para documentação/publicação. As cinco horas são teto, não meta. A execução foi mais curta que o intervalo de checkpoint de 45–60 minutos. Não houve motivo para aguardar esse intervalo ou consumir artificialmente os limites.

## Evidências localizadas

Índices abaixo são posições de opcodes, base zero. São descrições autorais de fluxo observado, não transcrição de bytecode ou decompilação.

### A. Herança e construção

O levantamento de descendentes entre os tipos Obj do módulo encontrou **dois tipos compatíveis**, sem truncamento:

| Tipo | Herança | Slot draw 13 | Slot init 7 | Slot present 20 |
|---|---|---|---|---|
| 202 `h3d.impl.Driver` | base | f@1315 | f@1309 | f@1322 |
| 16052 `h3d.impl.DirectXDriver` | Driver | **f@30760** | f@30721 | **f@30723** |

A implementação base não foi aberta. Sua assinatura/tamanho não autorizam chamá-la de funcional ou vazia. Nenhum outro descendente Obj foi encontrado **neste módulo**; isso não exclui código nativo, mutação dinâmica ou outros executáveis, incluindo o build GL não examinado.

Em `h3d.$Engine.__constructor__` **f@2642:56–58**, um objeto é alocado, recebe chamada direta ao construtor `DirectXDriver` f@30764 e o mesmo registrador é armazenado em `Engine.driver` (tipo 257, campo 0). Em **59–60**, a própria engine é escrita em `h3d.$Engine.CURRENT` (global 209, tipo 729, campo 5). É uma escolha concreta e direta nesse caminho de construção; não se encontrou um seletor de backend dentro desse trecho.

O filtro de escritores com receptor exatamente Engine encontrou somente **f@2642:58** para `driver` (1 ocorrência, 0 erros, sem truncamento). Não é prova de imutabilidade global: aliases, reflexão, outros tipos de receptor e código nativo não são cobertos integralmente.

A closure **f@6295:5–14** constrói uma Engine e a guarda no campo `hxd.App.engine` (campo 0), além do array capturado. Em **28–29** liga a closure f@6112 à App em `Engine.onReady`; em **41** solicita `Engine.init` f@2582. Metadados localizaram a criação de f@6295 em **hxd.$App.__constructor__ f@6118:45**. O corpo desse construtor não foi aberto. Logo há uma ponte estática App → Engine → DirectXDriver, sem demonstração do caminho completo desde a entrada do programa ou da identidade da instância concreta do jogo em execução.

### B. Guardas e envio ao lado nativo

Em **DirectXDriver.draw f@30760:0–2**, `allowDraw` (campo 27) falso causa retorno. Quando permitido, **3–4** compara `currentIndex` (campo 14) ao argumento de buffer; se iguais, pula a atualização de binding. Quando diferentes, **5–15** atualiza o campo, lê `res` e `bits` do argumento estrutural e solicita **directx.ia_set_index_buffer f@18294**, assinatura `(Abstract, Bool, I32)`, com recurso, booleano derivado de `bits == 2` e zero. Não se atribuiu significado físico ao valor 2 sem examinar o backend.

Em **16–19**, solicita **directx.draw_indexed f@18288**, assinatura `(I32, I32, I32)`, com o último argumento I32 do método multiplicado por 3, o primeiro argumento I32 preservado e zero. Isso é coerente com o encaminhamento de offset/contagem já descrito na 15, mas a solicitação externa não comprova aceitação ou execução. `currentIndex` aqui é estado de binding, não cursor da animação.

Metadados apontaram três escritores exatos de `allowDraw`: **f@30764:13**, **f@30715:1** (`reset`) e **f@30743:353** (`selectMaterial`). Somente o primeiro valor foi interpretado: o construtor escreve **false**. O predicado que depois libera o desenho não foi resolvido. Assim, o caminho de desenho demonstrado permanece condicionado, mesmo após identificar a classe.

O trajeto de upload de vértices permanece no limite da missão 15: `Buffer.uploadVector` solicita `ManagedBuffer.uploadVertexBuffer` f@1294. Nesta missão só se consultaram assinaturas de f@1294, `Engine.selectBuffer` f@2586 e `Engine.init` f@2582; seus corpos não foram abertos. Não confundir o binding de índices visto acima com upload comprovado de vértices.

### C. Inicialização e falhas

No construtor **DirectXDriver f@30764:58–68**, o elemento de índice zero da coleção de janelas é obtido com guarda de limites/cast e armazenado em `driver.window` (campo 40). Em **69–70**, uma closure f@30717 ligada ao driver é entregue à importação **directx.set_error_handler f@18264**. Em **71**, chama `reset` f@30715. O tratamento interno da closure e o corpo de reset não foram interpretados.

Metadados de chamadas de `reset` mostram limpeza por `directx.release_pointer` em vários pontos, pedido a **dx.$Driver.create f@18265: chamada em 142**, `directx.get_supported_version` em 156 e `directx.ia_set_primitive_topology` em 168. Esses são **elos candidatos**, não prova de ordem alcançada, argumentos, política de falha, versão gráfica ou sucesso da criação. Não se abriu reset por causa da parada de cota.

Em **DirectXDriver.init f@30721:4–8**, closures f@30767/f@30768 capturam o callback recebido; a primeira é armazenada em `onContextLost` (campo 44), e a segunda é passada a `haxe.Timer.delay` com constante 1. Não se examinou o scheduler nem as closures; nenhuma unidade temporal ou garantia de prontidão é inferida desse número.

### D. Solicitação de apresentação

**hxd.$System.mainLoop f@6572** pede processamento de eventos em **4** e retorna falso se o resultado for falso (**5–7**). No caminho seguinte, chama `timeoutTick` em **8**, lê `loopFunc` (global 10846, tipo 3108, campo 6) e invoca a closure se não nula (**9–15**). Depois lê `Engine.CURRENT` (**16–17**); se não nula e `ready` (campo 25) verdadeiro, lê o driver e solicita **slot present 20 em 24**. A ordem local é comprovada; a identidade do callback e seu retorno normal não foram demonstrados.

Metadados localizaram um escritor exato de `loopFunc`, **System.setLoop f@6298:1**, e dois escritores de `Engine.ready`, **f@2642:24** e **Engine.onCreate f@2590:45**. Os valores/cadeias desses pontos não foram interpretados. O índice de chamadores do contrato base `Driver.present` encontrou somente a chamada virtual f@6572:24, sem erros/truncamento; não cobre toda invocação dinâmica possível.

Em **DirectXDriver.present f@30723:0–2**, `defaultTarget` nulo causa retorno. Em **3–18**, o estado de `allowTimeout` é consultado, temporariamente desativado quando verdadeiro, e restaurado no caminho normal após a chamada. Em **7–15**, lê `window.vsync`, converte o booleano em 1/0 e solicita **directx.present f@18279**, assinatura `(I32, I32)`, com esse valor e zero. Isso não demonstra sincronização real com monitor nem segurança de restauração em exceções.

Em **19–27**, se `hasDeviceError` (campo 3) estiver verdadeiro, limpa a flag, chama `dispose` f@30716, `reset` f@30715 e a closure `onContextLost`. Existe uma sequência estática de tentativa de recuperação; sucesso, causa do erro e recursos reconstruídos permanecem desconhecidos.

## Diagrama autoral de confiança

```mermaid
flowchart TD
  A[App: closure 6295] -->|confirmado: constrói| B[Engine: construtor 2642]
  B -->|confirmado: campo driver| C[DirectXDriver: tipo 16052]
  B -->|confirmado: campo CURRENT| E[Engine.CURRENT]
  P[Engine.renderBuffer: evidência 15] -->|confirmado: pedido virtual slot 13| V[Driver.draw]
  C -->|confirmado: override do slot| D[DirectXDriver.draw 30760]
  V -.->|condicionado à instância construída| D
  D -->|confirmado: allowDraw e binding| I[Importação directx.ia_set_index_buffer]
  D -->|confirmado: solicitação| N[Importação directx.draw_indexed]
  L[System.mainLoop 6572] -->|confirmado: CURRENT não nula e ready| E
  E -->|confirmado: pedido virtual slot 20| R[Driver.present]
  R -.->|condicionado à mesma classe| S[DirectXDriver.present 30723]
  S -->|confirmado: defaultTarget não nulo| T[Importação directx.present]
  C -.->|candidato: reset e create por metadados| K[Criação nativa e prontidão]
  N -.->|desconhecido: além da fronteira HLB| G[Execução gráfica e pixels]
  T -.->|desconhecido: além da fronteira HLB| G
```

As setas para importações descrevem solicitações no bytecode sob guardas. Não há trace de runtime. O diagrama não afirma ordem global entre desenho de um sprite específico e apresentação, nem identidade comum de todas as engines possíveis.

## Cobertura, lacunas e uso original

| Corpo novo | Janelas inclusivas | Posições |
|---|---|---:|
| f@2642 | 46–61 | 16 |
| f@6295 | 0–42 | 43 |
| f@6572 | 0–26 | 27 |
| f@30721 | 0–9 | 10 |
| f@30723 | 0–28 | 29 |
| f@30760 | 0–20 | 21 |
| f@30764 | 8–15, 58–72 | 23 |

Cobertura das fases: **A demonstrada no caminho local; B parcial; C demonstrada até importações de desenho; D demonstrada até importação de apresentação; E parcial.** Não há bloqueio de ferramenta ou integridade: a causa da parada foi margem de cota compartilhada.

Backlog priorizado, sem autorização automática: (1) resolver `allowDraw` em selectMaterial/reset e a transição para `ready`; (2) identificar o callback instalado em `loopFunc` e fechar sua relação com a engine construída; (3) seguir upload/seleção de vértices até a primeira importação e condições de recriação de recursos; (4) esclarecer argumentos/resultado de create e tratamento de erro. Não é necessário analisar shaders, outro executável ou driver do sistema para responder primeiro a essas lacunas.

**Proposta original para NARULEM, não implementada:** manter separadas preparação de dados visuais, validade/binding de recursos, submissão e apresentação. Instrumentar cada estágio com resultados distintos: pedido emitido, pedido recusado, recurso indisponível, render concluído pelo framework e evidência visual. Contador de solicitações não deve se chamar pixels exibidos. Testes futuros podem cobrir recurso inválido, ausência de contexto, recuperação e retorno ao desenho; a política e implementação devem ser próprias, usando os contratos públicos do renderer já adotado. Nenhuma arquitetura, constante, código ou asset proprietário foi transplantado.

## Preservação e entrega

Somente este relatório, PROJECT_STATE, roteiro, task IDLE e prompt integral arquivado integram a entrega. Código, gameplay, assets, saves, PR #6/#7, interiores, `sprites de textura`, seis atlas antigos não rastreados e temporários com limpeza bloqueada foram preservados. Leitor encerrado com código de saída 0; nenhum novo arquivo temporário persistente foi produzido para a análise. Não houve testes de gameplay/build, pois a alteração é documental. Validação da entrega: escopo de cinco documentos, prompt integral, links locais, diff, commit/main remoto e identidade dos cinco blobs. Não iniciar HashLink 17 automaticamente.
