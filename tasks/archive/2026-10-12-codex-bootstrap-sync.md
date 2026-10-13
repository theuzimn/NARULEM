# Task: sincronizar o projeto local do Narulem com este GitHub

Status: **DONE**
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

Concluído em 12/10/2026. Importação da Beta 0.4 existente, incluindo a missão artística v4 concluída antes desta sincronização. Nenhum gameplay, sprite ou animação foi refeito durante o bootstrap.

- Checkout canônico: `outputs/narulem-github`; pasta absoluta desta máquina: `C:/Users/jessi/Documents/Codex/2026-09-30/files-pasted-by-the-user-quero/outputs/narulem-github`.
- Remoto: `https://github.com/theuzimn/NARULEM`; destino `main`, preparado em `codex/bootstrap-local-beta04`. O commit que contém este relatório é a referência da importação.
- Importados 683 arquivos úteis / 26.553.531 bytes do projeto local, preservando os 20 arquivos anteriores do cérebro. Código e assets comparados por SHA256; somente documentação, continuidade e .gitignore foram reconciliados.
- Fontes Blender Foundation01 e motion-v2/v3/v4, receitas, renders e exports originais incluídos. Catálogo: 248 entradas, 234 PLANNED, 14 POLISH, zero APPROVED. V4 permanece candidata visual separada do gameplay.
- Colisões preservadas como README_GAME.md, docs/ART_PIPELINE_LOCAL.md e docs/LOCAL_CONTINUITY_2026_10_12.md. AGENTS.md da raiz conserva o cérebro remoto e registra o fluxo da lane visual.
- `npm ci --ignore-scripts --no-audit --no-fund`: PASS. `npm run build`: PASS (typecheck, Vite e servidor). Aviso preexistente de bundle >500 kB; não alterado neste bootstrap.
- `python tools/character_pipeline/sync_animation_catalog.py --check`: PASS. Sem repetição das suítes históricas ou alegação de novo playtest.
- Verificação dos arquivos candidatos: nenhum padrão conhecido de segredo encontrado; nenhum caminho proibido incluído. Isso é uma verificação direcionada, não auditoria exaustiva de segurança.
- Excluídos: saves reais/WAL/SHM, .env, credenciais, node_modules, builds, test-results, caches, logs, backups Blender e capturas/MP4 da referência externa. As galerias versionadas contêm somente arte original do Narulem.
- A pasta original foi mantida intacta como cópia anterior, sem remoção/movimentação de saves. Backup anterior à importação com CRC e SHA256 verificados; manifesto e evidências de sincronização em work/github-import, fora do Git.
- `git diff --cached --check` sinalizou espaços/linhas finais já presentes nos arquivos locais importados (incluindo licenças de fontes); preservados para evitar reformatação fora do escopo.
- Nenhum bloqueio técnico identificado. Aprovação estética da candidata v4 continua pendente; estudo de referência é amostrado e o MP4 original permanece ausente do caminho informado.

A task foi arquivada e a lane Codex retorna a IDLE. Não foi iniciada nova feature. O fechamento inclui conferir main remoto igual ao HEAD local e git status limpo após o envio.
