# Protocolo histórico Sol ↔ Codex — SUBSTITUÍDO

Desde 03/12/2026, D-018 e [BRAIN_LINK_NARULEM.md](BRAIN_LINK_NARULEM.md) definem Claude/visual e Codex/engenharia. O texto abaixo é preservado como registro histórico; não ativa lanes nem transfere ownership atual.

---

# Protocolo GPT-5.6 Sol ↔ Codex

## Objetivo

Manter alta qualidade no Narulem gastando o mínimo razoável de créditos do Codex.

A regra principal é simples:

> Se a feature pode ser projetada, programada e testada sem precisar enxergá-la rodando, ela começa no Sol.
>
> Se a qualidade depende de abrir o jogo, posicionar, animar, observar e iterar visualmente, ela pertence ao Codex.

## GPT-5.6 Sol

Dono principal de:

- arquitetura;
- servidor;
- multiplayer/autoridade;
- sistemas centrais;
- persistência/save;
- inventário e regras de item;
- combate e frame data;
- física/state machines;
- IA;
- bosses em lógica;
- quests;
- progressão;
- dados/schemas/eventos;
- testes lógicos;
- contratos para a apresentação.

## Codex

Especialista cirúrgico em:

- personagem visual;
- armas visuais;
- animação;
- integração de sprites/assets;
- ambiente;
- mapas/tiles/decoração;
- VFX;
- iluminação;
- menus;
- HUD;
- UI/UX;
- responsividade visual/mobile;
- inspeção visual e capturas.

## Classificação de uma nova solicitação

### Só Sol

Exemplos:

- cálculo de crítico;
- poison/status effect;
- quest state machine;
- save system;
- repository abstraction;
- enemy AI;
- boss phase rules;
- loot table;
- mensagens/regras de rede;
- testes unitários.

Codex não é chamado.

### Sol → Codex

Exemplos:

- novo sistema de veneno + VFX;
- combo de espada + animação;
- boss + telegraphs/intro/VFX;
- sistema de equipamentos + tela/equip visual;
- clima + apresentação gráfica.

Sol implementa regra/contrato primeiro. Depois cria uma microtarefa Codex.

### Só Codex

Exemplos:

- melhorar animação das folhas já suportadas pelo sistema;
- reposicionar HUD;
- polir main menu;
- corrigir clipping visual;
- melhorar trail já ligado a evento existente;
- adaptar layout mobile.

Se a tarefa revelar necessidade lógica nova, Codex registra `BLOCKER` e para a parte dependente.

## Uma missão Codex deve ser pequena

Evitar:

> refaça personagem, combate, menu, loading, iluminação, mapas e mobile na mesma missão.

Preferir:

> adapte `sword_light_01` aos timings já existentes, preserve lógica e gere uma captura/clip.

Betas/releases são conjuntos de várias tarefas, não uma missão única.

## Formato obrigatório de `tasks/CURRENT_TASK.md`

Toda missão ativa deve conter:

```md
# Task: nome curto

Status: READY | IN_PROGRESS | BLOCKED | DONE
Owner: CODEX | SOL | SHARED

## Objective
...

## Already done
...

## Read
...

## Allowed to modify
...

## Do not modify
...

## Contracts
...

## Acceptance
...

## Validation
...

## Stop condition
...

## Result
(preenchido ao concluir)
```

## Política econômica

Para Codex:

- single-agent por padrão;
- não delegar para subagentes salvo solicitação explícita/justificada;
- não escanear o repositório inteiro;
- ler apenas `AGENTS.md`, `PROJECT_STATE`, tarefa e arquivos relevantes;
- não rodar full test suite para microajuste visual sem necessidade;
- não criar opções alternativas em paralelo por hábito;
- não reescrever sistemas fora do escopo;
- depois de atender critérios, parar.

## Reduzir loops agentic

O Sol deve tentar fornecer antes da missão:

- caminho exato;
- IDs/eventos exatos;
- estado/contrato exato;
- áreas proibidas;
- critério de aceitação;
- validação mínima necessária.

Isso evita o Codex gastar ciclos descobrindo onde tudo está.

## Anti-duplicação

Codex não cria uma segunda regra para contornar falta de API.

Exemplo errado:

- ataque real usa stamina no servidor;
- UI precisa saber se pode atacar;
- Codex cria cálculo separado de stamina no HUD.

Correto:

- Codex registra que precisa de `canAttack`/estado equivalente;
- Sol expõe o contrato;
- UI apenas apresenta.

## Branches e commits

Quando o código estiver no GitHub:

- manter mudanças pequenas e revisáveis;
- preferir commits coerentes por tarefa;
- evitar Sol e Codex editando simultaneamente o mesmo conjunto de arquivos;
- integrar uma camada antes de iniciar trabalho dependente na outra quando isso evitar conflito.

## Ciclo completo

1. Usuário traz ideia ao chat principal.
2. Sol consulta GitHub/Linear e estado atual.
3. Sol separa regra e apresentação.
4. Sol implementa a parte lógica aplicável.
5. Sol testa e registra contratos.
6. Se Codex não for necessário, tarefa termina.
7. Se necessário, Sol escreve `tasks/CURRENT_TASK.md`.
8. Codex lê e executa apenas a microtarefa.
9. Codex testa visualmente, registra resultado e para.
10. Sol revisa quando necessário.
11. Tarefa vai para `tasks/archive/` e `PROJECT_STATE` é atualizado se houve mudança de estado relevante.

## Regra de contexto para chats futuros

Um novo chat que assumir Narulem deve consultar primeiro:

1. `AGENTS.md`;
2. `docs/PROJECT_STATE.md`;
3. `docs/SOL_CODEX_PROTOCOL.md` se a solicitação envolver desenvolvimento;
4. `tasks/CURRENT_TASK.md` se houver missão ativa;
5. Linear apenas para issues/planejamento complementar.
