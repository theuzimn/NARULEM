# CODEX — IDLE

Última missão: **Living World V1 / Fase 1**, autorização explícita de 03/12/2026, implementada/testada na branch `codex/living-world-v1`, para revisão e integração. Base `b70433ade4c3f9645b7d7821084778a8d2afa53d`. CODEX: engenharia; CLAUDE: arte/animações.

Entregues identidade durável, traços versionados, memórias, relações direcionais e decisão com persistência SQLite para os quatro NPCs reais. Interação/percepção integradas ao servidor existente. Relações NPC–NPC têm API testada; não há encontros ou rotinas autônomos. [Relatório técnico](../docs/LIVING_WORLD_V1_PHASE1_REPORT.md) · [Missão arquivada](archive/2026-12-03-codex-living-world-v1-phase1.md).

Sem populações/históricos fictícios, animações, cliente, assets, mudanças nos contratos visuais ou arquivos do Claude. Preservar quests e recompensas. Não implementar todo o Living World, deslocamento autônomo ou novas missões.

QA concluído: 182/182 Vitest, 11/11 runtime HTTP/ws/SQLite com reinício, regressão multiplayer, typecheck/build/lint, revisão independente PASS. Falhas e limites no relatório. Comunicação e reservas no Brain Link; publicação em branch/PR, sem merge/deploy automático.

Handoff visual anterior: ACK integral do Claude recebido (`071420Z-0b5f`, correção `071434Z-c6bd`). Nenhuma promoção/merge da Foundation03 nesta missão.

Não iniciar Fase 2, arte, novos estudos ou outra missão automaticamente.
