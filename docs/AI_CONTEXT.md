# AI_CONTEXT.md — Cérebro Canônico do NARULEM

> **Engenharia atual, 03/12/2026:** Living World V1/Fase 1 implementado/testado na branch `codex/living-world-v1`, ainda para integração. Serviço servidor + SQLite existente para quatro NPCs reais, memórias e relações individuais, decisão de abordagem e percepção local. Não confundir API NPC–NPC com encontros autônomos já funcionando. [Relatório/limites](LIVING_WORLD_V1_PHASE1_REPORT.md), [arquitetura](ARCHITECTURE.md) e PROJECT_STATE. 182 testes +11 runtime passaram, sem alteração visual. Codex IDLE após publicação; nenhuma Fase 2 implícita. Handoff visual integral confirmado pelo Claude; a nova Foundation03 permanece na branch dele e sem aprovação/merge por Codex. Estes dados superam o estado local Blockout03 e ACK pendente nas notas históricas seguintes.

> **Atualização vigente, 03/12/2026:** Claude Code assume direção artística/visual; Codex assume engenharia e integração técnica. Ver D-018, CHAT_LANES e BRAIN_LINK_NARULEM. O [master visual](../NARULEM_VISUAL_MASTER_HANDOFF.md) consolida decisões, evidências e lacunas. Referências antigas a “Codex visual” e “Sol programação” são autoria/fluxo históricos, não ownership atual. Validation24 terminou com 100% operacional; isso não aprova a arte. Blockout03 v14 é candidato local comunicado pelo Claude, ainda sem publicação/integração e sem aprovação estética, conforme PROJECT_STATE.

> **Continuidade de chat em 19/10/2026:** este projeto tem o histórico de migração em [`docs/handoffs/CHAT_MIGRATION_2026_10_19.md`](handoffs/CHAT_MIGRATION_2026_10_19.md), o inventário dos 157 registros de anexos em [`docs/handoffs/ATTACHMENT_INVENTORY_2026_10_19.md`](handoffs/ATTACHMENT_INVENTORY_2026_10_19.md) e um [prompt para novo chat](handoffs/NEXT_CHAT_PROMPT_2026_10_19.md). Esse histórico é reconstruído, **não uma transcrição literal**; as task lanes e PROJECT_STATE mais recentes prevalecem. Última pesquisa confirmada no momento da migração: HashLink 03 concluída, Sol/Codex IDLE. ZIPs com 84 anexos recuperados foram criados fora do GitHub e precisam ser importados separadamente para persistirem no repositório.


## Reconciliação após importação local — 12/10/2026

O snapshot importado é **Beta 0.4.0**, posterior à Beta 0.3 descrita historicamente abaixo. Implementação atual: TypeScript/Phaser3.90/Vite7, Node24+, **ws8** e SQLite nativo via `PlayerRepository`; não usa Colyseus. Confirmados no código local importado: menu/loading/settings, Lab, perfis gráficos e corpo legado de51faixas. Blender Foundation01 e motion-v2/v3/v4 são candidatos separados; v2 corrida recusada, v4 atlética/humana é o destaque atual, ainda POLISH e sem aprovação estética. Não repetir o overhaul já entregue. Ver PROJECT_STATE e README_GAME.

O estudo de referência de12/10 está em `docs/REFERENCE_VIDEO_STUDY.md`; capturas privadas e MP4 não fazem parte do repositório. A corrida original ART_run_athletic_v4 foi produzida e validada localmente antes da conclusão desta importação; fonte Blender, 16 quadros/24 fps, receitas e galeria estão versionados. Ver ATHLETIC_RUN_REVIEW.md. O MP4 está ausente do caminho original e limita timing fino. A lane Sol continua IDLE; a próxima tarefa visual deve ser escrita na lane Codex.

Atualizado em 2026-10-12.

Este é o cérebro persistente principal do projeto NARULEM para ChatGPT/Sol, Codex e novos chats. Ele existe para que o projeto não dependa da memória de uma conversa específica.

## Como usar

Antes de continuar o Narulem em um novo chat/agente:

1. leia `AGENTS.md`;
2. leia este `docs/AI_CONTEXT.md`;
3. leia `docs/PROJECT_STATE.md`;
4. leia somente a task lane do seu agente;
5. consulte documentos específicos apenas quando a tarefa exigir.

Se chat, documento antigo e código divergirem, priorize o estado real mais recente do repositório e registre a divergência.

---

## 1. Identidade

NARULEM é um Action MMORPG 2D/pixel-art online, browser-first, com mundo persistente e suporte planejado a web/PWA, desktop e mobile.

Princípios do jogo:

- controle gostoso mesmo sem combate;
- exploração e descoberta;
- mundo grande e vivo;
- segredos reais;
- quests que nem sempre usam marcadores óbvios;
- builds e armas com diferenças reais;
- bosses mundiais difíceis por mecânica, não por HP artificial;
- eventos raros;
- lore descoberta no mundo;
- monetização futura sem pay-to-win.

O jogador não deve começar automaticamente como “o escolhido”. O mundo já existia antes dele.

---

## 2. Stack/fundação planejada e já usada como referência

- Cliente: TypeScript + Phaser + Vite.
- Servidor: Node.js + TypeScript + Colyseus/WebSockets.
- Persistência inicial: SQLite através de abstração/repository com possibilidade de migração para PostgreSQL.
- Multiplayer persistente.
- Servidor autoritativo para regras importantes.

A implementação real deve sempre ser confirmada no código sincronizado antes de alteração estrutural.

---

## 3. Autoridade de gameplay

Regra permanente: lógica crítica não deve ser empurrada para o cliente apenas para facilitar visual.

Quando aplicável, o servidor deve continuar autoritativo para:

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
- validações relevantes de ações/movimento.

O cliente cuida de apresentação, previsão segura, animação, VFX, UI e feedback.

---

## 4. Divisão oficial Claude ↔ Codex — 03/12/2026

### Claude Code — direção artística e visual
Design gráfico, identidade visual, pixel art/sprites, personagens/inimigos/chefes, animações de armas e combate, cenários/biomas, UI/HUD/experiência visual, VFX/partículas/iluminação, câmera/apresentação cinematográfica, fluidez e polimento. Inclui Blender, Animation Lab e ferramentas de produção artística, preservando contratos de programação.

Task: `tasks/CLAUDE_CURRENT_TASK.md`. Memória principal: `NARULEM_VISUAL_MASTER_HANDOFF.md`.

### Codex — programação e engenharia
Arquitetura, gameplay e combate lógico, servidor/multiplayer/autoridade, banco/persistência, IA de NPCs, economia/progressão, otimização/segurança/testes e integração técnica dos materiais do Claude. Preserva as implementações e contratos históricos do Sol; não os refaz por mudança de owner.

Task: `tasks/CODEX_CURRENT_TASK.md`.

A divisão anterior Sol/lógica e Codex/visual foi substituída pelo usuário. Sol e Jules permanecem registrados como autoria/QA históricos; não são filas concorrentes automaticamente ativadas. A responsabilidade não autoriza missão nova nem aprovação estética pelo agente.

Animation Lab é compartilhado por responsabilidade: Claude cuida da experiência artística, Codex dos contratos, relógio, loaders, invariantes e integração. Arquivo misto exige owner único combinado antes de editar.

## 5. Regra de economia do Codex

- Single-agent por padrão.
- Não criar/delegar para subagentes sem necessidade real e explícita.
- Não fazer arqueologia no repositório inteiro quando a task já indicar arquivos e contratos.
- Não reler todos os docs a cada tarefa.
- Não rodar a suíte completa de testes por mudança visual pequena sem risco que justifique.
- Não gerar alternativas paralelas desnecessárias.
- Não expandir escopo.
- Uma missão = uma entrega clara + condição de parada clara.

Objetivo: reduzir leituras, loops de ferramenta e gasto de créditos sem reduzir qualidade.

---

## 6. Regra para múltiplos chats/agentes

O Narulem pode ter chats diferentes trabalhando no mesmo projeto, mas eles NÃO compartilham memória implícita e NÃO devem trabalhar como se soubessem o que o outro fez.

Portanto:

- GitHub é a memória compartilhada;
- cada chat lê o cérebro e sua lane;
- cada tarefa tem owner claro;
- nunca depender de “eu falei isso no outro chat” sem registrar aqui ou em docs/task;
- não editar simultaneamente o mesmo arquivo quando houver risco de conflito;
- se houver sobreposição, parar e registrar BLOCKER/coordenação antes de continuar;
- usar branches/commits claros quando necessário;
- código atual vale mais que lembrança de conversa.

Isso existe justamente para permitir vários chats conectados à mesma pasta/repositório sem repetir trabalho ou sobrescrever mudanças.

Detalhes: `docs/CHAT_LANES.md` e `docs/CONCURRENCY_AND_SYNC.md`.

---

## 7. Estado do jogo — referência atual

Última versão inspecionada pelo chat principal antes da sincronização completa do código: **Beta 0.3**.

CONFIRMADO no snapshot inspecionado da Beta 0.3:

- Vale de Narulem;
- Bosque de Elyra;
- clima com céu aberto, chuva, névoa e vento;
- mapa mundi estrutural;
- mapa local;
- HUD/mobile melhorado;
- personagem com múltiplos tracks de animação, incluindo long idles e stances;
- armas e categorias múltiplas;
- boss Guardião do Vale;
- elite/inimigos de Elyra;
- multiplayer e arquitetura client/server existentes.

IMPORTANTE: depois que o código real estiver sincronizado neste repositório, `docs/PROJECT_STATE.md` deve ser reconciliado com o código e passar a ser a referência operacional atualizada.

---

## 8. Macro-regiões planejadas

Mapa estrutural planejado:

- Vale de Narulem;
- Bosque de Elyra;
- Escarpas de Ferro;
- Profundezas de Noctel;
- Pântano do Crepúsculo;
- Deserto de Solvar;
- Cordilheira Celeste;
- Ilhas Partidas;
- Ruínas de Asterion;
- Terras Quebradas;
- Submundo de Ildra;
- Além do Véu.

Uma região desenhada no mapa não significa automaticamente que está jogável.

---

## 9. Combate e movimento

Direção de gameplay:

- WASD no PC;
- dash;
- parry/perfect parry;
- stamina;
- combos;
- diferentes categorias de arma;
- builds relevantes;
- feedback forte de impacto;
- movimento divertido sozinho.

Categorias de arma já estabelecidas:

1. espada curta;
2. espada;
3. espadão;
4. katana;
5. foice;
6. martelo;
7. lança;
8. adagas duplas;
9. picareta;
10. pá.

A apresentação da arma deve respeitar contratos de gameplay. A animação não decide dano.

---

## 10. Filosofia de bosses

- Bosses mundiais devem ser extremamente difíceis por mecânica e leitura, não apenas por HP.
- Entidades raras/únicas podem ter prestígio histórico.
- Primeiras derrotas podem ficar registradas no histórico do servidor.
- Reconhecimento de first clear deve ser histórico/cosmético, não equipamento pay-to-win/overpowered.

---

## 11. Filosofia de quests e segredos

Evitar mundo em que tudo é marcado por `!` e `?`.

Pode haver:

- NPC que comenta algo aparentemente secundário;
- pista encontrada longe do objetivo;
- condição de horário/clima/evento;
- parede/passagem oculta;
- item que desbloqueia conversa;
- descoberta coletiva da comunidade.

Segredo deve ser descobrível, não aleatório e impossível de inferir.

---

## 12. Lore/materiais já usados como direção

Referências internas já usadas:

- Ferro do Vale;
- Aço Cinzento;
- Lunarita;
- Noctélio;
- Asterita;
- Vidro de Névoa;
- Essência do Crepúsculo;
- Osso Ancestral;
- Raiz Férrea;
- Fragmento do Guardião.

Nomes podem mudar quando houver melhoria real de lore/coerência.

---

## 13. Direção artística

Dead Cells e Castlevania: Symphony of the Night são referências de QUALIDADE e PRINCÍPIOS, não fontes para copiar conteúdo.

Pode aprender com:

- fluidez;
- timing;
- leitura de silhueta;
- impacto;
- riqueza visual;
- movimentação secundária;
- profundidade;
- iluminação;
- game feel.

Não copiar:

- personagem;
- sprites;
- frames;
- poses quadro a quadro;
- armas reconhecíveis;
- HUD/UI;
- inimigos;
- bosses;
- mapas;
- VFX proprietários;
- músicas/áudios/assets.

Narulem deve ter identidade própria.

---

## 14. Personagem — meta visual

O personagem não pode parecer um retângulo segurando uma espada.

Objetivo:

- figura humana estilizada legível;
- dois braços;
- duas pernas;
- mãos e pés;
- peso corporal;
- centro de massa;
- grip correto da arma;
- torso participando dos ataques;
- cabelo/roupa com secondary motion;
- stances diferentes por categoria de arma.

Pipeline artístico preferido:

`3D original -> rig -> animação -> câmera/controlado -> render low-res -> pixelização controlada -> spritesheet/atlas 2D`

3D é ferramenta de autoria. O runtime continua 2D salvo decisão arquitetural explícita.

---

## 15. Beta 0.4 — visão

A Beta 0.4 foi definida como grande overhaul de apresentação/animação, não como expansão massiva de conteúdo.

Prioridades:

- personagem;
- animação;
- combate visual;
- arma/grip;
- menu inicial real;
- loading screen real;
- configurações gráficas;
- presets Low/Medium/High/Ultra/Custom;
- ambiente animado;
- vento/foliage;
- god rays/light shafts;
- normal-map/dynamic 2D lighting quando apropriado;
- integração personagem/cenário;
- performance/mobile;
- Animation Lab e revisão visual.

Não executar isso como uma missão Codex gigante. Dividir em microtarefas.

Detalhes: `docs/BETA_0.4_VISION.md`.

---

## 16. Regras imutáveis/fortes

Não alterar sem decisão explícita do usuário + atualização de documentação:

1. não reconstruir o projeto do zero;
2. preservar multiplayer;
3. preservar autoridade de gameplay no servidor;
4. não duplicar sistemas;
5. lógica visual não substitui regra central;
6. manter web como plataforma de primeira classe;
7. mudanças grandes devem ser incrementais/testáveis;
8. não transformar monetização em pay-to-win;
9. não copiar conteúdo protegido;
10. Claude e Codex têm responsabilidades separadas, conforme D-018;
11. prompts/tarefas Codex ficam registrados no GitHub;
12. novos chats consultam o cérebro antes de continuar.

Detalhes: `docs/IMMUTABLE_RULES.md`.

---

## 17. Coisas mutáveis

Podem mudar quando houver motivo:

- balanceamento;
- nomes de regiões/NPCs/materiais;
- estrutura interna de módulos;
- HUD/UX;
- pipeline artístico;
- presets gráficos;
- número de regiões/quests por versão;
- ferramentas de produção;
- valores de timings;
- detalhes de implementação.

Mudanças arquiteturais significativas devem entrar em `docs/DECISIONS.md`.

---

## 18. Fonte de verdade

Ordem prática:

1. código real e estado do branch/commit atual;
2. `docs/PROJECT_STATE.md` para estado consolidado;
3. `docs/AI_CONTEXT.md` para contexto geral;
4. `docs/IMMUTABLE_RULES.md` para limites fortes;
5. `docs/ARCHITECTURE.md` e docs específicos;
6. task lane ativa;
7. Linear como planejamento/espelho;
8. histórico de chats como contexto auxiliar, nunca como única fonte.

---

## 19. Como uma ideia vira feature

1. O usuário define a missão; owner e caminhos ficam registrados na lane.
2. Claude define apresentação/arte; Codex define lógica/contratos quando necessários.
3. Acordam interfaces e arquivos compartilhados pelo Brain Link antes de editar.
4. Cada owner produz e valida seu escopo; integração técnica tem responsável único.
5. Publicam checkpoint verificável e evidências; o usuário decide estética.
6. Atualizam PROJECT_STATE/DECISIONS quando aplicável, arquivam e param.
7. Mensagem assíncrona não inicia outro agente nem substitui autorização de missão.

## 20. Regra para novos chats

Um novo chat NÃO deve pedir ao usuário para repetir toda a história do Narulem se este repositório estiver acessível.

Ele deve começar lendo:

- `AGENTS.md`;
- `docs/AI_CONTEXT.md`;
- `docs/PROJECT_STATE.md`;
- task lane relevante.

Depois, só buscar docs adicionais conforme a tarefa.
