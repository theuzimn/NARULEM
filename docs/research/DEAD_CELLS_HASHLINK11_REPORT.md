# HashLink 11 — escritor de Timer.dt e fonte imediata

**21/10/2026 — CONCLUÍDA no primeiro elo causal novo.** Base sincronizada: `main`, `303129c1d3e3300e99c9762e21472d8e97c5d861`. Um agente, uma desserialização HLB em memória, um corpo inédito e uma janela de quatro operações.

## Resposta

**CONFIRMADO:** `hxd.$Timer.update` (`f@5996`) escreve o campo F64 **`dt`**, índice 11, do **global 573 / tipo 1152 `hxd.$Timer`**, no índice **38** da função. A origem imediata é o campo **`currentDT`**, índice 12, lido do mesmo global no índice 36. O registrador F64 dessa leitura é usado diretamente na escrita, **sem cálculo, conversão ou redefinição entre leitura e atribuição**.

Elo novo: **`Timer.currentDT` → cópia local por `Timer.update` → `Timer.dt`**. O uso posterior de `dt` foi documentado na [HashLink 10](DEAD_CELLS_HASHLINK10_REPORT.md); seu corpo não foi reaberto.

**NÃO COMPROVADOS:** quem preenche `currentDT`, sua origem anterior, valores efetivos, unidade, relógio produtor, cadência/FPS, política global de pausa ou execução real. Não se atribuem segundos, milissegundos, frames ou significado de deltaTime a partir de nomes/tipos. `wantedFPS` e `Boot.speed` não foram investigados.

## Preparação e ferramenta

Autorização direta do usuário para a 11. AGENTS, task atual e missão detalhada lidos; contexto, estado, decisões, concorrência e relatório 10 consultados nesta sequência foram conferidos como inalterados desde a entrega anterior. Sol **IDLE**; inventários disponíveis mostraram somente este chat NARULEM ativo e `/root` executando. Isso não monitora executores externos não registrados.

Procedência Steam e igualdade original/cópia já verificadas na sequência anterior, conforme declaração do usuário e comparação de hashes. Nesta missão, somente a **cópia exata** de `deadcells.exe` foi lida e reconferida antes/depois. Original Steam e executável GL fora do acesso. Não se afirma autenticação online da licença ou comprovação do rótulo comercial “35.8”.

Reutilizados **CrashLink 0.0.9 / Python 3.12.14** e leitor existente, sem instalação, mudança de ferramentas ou repetição de REA 01. Wheel SHA256 `d6e0f73e9706c7a15faa9a88d6352e5ae61f047089b0cb523e6fc788503b8290` reconferido; **69 arquivos instalados iguais ao wheel**. Consulta passada em memória ao Python com `-I -B`; audit hook recusa escrita/mutação, rede e subprocessos, com alvo aberto em `rb`. Restrição de processo, não sandbox do sistema operacional.

Uma desserialização HLB v5, com `search_magic=False`, `init_globals=False` e consumo exato do recurso. Nenhum script novo, bytecode, dump, pseudocódigo ou asset persistido/publicado. Evidência descrita em palavras próprias.

## Filtro, candidatos e limites

Identidade resolvida por metadados: **global 573 → tipo 1152 `hxd.$Timer` → campo 11 `dt`, F64**. O filtro de `SetField`/`SetThis` exigiu o tipo exato do receptor e índice 11, não qualquer campo homônimo. Também foi indexada eventual atribuição ao próprio global 573 (`SetGlobal`), distinguindo substituição do global de escrita no seu campo.

Foram indexadas **37.517 funções elegíveis**. Corpos excluídos/bloqueados: `1867`, `1870`, `1182`, `1215`, `1178`, `1210`, `1924`, `687`, `620`, `617`, `6131` e `597`. Essa busca de referências não equivale à interpretação integral dessas funções.

| Fonte nos metadados | Escrita, índice a partir de zero | Cobertura |
| --- | --- | --- |
| `f@5996`, `hxd.$Timer.update` | 38 | Único corpo examinado; destino no global exato e fonte imediata confirmados. |
| `f@5999`, `hxd.$Timer.reset` | 10 | Referência tipada indexada; corpo e valor não examinados. |
| `f@37994`, sem nome resolvido | 46791 | Referência tipada indexada; corpo e valor não examinados. |

Resultado: **três escritas `SetField` em três fontes**, nenhuma `SetThis` correspondente e nenhuma `SetGlobal` para 573 no filtro; listagem não truncada. As três referências têm carregamento imediatamente anterior do global 573 no registrador do objeto, usado como indício para seleção. O vínculo e a origem do valor foram interpretados apenas em `f@5996`, escolhido por ser uma rotina de atualização com esse vínculo direto; o nome sozinho não foi tratado como prova.

Não reconstruídos aliases, reflexão, acessos nativos, receptores sob outros tipos ou referências nos corpos excluídos. Zero `SetGlobal` não prova ausência de inicialização por constantes ou outros mecanismos. Não se afirma que os três locais sejam todos os escritores possíveis, nem se infere o valor atribuído pelos candidatos não abertos.

## Janela efetivamente examinada

`f@5996` tem 40 operações e assinatura sem argumentos, com retorno Void. **Somente índices 35–38** foram exibidos/interpretados; as auditorias de definições ficaram no mesmo intervalo.

| Índice | Evidência e conclusão |
| --- | --- |
| 35 | Carregamento do global 573 em registrador tipado `hxd.$Timer`. |
| 36 | Leitura do campo 12 `currentDT` desse global para um registrador F64: fonte imediata do valor. |
| 37 | Novo carregamento do mesmo global 573 no registrador do destino. |
| 38 | Escrita no campo 11 `dt` a partir do mesmo registrador F64 da leitura. |

Auditoria local: o registrador F64 tem uma única definição nesse intervalo, a leitura do índice 36; o registrador do objeto recebe apenas os carregamentos 35/37. Nenhuma aritmética, conversão, chamada, desvio ou retorno nesses quatro índices. **Se esse trecho for alcançado**, o encaminhamento local é direto. Condições anteriores, exceções, valores runtime e execução desse caminho não foram reconstruídos.

**Alta confiança** no destino exato e na cópia local. Não aberta a produção de `currentDT`, mesmo que ela possa ocorrer em outro trecho da mesma função. Não examinados outros corpos, `wantedFPS`, `Boot.speed`, combate, física, animação, hitboxes ou renderer. O próximo elo permaneceu desconhecido por regra de parada.

## Integridade, custo e entrega

Cópia: `deadcells.exe` em `Downloads/Dead.Cells(v35.8+ALL.DLC) By G.A/Dead.Cells.v35.8.ALL.DLC/`, **18.080.256 bytes**. SHA256 antes/depois iguais: **`3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`**. Recurso somente em memória: offset **388.880**, **17.686.448 bytes**, SHA256 `09a74c75bb083aead0b12c18ecd16eb39fc18412db7e6bde84b3b3fcea644fdc`. Jogo/VM/DLLs não executados; sem patch, bypass ou extração de assets.

Horários de **21/10/2026, America/Sao_Paulo (UTC−03)**: missão iniciada **11:10:10**, análise encerrada **11:13:08**. Parsing **25,360 s**, sessão do alvo **73,047 s**, CPU Python **29,438 s**. Pico de working set amostrado **1.705.775.104 bytes**, aproximadamente 1,59 GiB, abaixo do limiar de revisão de 2 GiB, sem limite rígido do SO. Processo terminou com código 0. Um corpo/uma desserialização; documentação e publicação em seguida dentro do teto de 45 minutos. Créditos/tokens não medidos.

Sem novo BLOCKER técnico nesta missão. Nenhum temporário novo de análise em disco, nenhuma tentativa de limpeza e zero bytes liberados. Bloqueios anteriores respeitados. Preservados ferramentas, relatórios anteriores, seis atlas antigos não rastreados, pasta `sprites de textura`, interiores, PR #6/#7 sem merge e todo código/arte/gameplay/assets/saves/cliente/servidor/testes NARULEM.

Entrega somente documental: este relatório, resumo no estado, roteiro atualizado, prompt integral arquivado e lane Codex **IDLE**. Diff, links e preservação do prompt conferidos; commit/push e cinco documentos revalidados no GitHub no fechamento. Build/testes de gameplay não necessários. **HashLink 12 não iniciada.**
