# CODEX — IDLE após encerramento documental da HashLink 06

Data: **2026-10-20**
Status: **IDLE — HASHLINK 06 ARQUIVADA COM BLOCKER DE PROCEDÊNCIA**
Owner: **CODEX**
Lane: **PESQUISA ESTÁTICA LOCAL — SOMENTE DOCUMENTAÇÃO**

## Informação adicional de procedência — 20/10/2026

**Declaração do próprio usuário, posterior ao BLOCKER:** informou que obteve **Dead Cells pela Steam** e **mudou o nome do arquivo**. Registrar a afirmação como informação fornecida pelo usuário, não como verificação técnica concluída. O nome da pasta histórica `By G.A` não prova a origem, e a afirmação de renomeação **não demonstra sozinha** que o executável usado anteriormente seja byte a byte o mesmo distribuído pela Steam.

**Caminho de referência informado pelo usuário:** `C:\Program Files (x86)\Steam\steamapps\common\DeadCells`. O usuário explicou que **duplicou a pasta da instalação** para realizar a pesquisa em uma cópia, sem tocar nos arquivos originais, e renomeou arquivo/pasta nessa cópia. Essa é uma informação declarada, não uma verificação já feita. O Codex deve localizar o executável adequado **dentro desta instalação Steam e dentro da cópia**, comparar hashes SHA-256 sem alterar nenhum deles, e registrar nomes, caminhos sem informações pessoais e resultados. Identidade de hashes demonstra igualdade de conteúdo dos executáveis comparados, não por si só todas as permissões aplicáveis. Divergência pode resultar de atualização/alteração da cópia; não concluir automaticamente ilegalidade nem transportar índices HashLink entre versões diferentes.

**Próximo passo ao receber autorização de retomada:** verificar pelo próprio cliente Steam a instalação gerenciada (Biblioteca → Dead Cells → Gerenciar → Explorar arquivos locais) e confirmar que o arquivo proposto pertence a essa instalação; verificar identidade/versão/hashes quando necessário, sem solicitar recibos, senhas, login ou dados pessoais e sem contornar DRM/proteções. Se a cópia for diferente, não transportar automaticamente os índices de função já anotados. Verificar permissões aplicáveis à pesquisa estática. Se a correspondência/permissão permanecer incerta, permanecer em BLOCKER e usar somente documentação pública.

**Status atual permanece IDLE:** o relatório 06 continua historicamente correto (não houve análise naquele encerramento). Esta anotação **não é nova execução nem desbloqueio comprovado**. Não reabrir a missão arquivada sem orientação expressa do usuário.

## Última missão — encerrada

**Nenhuma missão ativa.** [HashLink 06 arquivada](archive/2026-10-20-codex-hashlink06-caller-clock.md); [relatório](../docs/research/DEAD_CELLS_HASHLINK06_REPORT.md). A autorização do usuário foi confirmada, mas a procedência legítima do exemplar permaneceu não comprovada nos registros consultados. A análise foi bloqueada antes de abrir o binário: zero candidatos, funções inéditas ou desserializações. Não confundir com ausência de chamadores.

- Última pesquisa: [HashLink 05](../docs/research/DEAD_CELLS_HASHLINK05_REPORT.md). Já confirmado `f@1210`: valor de avanço → progresso → cursor → quadro → solicitação virtual ao sprite. **Ainda não demonstrados chamador, unidade do tempo ou renderização.**
- Objetivo não executado por condição de parada: identificar chamador da função `f@1210` e origem do argumento. Limites originais de dois candidatos/três funções/45 minutos preservados no arquivo histórico, sem consumir análise do alvo.
- Uma eventual retomada depende de comprovação de procedência legítima e permissão aplicável, além de nova missão explícita. Não abrir o binário, buscar outro exemplar ou iniciar HashLink 07 automaticamente.
- REA/Ghidra continua útil para o carregador nativo, mas já encontrou limite de cobertura quanto ao bytecode HashLink. **Não refazer REA 01**; HashLink/CrashLink é o foco desta etapa, com ferramentas previamente verificadas.
- Nenhum código, sprite, atlas, dump ou pseudocódigo proprietário de Dead Cells pode ser publicado ou copiado para NARULEM. **Nenhuma alteração no gameplay, arte, servidor ou assets.**
- Não limpar temporários antes bloqueados por política; não mexer nos arquivos locais de outras missões, PR #6 ou PR #7. Não iniciar HashLink 07 automaticamente.
- Entrega somente documental em `docs/research/DEAD_CELLS_HASHLINK06_REPORT.md`, resumo em PROJECT_STATE e missão arquivada. Hash histórico do executável não equivale a verificação atual; integridade desta entrega é conferida pelos blobs Git.

## Entrega anterior preservada (INTERIOR HOUSE01)

`INTERIOR HOUSE01` foi concluída na branch `codex/interior-house01` e publicada no [PR #7](https://github.com/theuzimn/NARULEM/pull/7), **draft e sem merge**, com fontes editáveis, demonstração 2D, oito sprites e capturas. A branch está IDLE. O estado antigo da task em `main` estava desatualizado por falta de merge; **não executar a casa novamente** e não sobrescrever conteúdo do PR #7.

**Nova decisão do usuário:** estilo e microgameplay da casa foram aprovados como **referência para um futuro jogo de terror separado** (não autorização de merge); preservar o proxy no protótipo. Para interiores reais do NARULEM, usar o protagonista original de pipeline 3D→sprite 2D apenas depois da aprovação estética. Ver [documento](../docs/concepts/HORROR_2D_INTERIOR_REFERENCE.md) e decisões D-016/D-017.

**Concorrência:** na verificação da HashLink 06, Sol estava IDLE e nenhum outro executor NARULEM ativo foi identificado nos inventários disponíveis. A PR #7 altera sua cópia antiga deste arquivo em outra branch; no futuro merge, **reconciliar a lane com o estado mais recente de main**, sem restaurar a task HOUSE01 antiga ou reativar HashLink 06.

**PARAR. Aguardar nova instrução do usuário.**
