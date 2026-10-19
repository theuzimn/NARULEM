# AGENTS.md — NARULEM

**Rotina confirmada pelo usuário em 12/10/2026:** este chat pertence à lane de artes visuais/integração. Após cada missão, consultar o GitHub e os prompts da lane Codex; registrar o que mudou, o que permaneceu e as pendências. Atualizar este guia para mudanças permanentes do fluxo; resultados detalhados ficam na task/arquivo e em PROJECT_STATE. Não depende de vigilância automática em background. A continuidade local anterior foi preservada em `docs/LOCAL_CONTINUITY_2026_10_12.md`; seus caminhos de máquina e resultados históricos não substituem o estado do checkout atual.

**Fluxo vigente esclarecido pelo usuário em 12/10/2026 — execução local e entrega no GitHub:** o notebook pode ser usado normalmente para editar, programar, instalar dependências necessárias, testar e renderizar. A restrição anterior de trabalho exclusivamente remoto foi corrigida pelo próprio usuário; o objetivo é evitar acúmulo no SSD, não impedir execução local. Fonte compartilhada: `theuzimn/NARULEM`, branch `main`; checkout de trabalho: `outputs/narulem-github`.

- Ao concluir uma missão, enviar código, fontes editáveis, assets necessários e documentação ao GitHub; conferir o commit remoto e a integridade dos arquivos antes da limpeza local.
- Depois do envio confirmado, limpar temporários, caches e artefatos reproduzíveis criados pela missão quando não estiverem em uso. Remover cópias redundantes concluídas somente após confirmar que todo conteúdo necessário está recuperável no destino. Manter um checkout de trabalho enxuto; evitar novos clones, ZIPs, backups repetidos e exportações duplicadas sem necessidade.
- Preservar saves reais, credenciais, referências privadas, alterações não enviadas e qualquer arquivo único sem cópia verificada. Não enviá-los automaticamente ao GitHub para liberar espaço. Não remover arquivos rastreados isoladamente de forma que quebre o checkout; não afetar outros projetos/processos. Antes de remoção recursiva, conferir caminho absoluto e limitar a limpeza aos alvos da missão.
- Mostrar as prévias no próprio chat para aprovação. Não gerar pacotes/downloads como entrega padrão. Aprovação técnica não substitui aprovação estética.
- Consultar contexto e prompts da lane visual e registrar alterações/preservações/pendências após cada missão. Informar a limpeza realmente realizada e o espaço liberado quando medido; não prometer armazenamento zero nem alegar envio, limpeza ou testes sem verificação.

### Regra permanente — GitHub-first / não acumular no computador

O computador local é área de trabalho temporária; o GitHub é o destino persistente do projeto.

- Não deixar trabalho útil apenas no computador. Todo arquivo persistente criado ou alterado para o projeto — código, `.blend`/fonte editável, asset final necessário, script, configuração, documentação, manifesto, página de review e evidência final necessária — deve entrar no Git e ser enviado ao remoto em um checkpoint coerente e obrigatoriamente antes de encerrar ou entregar a missão.
- Fazer `commit` + `push` em checkpoints significativos; não é necessário criar um commit por tecla ou por frame, mas nenhuma alteração útil pode depender somente do disco local ao fim da etapa.
- Antes de outra pessoa/agente assumir a tarefa, enviar primeiro o estado atual ao GitHub e informar branch/commit. O próximo agente sincroniza o remoto antes de trabalhar.
- Temporários, caches, renders intermediários reproduzíveis, logs, downloads, builds e backups duplicados NÃO devem ser versionados só para “guardar tudo”. Manter somente o que for necessário como fonte, entrega ou evidência final.
- Após confirmar no remoto que fontes e entregas necessárias estão íntegras, remover com segurança temporários e duplicatas que não estiverem em uso. Não manter ZIPs, clones, exports repetidos ou backups locais por conveniência quando forem totalmente reproduzíveis.
- Nunca enviar credenciais, tokens, saves privados, referências privadas/licenciadas ou outros segredos ao GitHub para economizar espaço. Esses itens seguem suas regras próprias de segurança e preservação.
- Se a limpeza for bloqueada por política/ferramenta, registrar `BLOCKED`; não contornar a proteção. O fato de um arquivo estar no GitHub não autoriza apagar algo único sem verificar a recuperação.
- Sempre diferenciar `local salvo`, `commit criado` e `push remoto verificado`. Só afirmar “está no GitHub” depois de evidência remota.

Este arquivo é a constituição curta e permanente para qualquer agente que trabalhe no Narulem.

## 1. Ordem obrigatória de leitura

Antes de agir:

1. leia este `AGENTS.md`;
2. leia `docs/AI_CONTEXT.md`;
3. leia `docs/PROJECT_STATE.md`;
4. identifique sua lane de trabalho;
5. se você for GPT-5.6 Sol, leia `tasks/SOL_CURRENT_TASK.md`;
6. se você for Codex, leia `tasks/CODEX_CURRENT_TASK.md`;
7. leia apenas a documentação específica citada pela sua tarefa;
8. abra apenas os arquivos de código necessários e suas dependências diretas.

`tasks/CURRENT_TASK.md` existe apenas como ponte de compatibilidade e aponta para as duas lanes.

**Não faça varredura do repositório inteiro por padrão.**

## 2. Regra de verdade

Sempre diferencie:

- **CONFIRMADO** — existe no último snapshot inspecionado ou no código atual;
- **PLANEJADO** — decisão/objetivo ainda não implementado;
- **PROPOSTO** — ideia sujeita a validação;
- **DEPRECADO** — não deve orientar novas mudanças.

Nunca declare uma feature como implementada apenas porque apareceu em um prompt, documento de visão ou conversa.

Se chat, documentação e código divergirem, priorize o estado real mais recente do repositório e registre a divergência.

## 3. GitHub é a memória compartilhada

Chats/agentes diferentes NÃO compartilham memória implícita.

Portanto:

- não dependa de “isso foi dito no outro chat”;
- contexto duradouro vai em `docs/AI_CONTEXT.md`;
- estado real consolidado vai em `docs/PROJECT_STATE.md`;
- decisões relevantes vão em `docs/DECISIONS.md`;
- tarefa atual vai na lane correta;
- código atual vale mais que lembrança de conversa;
- use commits/branches quando houver concorrência real.

Detalhes: `docs/CHAT_LANES.md` e `docs/CONCURRENCY_AND_SYNC.md`.

## 4. Donos das camadas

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

## 5. Política econômica do Codex

- **Single-agent por padrão.**
- Não criar/delegar para subagentes salvo pedido explícito ou necessidade real documentada.
- Não fazer investigação ampla se a tarefa já indicar arquivos, eventos e contratos.
- Não reler todos os docs por padrão.
- Não rodar a suíte inteira de testes para uma mudança visual pequena sem motivo.
- Não criar alternativas paralelas desnecessárias.
- Não expandir escopo proativamente.
- Uma missão deve ter uma entrega clara e um ponto explícito de parada.

Objetivo: reduzir leituras, loops de ferramentas e consumo de créditos sem reduzir qualidade.

## 6. Regra anti-duplicação

Durante uma tarefa, a camada tem dono.

Sol e Codex não devem executar a mesma implementação em paralelo.

Se Codex precisar de um novo dado/evento vindo da lógica, ele deve **parar e registrar um `BLOCKER`** em vez de alterar silenciosamente servidor, regras de combate ou contratos centrais.

O Sol resolve o contrato; depois a tarefa visual continua.

Se o Sol identificar que uma tarefa é puramente visual/interativa, ele não deve gastar tempo reimplementando essa apresentação: deve preparar contratos/contexto e registrar a missão em `tasks/CODEX_CURRENT_TASK.md`.

## 7. Regra para vários chats no mesmo projeto

Dois chats não devem editar a mesma área sem coordenação.

Antes de alterar arquivos compartilhados:

- consulte a task da outra lane;
- identifique owner;
- evite sobrescrever trabalho em andamento;
- para mudanças significativas simultâneas, prefira branches `sol/<task>` e `codex/<task>`;
- se houver sobreposição ou conflito, pare e registre coordenação/BLOCKER.

Detalhes: `docs/CONCURRENCY_AND_SYNC.md`.

## 8. Autoridade de gameplay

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

## 9. Contratos entre lógica e apresentação

Preferir IDs, eventos e estados estáveis.

A apresentação deve consumir contratos claros em vez de duplicar regras.

Exemplos conceituais:

- `attackId` identifica um ataque;
- eventos de impacto disparam VFX/áudio;
- estados visuais de boss refletem uma state machine lógica;
- item/arma usa ID estável para dados, ícone, sprite e animação.

Os nomes exatos devem ser confirmados no código quando ele estiver sincronizado.

## 10. Preservação do projeto

- Não reconstruir o projeto do zero sem decisão explícita.
- Fazer mudanças incrementais.
- Preservar sistemas funcionais não relacionados à tarefa.
- Não remover multiplayer, persistência ou autoridade para facilitar uma implementação visual.
- Não esconder bugs desabilitando testes.
- Não afirmar que executou testes/capturas que não executou.

## 11. Direção artística e propriedade intelectual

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

## 12. Filosofia de teste

- Sol: testes de regras, dados, servidor, contratos e regressão lógica.
- Codex: testes ligados à integração + inspeção visual + capturas quando fizer sentido.
- Ampliar a suíte somente quando risco/dependência justificar.
- Um teste passando não substitui inspeção visual para animação/UI/VFX.

## 13. Duas lanes de tarefa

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
- owner/lane;
- o que já está pronto;
- contratos disponíveis;
- arquivos/pastas esperados;
- áreas proibidas;
- critérios de aceitação;
- validação necessária;
- condição de parada.

Ao concluir uma tarefa, arquive um resumo em `tasks/archive/` e deixe a respectiva lane como `IDLE` até a próxima missão.

Nunca use uma lane como desculpa para invadir a responsabilidade da outra.

## 14. Documentos permanentes

- `docs/AI_CONTEXT.md` — cérebro canônico/contexto geral.
- `docs/PROJECT_STATE.md` — estado atual real.
- `docs/IMMUTABLE_RULES.md` — limites fortes.
- `docs/ARCHITECTURE.md` — arquitetura.
- `docs/DECISIONS.md` — decisões duradouras.
- `docs/CHAT_LANES.md` — divisão dos chats/agentes.
- `docs/CONCURRENCY_AND_SYNC.md` — sincronização/concorrência.
- `docs/SOL_CODEX_PROTOCOL.md` — handoff entre Sol e Codex.
- docs específicos de arte, combate e versões conforme necessário.

Não transforme este arquivo numa enciclopédia. Atualize `AGENTS.md` somente quando uma regra permanente da forma de trabalho mudar.


## Continuidade do chat encerrado em 19/10/2026

Ao iniciar **novo chat no projeto Narulem**, depois de consultar `docs/AI_CONTEXT.md`, `docs/PROJECT_STATE.md`, `docs/DECISIONS.md` e a lane correspondente, consulte **`docs/chat-history/2026-10-19-CHAT_HANDOFF.md`** para preservar feedback estético, distinção Foundation02 reprovada / Body Blockout03 não iniciado, evolução REA 01 → HashLink 02 → HashLink 03, documentação de fontes e limites de anexos.

**O handoff reconstrói histórico, não é transcrição literal nem upload binário das fotos/vídeos.** Não assumir que todo anexo original está no GitHub. Confirmar arquivos/fontes no remoto e respeitar revisão estética e aprovação de novas missões. Ao final deste handoff, ambas as lanes estavam **IDLE** após HashLink03; reler estado atual antes de executar.
