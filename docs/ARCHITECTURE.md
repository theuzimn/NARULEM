# Arquitetura do Narulem

## Living World V1 / Fase 1 — implementação na branch de engenharia

`server/src/living-world/model.ts` define identidade/perfil, evento com procedência, relação direcional e decisor puro. `repository.ts` do módulo implementa `NpcRepository` na conexão SQLite existente, com schema NPC 1 separado, receipts idempotentes, savepoints e memória limitada. `service.ts` adapta interação/percepção e normaliza o relógio da simulação.

O `WorldRepository` estende `PlayerRepository` com `npcs`; a implementação existente compõe o repositório social. `GameWorld` mantém autoridade de proximidade/vida/cooldown, escolhe saudação e observa somente hit/morte próximos de ator conhecido. `ElyraService.warden` recebe prefixo opcional sem alterar a quest. `/health.livingWorld.persistenceFailures` expõe degradação sem revelar identidades.

Não há comando social do cliente, novo snapshot/contrato visual, banco paralelo, loop de escrita por frame ou gerador fictício de encontros. Relações NPC–NPC são infraestrutura confiável para produtores futuros. Falha social faz rollback e é observável, preservando o fluxo legado; ainda não existe replay/outbox nem transação única com recompensa/combate.

[Relatório, migração, regras e testes](LIVING_WORLD_V1_PHASE1_REPORT.md). Entrega em `codex/living-world-v1`; não presumir integração na main por este documento.

## Caminhos reais confirmados na importação — 12/10/2026

- `client/src/main.ts`:boot; `network.ts`:WebSocket; `game/WorldScene.ts`:cena; `game/actors.ts`:apresentação; `presentation-lab.ts`:Lab.
- `server/src/index.ts`/`network.ts`:HTTP/ws; `world.ts`:simulação; `repository.ts`:SQLite transacional. Runtime usa ws, não Colyseus.
- `shared/types.ts`,`config.ts`,`weapons.ts`,`world.ts`,`animation-data.ts`:contratos/dados existentes.
- `tools/character_pipeline/`, `art/characters/`, `art/exports/`:autoria Blender e exports; `client/public/assets/`:assets runtime.
- `tests/`:testes reproduzíveis. `test-results/` e `dist/` são saídas ignoradas.

A árvore conceitual abaixo é histórico/alvo, não instrução para reorganizar os módulos reais. Nenhum diretório funcional foi movido nesta sincronização.

## Status

Este documento combina arquitetura **confirmada no último snapshot inspecionado** com fronteiras **alvo** para o novo fluxo Sol ↔ Codex. Quando o código completo for sincronizado, atualizar caminhos e nomes exatos com base no repositório real.

## Fundação conhecida

Arquitetura histórica do projeto:

- **Client:** TypeScript + Phaser + Vite;
- **Server:** Node.js + TypeScript;
- **Realtime multiplayer:** WebSockets/Colyseus na fundação utilizada;
- **Shared:** tipos, eventos, dados e contratos reutilizados;
- **Persistência inicial:** SQLite/abstração simples nas fases iniciais, com evolução planejada para PostgreSQL;
- **Distribuição:** browser-first, PWA/web mobile e possibilidade de wrappers/launcher posteriormente.

## Princípio central

Separar **regra** de **apresentação**.

Regra responde:
- o que aconteceu;
- se é válido;
- números/timings;
- estado persistente;
- autoridade multiplayer.

Apresentação responde:
- como isso aparece;
- animação;
- VFX;
- som;
- câmera;
- HUD/UI;
- ambiente.

## Fronteiras alvo

Estrutura conceitual desejada (não presumir que os caminhos já existem antes da importação do código):

```text
server/                 # Sol — autoridade e lógica de servidor
shared/
  contracts/            # Sol — interfaces/eventos
  schemas/              # Sol — validação/tipos
  data/                 # Sol — dados canônicos
  events/               # Sol — eventos compartilhados
client/
  core/                  # Sol — integração lógica e estados
  gameplay/              # principalmente Sol
  presentation/          # principalmente Codex
  ui/                    # principalmente Codex
  vfx/                   # principalmente Codex
  scenes/                # compartilhado por tarefa
assets/                  # Codex/arte
```

Depois da sincronização, adaptar este mapa aos diretórios reais em vez de mover tudo à força.

## Contratos

Preferir contratos estáveis para impedir duplicação.

Exemplos conceituais:

```ts
attackStarted({ attackId, weaponId, direction })
attackImpact({ attackId, targetId, impactPoint })
dashStarted({ entityId, direction })
perfectParry({ defenderId, attackerId, impactPoint })
weaponEquipped({ entityId, weaponId })
bossStateChanged({ bossId, visualState, phase })
```

Esses nomes são exemplos até o código real confirmar os identificadores.

Codex deve consumir eventos/estados; não recalcular regras do combate no presentation layer.

## IDs estáveis

Entidades importantes devem preferir IDs canônicos:

```text
weapon / item / enemy / boss / region / quest / attack / animation
```

Exemplo conceitual:

```text
weapon: iron_sword_01
attack: sword_light_01
animation: player_sword_light_01
icon: item_iron_sword_01
```

Dados, visual e animação se conectam pelo ID, não por “terceiro sprite da pasta”.

## Server authority

Servidor valida quando aplicável:

- dano/hit;
- stamina;
- cooldown;
- equipamento;
- inventário;
- drop;
- quest/progressão;
- boss state;
- persistência;
- ações relevantes contra cheating/desync.

Cliente pode usar previsão/interpolação para sensação responsiva, mas a confirmação final continua no servidor.

## Multiplayer e animação

Não sincronizar frame por frame.

Sincronizar ações significativas e reproduzir animação localmente nos clientes remotos.

Exemplos:

```text
attackStart + attackId
weaponEquipped + weaponId
dash + direction
parry
hurt
death
interaction
```

## Persistência

Regra arquitetural:

- gameplay não deve depender diretamente de detalhes de um banco específico;
- preferir repository/service abstraction;
- migração futura a PostgreSQL não deve exigir reescrever regras centrais.

## UI

UI lê view models/estado exposto pela camada lógica.

Evitar:

- HUD calculando dano;
- inventário visual alterando item sem validação;
- tela de quest sendo fonte canônica do progresso;
- animação determinando se ataque causou dano.

## Eventos visuais

Quando uma feature lógica for criada pelo Sol, expor apenas o necessário para apresentação.

Exemplo:

- combate decide impacto;
- evento informa posição/intensidade/tipo;
- Codex implementa shake, spark, trail, som e flash sem mudar regra.

## Regra para refatoração

Antes de mover pastas ou renomear contratos amplamente:

1. provar que a mudança é necessária;
2. verificar impacto cliente/servidor/shared;
3. preservar compatibilidade ou migrar explicitamente;
4. atualizar docs e testes;
5. evitar refatoração arquitetural incidental em tarefa visual.
