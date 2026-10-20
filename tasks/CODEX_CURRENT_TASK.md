# CODEX — IDLE após HashLink 06R

Data: **2026-10-20**
Status: **IDLE — HASHLINK 06R CONCLUÍDA E ARQUIVADA**
Owner: **CODEX**
Lane: **PESQUISA ESTÁTICA LOCAL / DOCUMENTAL**

## Última tarefa — concluída

**Nenhuma missão ativa.** [HashLink 06R arquivada](archive/2026-10-20-codex-hashlink06r-resume.md); [relatório](../docs/research/DEAD_CELLS_HASHLINK06R_REPORT.md). Um único chamador/corpo novo examinado: `HSprite.sync` (`f@1924`) chama diretamente `f@1210`; a origem imediata do argumento foi demonstrada em campos e expressão locais. Unidade, relógio produtor, FPS e renderização continuam não comprovados. Parada no primeiro elo novo, sem expansão de escopo.

**Usuário informou** que obteve o jogo pela Steam, duplicou a pasta para análise sem tocar na instalação original e renomeou arquivos. O **Codex informou ao usuário, após verificação read-only**, que original Steam e cópia são idênticos por SHA-256:
- `deadcells.exe`: `3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`, mesmo hash estudado nas HashLink anteriores.
- `deadcells_gl.exe`: `06489415f452556dd2fd6e211924934a6d94b440e92afd2add0720d1763c1e4a`.
- `FileVersion` e `ProductVersion` vazios; rótulo comercial “35.8” **não verificado**.

**Limites respeitados:** identidade da cópia conferida antes/depois; procedência declarada e autorização direta registradas; nenhuma modificação do original/cópia ou bypass. Uma desserialização em memória, um candidato examinado e uma função inédita, dentro dos limites de **2 candidatos, 3 funções, 45 minutos, single-agent**. Não repetidos REA 01 nem os corpos HashLink 02–05. Código, arte, gameplay/runtime do NARULEM, PR #6/#7 e temporários bloqueados preservados. **Não iniciar HashLink 07.**

**Histórico preservado:** a [HashLink 06 original](../docs/research/DEAD_CELLS_HASHLINK06_REPORT.md) foi corretamente encerrada antes de ler o binário por falta de comprovação documental naquela ocasião. Seu relatório permanece inalterado. A identidade foi verificada **posteriormente**, e esta retomada tem seu próprio relatório 06R; não reescrever retroativamente o bloqueio anterior.

**Casa do Vale:** [PR #7](https://github.com/theuzimn/NARULEM/pull/7) draft e sem merge; fontes preservadas. O usuário aprovou seu estilo e microgameplay como referência para futuro jogo de terror separado; no NARULEM, o proxy genérico será substituído pelo protagonista original produzido em 3D e convertido a sprite 2D depois de aprovação, **não nesta pesquisa**. Ver [referência preservada](../docs/concepts/HORROR_2D_INTERIOR_REFERENCE.md).

## Encerramento

Entrega somente documental: relatório 06R, breve estado, missão arquivada e lane **IDLE**. Commit/push e blobs conferidos no fechamento. Uma próxima pesquisa exige nova missão explícita. No futuro merge do PR #7, preservar a lane canônica mais recente de `main`, sem restaurar tarefas antigas. **PARAR.**
