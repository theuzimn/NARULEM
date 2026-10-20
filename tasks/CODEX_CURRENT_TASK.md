# CODEX / HASHLINK 06R — retomada da investigação temporal

Data: **2026-10-20**
Status: **PRONTA — AGUARDANDO EXECUÇÃO MANUAL DO CODEX**
Owner: **CODEX**
Lane: **PESQUISA ESTÁTICA LOCAL / DOCUMENTAL**

## Tarefa atual

Executar **somente** a missão detalhada:
[tasks/pending/2026-10-20-codex-hashlink06r-resume.md](pending/2026-10-20-codex-hashlink06r-resume.md).

**Usuário informou** que obteve o jogo pela Steam, duplicou a pasta para análise sem tocar na instalação original e renomeou arquivos. O **Codex informou ao usuário, após verificação read-only**, que original Steam e cópia são idênticos por SHA-256:
- `deadcells.exe`: `3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`, mesmo hash estudado nas HashLink anteriores.
- `deadcells_gl.exe`: `06489415f452556dd2fd6e211924934a6d94b440e92afd2add0720d1763c1e4a`.
- `FileVersion` e `ProductVersion` vazios; rótulo comercial “35.8” **não verificado**.

**Requisitos:** verificar identidade/permissões aplicáveis antes de analisar, sem bypass; ler **somente a cópia exata**, nunca modificar original ou cópia. Retomar a pergunta `f@1210` → **quem chama e qual a origem imediata do argumento de avanço**. Até **2 candidatos, 3 funções inéditas, 45 minutos, single-agent**. Não repetir REA 01 nem HashLink 02–05; não mexer em código, arte, gameplay ou runtime do NARULEM. Não alterar PR #6/PR #7 ou arquivos/temporários bloqueados. Nenhuma missão HashLink 07 automática.

**Histórico preservado:** a [HashLink 06 original](../docs/research/DEAD_CELLS_HASHLINK06_REPORT.md) foi corretamente encerrada antes de ler o binário por falta de comprovação documental naquela ocasião. **Não editar nem apagar o relatório anterior**; a retomada deve produzir `docs/research/DEAD_CELLS_HASHLINK06R_REPORT.md`. A identidade dos executáveis foi comprovada pela verificação relatada pelo Codex **posteriormente**, não retroativamente na sessão anterior.

**Casa do Vale:** [PR #7](https://github.com/theuzimn/NARULEM/pull/7) draft e sem merge; fontes preservadas. O usuário aprovou seu estilo e microgameplay como referência para futuro jogo de terror separado; no NARULEM, o proxy genérico será substituído pelo protagonista original produzido em 3D e convertido a sprite 2D depois de aprovação, **não nesta pesquisa**. Ver [referência preservada](../docs/concepts/HORROR_2D_INTERIOR_REFERENCE.md).

## Encerramento

Ao concluir, publicar somente relatório original da pesquisa 06R, breve estado, arquivamento e atualização da lane para **IDLE**. Confirmar commits/blobs. **PARAR.**
