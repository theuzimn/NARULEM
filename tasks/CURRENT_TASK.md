# CURRENT_TASK.md — compatibility pointer

O Narulem agora possui **duas lanes separadas de trabalho**.

## Programação / lógica
Use:

`tasks/SOL_CURRENT_TASK.md`

Owner: **GPT-5.6 Sol**

Responsável por lógica, arquitetura, sistemas, servidor, multiplayer, persistência, combate, IA, quests, dados, contratos e testes lógicos.

## Visual / integração
Use:

`tasks/CODEX_CURRENT_TASK.md`

Owner: **Codex**

Responsável por personagem, armas visuais, animações, ambiente, mapas, menus, HUD, UI/UX, VFX, assets e integração visual/interativa.

## Regra

Este arquivo não deve mais receber a descrição completa das tarefas. Ele existe apenas como ponte de compatibilidade para agentes que ainda procuram `tasks/CURRENT_TASK.md`.

Cada agente deve executar **somente a sua própria lane**, salvo instrução explícita em contrário.
