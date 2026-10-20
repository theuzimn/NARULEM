# HashLink 05 — encerrada com dependência local de progresso e limites temporais

Status: **CONCLUÍDA NO ESCOPO DELIMITADO / PARADA NO PRIMEIRO ELO NOVO**.

Em `f@1210` / `AnimManager._update`, confirmada dependência entre parâmetro de avanço, acumulador, cursor, quadro selecionado e solicitação virtual ao sprite. Origem/unidade do parâmetro, playback real e chamada direta a `f@1178` não comprovados. Um caminho candidato, um corpo inédito, nenhuma expansão local e uma desserialização em memória.

[Relatório técnico](../../docs/research/DEAD_CELLS_HASHLINK05_REPORT.md). Ambiente existente íntegro e reutilizado; EXE com hash preservado; jogo não executado/modificado. Nenhum conteúdo proprietário publicado, novo temporário de análise ou alteração de gameplay/assets. Limpezas bloqueadas respeitadas.

Lane Codex **IDLE**. Quinta pesquisa planejada encerrada. Foundation02 reprovada preservada; Body Blockout03 e Proxy05c não iniciados. **Parar; não iniciar HashLink 06 automaticamente.**

---

## Prompt original preservado

# CODEX / HashLink 05 — origem temporal do avanço de quadros

Data: 2026-10-19
Status: **AUTORIZADA PELO USUÁRIO — AGUARDANDO DISPARO MANUAL DO CODEX**
Owner: **CODEX**
Lane: **PESQUISA TÉCNICA ESTÁTICA ISOLADA**
Missão: quinta e última pesquisa planejada da sequência sobre **atualização temporal de quadros**; não iniciar outra pesquisa automaticamente.

## Pergunta única

**Existe um elo estático diretamente verificável que derive ou escolha um quadro a partir de tempo/avanço de animação e encaminhe esse resultado à atualização visual já identificada em `AnimManager.setFrame` (`f@1178`)?**

Concluir com um elo novo, sustentado por operações, **ou um limite honesto**, sem forçar resposta positiva.

## Base comprovada: não repetir

- REA 01: carregador e recurso de HashLink HLB v5.
- HashLink 02: `f@1867`, predicado que relaciona `strikeChain.animId` e `owner.spr.groupName`. Não há cadeia de combate completa.
- HashLink 03: `f@1870` encaminha `animId` a `f@1182`; `f@1215` armazena/consulta grupo visual. Não comprovado playback.
- HashLink 04: `f@1178` / `libs.heaps.slib.AnimManager.setFrame` compara o quadro do sprite, chama o campo virtual `setFrame` quando diferente e escreve `AnimInstance.lastFrame`. **Não** demonstrou quem produz o valor do quadro, atualização baseada no tempo, alvo concreto de despacho, execução dinâmica ou renderização efetiva.
- Relatório base obrigatório: `docs/research/DEAD_CELLS_HASHLINK04_REPORT.md`. Não reanalisar corpos já estudados (`f@1867`, `f@1870`, `f@1182`, `f@1215`, `f@1178`) nem repetir descoberta do módulo HLB.

## Passos permitidos

1. Sincronize `theuzimn/NARULEM`, branch `main`. Leia `AGENTS.md`, `docs/AI_CONTEXT.md`, `docs/PROJECT_STATE.md`, `tasks/SOL_CURRENT_TASK.md`, esta task e relatório 04. Confirme ausência de missão concorrente. Não vasculhe o repositório inteiro.
2. Confirme SHA-256 **antes/depois** do mesmo `deadcells.exe` local: `3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`. Origem oficial não autenticada. **Não executar** executável, VM, DLLs nem buscar cópias externas; se o hash divergir, registrar BLOCKER e parar.
3. Reutilize apenas se íntegros o CrashLink 0.0.9 / Python 3.12 do ambiente anterior, com restrições de leitura e isolamentos equivalentes aos do relatório 04. Wheel previamente identificado por SHA256 `d6e0f73e9706c7a15faa9a88d6352e5ae61f047089b0cb523e6fc788503b8290`. Não reinstalar ferramentas sem motivo; se houver risco ou dependência indisponível, parar.
4. **Uma única desserialização do HLB v5 em memória**, read-only. Nunca produzir dump/arquivo HLB, extração de conteúdo ou exportações proprietárias. Pico das missões 03–04: ~**1,59 GiB RAM**; acompanhar degradação, evitar múltiplas instâncias ou indexação total. O audit hook não equivale a sandbox de SO.
5. Parta **apenas dos metadados do `AnimManager` / `AnimInstance` e referências imediatamente relacionadas ao valor de quadro entregue a `f@1178`**. Faça primeiro triagem pequena por funções de atualização ou tempo dessas classes; se faltar candidato, permita uma **única expansão a chamadores imediatamente relacionados** dessas duas classes, sem rastrear o módulo inteiro. Não presumir que nome `update`, `time` ou `frame` prova comportamento. Não procurar entrada, hitbox, dano, armas, boss, assets ou código de renderização.
6. **Limites:** no máximo **2 caminhos candidatos**, **4 corpos de função inéditos inspecionados em detalhe** e **uma expansão local**. Não construir call graph geral, nem percorrer/decompilar semanticamente 37.529 funções. Se só for possível responder mediante varredura global, registrar cobertura insuficiente e parar.
7. Para cada elo candidato registrar função `f@...`, tipo, índice relativo da operação, leitura/escrita/chamada ou dependência de valor observada, condição relevante, nível de confiança e lacuna. Diferenciar tempo decorrido, índice de quadro, pedido de quadro, mudança efetiva do sprite e playback visto. Não inventar chamadas/frames/FPS.
8. **Parar na primeira evidência nova sustentada** que conecte um cálculo/decisão temporal à solicitação de quadro, ou diante de bloqueio/cotas. Não esgotar o tempo restante com exploração lateral.
9. Publicar **apenas documentação original**: `docs/research/DEAD_CELLS_HASHLINK05_REPORT.md` com pergunta, método, até 4 funções estudadas, relações comprovadas e desconhecidas, recursos, hashes, limites, e **até 2 recomendações arquiteturais originais para NARULEM**. Nenhum código, pseudocódigo longo, strings proprietárias, HLB, bytes, assets ou conteúdo de terceiros.
10. Commit/push remoto e verificação dos arquivos; registrar resumo curto em `docs/PROJECT_STATE.md`; preservar integralmente esta missão em `tasks/archive/2026-10-19-codex-hashlink05-frame-timing.md`; retornar `tasks/CODEX_CURRENT_TASK.md` a **IDLE**. Se bloqueado, registrar o bloqueio com fidelidade, finalizar/arquivar e parar. Não iniciar HashLink 06.

## Proibições e preservação

- Teto **60 minutos**, **single-agent**, sem subagentes. Pesquisa estática apenas.
- Nunca executar, modificar ou distribuir Dead Cells, contornar proteções, extrair assets, copiar implementações protegidas, usar rede do jogo ou publicar código proprietário.
- Não alterar o jogo NARULEM (`server/`, `shared/`, cliente/runtime, combate, multiplayer, arte, sprites, animações, assets, contratos, testes). Nenhum trabalho de criação visual nesta missão.
- `.hl02-work-20261019-0632` e outros temporários têm limpeza **BLOCKED BY POLICY**: não apagar, alterar permissões, tentar por outro meio nem contornar; preservar também arquivos únicos e não rastreados. Se novos temporários ficarem bloqueados, registrar e parar.
- Foundation02 permanece **REPROVADA ESTETICAMENTE**; Hero Body Blockout03 e `tasks/pending/weapon-proxy05c.md` não autorizados.
- O resultado será **evidência estática limitada**, não prova de playback dinâmico. **Parar após entrega, aguardando nova ordem.**
