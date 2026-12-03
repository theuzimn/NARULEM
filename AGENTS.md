# AGENTS.md — NARULEM

**Divisão vigente — 03/12/2026:** Claude Code dirige a arte e o visual; Codex responde por programação, engenharia e integração técnica. Ler o [master visual](NARULEM_VISUAL_MASTER_HANDOFF.md) e o [protocolo Brain Link do NARULEM](docs/BRAIN_LINK_NARULEM.md). A rotina anterior que chamava este Codex de lane visual é histórica. Registrar alterações, preservações e pendências após cada missão, sem vigilância automática em background.

**Fluxo vigente esclarecido pelo usuário em 12/10/2026 — execução local e entrega no GitHub:** o notebook pode ser usado normalmente para editar, programar, instalar dependências necessárias, testar e renderizar. A restrição anterior de trabalho exclusivamente remoto foi corrigida pelo próprio usuário; o objetivo é evitar acúmulo no SSD, não impedir execução local. Fonte compartilhada: `theuzimn/NARULEM`, branch `main`; caminho histórico de checkout: `outputs/narulem-github`. Após reinstalação, a pasta `C:/Users/mathe/Documents/ChatGPT/Narulem` continua incompleta e contém trabalho local do Claude; verificar o ambiente antes de sincronizar, sem reset/limpeza destrutiva.

- Ao concluir uma missão, enviar código, fontes editáveis, assets necessários e documentação ao GitHub; conferir o commit remoto e a integridade dos arquivos antes da limpeza local.
- Depois do envio confirmado, limpar temporários, caches e artefatos reproduzíveis criados pela missão quando não estiverem em uso. Remover cópias redundantes concluídas somente após confirmar que todo conteúdo necessário está recuperável no destino. Manter um checkout de trabalho enxuto; evitar novos clones, ZIPs, backups repetidos e exportações duplicadas sem necessidade.
- Preservar saves reais, credenciais, referências privadas, alterações não enviadas e qualquer arquivo único sem cópia verificada. Não enviá-los automaticamente ao GitHub para liberar espaço. Não remover arquivos rastreados isoladamente de forma que quebre o checkout; não afetar outros projetos/processos. Antes de remoção recursiva, conferir caminho absoluto e limitar a limpeza aos alvos da missão.
- Mostrar as prévias no próprio chat para aprovação. Não gerar pacotes/downloads como entrega padrão. Aprovação técnica não substitui aprovação estética.
- Consultar contexto e prompts da sua lane e registrar alterações/preservações/pendências após cada missão. Informar a limpeza realmente realizada e o espaço liberado quando medido; não prometer armazenamento zero nem alegar envio, limpeza ou testes sem verificação.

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

1. Leia este AGENTS.md.
2. Leia docs/AI_CONTEXT.md e docs/PROJECT_STATE.md.
3. Identifique sua lane: Codex lê tasks/CODEX_CURRENT_TASK.md; Claude lê tasks/CLAUDE_CURRENT_TASK.md.
4. Consulte docs/BRAIN_LINK_NARULEM.md, as mensagens e reservas pertinentes ao projeto.
5. Leia os documentos citados pela missão. Claude lê integralmente NARULEM_VISUAL_MASTER_HANDOFF.md na assunção visual.
6. Abra somente código e dependências necessários.

tasks/CURRENT_TASK.md é ponteiro; SOL_CURRENT_TASK.md preserva histórico, sem fila concorrente ativa. Não fazer varredura ampla por padrão; a transferência documental abrangente foi exceção explicitamente pedida pelo usuário.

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

## 4. Donos das camadas — decisão do usuário, 03/12/2026

### Claude Code — direção artística e visual
Design gráfico, identidade visual, pixel art/sprites, personagens/inimigos/chefes, animações de armas e combate, cenários/biomas, UI/HUD/experiência visual, VFX/partículas/iluminação, câmera/apresentação cinematográfica, fluidez e polimento. Inclui Blender, Animation Lab e ferramentas de produção artística, preservando contratos de programação.

Task: `tasks/CLAUDE_CURRENT_TASK.md`. Memória principal: `NARULEM_VISUAL_MASTER_HANDOFF.md`.

### Codex — programação e engenharia
Arquitetura, gameplay e combate lógico, servidor/multiplayer/autoridade, banco/persistência, IA de NPCs, economia/progressão, otimização/segurança/testes e integração técnica dos materiais do Claude. Preserva as implementações e contratos históricos do Sol; não os refaz por mudança de owner.

Task: `tasks/CODEX_CURRENT_TASK.md`.

A divisão anterior Sol/lógica e Codex/visual foi substituída pelo usuário. Sol e Jules permanecem registrados como autoria/QA históricos; não são filas concorrentes automaticamente ativadas. A responsabilidade não autoriza missão nova nem aprovação estética pelo agente.

Animation Lab é compartilhado por responsabilidade: Claude cuida da experiência artística, Codex dos contratos, relógio, loaders, invariantes e integração. Arquivo misto exige owner único combinado antes de editar.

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

Cada tarefa e arquivo tem um owner ativo. Claude e Codex não executam a mesma implementação em paralelo. O visual consome os contratos existentes; se precisar de novo dado/evento/regra, registra BLOCKER para Codex e continua apenas o trabalho independente autorizado. Codex fornece contrato e integração técnica, sem redesenhar arte do Claude.

Antes de alterar arquivo misto, combinar caminho exato, base, branch, finalidade e integrador pelo Brain Link. Uma reserva de publicação não transfere propriedade de assets. Não apagar arquivos/reservas alheios nem refazer trabalho por desconhecer seu histórico.

## 7. Regra para vários chats no mesmo projeto

Dois chats não devem editar a mesma área sem coordenação.

Antes de alterar arquivos compartilhados:

- consulte a task da outra lane;
- identifique owner;
- evite sobrescrever trabalho em andamento;
- para mudanças significativas simultâneas, prefira branches `claude/<task>` e `codex/<task>`;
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

- Codex: regras, dados, servidor, contratos, segurança, regressão e integração técnica.
- Claude: inspeção visual real, poses, animação, UI/VFX, capturas e QA artístico; testes técnicos das ferramentas em coordenação com Codex.
- Ampliar a suíte conforme risco. Teste técnico não substitui inspeção visual nem aprovação estética do usuário.
- 100% da campanha Animation Research é operacional, não aprovação de todos os assets.

## 13. Duas lanes atuais

- Claude: tasks/CLAUDE_CURRENT_TASK.md — direção/produção visual.
- Codex: tasks/CODEX_CURRENT_TASK.md — programação/engenharia/integração técnica.
- Sol e Jules: registros preservados, execução só com atribuição explícita coordenada.

Cada missão declara objetivo, owner, base, contratos, caminhos permitidos/proibidos, critérios, validação, reservas e parada. Ao concluir, arquivar em tasks/archive e retornar à IDLE. Nunca substituir tarefa ativa de outra lane, iniciar outra missão ou interpretar recebimento de handoff como autorização de produção.

## 14. Documentos permanentes

- `docs/AI_CONTEXT.md` — cérebro canônico/contexto geral.
- `docs/PROJECT_STATE.md` — estado atual real.
- `docs/IMMUTABLE_RULES.md` — limites fortes.
- `docs/ARCHITECTURE.md` — arquitetura.
- `docs/DECISIONS.md` — decisões duradouras.
- `docs/CHAT_LANES.md` — divisão dos chats/agentes.
- `docs/CONCURRENCY_AND_SYNC.md` — sincronização/concorrência.
- `docs/BRAIN_LINK_NARULEM.md` — coordenação atual Claude/Codex.
- `NARULEM_VISUAL_MASTER_HANDOFF.md` — memória visual central.
- `docs/SOL_CODEX_PROTOCOL.md` — protocolo histórico substituído, preservado.
- docs específicos de arte, combate e versões conforme necessário.

Não transforme este arquivo numa enciclopédia. Atualize `AGENTS.md` somente quando uma regra permanente da forma de trabalho mudar.


## Continuidade do chat encerrado em 19/10/2026

Ao iniciar **novo chat no projeto Narulem**, depois de consultar `docs/AI_CONTEXT.md`, `docs/PROJECT_STATE.md`, `docs/DECISIONS.md` e a lane correspondente, consulte **`docs/chat-history/2026-10-19-CHAT_HANDOFF.md`** para preservar feedback estético, distinção Foundation02 reprovada / Body Blockout03 não iniciado, evolução REA 01 → HashLink 02 → HashLink 03, documentação de fontes e limites de anexos.

**O handoff reconstrói histórico, não é transcrição literal nem upload binário das fotos/vídeos.** Não assumir que todo anexo original está no GitHub. Confirmar arquivos/fontes no remoto e respeitar revisão estética e aprovação de novas missões. Ao final deste handoff, ambas as lanes estavam **IDLE** após HashLink03; reler estado atual antes de executar.
