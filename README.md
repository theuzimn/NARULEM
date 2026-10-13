# NARULEM

Prévia visual atual: [espadão piloto Weapon Proxy 03](client/public/art-review/weapon-proxy03/index.html), com comparação ao Proxy 02. [Fonte, processo e limites](docs/WEAPON_PROXY_03_REVIEW.md). POLISH, aprovação estética pendente; somente espadão, sem integração ao gameplay.

**Sincronização de 12/10/2026:** código e assets da Beta 0.4 local importados preservando o cérebro deste repositório. Instruções reais de instalação, execução e validação: [README_GAME.md](README_GAME.md). Node.js 24+, `npm ci`, `npm run dev`; produção: `npm run build` e `npm start`.

Leia `AGENTS.md` → `docs/AI_CONTEXT.md` → `docs/PROJECT_STATE.md` → `tasks/CODEX_CURRENT_TASK.md` (visual) ou `tasks/SOL_CURRENT_TASK.md` (lógica). O arquivo `tasks/CURRENT_TASK.md` é somente um índice das duas lanes. As afirmações de bootstrap ainda pendente abaixo são contexto histórico anterior a esta importação; prevalece a atualização acima.

Repositório principal e cérebro persistente do projeto **Narulem**.

Este repositório deve concentrar:

- código do jogo;
- regras para agentes;
- arquitetura e contratos;
- direção de game design e arte;
- estado atual confirmado;
- tarefas cirúrgicas para o Codex;
- histórico de decisões importantes.

## Ordem de leitura para agentes

1. `AGENTS.md`
2. `docs/PROJECT_STATE.md`
3. `tasks/CURRENT_TASK.md` se houver tarefa ativa
4. apenas os documentos citados pela tarefa
5. apenas os arquivos de código necessários e dependências diretas

Não faça varredura completa do repositório por padrão.

## Documentos principais

- `AGENTS.md` — constituição permanente dos agentes.
- `docs/PROJECT_STATE.md` — estado confirmado e pendências.
- `docs/IMMUTABLE_RULES.md` — decisões protegidas.
- `docs/ARCHITECTURE.md` — arquitetura e fronteiras.
- `docs/SOL_CODEX_PROTOCOL.md` — fluxo econômico Sol ↔ Codex.
- `docs/GAME_DESIGN.md` — visão de gameplay/produto.
- `docs/ART_DIRECTION.md` — direção visual.
- `docs/ART_PIPELINE.md` — produção de arte/animação.
- `docs/COMBAT_CONTRACTS.md` — princípios e contratos de combate.
- `docs/BETA_0.4_VISION.md` — visão planejada para o próximo grande overhaul.
- `docs/REPOSITORY_SYNC.md` — sincronização segura da pasta local.
- `tasks/CURRENT_TASK.md` — única missão ativa do Codex.
- `tasks/archive/` — histórico de missões concluídas.

## Regra de verdade

Todo agente deve diferenciar **CONFIRMADO**, **PLANEJADO**, **PROPOSTO** e **DEPRECADO**.

Uma feature não é considerada implementada apenas porque existe em um prompt ou documento de visão.

## GitHub x Linear

Depois que o código local for sincronizado, este GitHub será a fonte principal de verdade técnica do Narulem. O Linear continuará como apoio para planejamento, issues e documentação complementar.

## Estado atual de bootstrap

O cérebro persistente já está criado aqui. A tarefa ativa em `tasks/CURRENT_TASK.md` é sincronizar a base local real do jogo com este repositório sem alterar gameplay.
