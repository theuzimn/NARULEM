# CHAT_LANES.md — Separação oficial dos chats/agentes

Atualizado em 2026-10-12.

O Narulem trabalha com duas lanes principais, cada uma com responsabilidade própria.

## Lane 1 — GPT-5.6 Sol / Programação

Task file: `tasks/SOL_CURRENT_TASK.md`

Responsável por:

- arquitetura;
- código de gameplay;
- servidor;
- multiplayer;
- autoridade;
- persistência/save;
- inventário/regras;
- combate lógico;
- física;
- IA;
- quests/progressão;
- schemas/dados;
- eventos/contratos;
- testes lógicos.

O Sol pode alterar código de cliente quando isso fizer parte da lógica/core e não da apresentação visual.

## Lane 2 — Codex / Visual e integração

Task file: `tasks/CODEX_CURRENT_TASK.md`

Responsável por:

- sprites/arte integrada;
- personagem;
- armas visuais;
- animações;
- VFX;
- iluminação;
- ambiente;
- mapas/tiles/decoração;
- menus;
- HUD/UI/UX;
- responsividade visual;
- assets;
- inspeção visual/capturas.

Codex não deve mudar regras de gameplay para resolver problema visual.

## Por que separar

Os chats não compartilham memória implícita. A separação evita:

- duplicar trabalho;
- o Codex refazer lógica do Sol;
- o Sol sobrescrever integração visual ativa;
- ambos alterarem o mesmo arquivo ao mesmo tempo;
- gastar créditos com investigação desnecessária;
- depender do histórico de uma conversa.

## Regra de handoff Sol -> Codex

Quando o Sol concluir uma parte lógica que necessita apresentação:

1. registra contratos/eventos/IDs;
2. atualiza o estado necessário;
3. escreve a microtarefa em `tasks/CODEX_CURRENT_TASK.md`;
4. informa exatamente o que o Codex pode tocar;
5. informa o que é proibido alterar;
6. inclui critérios de aceitação e condição de parada.

O usuário não precisa reconstruir manualmente o contexto no prompt.

## Regra de blocker Codex -> Sol

Se Codex precisar de:

- novo evento;
- novo campo;
- novo estado lógico;
- mudança de contrato;
- alteração no servidor;

Codex deve parar na fronteira e registrar:

`BLOCKER: <necessidade exata>`

O Sol resolve e libera a continuação.

## Regra para novos chats

Um novo chat deve consultar o GitHub. Não assumir que sabe o que outro chat fez.

Leitura mínima:

1. `AGENTS.md`;
2. `docs/AI_CONTEXT.md`;
3. `docs/PROJECT_STATE.md`;
4. sua task lane.

## Codex econômico

A lane visual trabalha em single-agent por padrão e recebe tarefas pequenas. Não fazer varredura total do repo, arquitetura paralela, alternativas múltiplas ou testes globais quando a mudança é local.
