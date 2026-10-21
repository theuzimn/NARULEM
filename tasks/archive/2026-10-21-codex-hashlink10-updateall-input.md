# Encerramento — HashLink 10

**21/10/2026 — CONCLUÍDA.** `Boot.update` (`f@6131`, índice 71) chama diretamente `f@617` com produto local de `Timer.dt`, `Timer.wantedFPS` e `Boot.speed`, seguido de multiplicação por 1 convertido para F64. Um corpo novo, uma desserialização, hash antes/depois preservado. Escritores dos campos, unidade/relógio/FPS e execução concreta não comprovados. [Relatório](../../docs/research/DEAD_CELLS_HASHLINK10_REPORT.md).

Somente documentação; relatórios anteriores, código/arte/gameplay, PR #6/#7, interiores e temporários bloqueados intactos. Lane Codex **IDLE**. **Não iniciar HashLink 11 automaticamente.**

---

## Prompt original preservado

# CODEX / HASHLINK 10 — origem imediata do argumento F64 de updateAll

Data: 2026-10-21
Status: AUTORIZADA PELO USUÁRIO — AGUARDANDO EXECUÇÃO MANUAL
Owner: CODEX · lane: pesquisa estática / documentação · single-agent

## Pergunta delimitada
Qual chamador fornece o argumento F64 de entrada a `libs.$Process.updateAll` (`f@617`)? Identificar **somente a origem imediata** desse argumento na primeira chamada causal comprovável. Não atribuir unidade temporal a partir de nomes, tipos numéricos ou coincidências.

## Base já provada
HashLink 09: `f@617` chama diretamente `libs.$Process._update` (`f@620`) no índice 18, encaminhando seu parâmetro F64 sem modificação explícita; receptor tipado `libs.Process`. HashLink 08: `f@620` multiplica valor por speedMod e escreve `libs.Process.tmod`, herdado por pr.Game. HashLink 07: `pr.Game.postUpdate` encaminha tmod a SpriteLib.TMOD. **Nenhuma dessas evidências comprova quem produz o F64, sua unidade, execução concreta ou clock/FPS.**

## Procedimento
1. Sincronizar `main`. Ler `AGENTS.md`, `tasks/CODEX_CURRENT_TASK.md`, `docs/research/DEAD_CELLS_HASHLINK09_REPORT.md`, contexto/estado/decisões/concorrência e o necessário dos relatórios 07–08. Conferir lanes Sol e Codex e conflitos; interromper diante de modificação concorrente.
2. Verificar integridade SHA256 da **cópia** do executável antes/depois, observando procedência e autorização registradas. Não abrir executável original Steam, não executar game/VM/DLL, não instalar ferramentas, não contornar bloqueios de acesso/limpeza.
3. Reutilizar somente leitor estático read-only (CrashLink/Python existentes) com uma desserialização HLB v5 em memória no máximo, sem dump ou publicação de código proprietário. Indexar referências tipadas diretas a `f@617`, distinguindo chamada direta, despacho virtual, closure, alias e possibilidade inconclusiva. Não afirmar ausência universal de outros caminhos.
4. Examinar **no máximo um corpo inédito** de chamador que forneça o parâmetro de `f@617` com evidência causal; interpretar apenas janela mínima para origem imediata do F64, tipos do receptor e argumentos. Não abrir novamente corpos 617, 620, 687, 597 nem qualquer função já coberta; seus metadados podem ser consultados.
5. Parar assim que houver um elo causal novo comprovado. Se inexistente dentro dos limites, documentar candidatos e **INCONCLUSIVO**, sem adivinhar. Não afirmar segundos, milissegundos, frames ou FPS sem prova explícita. Não abrir produtor anterior nem inspecionar combate, animação, dano, hitboxes ou outros sistemas.
6. Limites: um agente, **45 minutos**, uma desserialização, um corpo inédito; sem scripts/ZIPs/dumps persistidos nem dependências novas.

## Preservação
Somente documentos do NARULEM podem mudar. Preservar todos os códigos e assets NARULEM, jogo, saves, pasta `sprites de textura`, interiores e PR #6/#7, sem merge. Não tocar em temporários protegidos. Sem HashLink 11 automática.

## Publicação e critérios
Criar `docs/research/DEAD_CELLS_HASHLINK10_REPORT.md`: evidências, contagem real de candidatos e limites da busca, corpo/janela examinados, proveniência do argumento, inferências vedadas, SHA antes/depois, ambiente, custo e blockers.
Atualizar no mínimo necessário `docs/PROJECT_STATE.md` e roteiro pertinente; arquivar **este prompt integral** em `tasks/archive/2026-10-21-codex-hashlink10-updateall-input.md`; devolver `tasks/CODEX_CURRENT_TASK.md` a IDLE. Conferir os **cinco documentos** remotos em commit/push na `main`, sem sobrescrever alterações concorrentes. Se publicação falhar, não alegar sucesso.
