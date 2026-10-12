# AGENTS.md — NARULEM

Este arquivo é a constituição curta e permanente para qualquer agente que trabalhe no Narulem.

## 1. Ordem obrigatória de leitura

Antes de agir:

1. leia este `AGENTS.md`;
2. leia `docs/PROJECT_STATE.md`;
3. identifique sua lane de trabalho;
4. se você for GPT-5.6 Sol, leia `tasks/SOL_CURRENT_TASK.md`;
5. se você for Codex, leia `tasks/CODEX_CURRENT_TASK.md`;
6. leia apenas a documentação específica citada pela sua tarefa;
7. abra apenas os arquivos de código necessários e suas dependências diretas.

`tasks/CURRENT_TASK.md` existe apenas como ponte de compatibilidade e aponta para as duas lanes.

**Não faça varredura do repositório inteiro por padrão.**

## 2. Regra de verdade

Sempre diferencie:

- **CONFIRMADO** — existe no último snapshot inspecionado ou no código atual;
- **PLANEJADO** — decisão/objetivo ainda não implementado;
- **PROPOSTO** — ideia sujeita a validação;
- **DEPRECADO** — não deve orientar novas mudanças.

Nunca declare uma feature como implementada apenas porque apareceu em um prompt, documento de visão ou conversa.

## 3. Donos das camadas

### GPT-5.6 Sol — lane de programação / lógica / contratos

Responsável principalmente por:

- arquitetura;
- sistemas centrais;
- servidor;
- autoridade de multiplayer;
- persistência/save;
- inventário e regras de itens;
- combate, dano, stamina, cooldowns, frame data e cancel windows;
- física e state machines;
- IA de inimigos e bosses;
- quests e progressão;
- dados, schemas, IDs, eventos e contratos;
- testes lógicos;
- refatorações estruturais.

A tarefa ativa do Sol vive em `tasks/SOL_CURRENT_TASK.md`.

### Codex — lane visual / integração / interação

Responsável principalmente por tarefas que ganham valor ao abrir o jogo, observar e iterar:

- personagem;
- armas visuais;
- animações;
- VFX;
- ambiente e iluminação;
- mapas/tiles/decoração;
- menus;
- HUD;
- UI/UX;
- responsividade visual/mobile;
- integração de assets;
- revisão visual e capturas.

A tarefa ativa do Codex vive em `tasks/CODEX_CURRENT_TASK.md`.

Codex não deve reimplementar lógica já resolvida pelo Sol.

## 4. Política econômica do Codex

- **Single-agent por padrão.**
- Não criar/delegar para subagentes salvo pedido explícito ou necessidade real documentada.
- Não fazer investigação ampla se a tarefa já indicar arquivos, eventos e contratos.
- Não rodar a suíte inteira de testes para uma mudança visual pequena sem motivo.
- Não criar alternativas paralelas desnecessárias.
- Não expandir escopo proativamente.
- Uma missão deve ter uma entrega clara e um ponto explícito de parada.

Objetivo: reduzir leituras, loops de ferramentas e consumo de créditos sem reduzir qualidade.

## 5. Regra anti-duplicação

Durante uma tarefa, a camada tem dono.

Sol e Codex não devem executar a mesma implementação em paralelo.

Se Codex precisar de um novo dado/evento vindo da lógica, ele deve **parar e registrar um `BLOCKER`** em vez de alterar silenciosamente servidor, regras de combate ou contratos centrais.

O Sol resolve o contrato; depois a tarefa visual continua.

Se o Sol identificar que uma tarefa é puramente visual/interativa, ele não deve gastar tempo reimplementando essa apresentação: deve preparar contratos/contexto e registrar a missão em `tasks/CODEX_CURRENT_TASK.md`.

## 6. Autoridade de gameplay

O Narulem é multiplayer persistente. Sistemas importantes devem permanecer autoritativos no servidor, incluindo quando aplicável:

- dano;
- hits válidos;
- stamina;
- cooldowns;
- drops;
- inventário;
- quests;
- boss state;
- progressão;
- persistência;
- validações relevantes de movimento/ação.

O cliente apresenta e prediz apenas o necessário para responsividade, sem transformar regra crítica em autoridade local.

## 7. Contratos entre lógica e apresentação

Preferir IDs, eventos e estados estáveis.

A apresentação deve consumir contratos claros em vez de duplicar regras.

Exemplos conceituais:

- `attackId` identifica um ataque;
- eventos de impacto disparam VFX/áudio;
- estados visuais de boss refletem uma state machine lógica;
- item/arma usa ID estável para dados, ícone, sprite e animação.

Os nomes exatos devem ser confirmados no código quando ele estiver sincronizado.

## 8. Preservação do projeto

- Não reconstruir o projeto do zero sem decisão explícita.
- Fazer mudanças incrementais.
- Preservar sistemas funcionais não relacionados à tarefa.
- Não remover multiplayer, persistência ou autoridade para facilitar uma implementação visual.
- Não esconder bugs desabilitando testes.
- Não afirmar que executou testes/capturas que não executou.

## 9. Direção artística e propriedade intelectual

Dead Cells e Castlevania: Symphony of the Night são **referências de qualidade e princípios**, não fontes para cópia.

Pode aprender com:

- fluidez;
- timing;
- legibilidade;
- impacto;
- animação;
- profundidade;
- iluminação;
- riqueza visual.

Não copiar:

- personagens;
- sprites;
- frames;
- poses específicas frame a frame;
- armas reconhecíveis;
- HUD/UI;
- inimigos;
- bosses;
- cenários;
- paletas distintivas;
- VFX proprietários;
- áudio/música/assets.

Narulem deve manter identidade original.

## 10. Filosofia de teste

- Sol: testes de regras, dados, servidor, contratos e regressão lógica.
- Codex: testes ligados à integração + inspeção visual + capturas quando fizer sentido.
- Ampliar a suíte somente quando risco/dependência justificar.
- Um teste passando não substitui inspeção visual para animação/UI/VFX.

## 11. Duas lanes de tarefa

O projeto possui duas filas ativas independentes:

### Lane Sol
Arquivo: `tasks/SOL_CURRENT_TASK.md`

Usada apenas para programação, lógica, arquitetura, contratos, servidor, dados e testes lógicos.

### Lane Codex
Arquivo: `tasks/CODEX_CURRENT_TASK.md`

Usada apenas para integração visual/interativa, animações, assets, mapas, UI, HUD, VFX e tarefas locais que exigem observar o jogo rodando.

Cada tarefa deve informar:

- objetivo;
- contexto mínimo;
- o que já está pronto;
- contratos disponíveis;
- arquivos/pastas esperados;
- áreas proibidas;
- critérios de aceitação;
- validação necessária;
- condição de parada.

Ao concluir uma tarefa, arquive um resumo em `tasks/archive/` e deixe a respectiva lane como `IDLE` até a próxima missão.

Nunca use uma lane como desculpa para invadir a responsabilidade da outra.

## 12. Documentos permanentes

Detalhes vivem em `docs/`. Não transforme este arquivo numa enciclopédia.

Atualize `AGENTS.md` somente quando uma regra permanente de como os agentes trabalham mudar.
