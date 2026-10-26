# HashLink 22 DEEP — identidade de armas e arquitetura de clips

**26/10/2026, BRT — CONCLUÍDA NO RECORTE ESTÁTICO CONDICIONAL.** Cinco gates PASS, +10 pontos: **70→80% operacional** da campanha. Isso mede os objetivos delimitados, não cobertura de Dead Cells, execução, qualidade visual ou equivalência do NARULEM.

**Pergunta respondida:** uma arma concreta pode compartilhar a construção de skills e ainda substituir completamente o caminho que pede sua animação. A StartSword usa o callback comum do registro do golpe; a StartBow herda da BaseBow a construção de identificadores de carga/disparo, callbacks de carga e reprodução por sobreposição. Os caminhos têm diferenças verificáveis de seleção, velocidade, transição e término. Não são apenas nomes distintos.

Lane Codex **IDLE** após esta entrega; Study 23 e Validation 24 não iniciadas. Somente os seis documentos autorizados. [Prompt integral arquivado](../../tasks/archive/2026-10-26-codex-hashlink22-weapon-clips.md) · [Placar](ANIMATION_RESEARCH_40_TO_100_PLAN.md).

## 1. Gates, provas e confiança

| Gate | Resultado | Prova localizada | Limite da conclusão |
|---|---|---|---|
| 1. Identidade equipada, classe e contrato do grupo | PASS +2 | Reuso19: 23192→4903→4858/4904, 535, 1825–1828, 35971. Novo ramo4903:1175–1198/1743–1754→35844→35178; bindings e slots de StartBow/BaseBow | Identidade tipada e ligações locais; valores reais de strikeChain, ordem runtime e estabilidade dos aliases não observados |
| 2. Escolha de clip e fallback | PASS +2 | 1870/reuso19; 35160:0–118; 35170/35171:0–37; 36211/36212; 1183:0–95; 1215:38–82; reuso1182/1203 | Fallback de identificador nulo comprovado; grupo ausente não implica clip substituto; catálogo/poses não extraídos |
| 3. Reprodução, velocidade, término e pedido de quadro | PASS +2 | 1870:15–64, 35163, 35173, 1176/1177, 1186–1189, 1197, 1210:0–85/125–145/209–242/410–613; facing905 da21 | Aritmética e pedidos sob guardas; sem FPS real, duração medida, execução de callbacks, pixels ou orientação runtime |
| 4. Dois estilos tecnicamente diferentes | PASS +2 | StartSword herda slot29→1870; StartBow herda slot29→35161 vazio e substitui callbacks por36211/36212, execução35176→35173→1183 | Contraste entre duas classes/caminhos, não taxonomia nominal de todas as famílias do jogo |
| 5. Matriz original e QA NARULEM | PASS +2 | Seções8–9, confrontadas com ANIMATION_PRODUCTION_STRATEGY.md | Especificações e testes PROPOSTOS, não contratos aprovados, código implementado ou testes executados |

**Confiança:** alta para operações, tipos, slots e guardas locais inspecionados; condicional para encadeamento com o mesmo receptor/configuração e retorno dos callbacks. Desconhecido para estado concreto do jogo, visual exibido e comportamento global. As lacunas não recebem pontos próprios. Os gates exigem reconstrução estática delimitada e proposta original, não execução do jogo.

## 2. Fonte, método e preservação

Main consultada: `0926ae70d8596ff019d97b6147da72c28118c070`. Leituras: AGENTS, AI_CONTEXT, PROJECT_STATE, DECISIONS, CHAT_LANES, CONCURRENCY_AND_SYNC, ambas as lanes, PROMPT4 do plano, estratégia de produção e entregas19–21 pertinentes. Sol IDLE confirmado antes do trabalho e reconferido antes da publicação.

Checkout `C:\Users\mathe\Documents\ChatGPT\Narulem` permanece incompleto: Git local sem commit/remoto útil. Preservado; sincronização documental e publicação pela conexão GitHub autorizada. Não se declara recuperação do checkout. Nenhuma varredura ampla do repositório.

Cópia autorizada declarada pelo usuário, com procedência Steam/cópia já tratada nas missões anteriores:
`C:\Users\mathe\Downloads\Dead.Cells(v35.8+ALL.DLC) By G.A\Dead.Cells.v35.8.ALL.DLC\deadcells.exe`.
Tamanho **18.080.256 bytes**. SHA-256 **antes e depois**:
`3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`.
A identidade pelo hash não comprova o rótulo comercial do nome da pasta.

CrashLink **0.0.9**, Python **3.12.14**, em `C:\Users\mathe\Tools\Narulem\crashlink-0.0.9\Scripts\python.exe`. Conferidos69 arquivos do pacote contra o wheel local, cujo SHA-256 é `d6e0f73e9706c7a15faa9a88d6352e5ae61f047089b0cb523e6fc788503b8290`. Nada reinstalado.

HLB v5 lido em memória a partir do offset388880, comprimento17686448, SHA-256 `09a74c75bb083aead0b12c18ecd16eb39fc18412db7e6bde84b3b3fcea644fdc`. **Uma desserialização**, sem salvar HLB/dump. Metadados:37.529 funções,477 natives,25.210 tipos,3.700.891 operações. O primeiro índice encontrou9.682 erros de unwrap de listas de registradores; a rotina de indexação foi corrigida e reaplicada ao mesmo objeto em RAM, com **zero erros**. Assim houve **duas passagens do índice, não dois parsings**; a passagem parcial não foi usada como prova de ausência.

Leitor Python com `-B` e auditoria de operações de escrita/rede/subprocesso/ctypes; é uma restrição do leitor, não alegação de sandbox de sistema operacional. **Dead Cells, sua VM e DLLs não foram executados.** Não houve instrumentação, contorno de proteção, captura de assets ou código transposto. REA/Ghidra não precisaram ser chamados: não surgiu pergunta nativa nova.

Metadados/classes/overrides foram filtrados antes de abrir corpos. **35 funções com janelas:29 novas nesta investigação e6 ampliações justificadas;2.193 posições únicas,27 corpos integrais e8 parciais.** Uma revisão auxiliar somente documental conferiu gates e matriz original, sem segundo leitor do binário. Justificativa: detectar extrapolações e proteger a separação Sol/Codex.

Leitor iniciado **00:34:42 BRT**, encerrado aproximadamente **00:39:22 BRT**,279,735s de vida, exit0 e stderr vazio; parsing7,344s. Esse é o tempo instrumentado do processo, não todo o tempo humano de leitura/documentação. Cota compartilhada observada:0→32→42→52% na investigação e61% no fechamento documental inicial; margem reservada. O teto de4h não precisou ser consumido. Nenhum agendamento criado.

## 3. Identidade compartilhada e divergência real

### 3.1 O caminho já comprovado da StartSword

[HashLink19](DEAD_CELLS_HASHLINK19_ATTACK_INPUT_REPORT.md) liga o slot equipado, item e factory à classe StartSword, à consulta de propriedades e à construção comum da Weapon. O construtor4904 associa registros `strikeChain[k]` a `skills[k]`; o callback35971 captura arma, skill e registro e despacha o slot29. A StartSword usa a implementação comum1870.

Os getters1825/1826 consultam o ciclo corrente1827; o setter1828 tem ramo excepcional que pode selecionar o último elemento. Portanto, não presumir sempre índice0. Também não tratar automaticamente o **registro capturado** no callback como o **registro corrente** de uma consulta posterior: igualdade depende de identidade/ciclo e ausência de mutação intermediária.

A consulta535 passa pelo lookup de dados de arma e alternativa em commonProps/item. Nenhuma tabela de itens ou valor concreto de clip foi extraído. As guardas de aceitação/preparação e separação entre animação e efeito lógico são reusadas da19/20.

### 3.2 A segunda identidade: StartBow/BaseBow

Ampliação dirigida de4903: comparação local com identificador StartBow em1184, construção tipada em1746 e chamada de35844 em1747. O construtor35844 encaminha owner/item para35178, o construtor da BaseBow. Não foi necessário reler toda a factory.

35178 chama4904, mantendo a infraestrutura comum de Weapon/skills, e depois:

- lê **strikeChain[0]**;
- inicializa parâmetros locais de sobreposição/progresso/cadência;
- chama o slot45, resolvido como35160, que constrói os IDs;
- percorre as skills e instala36211 em `dynOnChargeStart`;
- instala36212 em `dynOnCharging`, capturando a arma e aquele **registro0**.

Isso é diferente de afirmar que toda consulta do arco usa registro0:35163 e parte de36212 consultam o registro corrente; outros ramos de36212 usam o registro capturado. A coexistência é comprovada, mas a configuração concreta e efeitos de mudança de ciclo são condicionais.

Metadados tipados de StartBow: slot29→35161, slot33→35176, slot45→35160, slots48/49→35170/35171, slot50→35173, slot51→35843. O corpo35161 contém apenas retorno: **o callback comum de animação de ataque está substituído por um método vazio nesse tipo**. Os pedidos visuais passam pelos callbacks de carga e pela execução de disparo. Hooks46/47→35164/35165 também retornam sem ação para essa classe; não generalizar para subclasses com outros overrides.

35843 foi identificado como destino de `shoot`, mas **não aberto**: criação de projétil, acerto e dano não são necessários para provar o contraste visual.

### 3.3 Diagrama causal de seleção

```mermaid
flowchart TD
  I["Item equipado + owner — reuso19"] --> F["Factory tipada4903"]
  F --> S["StartSword → construção comum4904"]
  F --> B["StartBow35844 → BaseBow35178 →4904"]
  S --> C["Registro do golpe + skill capturados"]
  C --> W["Callback slot29 →1870"]
  W --> P["animId → play1182 → pilha"]
  B --> L["Registro0 → initAnimIds35160"]
  L --> A["Listas carga/disparo; alternativa se animId nulo"]
  B --> Q["Callbacks36211/36212 nas skills"]
  A --> G["35170/35171: variante conforme estado do owner"]
  G --> Q
  Q --> CP["Carga: play, velocidade/ratio, hold"]
  B --> E["Execução35176"]
  G --> E
  E --> OP["35173 → playOverlap1183"]
  OP --> O["Instância separada de sobreposição"]
```

As setas são dependências estáticas condicionais, não uma gravação da ordem de um ataque em execução.

## 4. Seleção, variantes, transições e ausência de dados

### 4.1 IDs do arco e predicados efetivos

35160 consulta `InventItem.hasTag`500 com global16583. Chamamos o resultado **T**, sem atribuir um nome semântico à tag não resolvida.

Em ambos os ramos, a base vem de `strikeChain[0].animId`. Se for nula, escolhe um identificador global alternativo:16584 no ramoT,16587 no outro. Há construção de listas de duas variantes por concatenação com sufixos globais16585/16586 e, no ramo nãoT,16588. `$String.__add__`20 foi conferido para sustentar que são concatenações, não lookup presumido por nome. Os literais do catálogo não foram publicados.

35170 e35171 selecionam índice1 quando a lista `owner.affects[0]` não está vazia; caso contrário, índice0. **Não há prova aqui de que affect0 signifique agachamento, chão ou qualquer postura nominal.** Fora dos limites, a consulta retorna nulo.

35162 compara `spr.groupName` com o ID de carga ou o de disparo. É um predicado de nomes de grupos; não prova quadro avançando, instância ativa ou imagem exibida.

### 4.2 Pilha comum e transição opcional

Reuso19:1870 retorna se `animId` for nulo. Caso contrário solicita `play`1182 e `stopOnLastFrame`1187. Em1182, opções ausentes levam ao caminho padrão de uma reprodução; grupo/animação indisponível ou sequência vazia pode retornar antes de inserir instância. O lookup de transição1203 considera origem/destino, alternativa S_STAR e condição; uma transição válida pode preceder o ataque na pilha.

Por isso **stack[0]** e **última entrada** não são aliases garantidos. O código de controle que opera na última entrada não necessariamente afeta a transição atualmente apresentada. Guardas, callbacks e alterações de pilha impedem inferir uma sequência runtime única.

### 4.3 Sobreposição é outro canal

35173 seleciona ID de disparo. SeT, pede1196 e depois1183 com `curSkillInf.animSpd` nullable. Se nãoT, chama1183 usando o campo local `overlapAnimSpeed`. O construtor fornece um padrão local a esse campo; não é medição de FPS.

1183 valida nome, grupo existente e `group.frames` não vazio **antes** de instalar a nova instância no campo separado de overlap. Depois cria1215, atribui speed, calcula o índice segundo cursor/reverse e solicita callback/quadro pelo contrato virtual187. Liga `needUpdates`. Não há lookup1203 no corpo de1183: o pedido de sobreposição não percorre a mesma busca de transição observada em1182.

**Precisão adicional sobre1215:** valida `group.frames`, com caminho de exceção se inválido, mas a sequência armazenada na instância vem de **group.anim**. Validar frames gráficos não demonstra que anim seja não nula/não vazia. No caminho de overlap não aparece a mesma guarda adicional de1182. Isso documenta uma precondição e possíveis falhas estáticas, não um bug observado em execução.

### 4.4 Taxonomia de fallback — não confundir casos

| Caso | Comportamento comprovado | O que NÃO se conclui |
|---|---|---|
| animId nulo em35160, com registro válido | Seleção de base global alternativa conformeT | Que o grupo alternativo exista na biblioteca |
| animId nulo em1870 | Retorno sem novo pedido daquele callback | Um fallback para idle |
| Grupo ausente/sem frames em1183 | Retorno antes de instalar nova sobreposição | Limpeza automática do overlap anterior |
| Dados inválidos no construtor1215 | Caminho de exceção; frames e anim são campos distintos | Recuperação graciosa universal |
| Consulta de índice fora de faixa no percurso visual | Há caminho que fornece índice inteiro0 | Seleção de outro clip/asset ou imagem válida |
| Grupo de carga muda durante36212 | Novo pedido de carga, parâmetros reaplicados e tentativa de restaurar ratio no ramo nãoT | Continuidade exata do mesmo frame |
| Pilha vazia após término | Estado pode ser reaplicado segundo os predicados existentes | Retorno obrigatório ao idle |

A cadeia não foi interrompida no primeiro `play`: IDs, listas, seleção por estado, instância, índices e guardas foram seguidos até o pedido de quadro. A chegada a pixels permanece fora da evidência estática.

## 5. Velocidade, carga, direção e término

### 5.1 Contraste dos parâmetros

1870:15–64 complementa o percurso da espada: depois de pedir stop-on-last, usa o módulo de `animSpd`, ou padrão1 quando ausente, multiplicado por `curSkill.getCastSpeed`1894; sob manager vivo/pilha não vazia escreve a speed da **última entrada**. Valor animSpd negativo encaminha `reverse`1189.

35163 lê `curSkillInf.animSpd` ou um padrão local. **Esse helper não multiplica por getCastSpeed.** Isso é uma diferença local comprovada, não garantia de independência de todos os fatores externos. O ramoT de36211 fixa speed0 e ratio0; o nãoT usa35163, startAnimRatio e stop-on-last. O disparo35173 usa outro parâmetro conformeT, com padrão nullable de1183. Não transpor esses coeficientes para NARULEM.

1189 marca reverse na última entrada e, quando ela coincide com stack[0], solicita imediatamente o frame correspondente. **Ordem dos frames reversa não é espelhamento do corpo.** Para facing, reuso21/905:58–72 mostra scaleX derivada de escala-base e direção. Não foi comprovada uma nova direção espacial específica de arma nesta missão.

### 5.2 Origem e usos do progresso de carga

1502:13–46 confirma chamadas de `dynOnChargeStart` nos ramos aceitos de carga zero/positiva. Isso conecta a instalação feita pelo construtor ao callback36211, sem supor que simples input já tenha sido aceito.

1525:128–182 produz o argumento encaminhado a `dynOnCharging`:1 no ramo de carga pequena, ou proporção limitada entre0 e1 derivada de carga restante/máxima/multiplicador. Não é leitura de pixels.

36212 distingue dois usos:
- com **registro corrente** em dynamicCharge3, calcula proporção por helpers de carga do arco e envia ao hook;
- para autoexecução, consulta **registro capturado0** em dynamicCharge1/2 e o argumento original, exigindo limiar atingido, cooldown local e elegibilidade de munição; então solicita35175.

35175 pede lock de controles pelo parâmetro corrente e chama35176. Parte das alternativas de acesso a munição/dados não foi expandida; não se declara que a arma concreta esteja configurada em qualquer desses modos. O cooldown local não fornece cadência runtime medida.

35177 incrementa `bowChargeF` por1 enquanto está carregando;35166 divide esse contador por30. **O nome terminado em S e esse divisor não provam segundos nem30FPS.** Para dynamicCharge3,35168 compara a grandeza calculada com fullCharge; outros modos têm resultado diferente. Ao alcançar a condição,35177 pode marcar requireRelease e chamar interrupt pelo slot17. FX/sons são pedidos colaterais, não prova de impacto.

No ramo nãoT de36212, troca de grupo reaplica play/speed/stop-on-last e pede restauração do ratio anterior. Entretanto1176 usa cursor/N e1177 usa inteiro(ratio×(N−1)); não são inversos algébricos. Descrever como **tentativa de conservar progresso**, sem afirmar mesmo quadro.1177 opera em stack[0], não necessariamente na entrada que recebeu speed.

### 5.3 Avanço, fim e diferença entre pilha/overlap

Ampliação1210:
- suspensão retorna cedo; depois há reavaliação de animações de estado;
- entrada ausente/pausada não avança o canal normal, mas alcança a seção de overlap;
- acumulador normal recebe argumento×genSpeed×speed da instância; cursor avança sob teste **estritamente maior que1**;
- duração opcional é decrementada pelo argumento sem o mesmo produto de speed; duração e taxa de cursor não devem ser tratadas como um único parâmetro;
- ao cruzar o tamanho, o caminho normal reseta cursor/decrementa plays. Há condições para loop, stop-on-last, pause-on-last, onEnd e remoção;
- o canal overlap tem acumulador próprio com o mesmo tipo de produto. Ao alcançar seu fim, zera o campo overlap; quando existe stack[0], solicita restauração do frame dela;
- não há ciclo por plays nem callback onEnd nesse bloco de overlap inspecionado. Isso não nega callbacks externos possíveis;
- sem pilha e sem overlap, needUpdates pode ser desativado.

1186 demonstra capacidade compartilhada de loop por contador finito elevado e duração opcional. **Não há chamada direta a loop nos caminhos de espada/arco selecionados**, portanto capacidade do manager não prova que esses ataques estejam configurados em loop.1187 configura stop-on-last;1197 limpa a pilha e pode selecionar grupo/quadro quando fornecidos, mas não limpa overlap.1184 é o limpador explícito de overlap; não inferir ausência de qualquer chamada indireta.

```mermaid
flowchart TD
  N["play1182"] --> ST["Pilha; possível transição antes do ataque"]
  ST --> U["1210: entrada ativa e não pausada"]
  U --> ADV["Acúmulo → cursor → frame"]
  ADV --> END["Limite: plays/duração/flags"]
  END --> CB["Loop, pausa, stop, callback ou remoção sob condições"]
  O["playOverlap1183"] --> OV["Campo overlap separado"]
  OV --> OU["1210: acúmulo e frame da sobreposição"]
  OU --> OE["Fim → overlap nulo"]
  OE --> R["Se há stack0: pedido de restauração de seu frame"]
  ADV --> V["Callbacks e contrato virtual set/setFrame"]
  OU --> V
  R --> V
  V --> X["Pedido visual; pixels não observados"]
```

Callbacks podem alterar estado e identidade entre operações; o diagrama não elimina essa condição.

### 5.4 Interrupção não significa sempre abortar

35169 foi seguido além da primeira chamada: dynamicCharge3, carga plena e elegibilidade de munição podem levar a35175 **antes** da interrupção base1856. Depois, sob cooldown/guarda e grupo diferente, existe pedido de grupo de carga com ratio1 e stop-on-last. Parte dos acessos pressupõe grupos válidos por NullCheck.

Assim, **interromper pode incluir solicitação de disparo e retenção visual**, em vez de apenas apagar a animação. Reuso20: a interrupção lógica1504 tem guardas, e a tentativa1869 pode retornar true sem garantir aceitação. Stop de pilha, estado lógico, overlap e pedido de disparo são canais diferentes. Não provar dano nem sucesso de projectile a partir de35176 chamar35173 e depois o slot shoot.

## 6. Comparação tipada lado a lado

| Aspecto | StartSword / Weapon | StartBow / BaseBow |
|---|---|---|
| Identidade | Factory e construção reusadas da19 | Novo ramo tipado4903→35844→35178 |
| Dados ligados à skill | Registro k capturado em callback comum | Construção comum mantida; callbacks de carga substituídos; captura de registro0 |
| Callback slot29 |1870 pede animId em play |35161 retorna sem ação |
| IDs | animId do registro capturado | Listas de carga/disparo construídas35160; variante por owner.affects[0] |
| Entrada de animação | Pilha1182; transição opcional1203 | Carga usa pilha; disparo usa overlap1183 |
| Speed local | módulo(animSpd)×getCastSpeed, com defaults/guardas | Carga speed0 ou helper35163; disparo por animSpd/campo próprio conformeT |
| Reversão/facing | animSpd negativo encaminha reverse; facing espacial separado | Não demonstrado equivalente local de reverse no caminho escolhido; facing geral reaproveitado |
| Mudança de grupo durante ação | Dependente do registro/callback e transição comum | Carga pode ser solicitada novamente; restauração de progresso é aproximada |
| Fim visual | Flags/plays/callbacks da pilha; stop-on-last solicitado | Carga hold; sobreposição termina e pode revelar/restaurar pilha subjacente |
| Interrupção | Base lógica e limpeza visual condicionais, reuso20 | Sob modo/carga/ammo pode solicitar disparo antes da base e pedir pose final de carga |
| Limite | Não houve leitura do catálogo de golpes real | Não se provou modo/tag/affect concreto em runtime nem resultado do projectile |

Não é uma classificação completa de famílias de Dead Cells. É uma demonstração suficiente de que **duas identidades concretas usam políticas visuais diferentes sobre infraestrutura compartilhada**.

## 7. Cenários verificáveis e fronteiras

| Cenário estático | Resultado sustentado | Fronteira |
|---|---|---|
| Espada com animId válido e instância instalada | Pedido de play/hold, parâmetro local de speed e eventual reverse | Transição, callback e grupo concreto condicionam qual quadro chega ao sprite |
| animId nulo na espada | Nenhum pedido desse callback | Não determina a animação já existente |
| Arco com registro válido e animId nulo | Base de ID alternativa escolhida conformeT | Existência do asset não verificada |
| Estado de owner.affects[0] muda | Getters passam a selecionar a outra variante da lista | Significado nominal do estado não resolvido |
| CargaT | speed0 e ratio0 solicitados | Não equivale necessariamente a pausa global do personagem |
| Carga nãoT troca de grupo | Recriação do pedido e reaplicação de progresso | Divisores diferentes impedem garantia de identidade exata do frame |
| Autoexecução habilitada | Modo, proporção, CD e munição guardam chamada35175 | Não se afirma configuração concreta nem sucesso de tiro |
| Overlap recebe grupo inválido |1183 retorna antes de instalar novo overlap | Estado anterior pode persistir; chamador pode ter outros efeitos |
| Overlap termina com pilha presente | Campo é limpo e existe pedido para o frame subjacente | Não exige idle, nem comprova pixels |
| Pilha limpa por1197 | Canal normal removido | Overlap não é apagado por esse corpo |
| Interrupção de carga plena em modo3 | Pode pedir execução antes da interrupção base | Cancelamento lógico aceito e efeito do disparo não demonstrados |

**Desconhecidos explícitos:** configuração concreta de tags/modos/strikeChain; strings finais dos clips; conteúdo de group.anim e imagens; significado nominal de affect0/tag; efeitos reentrantes globais; todos os ramos de munição; comportamento de subclasses fora do contraste; projectile/dano; FPS/unidades reais; continuidade visual observada; catálogo integral de transições.

Nenhuma dessas lacunas impede os cinco critérios estáticos delimitados. Retomar alguma delas exigiria pergunta específica e nova autorização; **não iniciar Study23 nem nova pesquisa automaticamente**.

## 8. Arquitetura ORIGINAL proposta para o NARULEM

**PROPOSTO, somente documentação.** Compatível com [ANIMATION_PRODUCTION_STRATEGY](../ANIMATION_PRODUCTION_STRATEGY.md): biblioteca canônica por família, reutilizada por itens comuns; exceções híbridas justificadas. Locomoção e ações básicas continuam no rig/interpolação com polimento. Ataques recebem autoria manual pose-to-pose e avaliação quadro a quadro, com 3D para anatomia, grip, alavanca e clearance. A aparência pixelada final não pode esconder deformação estrutural.

### 8.1 Contrato conceitual e limites de ownership

| Dado/decisão proposta | Responsabilidade | Critério |
|---|---|---|
| Identidade lógica da ação, arma equipada e variante autorizada | Sol/servidor | Consumir contrato existente confirmado; apresentação não concede ação, custo ou dano |
| Chave visual: família + stance + ação + variante + revisão do asset | Codex propõe; schema/IDs exigem Sol | Nomes conceituais, não novos IDs registrados; mapeamento determinístico e diagnosticável |
| Compatibilidade do clip | Biblioteca visual | Rig/base corporal, mãos/grip, geometria/alcance visual, orientação e clearance válidos |
| Velocidade de apresentação | Contrato validado + faixa autoral do clip | Não importar coeficientes de Dead Cells; preservar poses fortes, holds e spacing por fase |
| Prioridade e transição visual | Política de apresentação aprovada | Não reinventar prioridade/cancelamento lógico; transição não pode ocultar ação aceita |
| Loop, hold, fim e interrupção | Metadados visuais explícitos | Separar cursor parado, clip concluído, camada removida e ação lógica encerrada |
| Variante/stance ausente | Diagnóstico + fallback explicitamente autorizado | Não escolher outro golpe silenciosamente; placeholder nunca gera impacto/dano |
| Orientação | Facing lógico consumido e espelhamento testado | Reversão temporal e flip espacial são propriedades separadas |
| Telemetria de revisão | Lab/contrato existente após conferência | Correlacionar identidade da ação, chave pedida, chave resolvida e motivo da alternativa |

Sugestão de prioridade de resolução visual: correspondência exata compatível → variante canônica da **mesma família** e mesma intenção autorizada → placeholder de revisão identificado. Isso é uma proposta de política, não cópia da biblioteca do alvo. Se não houver substituto seguro, registrar falha visual; a apresentação não pode aceitar, recusar ou alterar dano por faltar um clip.

Para camadas, especificar substituição/pausa/retomada explicitamente. Uma sobreposição terminar não significa que o estado lógico terminou. Troca de arma ou revisão de asset deve invalidar vínculo visual obsoleto por identidade da ação, sem reusar callback de golpe anterior. Qualquer novo dado/evento necessário é **BLOCKER SOL para uma futura implementação**, não alteração silenciosa de shared/servidor nesta missão.

### 8.2 Matriz original de famílias

Famílias abaixo seguem a direção do projeto; a tabela é especificação de produção, **não uma lista de clips existentes ou aprovados**. Identificadores finais só após conferência do repositório/contrato pelo owner.

| Família própria | Leitura e organização de clips propostas | Compatibilidade e casos de QA prioritários |
|---|---|---|
| Espada curta | Preparação compacta, extensão real, recuperação curta legível; distinguir cortes e estocada por intenção | Não encolher braços para caber; grip, alcance visual e mão de apoio coerentes |
| Espada | Arcos claros, transferência de peso e planos distintos por variante | Evitar repetir a mesma reta; ombro/quadril participam; lateralidade em3D |
| Espadão | Alavanca longa, carga e desaceleração sustentadas pelo corpo; recovery específico | Duas mãos quando previsto; cabo/lâmina contornam cabeça, tronco e pernas; validar volume completo |
| Katana | Carga contida e release preciso, com holds/spacing próprios | Não depender de rastro/VFX para sugerir corte; distinguir intenção pela pose |
| Foice | Ponta controlada, profundidade e trajetórias que respeitem curva e cabo | Contorno lateral do corpo; distância da ponta e compatibilidade de grips |
| Martelo | Massa concentrada na cabeça, impulso de pernas/tronco e desaceleração visível | Não aceitar deslizamento uniforme; reuso só se silhueta/alavanca forem compatíveis |
| Lança | Extensão axial, apoio e retração com silhueta limpa | Mãos não deslizam indevidamente; clearance de cabo e retorno legível |
| Adagas duplas | Coordenação/alternância autoral, distinguindo mão ativa e apoio | Não cruzar membros/armas; leitura das duas mãos sem VFX |
| Picareta | Ponta e alavanca próprias, compromisso de peso e recuperação | Não herdar martelo automaticamente só por ter cabo; validar forma e contato visual |
| Pá | Face larga, orientação do plano e manejo do cabo visíveis | Não usar lança/martelo indistintamente; assegurar leitura da face na câmera final |

As fases propostas — preparação, eventual hold, release, impacto visual/overshoot, follow-through e recovery — são autoria do NARULEM. Não se copiaram poses, sequências, imagens ou tempos do alvo. A família deve ser reconhecível pelo movimento sem VFX. Um item comum reutiliza a biblioteca; uma exceção requer motivo de forma/função, não apenas raridade ou cor.

### 8.3 Política de velocidade e término proposta

- Validar faixa de reprodução **por clip e por fase**, evitando que um único fator uniforme destrua a preparação ou a leitura do impacto. Isso é requisito autoral, não alteração do relógio do Sol.
- Registrar one-shot/loop/hold e evento visual de término de modo distinto. Retenção do último quadro não implica nova ação pronta.
- Se uma transição anteceder o ataque, rastrear identidade da instância-alvo; “primeira” e “última” entrada não são contrato de identidade.
- Recuperação deve escolher estado coerente com o estado lógico recebido: em ar, no solo, guardando etc.; não forçar idle universal.
- Correlação de progresso entre clips de comprimentos diferentes exige regra explícita e teste; fração recuperada não garante frame equivalente.
- A solução deve permanecer independente dos campos/classes do jogo estudado. Nenhum enum, coeficiente, nome de clip ou estrutura privada é requerido para implementar a proposta.

## 9. QA original proposto — NÃO EXECUTADO

Esta missão não alterou nem abriu uma prévia do NARULEM. Os cenários abaixo são critérios para task futura autorizada, aproveitando Animation Lab e contratos reais do Sol após conferência.

| Teste proposto | Observação esperada | Dono/limite |
|---|---|---|
| Dois itens comuns da mesma família | Resolvem biblioteca canônica compatível, sem duplicar todos os clips | Visual; regra de equipar permanece Sol |
| Família diferente/arma híbrida | Clip resolve por intenção e compatibilidade, com exceção documentada | Schema/IDs novos requerem handoff |
| Variantes de ataque | Trajetórias, silhuetas e planos distinguíveis em1× e frame stepping | Codex, sem copiar poses do alvo |
| Troca de arma durante ação | Evento antigo não vincula clip ao item novo; motivo de resolução aparece na telemetria | Sol valida identidade/aceitação, Codex apresenta |
| Repetição de evento/mesmo identificador | Não reinicia indevidamente uma ação já correlacionada | Contrato real antes de implementação |
| Clip, variante ou grupo ausente | Diagnóstico e fallback autorizado explícitos; nenhum efeito lógico novo | Falha visual não concede dano |
| One-shot/loop/hold | Último quadro, conclusão e retorno distinguíveis; sem evento duplicado | Relógio pertence ao Sol |
| Pausa e retomada de camada | Estado subjacente e progressão seguem política declarada | Não confundir pausa visual com pausa do servidor |
| Speed mínimo/nominal/máximo aprovado | Poses fortes e impacto continuam legíveis; clamp/motivo auditáveis | Valores autorais, não derivados de Dead Cells |
| 1×,0,5× e stepping | Comparação de cursores e poses de referência originais | Não alegar validação apenas por teste numérico |
| Deltas pequenos vs salto equivalente | Resultado conforme contrato do relógio, inclusive fronteira exata de quadro | Registrar BLOCKER SOL se lógica falhar, sem reimplementar |
| Facing vs reprodução reversa | Flip não inverte ordem temporal acidentalmente; mãos/grip corretos | Frente,3/4,lado e costas |
| Clearance e bases masculina/feminina | Arma, cabo, mãos e membros não atravessam volumes do corpo | Sem roupa, pixelização ou VFX escondendo defeito |
| Final de ação no ar/solo/guarda | Transição visual coerente com estado recebido | Não inventar estado físico no cliente |
| Impacto visual sem evento lógico de acerto | Nenhuma dedução de dano por frame/efeito | Autoridade servidor preservada |

Aprovação estética continua com o usuário. Nenhum desses testes foi executado nem recebe pontuação como validação runtime.

## 10. Inventário reproduzível

Notação `f@N:a–b`: índices inclusivos, base0, na lista de operações da função no HLB identificado acima; **não endereços do PE nem linhas de código-fonte**. “Nova” significa examinada nesta investigação frente ao inventário de reuso selecionado, não alegação de ausência em toda pesquisa histórica. Tipos/vtables/referências foram consultados como metadados; nomes não substituem prova do corpo.

| Função | Nome tipado | Janelas inclusivas | Posições / total | Uso |
|---|---|---|---:|---|
| f@20 | $String.__add__ | 0–32 | 33/33 | Nova |
| f@1176 | libs.heaps.slib.AnimManager.getPlayRatio | 0–56 | 57/57 | Nova |
| f@1177 | libs.heaps.slib.AnimManager.setPlayRatio | 0–107 | 108/108 | Nova |
| f@1183 | libs.heaps.slib.AnimManager.playOverlap | 0–95 | 96/96 | Nova |
| f@1184 | libs.heaps.slib.AnimManager.clearOverlapAnim | 0–2 | 3/3 | Nova |
| f@1186 | libs.heaps.slib.AnimManager.loop | 0–43 | 44/44 | Nova |
| f@1187 | libs.heaps.slib.AnimManager.stopOnLastFrame | 0–27 | 28/28 | Nova |
| f@1189 | libs.heaps.slib.AnimManager.reverse | 0–118 | 119/119 | Nova |
| f@1197 | libs.heaps.slib.AnimManager.stopWithoutStateAnims | 0–22 | 23/23 | Nova |
| f@1210 | libs.heaps.slib.AnimManager._update | 0–85; 125–145; 209–242; 410–613 | 345/614 | Ampliação |
| f@1215 | libs.heaps.slib._AnimManager.$AnimInstance.__constructor__ | 38–82 | 45/83 | Ampliação |
| f@1502 | tool.skill.OldSkill.prepare | 13–46 | 34/47 | Ampliação |
| f@1525 | tool.skill.OldSkill.update | 128–182 | 55/216 | Ampliação |
| f@1870 | tool.Weapon.dynOnAttackAnim | 15–64 | 50/65 | Ampliação |
| f@4903 | tool.$Weapon.create | 1175–1198; 1743–1754 | 36/1815 | Ampliação |
| f@35160 | tool.weap.BaseBow.initAnimIds | 0–118 | 119/119 | Nova |
| f@35161 | tool.weap.BaseBow.dynOnAttackAnim | 0–0 | 1/1 | Nova |
| f@35162 | tool.weap.BaseBow.isPlayingAttackAnim | 0–19 | 20/20 | Nova |
| f@35163 | tool.weap.BaseBow.getAnimSpeed | 0–10 | 11/11 | Nova |
| f@35164 | tool.weap.BaseBow.onBowChargeStart | 0–0 | 1/1 | Nova |
| f@35165 | tool.weap.BaseBow.onBowCharging | 0–0 | 1/1 | Nova |
| f@35166 | tool.weap.BaseBow.getBowElapsedChargeS | 0–3 | 4/4 | Nova |
| f@35167 | tool.weap.BaseBow.getFullChargeRatio | 0–15 | 16/16 | Nova |
| f@35168 | tool.weap.BaseBow.isFullCharge | 0–18 | 19/19 | Nova |
| f@35169 | tool.weap.BaseBow.interrupt | 0–65; 102–118; 145–241 | 180/242 | Nova |
| f@35170 | tool.weap.BaseBow.getAnimId | 0–37 | 38/38 | Nova |
| f@35171 | tool.weap.BaseBow.getShootAnimId | 0–37 | 38/38 | Nova |
| f@35173 | tool.weap.BaseBow.playShootAnim | 0–39 | 40/40 | Nova |
| f@35175 | tool.weap.BaseBow.dynamicChargeExecute | 0–7 | 8/8 | Nova |
| f@35176 | tool.weap.BaseBow.onExecute | 0–76 | 77/77 | Nova |
| f@35177 | tool.weap.BaseBow.fixedUpdate | 0–42 | 43/43 | Nova |
| f@35178 | tool.weap.$BaseBow.__constructor__ | 0–48 | 49/49 | Nova |
| f@35844 | tool.weap.bow.$StartBow.__constructor__ | 0–1 | 2/2 | Nova |
| f@36211 | f@36211 | 0–98 | 99/99 | Nova |
| f@36212 | f@36212 | 0–295; 350–404 | 351/405 | Nova |

Ampliações necessárias, sem repetir conclusões anteriores:

- 4903: ramo StartBow e construção da segunda identidade; o percurso StartSword foi reusado.
- 1870: parâmetros de speed/reverse além da ligação animId já registrada.
- 1502: produtor da chamada dynOnChargeStart substituída pelo arco.
- 1525: origem imediata da proporção enviada ao callback novo.
- 1215: distinguir validação de group.frames de armazenamento de group.anim e caminho de exceção.
- 1210: comparar avanço, término e restauração do canal overlap com o canal normal.

Para reproduzir as provas: confirmar SHA/tamanho, usar CrashLink0.0.9 para desserializar o HLB somente em memória, consultar os tipos e slots indicados, seguir as janelas e seus destinos. Não é necessário executar o alvo, extrair seus assets ou publicar o bytecode. O índice final sem erros é pré-condição para conclusões negativas de busca; os corpos parciais não sustentam afirmações sobre ramos omitidos.

## 11. Reuso documental e entrega

- [HashLink19: identidade, skill, callback, play e transição](DEAD_CELLS_HASHLINK19_ATTACK_INPUT_REPORT.md).
- [HashLink20: fases, cancelamento e separação de dano/apresentação](DEAD_CELLS_HASHLINK20_COMBAT_PHASES_REPORT.md).
- [HashLink21: prioridade de estados e facing](DEAD_CELLS_HASHLINK21_LOCOMOTION_REPORT.md).
- A infraestrutura anterior de tempo/quadro foi aproveitada pelos rastros já registrados, sem nova investigação de DirectX.

Publicação prevista em main, com conferência remota de conteúdo e blob SHA dos seis documentos: este relatório, PROJECT_STATE, roadmap, plano/placar, prompt integral arquivado e lane Codex IDLE. A verificação do commit remoto é informada no chat após a operação; este documento não inventa previamente seu próprio hash.

**Preservado:** EXE e instalação do jogo; código/gameplay/servidor/shared/Animation Lab; assets, Blender, saves, PRs#6/#7, outras lanes e arquivos únicos. Nenhuma limpeza foi tentada; o bloqueio histórico de temporários foi respeitado. Não houve novo dump ou projeto privado de análise persistido para enviar. Testes propostos permanecem propostas.

**Ponto de parada:** os cinco gates estão respondidos no recorte estático e autoral da missão; não há continuação automática. Codex IDLE. Study23 e Validation24 continuam PLANNED e dependem de autorização separada.
