# CODEX — IDLE após HashLink 07

Data: **2026-10-20**
Status: **IDLE — HASHLINK 07 CONCLUÍDA E ARQUIVADA**
Owner: **CODEX**
Lane: **PESQUISA ESTÁTICA LOCAL / SOMENTE DOCUMENTAÇÃO**

## Última tarefa — concluída

**Nenhuma missão ativa.** [HashLink 07 arquivada](archive/2026-10-20-codex-hashlink07-tmod-writers.md); [relatório](../docs/research/DEAD_CELLS_HASHLINK07_REPORT.md). Confirmado em `pr.Game.postUpdate` (`f@687`) o encaminhamento do campo `tmod` da instância para o campo estático `SpriteLib.TMOD`, sem cálculo/conversão local. Origem anterior desse campo, unidade, relógio, FPS e renderização continuam não comprovados.

Autorização direta do usuário recebida e execução delimitada encerrada em 20/10/2026. Parada no primeiro elo novo: uma desserialização, um escritor/corpo novo examinado, somente os quatro primeiros índices do método selecionado. Outros candidatos ficaram apenas na triagem de referências.

**Limites respeitados:** 45 minutos, um agente, uma desserialização estática HLB v5 em memória, máximo 2 candidatos escritores/3 novos corpos. REA 01 e corpos 02–06R não repetidos. Nenhuma expansão para `elapsedTime`/`wantedFPS`, hitboxes, dano ou o sistema inteiro.

**Identidade e segurança:** origem Steam declarada e identidade original/cópia anteriormente conferida. Na 07, hash da cópia igual antes/depois: `3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`. Original/cópia não modificados; sem execução, bypass ou distribuição de código/assets privados. Relatório 06 de bloqueio histórico e relatório 06R mantidos intactos.

**Base anterior preservada:** [HashLink 06R](../docs/research/DEAD_CELLS_HASHLINK06R_REPORT.md) identificou `HSprite.sync` (`f@1924`) chamando `f@1210`. A 07 acrescentou um escritor de TMOD; não reabriu o leitor 1924 nem resolveu os produtores anteriores, unidades, FPS real ou runtime.

**Preservação:** código, assets, testes e servidor do NARULEM intactos. Sol IDLE confirmado. PR #6 (FOREST01) e PR #7 (INTERIOR HOUSE01) fora da missão e preservados. Casa do Vale continua referência autoral para futuro jogo de terror 2D, sem integração ou alteração do proxy. Limpezas bloqueadas não tentadas.

## Saída

Entrega somente documental: relatório 07, resumo em PROJECT_STATE, roteiro reconciliado, missão arquivada e lane Codex **IDLE**; commit/blobs conferidos no fechamento. No futuro merge do PR #7, preservar a lane canônica mais recente, sem restaurar tarefas antigas. **Não iniciar HashLink 08 automaticamente.**

**PARAR. Aguardar nova missão explícita do usuário.**
