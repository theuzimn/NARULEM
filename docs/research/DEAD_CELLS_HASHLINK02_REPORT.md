# HashLink 02 — primeiro vínculo estático entre ataque e animação

Data: **19/10/2026**. Pesquisa autorizada, somente leitura, encerrada ao atingir o objetivo delimitado. Base sincronizada: `main`, commit `f3fac35eee9d66898f6fb0eeff57ad0e100793b1`. Continuação da [REA 01](DEAD_CELLS_REA_COMBAT01_REPORT.md).

## Resultado

- **Atingiu bytecode: SIM.** CrashLink 0.0.9 interpretou o módulo HLB v5 completo, consumindo exatamente o tamanho do recurso e passando pela validação estrutural interna do parser.
- **Localizou elo de combate: SIM, limitado.** A função `f@1867`, identificada nos metadados como `tool.Weapon.isPlayingAttackAnim`, consulta a cadeia de golpes da arma e compara identificadores de animação com o campo de grupo do sprite do proprietário. Há leitura de dados, comparação, laço e retornos booleanos observáveis; a conclusão não depende apenas do nome da função.
- **NÃO COMPROVADO:** entrada do jogador → início do ataque; transições completas da máquina de estados; despacho real do clip; impacto, dano, janelas, cancelamentos ou timing em execução. O predicado encontrado não prova que um clip esteja avançando, nem que a arma cause dano naquele momento.
- **Escopo cumprido:** três candidatos apresentados por metadados, apenas **uma função** examinada em detalhe. Nenhuma descompilação Haxe, exportação de projeto ou execução do jogo. Parada no primeiro vínculo demonstrável.

## Ferramenta e isolamento

Foi usada a skill local `reverse-engineer-anything` como orientação de pesquisa. REA/Ghidra não foram reexecutados sobre o carregador: o bloqueio anterior exigia um parser específico de HashLink.

Ferramenta: **CrashLink 0.0.9**, Python **3.12.14**, Windows local. Origem conferida no [repositório oficial](https://github.com/N3rdL0rd/crashlink) e no [PyPI](https://pypi.org/project/crashlink/0.0.9/). A [licença MIT](https://github.com/N3rdL0rd/crashlink/blob/a7e5a0f26ed8fcaefac690132d234464c6baf266/LICENSE) e o [pyproject](https://github.com/N3rdL0rd/crashlink/blob/a7e5a0f26ed8fcaefac690132d234464c6baf266/pyproject.toml) foram conferidos: Python >= 3.10, instalação básica sem dependências adicionais; extras não instalados.

Wheel `crashlink-0.0.9-py3-none-any.whl`, **574.264 bytes**, baixado do endereço de distribuição informado pelo PyPI. SHA256 conferido antes da instalação e novamente no fechamento:

`d6e0f73e9706c7a15faa9a88d6352e5ae61f047089b0cb523e6fc788503b8290`

Criada uma venv temporária fora do checkout, em `.hl02-work-20261019-0632`, sem instalação global, privilégios administrativos ou alteração do sistema. Instalação pelo wheel conferido com `pip install --no-index --no-deps --no-cache-dir --disable-pip-version-check`. Não instalado hlbc: o primeiro analisador funcionou.

O leitor auxiliar original usou Python `-I -B`, leitura binária `rb`, `BytesIO` e `Bytecode.deserialise(search_magic=False, init_globals=False)`. A desativação de inicialização de constantes/globais e tabelas auxiliares do analisador não impede a resolução das referências de campos utilizadas neste estudo. Não foi chamada VM, compilador, decompilador ou funcionalidade de escrita.

Depois dos imports e antes de abrir o alvo, um audit hook do leitor recusou aberturas para gravação, operações de mutação de arquivos, sockets e criação de subprocessos. **Venv e audit hook não são uma sandbox de sistema operacional nem garantia contra uma vulnerabilidade do parser.** São isolamento de dependências e restrições adicionais do processo utilizado. O alvo não foi executado.

## Teste obrigatório em material livre

Fixture MIT do mesmo projeto, fixada no commit público `a7e5a0f26ed8fcaefac690132d234464c6baf266`:

- [ArrayBoundsConst.hl](https://github.com/N3rdL0rd/crashlink/blob/a7e5a0f26ed8fcaefac690132d234464c6baf266/tests/haxe/ArrayBoundsConst.hl), **40.635 bytes**;
- [fonte Haxe correspondente](https://github.com/N3rdL0rd/crashlink/blob/a7e5a0f26ed8fcaefac690132d234464c6baf266/tests/haxe/ArrayBoundsConst.hx), consultada para conferir o comportamento esperado;
- SHA256 da fixture, idêntico antes/depois: `5495bfddad9f1fdd0df402c985f0cae65469c664cafdfb82ffc5c15925906b17`.

`python -I -m crashlink --help`, `info`, `funcs` e `disasm` funcionaram. A fixture é **HLB v4**, com debug, 334 funções, 53 nativas, 417 tipos, 375 strings, 47 inteiros, um float e 91 globais. Sua `main` (`f@184`, 51 operações) referencia `make` (`f@22`); leitura de índices e chamadas de trace são coerentes com a fonte livre. **A fixture não foi executada.** Esse teste validou navegação básica; o suporte ao v5 foi demonstrado separadamente no alvo abaixo.

## Identidade do alvo e leitura v5

Alvo local: `deadcells.exe`, **18.080.256 bytes**, PE32 x86 (`Machine 0x014c`, optional-header magic `0x010b`). Nome de pasta/versão anunciada não autentica a procedência nem comprova correspondência com uma distribuição oficial.

SHA256 do executável, conferido antes e depois da sessão, igual ao da REA 01:

`3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`

Recurso `HLBOOT.DAT`: RVA `0x60f10`, offset de arquivo `0x5ef10` (**388.880**), **17.686.448 bytes**; cabeçalho `HLB`, versão **5**. Nome e entrada de recurso foram reconferidos nos offsets previamente identificados, somente após confirmar que o hash do executável era exatamente o mesmo. SHA256 do recurso em memória:

`09a74c75bb083aead0b12c18ecd16eb39fc18412db7e6bde84b3b3fcea644fdc`

O analisador aceita bytes em memória: **não foi necessária nem criada uma cópia `.hl` do jogo no disco**. Nenhum `res.pak`, imagem, áudio, mapa, DLL ou save foi aberto para esta investigação. O recurso não foi enviado ao GitHub, chat, serviço externo ou outro agente.

| Resultado do parser | Valor observado |
|---|---:|
| Versão | 5 |
| Debug no módulo | Sim |
| Funções de bytecode | 37.529 |
| Funções nativas declaradas | 477 |
| Tipos | 25.210 |
| Strings | 45.297 |
| Bytes consumidos / tamanho do recurso | 17.686.448 / 17.686.448 |
| Tempo de identificação + parsing | 24,766 s |

O parser desserializa o contêiner para permitir consultas; isso não equivale a estudar, decompilar ou publicar todas as funções. Não foram produzidos listagem geral, índice completo de referências cruzadas, dump, pseudocódigo ou projeto exportado. Sucesso estrutural neste exemplar não é garantia de correção de todo o analisador nem de suporte a qualquer HLB v5.

## Investigação pontual e evidência

A busca inicial por nomes exatos de início/preparação de ataque em Hero/Weapon não encontrou candidatos. Um filtro de **metadados de protótipos** por proprietário Hero/Weapon e nome contendo attack encontrou 18 correspondências; a saída foi limitada às primeiras três. Não foram abertas as demais.

| Identificador | Nome resolvido | Inspeção realizada |
|---|---|---|
| `f@1829` | `tool.Weapon.get_attackSpeed` | Só cabeçalho/metadados: duas operações; sem inspeção do corpo ou inferência de comportamento. |
| `f@1830` | `tool.Weapon.set_attackSpeed` | Só cabeçalho/metadados: duas operações; sem inspeção do corpo ou inferência de comportamento. |
| `f@1867` | `tool.Weapon.isPlayingAttackAnim` | Único corpo examinado: 30 operações, sem chamadas de função. |

Referências locais foram resolvidas pelas tabelas de protótipos, tipos dos registradores e campos, incluindo campos herdados/virtuais. A tabela associa `f@1867` à classe `tool.Weapon`; os operandos associam o corpo aos campos abaixo. **Não foi investigado um chamador externo** nem construída a cadeia global de chamadas. O vínculo comprovado está dentro desse predicado.

Evidência concisa, em palavras próprias; índices de operações começam em zero e são relativos a `f@1867`, não endereços nativos:

| Índices | Operações e relação observada |
|---|---|
| 0–2 | Obtém os dados da arma por `wInfos` e a sequência `strikeChain`. |
| 5–16 | Consulta comprimento, testa limite, avança um contador, lê um elemento do array e o acessa como estrutura virtual. |
| 17–23 | Resolve `owner`, seu `spr` e o campo `groupName`; lê `animId` no elemento da sequência. |
| 24–27 | Compara os dois valores. A correspondência leva ao retorno verdadeiro; a diferença mantém a iteração. |
| 7, 28–29 | O caminho de término por limite leva ao retorno falso. |

**CONFIRMADO, confiança alta no escopo estático:** existe um predicado que relaciona a identificação de animação do sprite do proprietário com identificadores dos golpes descritos pela arma. A concordância entre nome, referências de dados, comparação e fluxo booleano sustenta esse elo específico.

**NÃO COMPROVADO:** se todos os chamadores usam o predicado como estado de combate; se o grupo do sprite implica playback ativo; qual golpe dispara qual clip; seleção inicial do ataque; sincronização com hitboxes; duração; interrupção; efeitos de dano. Os nomes de campos ajudam a interpretação, mas não substituem observação dinâmica. Não foram recuperadas poses, curvas, sprites ou coreografia. Não foi reconstruído algoritmo de combate.

A condição de parada foi atingida aqui. Não foi usada a cota restante para ampliar a pesquisa ou abrir outras missões.

## Implicação original proposta para NARULEM

**PROPOSTO, não implementado:** em uma futura missão própria, o Animation Lab poderia exibir uma linha temporal de três trilhas independentes: intenção/instância da ação, fase lógica recebida e clip/quadro mostrado. Marcadores de divergência ajudariam a revisar antecipação, impacto visual e recuperação, sem fazer o sprite decidir dano ou alterar autoridade do servidor. A utilidade é tornar verificável a relação entre apresentação e estado; não reproduzir a cadeia ou o predicado encontrados no outro jogo.

Nenhum gameplay, servidor, combate, hitbox, stamina, dano, save, quest, asset ou personagem do runtime do NARULEM foi alterado. Foundation02 e Proxy05c não foram iniciados.

## Tempo, recursos e limpeza

Preparação inicial registrada a partir de **06:32 UTC**; retomada após novo `continue` às **09:14 UTC**. Houve interrupção entre os blocos, não uma investigação autônoma contínua durante esse intervalo. A duração ativa total não foi instrumentada continuamente; a estimativa de preparação, análise e documentação é inferior a 30 minutos, dentro dos 90 minutos autorizados de trabalho ativo.

Medição direta da sessão do alvo: **124,437 s** de parede, **27,203 s** de CPU do processo Python; leitura/análise encerrada às **09:18 UTC**. Pico de working set observado no Windows: **1.705.304.064 bytes**, aproximadamente **1,59 GiB**. O parser tem custo de memória relevante para este notebook. Uma única desserialização do alvo; um único agente; nenhum processo do jogo ou servidor iniciado. Processo do leitor encerrado com código 0 e SHA256 original preservado. Não há medição confiável de créditos/tokens desta missão.

Bytecode do jogo permaneceu apenas em memória; não há arquivo temporário proprietário a remover. **Limpeza BLOCKED:** após verificar a entrega remota, a revisão automática rejeitou o comando de remoção do diretório temporário desta missão antes de executá-lo, com `blocked by policy`, sem motivo adicional. **Zero arquivos removidos / zero bytes liberados.** Permanecem **1.035 arquivos / 18.078.928 bytes lógicos** de venv, wheel, fixture MIT, licença e leitor auxiliar original, fora do repositório, no diretório `.hl02-work-20261019-0632`. O comando proposto continha conferência de caminho, inventário e reparse points, mas essas verificações internas também não executaram devido à rejeição prévia. Não houve tentativa por outro meio. Nenhuma limpeza antiga bloqueada foi repetida. Os seis atlas antigos não rastreados já presentes no checkout foram preservados.

## Entrega e continuidade

Entrega restrita a este relatório, apontamento mínimo em PROJECT_STATE, arquivo histórico da missão e task Codex em **IDLE**. A missão foi arquivada com o prompt preservado e comparado ao original. Nenhum conteúdo proprietário ou ferramenta incluído no Git. `git diff --check` passou; não foram executados testes/build do jogo porque só houve documentação.

**Entrega de pesquisa confirmada:** commit `7759f7efd148b9c26bd6e2b0ec98d3dd46dcb051` enviado a `main`; `git ls-remote` confirmou o mesmo HEAD. Os quatro documentos foram relidos pelo conector GitHub e seus blob SHAs comparados aos de `git ls-tree`, todos iguais. Este fechamento acrescenta somente o resultado real da limpeza bloqueada; seu commit e a verificação final são informados na resposta de entrega. **Parar; não iniciar outra missão.**
