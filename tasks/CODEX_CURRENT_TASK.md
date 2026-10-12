# Task: sincronizar o projeto local do Narulem com este GitHub

Status: **READY**
Owner: **CODEX**
Lane: **VISUAL / INTEGRATION / LOCAL PROJECT ACCESS**
Type: **BOOTSTRAP / REPOSITORY SYNC**

## Objective

Conectar/importar a pasta local atual do jogo Narulem para `theuzimn/NARULEM`, preservando **todo o código/assets locais** e também **todo o cérebro já existente neste repositório**.

Esta tarefa é somente de sincronização/versionamento. **Não implementar features e não alterar gameplay.**

## Already done

O GitHub já contém documentação persistente como:

- `AGENTS.md`;
- `docs/PROJECT_STATE.md`;
- `docs/IMMUTABLE_RULES.md`;
- `docs/ARCHITECTURE.md`;
- `docs/SOL_CODEX_PROTOCOL.md`;
- `docs/GAME_DESIGN.md`;
- `docs/ART_DIRECTION.md`;
- `docs/ART_PIPELINE.md`;
- `docs/COMBAT_CONTRACTS.md`;
- `docs/BETA_0.4_VISION.md`;
- `docs/REPOSITORY_SYNC.md`.

O jogo completo ainda está na pasta local usada no desenvolvimento anterior.

## Read first

1. `AGENTS.md`
2. `docs/PROJECT_STATE.md`
3. `docs/REPOSITORY_SYNC.md`
4. este arquivo

Não leia todos os documentos/arquivos do projeto sem necessidade para esta sincronização.

## Required behavior

1. Inspecione o estado Git da pasta local atual.
2. **Não delete, mova ou sobrescreva a única cópia do projeto sem backup/caminho seguro.**
3. Se a pasta local tiver histórico Git incompatível ou não estiver conectada a este remoto, prefira o método seguro documentado em `docs/REPOSITORY_SYNC.md`: clone este repo em pasta separada e copie o conteúdo útil do jogo para o clone, preservando o `.git` do clone e o cérebro remoto.
4. Não copie `.git` antigo para cima do clone.
5. Não versionar segredos, `.env`, tokens, chaves ou credenciais.
6. Criar/ajustar `.gitignore` com base nos artefatos reais do projeto.
7. Não versionar `node_modules`, builds, coverage, test-results ou caches salvo justificativa forte.
8. Preservar assets realmente necessários ao jogo.
9. Fazer commit coerente da importação.
10. Enviar ao branch principal/remoto somente quando o conteúdo estiver consistente.

## Allowed to modify

- metadados Git necessários;
- `.gitignore`;
- arquivos de documentação apenas para corrigir conflito inevitável da importação;
- inclusão dos arquivos reais do projeto no repositório.

## Do not modify

Não alterar intencionalmente:

- lógica de combate;
- servidor;
- multiplayer;
- quests;
- inventário;
- balanceamento;
- sprites;
- animações;
- mapas;
- UI;
- VFX;
- assets de jogo;
- arquitetura funcional.

Não fazer refactor, prettier massivo ou atualização de dependências nesta tarefa.

## Validation

Antes de concluir:

- confirme que o repositório contém o cérebro existente **e** o jogo local;
- confirme que nenhum segredo conhecido foi incluído;
- confirme que `git status` está limpo após commit/push;
- identifique os comandos reais de build/test pelos arquivos do projeto;
- rode pelo menos a validação mínima segura disponível sem transformar esta tarefa em investigação longa;
- se alguma validação falhar por problema preexistente, registre exatamente a falha; não conserte features fora do escopo.

## Stop condition

Pare quando:

1. o projeto local estiver versionado neste repositório com o cérebro preservado;
2. o remoto estiver atualizado;
3. não houver segredo óbvio versionado;
4. a validação mínima tiver sido executada/registrada;
5. você tiver produzido um resumo curto do que foi importado e de qualquer problema encontrado.

## Result

Preencher ao terminar:

- pasta final usada pelo Codex;
- commit/branch enviado;
- build/test executado e resultado;
- itens deliberadamente ignorados;
- blockers ou riscos encontrados.

Depois da conclusão, marque `Status: DONE`. Não inicie nenhuma feature da Beta 0.4 nesta mesma missão.
