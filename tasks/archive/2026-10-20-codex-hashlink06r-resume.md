# Arquivamento — HashLink 06R

**CONCLUÍDA em 20/10/2026; lane Codex IDLE.** Procedência declarada pelo usuário e igualdade Steam/cópia verificadas antes da retomada; cópia exata novamente conferida antes/depois. Uma desserialização, um chamador examinado e um corpo inédito (`f@1924`, HSprite.sync).

Confirmada chamada direta a `f@1210` e seleção local do argumento entre `SpriteLib.TMOD` e `RenderContext.elapsedTime` multiplicado por `Timer.wantedFPS`. Não comprovados escritores desses campos, relógio produtor, unidade, FPS, renderização ou ligação direta `f@1210 → f@1178`. Parada no primeiro elo novo sustentado.

[Relatório 06R](../../docs/research/DEAD_CELLS_HASHLINK06R_REPORT.md). Relatório 06 original preservado; somente documentação, nenhum gameplay/asset alterado. PR #6/#7 e limpezas bloqueadas intactos. **Não iniciar HashLink 07 ou outra missão automaticamente.**

## Prompt original preservado abaixo — histórico, não tarefa ativa

# Codex / HashLink 06R — retomada da origem do parâmetro de avanço

Data: **20/10/2026**
Status: **PREPARADA PARA EXECUÇÃO MANUAL — continuação autorizada anteriormente, após conferência de identidade**
Owner: **CODEX**
Lane: **pesquisa estática local, somente documental**, sem modificação do NARULEM.

## Histórico e motivo da retomada

HashLink 06 anterior foi arquivada com `BLOCKER` **antes de abrir o executável**, e seu relatório deve **permanecer inalterado como registro histórico**: [HashLink 06 original](../../docs/research/DEAD_CELLS_HASHLINK06_REPORT.md).

O usuário informou depois que **obteve Dead Cells pela Steam, duplicou a pasta para não modificar o original e renomeou arquivos da cópia**. A instalação Steam informada fica em `C:\Program Files (x86)\Steam\steamapps\common\DeadCells`.

**Resultado de verificação informado pelo usuário como execução do Codex, 20/10/2026 19:59:**
- `deadcells.exe`: instalação Steam e cópia têm SHA-256 idêntico `3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`.
- `deadcells_gl.exe`: instalação Steam e cópia têm SHA-256 idêntico `06489415f452556dd2fd6e211924934a6d94b440e92afd2add0720d1763c1e4a`.
- O primeiro também coincide com o SHA-256 registrado nas missões HashLink 02–05.
- `FileVersion` e `ProductVersion` vazios: **não está comprovado por metadados o rótulo comercial '35.8'**.
- Codex informou que realizou **somente leituras**, sem modificações ou retomada de parsing/análise nesta verificação.

**Limite da evidência:** a correspondência dos hashes identifica bytes idênticos entre os executáveis comparados e dá suporte à declaração de origem Steam. Não se afirmou autenticação independente desses hashes por este chat nem conclusão jurídica sobre todos os termos/permissões. Revalidar os arquivos locais se necessário e respeitar termos/licença/legislação aplicáveis. **Não tentar contornar DRM, mecanismos de proteção ou qualquer recusa de autorização.**

## Única pergunta desta missão

**Quem chama `libs.heaps.slib.AnimManager._update` (`f@1210`) e qual é a primeira origem do argumento F64 que avança a animação?**

Resultados prévios da [HashLink 05](../../docs/research/DEAD_CELLS_HASHLINK05_REPORT.md): parâmetro F64 → `curFrameCpt` → `animCursor` → consulta de frame → solicitação virtual `setFrame`. **Isso não comprova FPS, unidade temporal, loop de engine nem renderização de pixels.**

## Roteiro econômico

1. Confirmar que não há outra execução Codex ativa. Sincronizar a `main`, ler `AGENTS.md`, `docs/AI_CONTEXT.md`, `docs/PROJECT_STATE.md`, `docs/DECISIONS.md`, `docs/CONCURRENCY_AND_SYNC.md`, as lanes, a HashLink 05, o relatório de BLOCKER da HashLink 06 e esta retomada. Não modificar o PR #6/PR #7.
2. Antes de analisar, conferir identidade da **cópia exata** com hash `304731...` e que as condições de acesso/permissões aplicáveis estejam atendidas. Preferir cópia; **nunca modificar a Steam original**. Se algo não conferir, **parar e documentar**.
3. Reutilizar CrashLink 0.0.9/Python 3.12 existentes, leitor em memória, só leitura, **uma desserialização** HLB v5. Sem reinstalação ou reanálise do loader nativo REA/Ghidra.
4. Buscar referências estáticas resolvíveis a `f@1210`. Investigar no máximo **2 chamadores candidatos / 3 corpos de função inéditos**, um caminho curto verificável até a primeira fonte ou encaminhamento do parâmetro. Parar no primeiro elo novo sustentado; caso não apareça, resultado negativo **somente no recorte**.
5. Não abrir de novo os corpos já examinados `f@1867`, `f@1870`, `f@1182`, `f@1215`, `f@1178` e `f@1210` para expandir escopo. Não expandir pesquisas para impacto, dano, hitboxes, todo o jogo ou assets.
6. Não inferir segundos/milissegundos, FPS, `deltaTime`, tempo de execução ou vínculo direto com `f@1178` sem evidência. Não copiar código/bytecode, pseudocódigo ou recursos proprietários para GitHub; usar descrições técnicas próprias, confiança e limites.
7. Máximo **45 minutos, um agente**, sem subagentes. Não mexer em arquivos da instalação Steam, cópia do jogo, saves, `shared/`, servidores, assets, runtime NARULEM; só ler binário e escrever documentação do projeto. Respeitar as limpezas previamente bloqueadas.

## Entrega / parada

- Criar **novo relatório**, `docs/research/DEAD_CELLS_HASHLINK06R_REPORT.md`, com achado e evidências localizadas, incertezas, hashes efetivamente verificados, métodos e tempo. **Não reescrever o relatório original da HashLink 06**, que documenta corretamente o BLOCKER da primeira tentativa.
- Atualizar `docs/PROJECT_STATE.md` brevemente; arquivar missão; marcar Codex IDLE na branch/commit entregue; conferir blobs remotos.
- Nada de HashLink 07 automática; não afirmar que o resultado já existe antes de pesquisar.

**Execução local ainda não iniciada pela publicação desta tarefa.**
