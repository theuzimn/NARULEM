# Living World V1 — Fase 1

Data: 03/12/2026, America/Sao_Paulo. Responsável: Codex/engenharia.
Base: `b70433ade4c3f9645b7d7821084778a8d2afa53d`. Entrega: branch `codex/living-world-v1`, para revisão e integração; não é deploy nem merge automático na main.

## Resultado e limites

Implementada a fundação persistente dos quatro NPCs que já existem no jogo. O servidor registra contatos válidos, lembra o jogador em outra sessão, percebe acontecimentos próximos e escolhe a abordagem do diálogo usando estado, personalidade e relação individual. Quests, recompensas, combate, snapshots e comandos de rede existentes foram preservados.

Relações NPC–NPC são uma **capacidade implementada e testada no domínio**, com eventos confiáveis de ajuda, conflito e dano. Não há ainda agentes gerando encontros, conversas ou rotinas entre NPCs no mundo. A base nova começa com memórias e relações vazias, sem encontros ou biografias inventados. Não há LLM nem serviço externo nesta fase.

Nenhuma animação, sprite, asset, câmera, UI, catálogo artístico, arquivo do Claude ou contrato visual foi alterado. O diálogo usa o `ServerMessage` já existente. Não houve QA visual/browser nem aprovação estética.

## Auditoria da arquitetura

Antes da implementação, foram examinados AGENTS, contexto/estado/tarefas das lanes, Brain Link, arquitetura e os módulos necessários de tipos, mundo, autenticação, rede, quests, Elyra, SQLite e testes. Não havia sistema social persistente a reaproveitar. O runtime é Node/TypeScript + ws + SQLite; não é Colyseus nem Roblox.

Pontos reaproveitados:

- `shared/world.ts`: única origem dos NPCs reais, nomes, posições e regiões.
- `shared/types.ts`: IDs existentes `traveler`, `smith`, `guard`, `warden`.
- `AuthService` e tabela `players`: identidade durável do jogador; nome não é chave social.
- `SqlitePlayerRepository.database`: mesma conexão SQLite, sem banco paralelo.
- `GameWorld.handleAction/interact`: filtros autoritativos de vida, cooldown de 350 ms, região e alcance.
- `GameWorld.event`: observação de `hit`/`death` gerados pelo servidor, sem reutilizar seu contador efêmero como chave durável.
- `guardDialogue`, `ElyraService.warden`, `grantReward`: continuam responsáveis pelas quests e recompensas.

`elyra-warden` é alias de um ponto de interesse, não uma segunda Flora. Personagens do protótipo visual NPC Modular não foram transformados em população runtime.

O checkout anterior incompleto e o trabalho local do Claude foram preservados. Para desenvolver/testar foi criado um checkout isolado em `C:/Users/mathe/Documents/ChatGPT/Narulem/work/codex-living-world-v1`, com Git autenticado. LFS de vídeo não foi baixado; ele não é dependência desta missão. Nenhuma indexação CodeGraph foi criada: este checkout não tinha `.codegraph`.

## Identidade, personalidade e estado

Identidade canônica: `npc:<region>:<localId>`. O bootstrap usa inserção sem substituir registro existente. Perfil contém nome, IDs, região, `profileVersion: 1`, quatro traços e data de criação. Estado separado contém revisão, contagem de acontecimentos/conversas, data do último fato e término do alerta.

| NPC real | Identidade | Sociabilidade | Empatia | Cautela | Assertividade |
|---|---|---:|---:|---:|---:|
| Viajante Estranho | `npc:village:traveler` | 35 | 60 | 70 | 35 |
| Ferreiro | `npc:village:smith` | 65 | 55 | 40 | 65 |
| Guarda | `npc:village:guard` | 40 | 50 | 80 | 80 |
| Flora, Guardiã das Raízes | `npc:elyra:warden` | 55 | 80 | 65 | 60 |

Esses números são **parâmetros originais de design desta implementação**, não fatos biográficos, valores medidos de pessoas ou balanceamento aprovado. Permanecem individuais e persistidos. Alterar defaults no código não sobrescreve perfis existentes; mudanças futuras de versão exigem migração explícita.

## Eventos, memórias e relações

Contrato interno em `server/src/living-world/model.ts`:

| Evento | Origem permitida | Ator | Efeito |
|---|---|---|---|
| `conversation` | `direct_interaction` | jogador existente | Memória de conversa aceita, familiaridade limitada, contador e horário de contato |
| `help` | `npc_action` | outro NPC existente | Confiança +10, amizade +5 ou +8 conforme empatia, hostilidade −5 |
| `conflict` | `npc_action` | outro NPC existente | Rivalidade +8 ou +12 conforme assertividade, confiança −5 |
| `harm` | `npc_action` | outro NPC existente | Hostilidade +20, confiança −15, amizade −10 |
| `danger` | `direct_observation` | jogador/inimigo identificado pelo servidor | Memória e alerta por 30 segundos; não atribui culpa nem cria hostilidade contra o ator |

Os quatro valores sociais são inteiros independentes entre 0 e 100. Relação A→B não implica B→A. Ausência de relação significa desconhecido/neutro, não uma amizade inicial fictícia. Ajuda/conflito/dano NPC–NPC só entram por produtores confiáveis do servidor; não existe mensagem de cliente para enviar esses fatos ou escolher pontuação. A API rejeita autorrelação, NPC/jogador inexistente, IDs malformados, tempo inválido e origem incompatível.

Uma conversa acrescenta familiaridade em 1 ou 2 pontos conforme sociabilidade, com teto de 20 para esse mecanismo, e **nunca compra confiança**. Não reduz amizade maior obtida por outra causa. Contatos do mesmo par em menos de 60 segundos são consolidados; o adaptador evita inclusive nova escrita de receipt nesse intervalo. A interação original/quest continua disponível pelo cooldown já existente, sem impor espera social de 60 segundos à recompensa ou ao serviço.

Cada memória guarda ID do evento, NPC proprietário, tipo, participante, instante e origem; observações runtime incluem tipo original (`hit`/`death`), região e coordenadas. O instante do relógio de simulação é convertido para milissegundo inteiro no adaptador; o domínio continua rejeitando valores não seguros. Revisões representam ordem de processamento. Datas máximas e alerta não regridem com um evento atrasado.

São mantidas as 128 memórias mais recentes **por NPC**, com agregados persistidos. Receipts separados sobrevivem à poda, contendo ID e SHA-256 de payload canônico: repetição exata não aplica novamente, e mesmo ID com conteúdo diferente é erro. Eventos consolidados enviados diretamente ao domínio também recebem receipt, sem efeitos sociais. Não se usa ID incremental do `GameEvent`, que reinicia por processo. UUIDs são gerados no servidor.

Receipts e relações ainda não têm retenção automática: crescem com acontecimentos e participantes únicos. Esse é um limite explícito da fundação, não armazenamento constante. Uma política futura precisa preservar a garantia de idempotência; não é seguro simplesmente apagar receipts antigos. A memória de conversa descreve o contato, **não prova conclusão de quest ou concessão de item**.

## Decisão e execução

O decisor é puro, determinístico e retorna intenção, razão, NPC e revisão consultada. Prioridade:

1. Perigo recente → `alert`.
2. Hostilidade ≥30 ou rivalidade ≥40 → `guarded`.
3. Confiança ≥20 e amizade ≥10 → `friendly`.
4. Contato anterior → `recognize`.
5. Cautela maior que sociabilidade → `reserved`; caso contrário → `welcome`.

Na interação real, decide-se a partir do histórico **anterior** ao novo contato; o primeiro encontro não se apresenta como reencontro. O resultado acrescenta uma saudação ao diálogo existente. Não bloqueia quests, equipamentos ou recompensas com base na relação. As saudações são texto original determinístico, sem tratamento visual novo.

Percepção nesta fase: acontecimento na mesma região, a até 260 unidades de distância euclidiana da posição existente do NPC. Apenas `hit` e `death`, com ator conhecido na região, são encaminhados. NPCs da vila não recebem conhecimento onisciente de batalhas em outras regiões. **Não há teste de oclusão por paredes, cone de visão, som, fofoca ou transmissão entre NPCs.**

```mermaid
flowchart LR
  A[Comando de interação autenticado] --> B[Vida, cooldown, região e alcance existentes]
  B --> C[LivingWorldService]
  C --> D[Decisor: perfil, estado e relação anterior]
  C --> E[Evento tipado de conversa]
  F[Hit ou morte real do servidor] --> G[Ator conhecido e percepção local]
  G --> E2[Evento tipado de perigo]
  E --> H[SQLite existente: transação NPC]
  E2 --> H
  H --> I[Receipt, relação, estado e memória]
  D --> J[Saudação no diálogo existente]
  J --> K[Quest e recompensa originais]
```

## Persistência, falhas e compatibilidade

`WorldRepository` estende o contrato antigo de jogador com `npcs: NpcRepository`; Auth e Elyra continuam podendo depender apenas de `PlayerRepository`. O SQLite recebe seis tabelas novas: `npc_schema`, `npc_profiles`, `npc_states`, `npc_relationships`, `npc_event_receipts`, `npc_memories`. Migração NPC versionada separadamente como 1, sem mudar o `user_version=3` legado ou formato dos saves de jogador. Versão NPC desconhecida falha sem resetar dados. Erro ao construir o repositório NPC fecha a conexão.

Receipt, efeito relacional, estado, memória e poda ficam na mesma transação/savepoint. Uma falha intermediária desfaz o conjunto. Savepoints permitem composição com transação externa, comprovada por teste. Escritas são dirigidas por acontecimentos, sem varredura ou escrita social por frame. O ambiente atual é um servidor Node e uma conexão SQLite síncrona; não se afirma validação de cluster ou de múltiplos processos escritores.

Falha de memória durante o jogo: rollback social, log de erro e incremento de `world.npcPersistenceFailures`. A ação/quest/combate existente continua. `/health` ganhou somente `livingWorld.persistenceFailures`, sem IDs, perfis ou dados pessoais; `ok` continua indicador de liveness, **não garante memória saudável**. O contador é cumulativo por processo e reseta ao reiniciar.

Não há outbox/replay durável de fatos que falharam antes de gravar. Também não se afirma atomicidade entre memória social e recompensa/combat result, que pertencem a transações/estado distintos. É possível uma conversa registrada sem a recompensa subsequente, ou uma quest concluída sem memória se a escrita social falhou; a memória não declara o resultado. Observação com vários NPCs é atômica por testemunha, não para o grupo inteiro. Esses limites precisam orientar a próxima fase de recuperação/observabilidade.

## Testes executados

Ambiente: Windows, Node 24.22.1, npm 12.2.2, dependências do lockfile instaladas somente no checkout isolado via `npm.cmd ci --ignore-scripts --no-audit --no-fund`.

| Verificação | Comando | Resultado observado |
|---|---|---|
| Suíte completa | `npm.cmd test` | **182/182**, 15 arquivos, 1,29 s na rodada final |
| Domínio/persistência novos | Dentro da suíte; `tests/living-world.test.ts` | **32/32**; também executados independentemente pelo revisor |
| Integração autoritativa nova | Dentro da suíte; `tests/living-world-integration.test.ts` | **4/4** |
| Servidor real Living World | `npx.cmd tsx tests/living-world-runtime.ts` | **11/11**, HTTP, ws, autenticação, scheduler e SQLite reais |
| Regressão multiplayer existente | `npm.cmd run test:multiplayer` | Todos os checks passaram, inclusive 8 clientes, combate/quest/boss/recompensa e reinício real |
| Tipagem e build | `npm.cmd run build` | PASS: TypeScript, Vite cliente, TypeScript servidor |
| Lint | `npm.cmd run lint` | PASS, zero warnings do ESLint |
| Diff | `rtk git diff --check` | Sem erros de whitespace |

Os 182 testes incluem 146 existentes e 36 novos. Build informou o aviso já pertinente ao bundle cliente de aproximadamente 1,46 MB acima de 500 kB; não houve alteração do cliente ou tentativa de otimização fora do escopo.

Cobertura nova: identidade e perfis preservados, histórico inicialmente vazio, jogadores isolados, relações direcionais e saturação, coalescing/fronteira de 60 s/tempo atrasado, replay e colisão de ID, poda + dedupe, rollback por trigger SQLite e transação externa, entradas inválidas, memória/decisões/alerta expirado, relógio fracionário, filtros autoritativos e falha de persistência observável.

No teste runtime há dois clientes ws, comandos reais pelo gateway e fechamento/reabertura do servidor e arquivo SQLite. A identidade autenticada e a memória voltam; conversa anterior altera a saudação; forjar `npc_event` é rejeitado; NPC distante não recebe perigo; a quest de Flora continua funcionando com alerta. Zero erros inesperados de persistência, tick ou WebSocket. Nenhum servidor de teste ficou aberto.

**Fixtures e limites:** bancos/contas novos de teste, teleporte servidor para evitar caminhada longa, objetivo do Guarda preparado para isolar a recompensa e inimigo existente reposicionado para observação controlada. Isso não é save de produção nem walkthrough manual; o combate cooperativo completo já é exercitado separadamente pela regressão multiplayer. Não foram testados navegador, balanceamento narrativo, multiplayer remoto público, kill abrupto do processo ou perda física de disco.

### Problemas encontrados e corrigidos

- Revisão independente identificou receipt ausente em evento `coalesced`; corrigido e validado com replay e colisão de payload.
- Revisão encontrou relógio fracionário de `GameWorld.step()` padrão; normalização no adaptador e regressão real adicionadas.
- Um teste novo usou API de iterador fora do target TS; ajustado para array, sem mudança de regra.
- O teste de dano inicialmente encontrou a invulnerabilidade legítima após teleporte; corrigida a fixture, passando a exigir retorno verdadeiro do dano antes de afirmar percepção.
- ESLint apontou possível exceção no `finally` da verificação do diretório temporário; validação movida antes do teste.

Revisão final independente de código crítico: **PASS**, sem blockers. Agentes internos tiveram arquivos separados (testes de domínio e runtime); produção permaneceu com o integrador Codex. O revisor não afirmou ter rodado a suíte global: executou seus 32 testes, e o integrador executou as demais verificações.

## Brain Link e arquivos

Hub existente: `C:/Users/mathe/Documents/Codex/2026-11-15/quero-iniciar-um-projeto-comercial-de/BRAINLINK`. Projeto NARULEM separado de BrainrotInc. A abertura foi comunicada ao Claude em `BL-NARULEM-LIVING-WORLD-V1-CODEX-20261204T005221Z-e711`; UTC corresponde à noite de 03/12 BRT. Reservas cooperativas por branch/módulo/arquivo; nenhuma reserva do Claude foi removida. Status, tarefas, contrato e relatório recebem o fechamento com commit verificável. Mailbox é assíncrona; mensagem entregue não significa leitura automática.

Claude confirmou integralmente o master visual (`071420Z-0b5f`, correção `071434Z-c6bd`) e informou a Foundation03 em branch própria. A ref `claude/hero-foundation03` foi conferida como `2a5c72b5503d0f49300dc6492d65b25201cd6ca4`; não foi mergeada, validada artisticamente ou editada pelo Codex.

| Caminho | Responsabilidade nesta fase |
|---|---|
| `server/src/living-world/model.ts` | Tipos, perfis originais, IDs, política relacional e decisão pura |
| `server/src/living-world/repository.ts` | Migração, transações, persistência, validação, dedupe e retenção |
| `server/src/living-world/service.ts` | Contato e percepção, relógio e ponte para o domínio |
| `server/src/repository.ts` | Composição com SQLite existente |
| `server/src/world.ts` | Integração autoritativa e diagnóstico de falha |
| `server/src/elyra.ts` | Prefixo de saudação opcional, preservando a quest |
| `server/src/index.ts` | Contador aditivo no endpoint de saúde |
| `tests/living-world*.ts` | Testes reproduzíveis novos |
| Este relatório, arquitetura/contexto/estado/decisões, Brain Link e task arquivada | Memória técnica e limites da entrega |

## Pendências para missão posterior

1. Geradores autoritativos de acontecimentos NPC–NPC, agendas e deslocamento, somente após especificar estados/contratos; não popular memórias com simulação inventada de passado.
2. Eventos de cooperação/conflito reais com jogador, consentidos pelas regras de gameplay. Conversar sozinho nunca aumenta confiança neste contrato.
3. Recuperação/outbox de eventos após falha de armazenamento; alarmes/retentativas com semântica de resultado e atomicidade explícitas.
4. Política de retenção/arquivamento para receipts e relações, carga/latência em população maior, múltiplos processos e migrações futuras de perfis.
5. Percepção com oclusão e transmissão de conhecimento, se autorizadas; não equiparar distância a visão perfeita.
6. Revisão dos parâmetros e do texto de abordagem. Claude pode propor apresentação consumindo contratos acordados, sem editar o domínio simultaneamente.
7. Integração da branch por revisão; não iniciar automaticamente a Fase 2.

Codex encerra a missão em IDLE após publicação e conferência remota. A fundação entregue não representa o Living World completo.

## Entrega remota e encerramento

Código e testes publicados em `7c2454ceb85e89610ae0456dc0cff0057a7f6b5b`; **18/18 hashes de blobs** comparados com a resposta do commit diretamente na API GitHub. Relatório também relido pelo conector. [PR #8](https://github.com/theuzimn/NARULEM/pull/8) aberto, pronto para revisão, sem merge; ref/head e base conferidos. A main e a branch artística do Claude foram preservadas. Este complemento é documental e não altera a versão de código testada.

O Git local não tinha identidade de autor; o commit utilizou nome/e-mail de automação Codex somente no comando, sem mudar configuração global, login ou credenciais.

**Limpeza BLOCKED:** após conferir a publicação, foi solicitada remoção exclusivamente de `node_modules` (278.749.229 bytes) e `dist` (41.048.518 bytes) do checkout isolado, com validação de caminhos. A revisão automática rejeitou o comando: `rejected: blocked by policy`. Não foi usado outro meio para contornar. Nenhum espaço liberado por essa tentativa; **319.797.747 bytes (~305 MiB)** reproduzíveis permanecem. Checkout original, trabalho do Claude e temporários protegidos intactos. Os diretórios temporários novos e exclusivos dos testes foram encerrados/limpos pelos próprios testes; esse comportamento não substitui nem contorna a limpeza agora bloqueada.
