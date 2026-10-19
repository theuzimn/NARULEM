# REA 01 — Dead Cells: ataque, estado e animação

Data: 2026-10-19. Lane: CODEX / pesquisa técnica isolada. **Encerrada com resultados parciais e bloqueio de cobertura HashLink.**

A análise REA/Ghidra foi realmente executada. Ela demonstrou o carregamento de um módulo HashLink embutido no executável fornecido. **Não demonstrou a cadeia de combate do jogo**: entrada de ataque, transição de estado, escolha da animação e janela de impacto continuam sem atribuição confiável. O relatório separa esse resultado do material público e da proposta original para NARULEM.

## 1. Alvo e ambiente

| Item | Observação |
| --- | --- |
| Checkout de partida | `theuzimn/NARULEM`, `main`, sincronizado por fast-forward até `9ff94b633220c83765fc916736aea7e19147e622` |
| Ambiente | Sessão local no Windows do usuário; leitura direta do arquivo indicado |
| Alvo, com diretório pessoal omitido | `<Downloads>/Dead.Cells(v35.8+ALL.DLC) By G.A/Dead.Cells.v35.8.ALL.DLC/deadcells.exe` |
| Tamanho | 18.080.256 bytes |
| SHA-256 antes e depois | `3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025` |
| Formato | PE32, x86, machine 332 / 0x14c; image base de análise `0x400000` |
| Versão do jogo | “35.8” é indicação da pasta. FileVersion/ProductVersion/ProductName/OriginalFilename vieram vazios. Não confirmada versão comercial por metadados |
| MCP | Servidor `rea`, pacote `rea-agents@6.7.0`; expectativa de versão confirmada, alignment `aligned` |
| Provider selecionado explicitamente | Ghidra 12.1.4; JDK Temurin 21.0.12.1; Windows x64 P0 |
| Perfil | `ephemeral-source-immutable`, auto-análise padrão do Ghidra |
| Digest do perfil | `3de5374fadd78e0d56219c4afc6b4f2efac7101ff92b72faf375fb0070bbc896` |

O nome da pasta e o hash identificam este exemplar, sem autenticar sua procedência ou equivalência a um build oficial. Não foram analisados launcher, DLLs de plataforma, proteções ou arquivos de licença. O outro candidato, `deadcells_gl.exe`, apenas apareceu na listagem superficial e não foi aberto. Os saves, `res.pak`, áudio, ferramentas de mod e demais diretórios não foram inspecionados.

## 2. Procedimento realmente executado

Uma sessão, um alvo, nenhum subagente, nenhum processo do jogo iniciado.

1. Leitura de AGENTS, contexto/estado, task atual, missão REA 01 e piloto; sincronização de `main`.
2. Listagem não recursiva da pasta fornecida; identificação/tamanho/hash do executável.
3. `binary_session(expected_package_version="6.7.0")`, seguido de `open_binary(path=<alvo>, provider_id="ghidra")`.
4. Busca de nomes de função por `attack|anim|weapon|input` (regex, sem diferenciar maiúsculas): zero resultados no inventário analisado.
5. `binary_overview`: 265 procedimentos, incluindo externos, e 328 strings definidas; seis segmentos. A área `.text` ocupa 72.192 bytes; `.rsrc`, 17.990.144 bytes.
6. Busca de strings por `attack|anim|weapon|hlboot|HashLink`: um resultado, `hlboot.dat`, em `0x414328`. Busca adicional de procedimentos por `hl_|Resource|entry|WinMain` para identificar o carregador e suas importações.
7. `xrefs(0x414328)` e duas instruções de referência; análise de **somente três rotinas**: `0x40ff20`, `0x40fd10`, `0x402220`. Foram consultados pseudocódigo, assembly, chamadas, strings e limitações dessas rotinas.
8. `inspect_pe_resources(max_entries=64)`: 20 entradas examinadas, oito recursos descritos por metadados. Nenhum recurso exportado ou imagem decodificada.
9. Leitura dirigida de **quatro bytes** do cabeçalho do módulo em `0x460f10`, e conversão desse endereço para offset do arquivo. Não foi solicitado dump nem decodificação do conteúdo inteiro; o cálculo de hash pelo inventário lê os bytes internamente.
10. Consulta final da sessão, `close_binary()`, confirmação de `open=false` e `cleanup_pending=false`; novo SHA-256 idêntico.

O provider exige terminar sua auto-análise padrão antes de responder. Isso ocorreu uma vez; não foram solicitados descompilação integral, exportação do programa, varredura de todas as funções ou busca recursiva no disco. Os dados brutos dos dossiers ficaram no contexto transitório do REA; não foram persistidos no repositório.

## 3. Evidências e interpretação

Os IDs E01–E11 correspondem aos identificadores REA completos do apêndice. Endereços abaixo são virtuais da imagem estática; **não são endereços observados em execução**.

| Observação | Origem | Interpretação / limite | Confiança |
| --- | --- | --- | --- |
| Nenhum nome correspondeu a ataque/animação/arma/input | E01, padrão acima | Não identifica funções de combate; não prova ausência delas no programa | Alta para o resultado da consulta |
| Código nativo pequeno e recurso muito maior | E02, `.text` versus `.rsrc` | Justifica investigar o carregamento; tamanho sozinho não identifica tecnologia | Alta para medidas |
| String `hlboot.dat` e cinco referências | E03/E04: `0x414328`; sites `0x40fcf0`, `0x40fd17`, `0x410183`, `0x41018d`, `0x4101e7` | Semente concreta para seguir o bootstrap | Alta |
| Importações `LIBHL.DLL`, inicialização e chamada dinâmica | E05/E06, rotina `0x40ff20` | Evidência de infraestrutura HashLink; essas chamadas não são handlers de ataque | Alta para referências; interpretação derivada |
| Rotina consulta recurso de tipo 10 chamado `hlboot.dat`, obtém tamanho e carrega-o | E07, `0x40fd10–0x40fdb5`; chama `0x402220` | Caminho nativo concreto para o módulo embutido | Alta, análise estática |
| Recurso `HLBOOT.DAT`, índice 5, 17.686.448 bytes | E08, offset **388880 / 0x5ef10**, RVA **0x60f10**, idioma 1024 | Localiza o módulo sem extraí-lo; inventário considera seu conteúdo opaco | Alta |
| Cabeçalho `48 4c 42 05` | E10/E11, VA `0x460f10` mapeada ao offset acima | Assinatura HLB e byte de versão 5; leitura completa dos quatro bytes solicitados | Alta |
| Rotina verifica H/L/B e faixa de versões 2–5 | E09, `0x402220` | Corrobora que o recurso é bytecode HashLink, não código x86 diretamente analisado | Alta para checagens; identificação derivada |
| Bootstrap prepara módulo e chega a `hl_dyn_call_safe` | E06, site `0x4103aa` | Demonstra a passagem para chamada dinâmica da VM; não resolve a função de combate executada | Alta para referência; destino de jogo desconhecido |

SHA-256 do payload, calculado pelo inventário REA sem exportação: `09a74c75bb083aead0b12c18ecd16eb39fc18412db7e6bde84b3b3fcea644fdc`.

Fluxo **estático do carregador**, e não do ataque:

```mermaid
flowchart LR
    A["Bootstrap 0x40ff20"] --> B["Carregador de recurso 0x40fd10"]
    B --> C["HLBOOT.DAT / HLB versão 5"]
    B --> D["Leitor 0x402220"]
    A --> E["Preparação do módulo"]
    E --> F["Chamada dinâmica HashLink"]
    F -. "não resolvido nesta investigação" .-> G["Lógica de ataque / estado / animação"]
```

O chamador também contém um caminho alternativo de leitura de `hlboot.dat` por arquivo quando o carregamento embutido não produz módulo. Isso foi observado estaticamente; nenhum caminho foi executado. Não foram acionadas opções de debug, hot reload ou geração de executável presentes nas strings.

## 4. Resposta à pergunta da missão

| Elo procurado | Resultado |
| --- | --- |
| Botão/input → solicitação de ataque | **Não identificado** |
| Solicitação → aceitação, fila ou transição de estado | **Não identificado** |
| Estado → seleção/reprodução da animação | **Não identificado** |
| Animação/estado → janela de impacto ou hitbox | **Não identificado** |
| Onde termina a cobertura nativa disponível | **Identificado:** carregamento do módulo HashLink e chamada dinâmica |

Não há evidência para declarar que Dead Cells usa callbacks de frame para dano, timers independentes, determinado tamanho de buffer, estados com nomes específicos, cancelamentos exatos ou sincronização multiplayer. Também não foram medidos startup, frames ativos, recovery, velocidade ou latência.

## 5. Bloqueio e limites

**B01 — cobertura de bytecode:** o provider ativo analisa x86 do PE; os dossiers obtidos são do carregador/VM. O catálogo de 207 ferramentas anunciado nesta sessão não oferece uma operação específica de análise HashLink. A consulta de strings cobre apenas strings definidas pelo Ghidra, não os símbolos eventualmente existentes dentro do recurso opaco.

A combinação E06–E11 torna esse um limite técnico demonstrado, não apenas uma busca vazia. Continuar repetindo buscas nativas não mostraria, por si só, as relações de chamada do bytecode. Não foram instalados plugins/providers, escritos decompiladores, extraídos módulos ou usados repositórios de descompilação de terceiros. A alternativa documental prevista na missão foi utilizada.

Outros limites:

- Referência PDB `hl.pdb`, GUID `8bd01dd9-b46b-4618-acd7-c9a976b191e5`, age 1; estado de carregamento desconhecido. Nomes e tipos originais podem faltar.
- E06 tem cobertura de callees parcial, com um site não resolvido; E09 reporta 28. Existem instruções de trap entre os sites reportados: esses números não representam 29 chamadas de combate.
- O provider alerta sobre fronteiras de função e hipóteses de chamadas terminais; reparo de no-return está desativado no Windows P0. Não foram alteradas anotações nem limites do banco.
- Assinaturas recuperadas são aproximações do decompilador. Contagens abrangem somente o inventário definido pelo provider.
- Análise estática não comprova ordem efetiva de eventos em gameplay.
- O hash de origem foi preservado. Nenhum binário, dump, sprite, áudio, mapa ou trecho de pseudocódigo acompanha esta entrega.

## 6. Fontes públicas, separadas do binário

Consultadas em 2026-10-19. São fontes dos autores/maintainers, não comprovação do fluxo interno desta versão.

- **S1 — [Sébastien Bénard: Dead Cells](https://deepnight.net/games/motion-twin/dead-cells/).** O criador identifica Haxe, Heaps e sua base GameBase como tecnologias do desenvolvimento. Isso fornece contexto histórico; não autentica o exemplar local nem resolve seus handlers.
- **S2 — [Manual Haxe: HashLink/C Compilation](https://haxe.org/manual/target-hl-c-compilation.html).** Distingue bytecode executado pela VM JIT e geração C compilada nativamente. A presença de um EXE, isoladamente, não determina qual caminho foi usado. Aqui, a identificação do módulo embutido vem de E06–E11.
- **S3 — [API oficial Heaps: h2d.Anim](https://heaps.io/api/h2d/Anim.html).** O player genérico tem sequência de tiles, velocidade, quadro fracionário, pausa, loop e notificação de término. A gestão de sequências cabe à aplicação. Isso ilustra a separação entre playback e decisões da aplicação; **não foi demonstrado que o combate analisado use essa classe ou seu callback**.
- **S4 — [Thomas Vasseur: pipeline 3D para animação 2D](https://www.gamedeveloper.com/production/art-design-deep-dive-using-a-3d-pipeline-for-2d-animation-in-i-dead-cells-i-), 25/01/2018.** O artista descreve poses-chave, ajustes de timing e exportação de quadros a partir de 3D. A vantagem relatada é poder revisar pose e ritmo rapidamente em colaboração com gameplay. Isso apoia uma prática de autoria iterativa; não fornece contrato de eventos, duração de golpes ou implementação da versão instalada.

Nenhuma imagem dessas fontes foi copiada. Não se importam coreografia, poses, personagens ou código. O tutorial/artigo não autoriza esconder problemas estruturais do NARULEM com VFX.

## 7. Princípios transferíveis

Estas são recomendações de engenharia para NARULEM, fundamentadas em seus próprios requisitos e no contexto público, **não descobertas de implementação de Dead Cells**.

- Separar a intenção do jogador, a decisão de combate e o player visual. S3 mostra por que um componente de animação não especifica sozinho regras de ação.
- Validar poses e ritmo por fase, e conservar capacidade de retakes. S4 apoia revisão de autoria, além de simplesmente multiplicar a velocidade de um clip.
- Tratar preparação, contato e recuperação como responsabilidades verificáveis. A animação precisa comunicar as janelas aprovadas pelo gameplay do NARULEM.
- Conferir movimento com corpo e arma legíveis, sem depender de trilha/VFX. Nenhum offset ou asset do jogo estudado serve de molde.
- Escolher ferramentas pelo formato real. Neste exemplar, funções x86 do carregador não equivalem às funções de gameplay em bytecode.

## 8. Proposta original de contrato para NARULEM

**Proposta documental para revisão futura, sem implementação e sem mudança de schema.** Os nomes abaixo são ilustrativos, não extraídos do binário. Antes de qualquer integração, a lane de programação deverá mapear a proposta aos contratos já existentes, evitando um segundo sistema de combate.

| Elemento proposto | Dono / significado |
| --- | --- |
| `requestSeq` | Identifica uma intenção do cliente para correlacionar aceitação/recusa. Não concede acerto |
| `actionInstanceId` | Identifica uma execução aceita pelo servidor, mesmo ao repetir o mesmo golpe |
| `attackDefinitionId` | Servidor escolhe a definição válida a partir do equipamento/estado que ele controla |
| `startedAtServerMs` e revisão da definição | Âncora temporal e compatibilidade; nunca confiar no tempo do cliente como autoridade |
| Fase lógica | Preparação → ativa → recuperação → encerrada; interrupção é decisão do servidor |
| `clipId` / variante visual | Seleção de apresentação correspondente à ação, separada da permissão de causar dano |
| Eventos `ActionAccepted`, `ActionRejected`, `ActionInterrupted`, `ImpactConfirmed` | Eventos conceituais de servidor; implementação pode reutilizar mensagens existentes |

```mermaid
flowchart LR
    I["Intenção do jogador"] --> V["Validação no servidor Node"]
    V --> T["Ação aceita e tempo autoritativo"]
    T --> C["Janela lógica / contato / dano no servidor"]
    T --> P["Fase visual no Phaser"]
    C --> H["Impacto confirmado"]
    H --> F["Som / VFX / feedback visual"]
    P --> S["Quadro e pose do clip original"]
```

Regras propostas:

1. O cliente pede ação e direção; equipamento, custos, cooldown, fila e cancelamento são avaliados no servidor conforme as regras existentes. Uma tecla pressionada não equivale a ataque aceito.
2. Após aceitação, a apresentação calcula a fase a partir do tempo autoritativo estimado e da definição compartilhada. Marcadores de autoria associam poses às fases; não precisam manter FPS uniforme no golpe inteiro.
3. Contato e dano pertencem à janela lógica do servidor. `animationcomplete` ou outro callback local pode encerrar uma apresentação, mas não pode conceder dano, stamina, item nem avançar o combo autoritativo.
4. Interrupção invalida efeitos futuros daquela instância. Eventos atrasados/duplicados precisam ser correlacionados e deduplicados por identidade; não disparar o impacto de uma ação anterior na pose atual.
5. Hits confirmados geram feedback uma vez por evento. Uma trilha visual antecipada, se futuramente aprovada, não é confirmação de acerto.
6. Queda de FPS, mudança de escala gráfica, pausa do preview e hitstop visual não deslocam as janelas lógicas. O mundo multiplayer continua no relógio do servidor.
7. Buffer e cancelamentos mantêm o contrato existente do NARULEM. Esta pesquisa não propõe importar valores ou regras de Dead Cells.

Critérios para uma futura validação: mesma sequência de acertos em diferentes FPS; interrupção sem efeitos residuais; evento duplicado sem dano/feedback duplicado; cada instância rastreável entre intenção, aceitação, fase e impacto; prévia por golpe com 1× e stepping. Esses testes **não foram implementados ou executados nesta missão documental**.

## 9. Próximos experimentos opcionais — não iniciados

1. Em outra missão, avaliar suporte explícito e somente leitura para HashLink v5, com escopo de uma ação e evidência de referências. Definir previamente limites para leitura do módulo; nenhuma autorização para extração é presumida.
2. Se um registro de gameplay já autorizado for fornecido, medir visualmente antecipação/impacto/recovery de uma sequência curta. Medida visual continuaria sem provar a implementação interna.
3. Revisar o contrato proposto contra eventos atuais do NARULEM, em tarefa própria da lane de programação. Não promover automaticamente qualquer proposta.

## 10. Recursos, encerramento e entrega

- Início: **06:06:38 UTC / 03:06:38 BRT**. Investigação nativa encerrada às **06:15:15 UTC / 03:15:15 BRT**, aproximadamente nove minutos após o início; redação/verificação realizadas em seguida. Parada antecipada pelo B01, não pelo limite de duas horas.
- Três dossiers de função; nenhuma execução do jogo. Auto-análise inicial levou cerca de dois minutos.
- Amostra do processo Java: 178,45 segundos de CPU acumulada; pico de working set reportado pelo Windows de **771.219.456 bytes (~735,5 MiB)**. Não é consumo total de Codex/Node/sistema, nem medição de GPU.
- Espaço temporário exato e custo/créditos da API não foram medidos. Não há base para atribuir uma porcentagem de cota a esta pesquisa.
- `close_binary` concluído; sessão fechada sem limpeza pendente e processo Java observado já ausente. Não foi exportado snapshot/banco Ghidra. O hash final do EXE é idêntico ao inicial.
- Somente documentação original entra no commit: relatório, apontamento mínimo no estado, fechamento do piloto e arquivamento/task IDLE. Não mudaram AGENTS, DECISIONS, pipelines, código, assets ou gameplay.
- Os seis atlas locais preexistentes e não rastreados da Foundation02 permaneceram fora do commit. Nenhuma limpeza antiga bloqueada foi repetida.
- **PARAR após publicar/verificar.** Foundation02 não retomada; Proxy05c e quaisquer outras missões não iniciados.

## Apêndice — rastreabilidade REA

Os Evidence IDs identificam resultados transitórios da sessão; não são links públicos nem substituem os fatos registrados acima. O relatório preserva hash, perfil, consultas e endereços para reprodução. Não acompanha o banco proprietário de análise.

| Referência | Operação | Evidence ID |
| --- | --- | --- |
| E01 | search_procedures: ataque/animação/input | `ev_0b461e4cf61a834dcb40446afc20828a3c738a3f8fceb93364ce21570d6ba135` |
| E02 | binary_overview | `ev_da029f282cf283542e66c6da39e6622f69a52d65357da45eb92d929a3e06edc7` |
| E03 | search_strings | `ev_c699cf014c19caba9487bd2db51ee6ee82a7908e0e04b592b848ece17cb03e02` |
| E04 | xrefs: hlboot.dat | `ev_d2368ee81d55135eb98a7d81c2bc08411480776e7105d82c8ff14a2a6dda7128` |
| E05 | search_procedures: loader/HL | `ev_ffd3a66fbd5513270496dc6efbd25cf5364556577f4c503c185b3e1d77c22f78` |
| E06 | analyze_function: 0x40ff20 | `ev_80256cfef6d08142dcc1ec93a41b1f742e530c4f0b5323358c41540aaf43539d` |
| E07 | analyze_function: 0x40fd10 | `ev_82d9c7474acb071f1a197cf598b4ed327588c41c7fe397fccabc1dc1e0d2c4c2` |
| E08 | inspect_pe_resources | `ev_fe91c8c6670f9eb72a831010762762fb9ee6263566a8cf37b1d8161a5fd0525f` |
| E09 | analyze_function: 0x402220 | `ev_1e9fcf1743d18181ca77629c7cad17031fa66d9aad0ee26026f8ad97666f945b` |
| E10 | read_bytes: cabeçalho de 4 bytes | `ev_ff8b24070a3b9a740bc3e59a2d5996ba6509978ab7c8d23612ede6b283fb7916` |
| E11 | address_to_file_offset | `ev_d746e09b18e1bdf2f45f689f90271168656c06873dc510b7cf1a535e004bc1c2` |
