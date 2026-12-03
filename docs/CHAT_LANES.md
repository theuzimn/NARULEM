# CHAT_LANES — divisão vigente em 03/12/2026

Decisão explícita do usuário nesta transferência. Substitui D-003/D-006/D-012 na parte de ownership; autoria e entregas históricas do Sol/Codex permanecem intactas.

| Owner | Responsabilidade | Tarefa |
|---|---|---|
| Claude Code | Direção artística, identidade, pixel art, sprites, animações de personagens/inimigos/bosses/armas, cenários, UI/HUD, VFX, luz, câmera, polimento, Blender e ferramentas artísticas/Animation Lab | [CLAUDE_CURRENT_TASK](../tasks/CLAUDE_CURRENT_TASK.md) |
| Codex | Arquitetura, gameplay/combate lógico, servidor/multiplayer, persistência, IA, economia/progressão, otimização, segurança, testes e integração técnica | [CODEX_CURRENT_TASK](../tasks/CODEX_CURRENT_TASK.md) |
| Sol/Jules | Autoria e QA históricos preservados; sem nova missão automática | task files históricos |

## Fronteiras

A animação não decide dano/stamina/cancelamento. Claude registra BLOCKER para necessidade nova de contrato; Codex não refaz visual em paralelo. Animation Lab, WorldScene, loaders, câmera com coordenadas e schemas podem ser arquivos mistos: combinar owner único por caminho, escopo e base antes de alterar.

Coordenação: [Brain Link](BRAIN_LINK_NARULEM.md), [concorrência](CONCURRENCY_AND_SYNC.md). Memória visual: [master](../NARULEM_VISUAL_MASTER_HANDOFF.md). O handoff não autoriza novo estudo, merge de PR6/7 ou integração do herói.

## Estado na transferência

Codex encerra esta missão documental em IDLE. Claude já comunicou Blockout03 v14 candidato local em revisão estética; o pedido de leitura integral do master não substitui essa missão nem aprova o corpo. Recebimento/entendimento do master precisam de resposta própria no Brain Link.
