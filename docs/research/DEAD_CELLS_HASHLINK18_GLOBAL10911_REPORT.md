# HashLink 18 — identidade e origem do global 10911

Data: 24/10/2026, BRT. **ENCERRADA COM RESULTADO PARCIAL E FRONTEIRA EXPLÍCITA.**
Base remota: `af97249ea5a29749217c97343fa9bb3000b08e32`, branch main.
Owner: Codex; um agente, sem subagentes. Não iniciar HashLink 19 automaticamente.

## Resultado

**O global 10911 está declarado com o tipo 242, nominalmente `h3d.mat.Face`.** O enum tem quatro registros de construtor.

O índice de referências tipadas encontrou **uma leitura direta** em `DirectXDriver.selectMaterial f@30743:348`, já estudada na 17, e **uma escrita direta** em `f@37994:7877`. Esta última pertence à função registrada como entrypoint do módulo HLB. A janela local atribui o elemento de índice **3** de um array ao global, após `SafeCast` para Face.

A origem explícita observada desse array passa pelo campo 6 de um objeto `hl.Enum`, produzido por `f@8643`. Em **f@8643:4–5**, a importação nativa **`std.type_enum_values f@8644`** recebe o descritor do enum e fornece um array, armazenado naquele campo. O objeto é retornado em **48**, mas há chamadas intermediárias cujos efeitos não foram integralmente examinados.

**Não ficou comprovado que o elemento 3 seja o construtor nominal “Both”.** Não foram demonstrados o contrato/ordem da tabela produzida pela importação nativa, seus valores em execução nem a ausência de efeitos indiretos durante o produtor. O número 3 é índice de acesso ao array observado; não deve ser promovido automaticamente a identidade de construtor ou valor escalar do enum.

O ganho sobre a [HashLink 17](DEAD_CELLS_HASHLINK17_ALLOWDRAW_REPORT.md) é a identidade do tipo e a cadeia local de atribuição/produção. A conclusão anterior continua condicionada: quando alcançado, o predicado compara Pass.culling com esse global; não há prova nova de culling utilizado, sequência real de desenho, GPU ou pixels.

## Ambiente, sincronização e preservação

- AGENTS, AI_CONTEXT e PROJECT_STATE foram reconferidos na main e estavam iguais às versões lidas na 17. Lidos também a tarefa ativa, CHAT_LANES, CONCURRENCY_AND_SYNC, o relatório 17 e a alteração do gate no roteiro. Sol IDLE confirmado.
- O diretório `C:/Users/mathe/Documents/ChatGPT/Narulem` continuava contendo somente `.git`, branch master sem commits, remoto ou arquivos de trabalho. Nenhum arquivo único foi substituído.
- O Git HTTPS do terminal continuou sem autenticação: `fatal: could not read Username for 'https://github.com': terminal prompts disabled`. Foi usada a conexão GitHub autorizada, conforme a missão. **Não se afirma checkout completo restaurado**; nenhuma clonagem, reset destrutivo ou force push.
- Exemplar autorizado, reaproveitando a declaração de procedência e identidade histórica do usuário: `C:/Users/mathe/Downloads/Dead.Cells(v35.8+ALL.DLC) By G.A/Dead.Cells.v35.8.ALL.DLC/deadcells.exe`.
- **18.080.256 bytes; SHA-256 antes = depois: `3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`.** Nova verificação local realizada, sem presumir presença de arquivos antigos. Não houve nova autenticação da instalação Steam nem prova do rótulo comercial “35.8”.
- Recurso HLB v5: offset **388.880**, tamanho **17.686.448**, SHA-256 `09a74c75bb083aead0b12c18ecd16eb39fc18412db7e6bde84b3b3fcea644fdc`, conferido antes do parsing.
- CrashLink **0.0.9**, Python **3.12.14**, instalação restaurada em `C:/Users/mathe/Tools/Narulem/crashlink-0.0.9`. Os **69 arquivos do pacote** foram novamente comparados com o wheel preservado, SHA-256 `d6e0f73e9706c7a15faa9a88d6352e5ae61f047089b0cb523e6fc788503b8290`.
- REA/Ghidra não foram reinstalados ou usados para repetir a análise nativa. Nenhum executável alvo, VM HashLink ou DLL do jogo foi executado.

## Método e cobertura da busca

Uma única desserialização em RAM, com consumo integral do recurso: **37.529 funções HLB, 477 importações nativas, 25.210 tipos, 20.454 globais e 16.578 registros de constantes**.

O leitor varreu **3.700.891 operações** para localizar operandos explicitamente tipados como referência global e exatamente iguais a 10911. Encontrou **duas ocorrências, sem truncamento ou erro**. Essa indexação é de referências; não é interpretação de todos os corpos do jogo.

| Categoria | Resultado observado | Limite |
|---|---|---|
| Declaração | Tabela de tipos de globais: entrada 10911 aponta para tipo 242 | Não fornece, por si, valor runtime |
| Tipo nominal | Tipo 242 é `h3d.mat.Face`, com quatro construtores | Identidade do tipo não identifica automaticamente a variante armazenada |
| Leitura explícita | GetGlobal em f@30743:348 | Somente referência indexada; corpo da 17 não reaberto |
| Escrita explícita | SetGlobal em f@37994:7877 | Uma ocorrência no módulo; não é prova de imutabilidade universal |
| Inicialização por registro de constante | Nenhum dos 16.578 registros tem destino explicitamente igual a 10911 | Não exclui inicialização por código, loader ou código nativo |
| Produção observada | Objeto hl.Enum e chamada std.type_enum_values | Retorno/contrato nativo e efeitos indiretos não executados nem provados |

A busca cobre operandos globais diretos no módulo desserializado. Não exclui escrita indireta, reflexão, mutação por nativo, outros módulos/executáveis ou mecanismos da VM. `std.type_set_global`, visto no produtor, não é o opcode `SetGlobal 10911`: não se presumiu equivalência entre eles.

**Limitação da evidência dos construtores:** a primeira apresentação dos metadados expandiu o tipo nominal, mas resumiu os quatro registros de variantes como objetos sem seus nomes/parâmetros. Esses nomes não ficaram retidos em evidência revisável nesta execução. Por isso, este relatório confirma a contagem, mas **não atribui nomes ou parâmetros às variantes**. Isso não significa ausência dos dados no HLB nem incapacidade do CrashLink. A sessão foi encerrada com margem de cota, sem uma segunda desserialização para repetir a coleta.

## Evidências localizadas

Posições são índices de opcode base zero. E18-A a E18-D são rótulos autorais deste relatório, não IDs emitidos pelo REA. As descrições não reproduzem dumps ou código decompilado.

### E18-A — declaração e referências

A declaração liga global 10911 a Face. O inventário encontrou somente GetGlobal **f@30743:348** e SetGlobal **f@37994:7877** para referências globais explícitas exatas. A leitura anterior é reutilizada da 17; nenhum outro leitor/escritor direto apareceu nessa busca definida.

A função **f@37994** é indicada pelo cabeçalho como entrypoint, assinatura sem argumentos e retorno Void, com **52.623 operações**. Foram abertas apenas 26 posições localizadas, não o corpo inteiro. Ser entrypoint no arquivo não prova que o jogo tenha sido executado nem que toda a sua inicialização alcance essa janela.

### E18-B — atribuição local no entrypoint

| Posições de f@37994 | Evidência resumida |
|---|---|
| 7858–7860 | Prepara descritores de tipo 747 e 242 e chama diretamente f@8643 |
| 7861 | Lê campo 6 do objeto retornado, obtendo o array usado nas atribuições seguintes |
| 7862–7865 | Acessa índice 0, aplica SafeCast para Face e escreve global 10854 |
| 7866–7869 | Acessa índice 1, aplica SafeCast para Face e escreve global 10955 |
| 7870–7873 | Acessa índice 2, aplica SafeCast para Face e escreve global 18289 |
| **7874–7877** | **Acessa índice 3, aplica SafeCast para Face e escreve global 10911** |

Os três globais vizinhos aparecem exclusivamente para esclarecer a ordem local dessa mesma tabela; seus consumidores/escritores não foram investigados. Não houve salto explícito na sequência **7858–7877**, mas a chamada precisa retornar e o acesso/cast precisam prosseguir normalmente. Predecessores distantes do entrypoint e efeitos excepcionais não foram seguidos.

As posições 7852–7857 apareceram como contexto anterior; não foram seguidos seus registradores/corpos chamados. A conclusão sobre o global inicia nos descritores de 7858–7859.

### E18-C — produtor HLB e fronteira nativa

**f@8643** recebe dois descritores de tipo, retorna **hl.Enum** e contém 49 operações, examinadas neste recorte:

- **0–3:** solicita `std.alloc_obj`, converte o resultado e guarda o descritor do enum no objeto;
- **4–5:** solicita `std.type_enum_values f@8644` com o segundo argumento e armazena o array retornado no **campo 6**;
- **6–20:** solicita nome do tipo e prepara estruturas auxiliares do wrapper;
- **21:** solicita `std.type_enum_fields f@8646`, também com o descritor do enum;
- **22–41:** percorre o array de nomes retornado, usando índice em estrutura auxiliar e acrescentando nomes à coleção do wrapper;
- **46:** chama f@8642, passando nome e o objeto wrapper; corpo não aberto;
- **47:** solicita `std.type_set_global`, passando o descritor do enum e o wrapper;
- **48:** retorna o mesmo registrador de objeto.

Assinaturas nativas verificadas por metadados: `std.type_enum_values` e `std.type_enum_fields` recebem **Type** e retornam **Array**. Não foram executadas nem analisadas suas implementações.

A fonte explícita do campo 6 está demonstrada em 4–5. **Não se comprovou que chamadas posteriores, especialmente a de f@8642 que recebe o wrapper, não alterem o objeto indiretamente.** A cadeia até o array lido pelo entrypoint permanece dependente do retorno normal e desses efeitos não examinados. Tampouco se comprovou que as tabelas de nomes/valores tenham correspondência posicional garantida pela implementação nativa.

Não se avançou para código da VM ou outros sistemas para completar essas garantias.

### E18-D — reconexão com selectMaterial

A 17 comprovou, sem precisar ser repetida, a comparação `Pass.culling != global 10911` e a escrita condicionada de allowDraw. Agora o global tem tipo nominal Face e um produtor local identificado.

**Confirmado:** o operando global é um valor Face obtido pela janela de inicialização descrita, se o caminho concluir normalmente.
**Não confirmado:** variante nominal “Both”, valor escalar do enum, culling usado numa execução, chamada concreta de draw no mesmo receptor ou aceitação gráfica.

```mermaid
flowchart TD
  D[Declaração: global 10911 tem tipo 242 Face]
  T[Descritor de Face no entrypoint] --> F[f8643: constrói wrapper hl.Enum]
  F --> N[Pedido nativo std.type_enum_values]
  N -->|retorno não executado| A[Array gravado no campo 6]
  A -.->|efeitos intermediários não excluídos| R[Wrapper retornado]
  R --> I[Leitura de índice 3 e SafeCast para Face]
  I --> W[SetGlobal 10911 em 7877]
  D --> W
  W -.->|se inicialização concluir| C[Comparação com Pass.culling: evidência 17]
  C -.->|guardas da 17| P[Decisão local allowDraw]
  N -.-> U[Ordem e variante nominal ainda não comprovadas]
```

## Matriz de confiança e lacunas

| Estado | Afirmação |
|---|---|
| **CONFIRMADO** | Global 10911 declarado como h3d.mat.Face, tipo 242; quatro registros de construtor |
| **CONFIRMADO** | Uma leitura e uma escrita diretas no índice de referências do módulo |
| **CONFIRMADO** | EntryPoint f@37994 contém a atribuição de elemento 3 do array após cast |
| **CONFIRMADO** | f@8643 solicita type_enum_values e grava seu retorno no campo depois lido |
| **INFERIDO / CONDICIONAL** | A cadeia é compatível com inicialização de valores compartilhados de um enum; conclusão normal depende das chamadas e acessos |
| **DESCONHECIDO** | Nome/parâmetros das quatro variantes em evidência retida nesta execução |
| **DESCONHECIDO** | Garantia de ordenação da tabela nativa e identidade nominal do elemento 3 |
| **DESCONHECIDO** | Efeitos indiretos das chamadas intermediárias sobre o wrapper |
| **DESCONHECIDO** | Execução real da inicialização, valores finais, imutabilidade global, renderização e pixels |

Para fechar a identidade nominal futuramente seria necessário reter os quatro descritores completos e demonstrar a ligação entre essa ordem e a tabela retornada pela importação, além dos efeitos intermediários relevantes. Isso exige **nova autorização/missão**; não é continuação automática.

## Orçamento e encerramento

- **Uma desserialização de uma permitida.**
- **Dois corpos inéditos de quatro permitidos:** f@37994, posições 7852–7877 (**26**); f@8643, posições 0–48 (**49**). Total **75 posições**.
- Nenhum corpo da 16 ou 17 reaberto. Indexação de referências e consulta de assinaturas não são interpretação de corpos adicionais.
- Leitor por **167,640 segundos**; etapa inicial de parsing/indexação reportou **11,5 segundos**. Muito abaixo do teto de 45 minutos.
- Cota compartilhada observada: janela de cinco horas **59% → 76%**, semanal **33% → 36%**. Não mede consumo exclusivo desta missão. Parada preventiva, preservando margem para documentação, publicação e conferência.
- SHA-256 final do executável idêntico ao inicial. Leitor encerrado; nenhuma execução de Dead Cells.

A coleta via Python usou auditoria contra escrita, rede, subprocessos e carregamento por ctypes, além de `-B`. Restrição no processo **não equivale a uma sandbox garantida pelo sistema operacional**. Bytecode e dados de análise ficaram em memória; nenhum dump ou script do jogo foi gravado/publicado.

## Ganho original possível para NARULEM

Em QA próprio, distinguir identificador nominal de enum, posição em uma tabela e valor persistido. Testar explicitamente a correspondência de tabelas e registrar valores simbólicos em diagnósticos evita interpretar o índice de um array como semântica garantida. **Proposta de critério de teste, não implementação nem constatação de bug no NARULEM.** Nenhum código ou conteúdo proprietário foi transplantado.

## Entrega e preservação

Somente cinco documentos: relatório 18, PROJECT_STATE, roteiro, prompt integral/fechamento arquivado e lane Codex IDLE. Publicação pela conexão GitHub em main, sem force, com conferência do commit, dos cinco conteúdos e hashes de blobs.

Gameplay, arte, servidor, fontes Blender, PR #6/#7, outras lanes e arquivos locais únicos preservados. Nenhum executável, HLB, dump, código, asset, save ou referência privada enviado. Nenhuma limpeza antiga bloqueada foi tentada; **0 bytes removidos**. Sem testes de gameplay/build por ser entrega documental. **HashLink 19 não iniciada.**
