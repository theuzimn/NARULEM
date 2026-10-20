# HashLink 06R — chamador direto e origem imediata do avanço

**20/10/2026 — resultado positivo, encerrado no primeiro elo novo verificável.** Uma desserialização, um chamador examinado e um corpo inédito: `f@1924`, `libs.heaps.slib.HSprite.sync`. Pesquisa somente estática; nenhum código ou asset do jogo publicado.

## Resposta

**CONFIRMADO:** `HSprite.sync` faz uma chamada direta a `AnimManager._update` (`f@1210`). O argumento F64 é escolhido localmente entre um campo estático `SpriteLib.TMOD` e o produto do campo `elapsedTime` do `h2d.RenderContext` recebido por parâmetro pelo campo estático `hxd.Timer.wantedFPS`.

O teste identificado como `std.math_isnan` escolhe o caminho: retorno falso leva ao encaminhamento de `TMOD`; retorno verdadeiro leva à multiplicação. A chamada a `_update` ainda depende do campo `needUpdates` do gerenciador. Há guardas anteriores de visibilidade e existência do gerenciador; portanto, não se afirma atualização incondicional a cada invocação de `sync`.

**Limite:** ficou demonstrada a origem imediata do argumento em campos e numa expressão, não quem escreve esses campos ou produz o relógio. Os nomes `elapsedTime` e `wantedFPS` não provam unidade, valor real, frequência, segundos, milissegundos ou renderização. A pesquisa parou nesse limite, sem subir ao loop da engine.

## Procedência, autorização e continuidade

A [HashLink 06 anterior](DEAD_CELLS_HASHLINK06_REPORT.md) permanece inalterada: seu bloqueio era correto antes da conferência posterior. Depois, o usuário declarou origem Steam, duplicação da instalação para análise e renomeação de arquivos; autorizou expressamente esta retomada. Na verificação somente de leitura realizada neste chat, os pares da instalação `Steam/steamapps/common/DeadCells` e da cópia histórica tiveram os seguintes hashes iguais:

| Executável | SHA256 igual nos dois locais, verificação anterior à retomada |
| --- | --- |
| `deadcells.exe` | `3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025` |
| `deadcells_gl.exe` | `06489415f452556dd2fd6e211924934a6d94b440e92afd2add0720d1763c1e4a` |

Isso sustenta a origem declarada e resolveu a condição operacional da missão, sem autenticação online por Steam ou conclusão jurídica sobre todos os termos. `FileVersion` e `ProductVersion` estavam vazios; **não comprovado o rótulo comercial 35.8**. Nesta retomada, somente a cópia exata de `deadcells.exe` foi lida e novamente conferida. O executável GL não foi analisado.

Base inicial sincronizada: `5a1ddbf652aea310870cef80b783d366dc9c7a24`. Antes da documentação final, incorporada por fast-forward a atualização `ae97c57ef8f6e6a0cafc25c5e5dda81f7d9f7568`, que apenas registrava em PROJECT_STATE a identidade já conferida e a retomada preparada. Esse registro foi reconciliado com o resultado, sem apagar o histórico.

AGENTS, contexto, estado, decisões e regras de concorrência já consultados nesta sequência não haviam mudado; foram conferidas as lanes, a missão 06R e os relatórios 05/06. Sol estava **IDLE**; os inventários disponíveis mostraram somente este chat NARULEM ativo e somente `/root` em execução. Nenhuma outra missão identificada; isso não é monitoramento de executores externos não registrados.

## Método e recorte

Reutilizado **CrashLink 0.0.9 / Python 3.12.14** da venv existente, sem instalação. Wheel SHA256 `d6e0f73e9706c7a15faa9a88d6352e5ae61f047089b0cb523e6fc788503b8290` reconferido; **69 arquivos do pacote iguais byte a byte ao wheel**. Não repetidos REA 01, diagnóstico Ghidra ou fixture livre.

Leitor original fornecido em memória ao Python com `-I -B`, reaproveitando o prólogo verificado. Audit hook recusa escrita/mutação de arquivos, rede e subprocessos; arquivo aberto por `rb`. Isso é restrição do processo, **não sandbox de sistema operacional**. Nenhuma execução do jogo, VM, DLLs, patch, hook, bypass ou extração de assets.

Uma desserialização HLB v5, `search_magic=False`, `init_globals=False`, consumo exato do recurso. A indexação procurou exclusivamente referências ao índice global `1210` em chamadas diretas e criação estática/de instância de closures; não produziu lista global de símbolos nem call graph. Os seis corpos anteriores `1867`, `1870`, `1182`, `1215`, `1178`, `1210` foram excluídos da indexação e bloqueados para inspeção.

O filtro percorreu referências em 37.523 funções e retornou quatro locais em três fontes. Essa triagem de referências **não equivale a examinar três chamadores**. Somente `f@1924` foi selecionada para interpretação de corpo/fluxo. Os outros locais permaneceram metadados, sem abrir suas janelas:

| Fonte | Local da referência, índice a partir de zero | Cobertura |
| --- | --- | --- |
| `f@1924`, `libs.heaps.slib.HSprite.sync` | 24 | Chamada direta confirmada; único corpo analisado. |
| `f@1173`, `libs.heaps.slib.HSpriteBE.update` | 37 | Referência direta localizada; origem do argumento não examinada. |
| `f@3328`, `ui.hud.MiniMap.postUpdate` | 1290 e 1303 | Referências diretas localizadas; corpo e contexto não examinados. |

Não pesquisados despachos virtuais/dinâmicos ou rastreamento de closures. A lista é completa para esse filtro direto e os corpos elegíveis, **não uma lista global completa de chamadores**. Não foi necessário usar o segundo candidato permitido ou abrir outra função.

## Evidência localizada no único corpo novo

`f@1924` contém 26 operações declaradas e recebe `HSprite` e `h2d.RenderContext`; retorno Void. Descrições em palavras próprias, sem dump, bytecode ou pseudocódigo proprietário:

| Índices | Observação e conclusão |
| --- | --- |
| 0–4 | Guardas de `syncOnlyIfVisible`/`visible` permitem retorno antecipado. Não se afirma frequência de atualização. |
| 5–8 | Encaminha o contexto a `h2d.Object.sync`, verifica existência de `_animManager` e obtém uma referência tipada `AnimManager` por getter. Corpos desses dois métodos não abertos. |
| 9–12 | Lê `TMOD` do objeto estático `libs.heaps.slib.$SpriteLib` (global 94), consulta o import nativo `std.math_isnan` e desvia conforme seu retorno. Não estudada a implementação nativa. |
| 13–15 | No caminho de retorno falso do teste, lê novamente `TMOD` e segue diretamente à guarda de atualização. Não há conversão local de unidade nesse caminho. |
| 16–20 | No caminho de retorno verdadeiro, lê `elapsedTime` do contexto recebido e `wantedFPS` do objeto estático `hxd.$Timer` (global 573), multiplicando-os para produzir o argumento. Valores e escritores dos campos não investigados. |
| 21–24 | Lê `needUpdates`; se falso, evita a chamada. Se verdadeiro nesse caminho, passa a referência do gerenciador e o valor F64 escolhido diretamente a `f@1210`. |

A dependência foi corroborada por definições de registradores no corpo: o contexto de entrada não é reatribuído; o registrador F64 usado no argumento só recebe as leituras de `TMOD`, a leitura de `elapsedTime` e o resultado da multiplicação nas respectivas ramificações. Não há nova definição desse valor entre a seleção e a chamada. As referências dos campos estáticos têm tipos `SpriteLib`/`Timer`, e o receptor da chamada tem tipo `AnimManager`. Não inferidos efeitos internos de chamadas não abertas.

**Alta confiança** na chamada direta e na dependência local de dados/condições. Em conjunto com a [HashLink 05](DEAD_CELLS_HASHLINK05_REPORT.md), o elo novo é: **HSprite.sync → seleção de avanço a partir de campos → argumento de AnimManager._update**. O corpo de `_update` não foi reaberto e seu comportamento anterior não foi revalidado nesta etapa.

## Lacunas e parada

- Não identificados escritores de `SpriteLib.TMOD`, `RenderContext.elapsedTime` ou `Timer.wantedFPS`, relógio produtor, valores em execução ou política completa de pausa/escala temporal.
- Não comprovados unidade, delta em segundos/ms, posição absoluta versus duração efetiva desses campos, FPS de autoria/renderização, pixels exibidos ou reprodução de um ataque específico.
- A chamada direta **`f@1924 → f@1210`** está comprovada. A ligação direta **`f@1210 → f@1178` continua não comprovada**; não confundir os dois pares.
- Não investigados input, impacto, hitboxes, dano, combate, arte ou assets. Nenhuma implementação no NARULEM proposta ou realizada a partir desse código.

## Integridade, custos e encerramento

Cópia analisada: `deadcells.exe`, **18.080.256 bytes**. SHA256 antes e depois iguais a `3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`. Recurso somente em memória: offset 388.880, **17.686.448 bytes**, SHA256 `09a74c75bb083aead0b12c18ecd16eb39fc18412db7e6bde84b3b3fcea644fdc`. Nenhum arquivo HLB ou material proprietário exportado.

Horários de **20/10/2026, America/Sao_Paulo (UTC−03)**: início **20:01:48**, análise encerrada **20:05:21**. Parsing **36,000 s**; sessão do alvo **90,532 s**; CPU Python **40,266 s**. Pico de working set amostrado **1.705.357.312 bytes** (aprox. 1,59 GiB), abaixo do limiar de revisão de 2 GiB observado; sem alegar limite rígido do SO. Processo encerrou com código 0. Um agente, um candidato examinado, um corpo novo; documentação/publicação em seguida sob o teto de 45 minutos. Créditos/tokens não medidos.

Nenhum novo temporário de análise em disco; nenhuma limpeza tentada, zero bytes liberados. Venv/temporários anteriores bloqueados e os seis atlas antigos não rastreados preservados. Somente relatório 06R, resumo em PROJECT_STATE, missão arquivada e lane Codex IDLE entram na entrega. PR #6/#7, código/runtime, gameplay, servidor, saves e assets intactos. Relatório 06 original preservado com blob Git `da629722700b9c72692c4ce9d2856d07d10ce321`.

Validação documental: diff sem erros, prompt original preservado integralmente no arquivo histórico; commit/push e comparação dos quatro blobs locais/remotos no fechamento. Não necessários build/testes do jogo para documentação. **PARAR; nenhuma HashLink 07 automática.**
