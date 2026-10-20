# HashLink 07 — escritor de SpriteLib.TMOD e origem imediata do valor

**20/10/2026 — resultado positivo, encerrado no primeiro elo novo comprovado.** Base sincronizada: `main`, `da99e777f9604167fd53defbc84e38d084f6bde8`. Um agente, uma desserialização em memória, um escritor candidato examinado e um corpo inédito, apenas numa janela inicial de quatro operações.

## Resposta

**CONFIRMADO:** `pr.Game.postUpdate` (`f@687`) escreve `SpriteLib.TMOD`. A origem imediata é o campo **`tmod` do receptor `pr.Game`**: o valor F64 lido desse campo é encaminhado diretamente à escrita no campo estático, sem cálculo, escala ou conversão entre leitura e atribuição no trecho examinado.

**NÃO INVESTIGADO:** quem escreve o campo de instância `tmod`, de onde vem seu valor temporal e qual sua unidade. Não se demonstra que seja delta em segundos, multiplicador de tempo real, controle global de pausa ou equivalente a FPS. O nome `postUpdate` não prova cadência nem execução em uma sessão real.

Elo novo: **campo `tmod` da instância → escrita por `pr.Game.postUpdate` → `SpriteLib.TMOD`**. A ligação posterior com o leitor `HSprite.sync` pertence à [HashLink 06R](DEAD_CELLS_HASHLINK06R_REPORT.md); o corpo daquele leitor não foi reaberto aqui.

## Preparação e identidade

Autorização direta do usuário para a HashLink 07 registrada nesta sessão. Procedência Steam e igualdade da cópia com a instalação original já haviam sido conferidas na sequência anterior; o hash da **cópia exata** foi novamente verificado antes/depois desta análise. Não foi aberta outra versão nem o executável GL; a instalação original Steam não foi usada nesta etapa. O rótulo comercial 35.8 continua não comprovado pelos metadados de versão anteriormente vazios.

AGENTS e missão atual lidos; contexto, decisões, concorrência e relatório 06R já consultados nesta sequência permaneceram iguais na comparação com a entrega anterior. Conferidos o novo PROJECT_STATE, CHAT_LANES e ambas as lanes. Sol estava **IDLE**, e os inventários disponíveis mostravam somente este chat NARULEM ativo e somente `/root` em execução. Nenhuma outra missão identificada nesses mecanismos; não é monitoramento de executores externos não registrados.

## Método e fronteira da busca

Reutilizado **CrashLink 0.0.9 / Python 3.12.14**, sem instalar dependências ou repetir REA 01/Ghidra/fixtures. Wheel SHA256 `d6e0f73e9706c7a15faa9a88d6352e5ae61f047089b0cb523e6fc788503b8290` reconferido, com **69 arquivos instalados iguais ao wheel**.

Leitor original passado em memória ao Python com `-I -B`; audit hook recusa escrita/mutação, rede e subprocessos; alvo aberto por `rb`. Essas restrições do processo **não constituem sandbox do sistema operacional**. Uma desserialização HLB v5 com `search_magic=False`, `init_globals=False` e consumo exato do recurso; nenhum bytecode persistido, dump, pseudocódigo ou asset exportado.

A identidade do destino foi resolvida por metadados tipados: **global 94 → tipo 586 `libs.heaps.slib.$SpriteLib` → campo 5 `TMOD`, F64**. A busca de escritas exigiu correspondência do tipo do receptor e índice do campo; não foi uma busca por qualquer string `TMOD`.

Indexados somente acessos `SetField`/`SetThis` correspondentes, e referências diretas de atribuição ao global 94. Sete corpos anteriores (`1867`, `1870`, `1182`, `1215`, `1178`, `1210`, `1924`) foram excluídos da indexação e bloqueados para inspeção. Nenhuma lista completa de símbolos, call graph ou análise do jogo inteiro.

O filtro em 37.522 funções elegíveis encontrou **seis locais de escrita tipada em seis fontes**. Isso é triagem de referências, não interpretação de seis corpos. Somente **um** candidato foi selecionado para conferir o valor escrito e sua relação com o global exato:

| Fonte identificada nos metadados | Índice da escrita, a partir de zero | Cobertura |
| --- | --- | --- |
| `f@687`, `pr.Game.postUpdate` | 3 | Único escritor examinado; vínculo ao global 94 e origem do valor conferidos. |
| `f@670`, `pr.Game.pause` | 3 | Candidato tipado; corpo/valor não examinados. |
| `f@6497`, `pr.TitleScreen.postUpdate` | 3 | Candidato tipado; corpo/valor não examinados. |
| `f@13924`, `ui.$EndScoreMode.__constructor__` | 5 | Candidato tipado; corpo/valor não examinados. |
| `f@5667`, `ui.Loading.sync` | 12 | Candidato tipado; corpo/valor não examinados. |
| `f@37994`, sem nome resolvido | 49586 | Candidato tipado; corpo/valor/função de inicialização não interpretados. |

Não encontrada atribuição direta ao próprio global 94 nesse filtro. Isso **não prova ausência de inicialização**, pois inicializadores/constantes e formas dinâmicas não foram reconstruídos. A busca não cobre escritas nativas, refletidas, por aliases de outros tipos ou corpos excluídos. Não se declara que os seis locais sejam todos os escritores possíveis. A origem dos outros valores não foi inferida pelos nomes das funções.

## Evidência localizada no escritor selecionado

`f@687` declara 836 operações e recebe `pr.Game`, retornando Void. **Somente índices 0–3 foram examinados**, sem percorrer o restante do método ou regras de gameplay. Descrição original em palavras próprias:

| Índice | Observação | Conclusão e limite |
| --- | --- | --- |
| 0 | Chamada a `libs.Process.postUpdate` (`f@601`) com o receptor. | Método precedente identificado por referência; seu corpo não foi aberto, seus efeitos não foram inferidos. |
| 1 | Leitura do campo `tmod` do receptor para um registrador F64. | Origem imediata do valor escrito; não demonstra quem preenche esse campo. |
| 2 | Carregamento do global 94 num registrador tipado `libs.heaps.slib.$SpriteLib`. | Confirma que o destino é a classe estática exata usada como ponto de partida, e não um homônimo. |
| 3 | Escrita no campo 5 `TMOD` usando o mesmo registrador F64 da leitura anterior. | Encaminhamento direto confirmado, sem aritmética/conversão/redefinição entre leitura e escrita. |

A auditoria local de definições confirmou que, até essa escrita, o registrador de origem só recebe a leitura de `tmod`, e o registrador de destino só recebe o global 94. Não há desvio ou retorno nos quatro índices examinados. **Se esse trecho for alcançado após a chamada precedente**, a escrita não tem guarda local adicional. Isso não prova execução real, efeitos da chamada anterior ou ausência de condições nos chamadores.

**Alta confiança** na dependência local e no destino exato. **Não comprovados** relógio produtor, unidade, valor efetivo, cadência/FPS, política de pausa e renderização. Não examinados `elapsedTime`, `wantedFPS`, impactos, dano, hitboxes, HUD ou qualquer segundo caminho. Identificada uma escrita num método; a política completa de inicialização/atualização permanece não investigada.

## Integridade, custos e encerramento

Cópia analisada: `deadcells.exe`, **18.080.256 bytes**, SHA256 antes/depois iguais: `3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`. Recurso somente em memória: offset **388.880**, **17.686.448 bytes**, SHA256 `09a74c75bb083aead0b12c18ecd16eb39fc18412db7e6bde84b3b3fcea644fdc`. Jogo, VM e DLLs não executados; sem patch, injeção, bypass ou acesso à rede do jogo.

Horários de **20/10/2026, America/Sao_Paulo (UTC−03)**: início **20:28:14**, análise encerrada **20:31:11**. Parsing **32,766 s**; sessão do alvo **69,563 s**; CPU Python **36,172 s**. Pico de working set amostrado **1.705.299.968 bytes** (aprox. 1,59 GiB), abaixo do limiar de revisão de 2 GiB observado, sem limite rígido do SO. Processo terminou com código 0. Um escritor/corpo novo, abaixo dos limites 2/3; documentação e publicação em seguida, sob o teto de 45 minutos. Créditos/tokens não medidos.

Nenhum temporário de análise criado em disco; nenhuma tentativa de limpeza, zero bytes liberados. Respeitados os bloqueios anteriores; venv, demais temporários e seis atlas antigos não rastreados preservados. Nenhuma alteração em jogo, ferramentas, código/runtime, assets, servidor, saves ou testes do NARULEM. PR #6/#7 e relatórios anteriores intactos.

Entrega somente documental: relatório 07, resumo no estado, atualização mínima do roteiro para não apontar uma tarefa já arquivada como pendente, prompt original arquivado e lane Codex **IDLE**. Diff/preservação do prompt conferidos; commit/push e blobs locais/remotos verificados no fechamento. Não necessários build/testes de gameplay. **Parar no elo encontrado; não iniciar HashLink 08 automaticamente.**
