# HashLink 06 — investigação bloqueada antes de acessar o binário

**20/10/2026 — BLOCKER: procedência legítima do exemplar não confirmada.** Entrega documental encerrada; investigação binária não iniciada. Base sincronizada: `main`, `6955a7c247f5a958115d3319d03344dbcc90159b`.

## Pergunta e resultado

Quem chama `libs.heaps.slib.AnimManager._update` (`f@1210`) e de onde vem seu argumento numérico de avanço? **NÃO DETERMINADO nesta missão.** Não houve busca de referências no executável. Isso não é uma busca negativa de chamadores nem evidência de que eles não existam.

A autorização direta do usuário para a missão está registrada, mas inclui expressamente a condição de confirmar a procedência legítima do exemplar antes de analisá-lo. Nos registros consultados não foi encontrada comprovação que resolva a ressalva de procedência das pesquisas anteriores. Assim, foi aplicada a condição de parada da própria missão, sem abrir o executável, recalcular seu hash, desserializar o módulo ou consultar corpos de funções.

## Verificação de procedência e autorização

| Evidência documental | Resultado e limite |
| --- | --- |
| Pedido direto do usuário e [missão detalhada arquivada](../../tasks/archive/2026-10-20-codex-hashlink06-caller-clock.md), seções de gate e orçamento | Autorizam pesquisa estática condicionada a acesso legítimo e permissões aplicáveis; exigem BLOCKER se isso permanecer incerto. |
| [REA 01, seção 1](DEAD_CELLS_REA_COMBAT01_REPORT.md#1-alvo-e-ambiente) | O exemplar histórico está em pasta identificada como `Dead.Cells(v35.8+ALL.DLC) By G.A`. O relatório declara que pasta e hash não autenticam sua procedência nem equivalência a build oficial. O nome isolado também não prova aquisição ilícita. |
| [HashLink 02, alvo local](DEAD_CELLS_HASHLINK02_REPORT.md) e [HashLink 04, integridade](DEAD_CELLS_HASHLINK04_REPORT.md) | Mantêm a limitação de procedência; validação do analisador e integridade de bytes não comprovam licença ou origem legítima do jogo. |
| [HashLink 05, ambiente e integridade](DEAD_CELLS_HASHLINK05_REPORT.md#ambiente-integridade-e-recursos) | Declara explicitamente que a procedência oficial permanece não autenticada. O hash antes/depois é evidência histórica de integridade, não comprovação de aquisição autorizada. |

**Conclusão do gate:** autorização da tarefa confirmada; procedência e permissões aplicáveis ao exemplar ainda não confirmadas pelos materiais disponíveis. Não é um parecer jurídico nem acusação sobre a cópia. Não foram pesquisadas contas, recibos, credenciais, outros diretórios de instalação ou outro executável. Nenhuma tentativa de bypass, instalação, execução do jogo ou repetição da REA 01.

Para uma eventual retomada, será necessário documentar a origem legítima do exemplar e a permissão aplicável à análise, sem publicar dados pessoais ou credenciais. Um exemplar diferente exige identificação e autorização próprias; os índices antigos não podem ser transferidos automaticamente. **Nenhuma retomada ou HashLink 07 foi autorizada automaticamente por este encerramento.**

## Concorrência e cobertura real

- `tasks/SOL_CURRENT_TASK.md` estava **IDLE**. A task Codex canônica apontava exclusivamente para HashLink 06 e reconhecia HOUSE01 concluída em outra branch.
- O inventário disponível de chats mostrou somente este chat NARULEM ativo; o inventário de agentes da sessão mostrou somente `/root` em execução. Nenhuma outra missão NARULEM em andamento foi identificada nesses mecanismos. Não se afirma monitoramento de executores externos não registrados.
- `AGENTS.md`, contexto, estado, decisões, regras de concorrência, ambas as lanes, missão detalhada e relatório 05 foram consultados; trechos de procedência de REA 01/02/03/04 serviram apenas à verificação documental. Nenhuma varredura do código do jogo.
- **Um agente; zero chamadores candidatos examinados; zero funções inéditas abertas; zero desserializações; zero sessões de análise iniciadas.** Limites de dois candidatos e três funções não consumidos.
- REA/Ghidra e CrashLink não foram invocados. Suas verificações anteriores foram reaproveitadas como histórico; não se declara nova validação de disponibilidade ou integridade das ferramentas.

## Conhecimento preservado e lacunas

A HashLink 05 já registra a dependência local de parâmetro F64 → progresso acumulado → cursor → quadro → solicitação virtual ao sprite em `f@1210`. Esse é um resultado anterior, **não reproduzido nem ampliado aqui**.

Permanecem **não comprovados**: chamador, origem do argumento, relógio produtor, unidade, frequência/FPS, renderização real e chamada direta de `f@1210` a `f@1178`. Nenhuma fonte pública foi usada para preencher essas lacunas do executável. Esta etapa ficou inteiramente documental; não há novo elo causal a publicar nem mudança proposta ao NARULEM.

## Integridade, recursos e entrega

SHA256 esperado do executável, **transcrito do relatório 05 e não recalculado nesta missão**:

`3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`

A conferência antes/depois do binário não se aplica a uma análise que foi impedida antes do primeiro acesso. Não afirmar integridade atual do exemplar com base somente no hash histórico. A validação desta entrega se limita aos documentos, diff e correspondência de blobs Git locais/remotos.

Início: **20/10/2026, 19:36:24 America/Sao_Paulo (UTC−03)**. Gate encerrado até **19:37:51**; documentação e publicação em seguida, sob o teto total de 45 minutos. Tempo de parsing/análise do alvo: zero. Não foram medidos créditos/tokens. Nenhum temporário de análise criado, nenhum arquivo removido e zero bytes liberados; bloqueios anteriores de limpeza respeitados.

Somente este relatório, resumo em PROJECT_STATE, arquivamento da missão e encerramento da task Codex são alterados. Gameplay, código, assets, saves, ferramentas, arquivos do Dead Cells, PR #6 e PR #7 preservados; seis atlas antigos não rastreados excluídos do commit. Não necessários build ou testes de gameplay para esta entrega documental. **Lane Codex IDLE, bloqueio registrado, parar.**
