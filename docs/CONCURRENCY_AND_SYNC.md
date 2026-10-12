# CONCURRENCY_AND_SYNC.md — Regras para vários chats/agentes

Atualizado em 2026-10-12.

Este documento resolve o principal risco de trabalhar com mais de um chat/agente ligado ao mesmo projeto: dois agentes não compartilham memória automática e podem tentar editar o mesmo sistema ao mesmo tempo.

## 1. GitHub é a memória compartilhada

Nunca depender apenas do que foi dito em outro chat.

Tudo que precisa sobreviver entre chats deve estar em um destes lugares:

- código;
- `docs/`;
- task lane;
- histórico de commits/PRs;
- Linear para planejamento/espelho.

## 2. Uma tarefa tem um owner

Toda task ativa deve declarar `Owner`.

Owners principais:

- `GPT-5.6 SOL`
- `CODEX`

Se a task não tiver owner, não executar até classificar.

## 3. Não editar a mesma área em paralelo

Antes de alterar arquivos compartilhados, verificar a task da outra lane.

Se o outro agente já estiver trabalhando na mesma área:

- não sobrescrever;
- registrar conflito;
- esperar integração/handoff;
- ou separar explicitamente arquivos/contratos.

## 4. Fronteiras preferidas

Sol tende a possuir:

- `server/`;
- `shared/` de contratos/dados/regras;
- client core/gameplay lógico;
- testes lógicos.

Codex tende a possuir:

- apresentação;
- UI;
- animação;
- VFX;
- assets;
- mapas visuais;
- integração visual.

Os caminhos reais devem ser confirmados após sincronização do código; esta lista é arquitetural, não uma suposição de estrutura atual.

## 5. Branches

Para mudanças significativas ou quando duas lanes estiverem ativas ao mesmo tempo, preferir branches separados:

- `sol/<task-slug>`
- `codex/<task-slug>`

Não deixar dois agentes empurrarem alterações não coordenadas direto em `main` ao mesmo tempo.

Para mudança pequena sequencial, main pode ser usado apenas se não houver trabalho concorrente e o estado estiver limpo.

## 6. Base commit

Uma task importante pode registrar o commit/base a partir do qual começou.

Se a base mudou muito antes do push, revalidar antes de integrar.

## 7. Handoff

Quando uma lane terminar algo que outra precisa:

- commit primeiro;
- registrar resumo curto;
- registrar contratos/IDs relevantes;
- atualizar task da próxima lane;
- só então continuar.

## 8. Não corrigir fora do escopo silenciosamente

Se durante uma task visual o Codex encontrar bug lógico, registrar o bug/blocker em vez de refatorar servidor.

Se durante uma task lógica o Sol encontrar problema puramente visual não necessário para a lógica, registrar handoff em vez de expandir a tarefa.

## 9. Conflitos

Se houver conflito Git:

- não escolher um lado automaticamente sem entender;
- preservar alterações funcionais de ambos quando compatíveis;
- comparar intenção das duas tasks;
- se a decisão for ambígua, parar e registrar o conflito.

## 10. Atualização do cérebro

Atualizar `docs/AI_CONTEXT.md` apenas para contexto duradouro.
Atualizar `docs/PROJECT_STATE.md` quando o estado real do jogo mudar.
Atualizar `docs/DECISIONS.md` quando uma decisão arquitetural/produto relevante for tomada.
Atualizar `AGENTS.md` apenas quando a forma permanente de trabalho dos agentes mudar.

## 11. Regra de saída

Ao terminar uma task:

- código consistente;
- testes/validações proporcionais ao risco;
- task marcada DONE;
- resultado resumido;
- task arquivada quando apropriado;
- próxima lane recebe somente o contexto necessário.
