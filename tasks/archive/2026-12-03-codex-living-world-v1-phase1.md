# Living World V1 — Fase 1 — CODEX

Autorizada pelo proprietário em 03/12/2026. Branch `codex/living-world-v1`, base `b70433ade4c3f9645b7d7821084778a8d2afa53d`. Engenharia Codex; visual Claude. Sem merge automático ou missão seguinte.

Pedido: auditar e implementar identidades persistentes, personalidades, memória de acontecimentos/jogadores, relações NPC–NPC, confiança/amizade/rivalidade/hostilidade, decisão individual e persistência. Preservar sistemas existentes, não tocar animações/arquivos do Claude, coordenar pelo Brain Link e executar testes automatizados/em execução.

Entrega: [relatório técnico](../../docs/LIVING_WORLD_V1_PHASE1_REPORT.md), domínio servidor, SQLite existente e integração real de diálogo/percepção. NPC–NPC é API testada; encontros autônomos não implementados. Quatro identidades reais, sem histórias fictícias. Fonte, testes, invariantes e limites no relatório.

Verificações: 182/182 Vitest (36 novos), 11/11 runtime HTTP/ws/SQLite, regressão multiplayer existente, typecheck/build/lint, revisão independente PASS. Runtime sem navegador/QA visual. Fixtures e falhas corrigidas registrados; sem afirmar atomicidade social+quest nem replay de falhas.

Reservas próprias e mensagens no Brain Link; nenhuma edição de arte, assets, cliente ou task do Claude. Checkout incompleto/protegidos preservados. A branch entrega implementação candidata à integração, não deploy. Encerrar lane Codex em IDLE, publicar/verificar commit e não iniciar Fase 2 automaticamente.
