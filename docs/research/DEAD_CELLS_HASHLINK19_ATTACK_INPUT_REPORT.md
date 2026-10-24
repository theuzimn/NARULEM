# HashLink 19 DEEP — comando de ataque até solicitação de animação

**24/10/2026 — CONCLUÍDA NO RECORTE ESTÁTICO CONDICIONAL.** Base `main`: `f8f41259dd0f7bcd8f3f7aa39feba89b0363346c`. Cinco gates PASS; +10 pontos na régua operacional da campanha, de baseline **40% estimado** para **50% operacional**. Isso não mede cobertura do jogo, execução real, qualidade estética nem implementação no NARULEM.

O percurso escolhido é uma **StartSword equipada, no slot de arma do herói, usando o registro da strikeChain selecionado por cycle**. Foi demonstrado como esse registro chega ao callback visual e como seu animId chega ao grupo e ao pedido de quadro. A leitura não revelou valores runtime, o literal do clip configurado ou os assets. O ramo manual detalhado exige dynamicCharge igual a zero; essa condição foi lida no consumidor, **não foi atribuída como valor observado da tabela da StartSword**. O caminho permanece condicional à configuração e ao estado elegível. Não se afirma que ocorreu numa partida.

## 1. Cinco critérios e confiança

| Gate | Resultado / pontos | Evidência localizada | Certeza e fronteira |
|---|---|---|---|
| 1. Origem imediata do comando | PASS / +2 | 4834:0–18,52–97,204–209; 2445:0–40;2456:0–19 | Confirmado: slot→weaponInputs→binding→consulta de estado. Origem física do dispositivo e escritor de toggles não investigados. |
| 2. Aceitação, rejeição e estado | PASS / +2 | 4834:33–81,623–645,647–782;4835:195–241;1513:0–13;1502:0–46;1525:111–197 | Guardas e transições locais confirmadas; não é modelo completo de combate, scheduler ou cancelamento. |
| 3. Identidade da arma/ataque | PASS / +2 | 4903:69–76,1198–1205,1752–1754;4858:0;23192:48–57,225–231;4904:83–99,154–163,177–184;1825/1826 | StartSword, skill e registro selecionado ligados por tipos, array e captura. Índice k e valores da tabela dependem do estado; não foi extraído catálogo de clips. |
| 4. Grupo/clip e pedido de quadro | PASS / +2 | 35971:0–5;1870:0–15;1182:0–179;1215:38–81;1915:65–119,188;HashLink14 | Encaminhamento local confirmado. Receptor HSprite, callbacks, transição e dados válidos são condições explícitas. Pedido não prova pixels. |
| 5. Linha causal, alternativas e contrato original | PASS / +2 | Seções 3–6 deste relatório e referências por ramo | Timeline lógica e testes propostos, sem durações inventadas. Testes NARULEM não implementados nem executados. |

A revisão documental independente concordou com a atribuição condicional dos cinco gates, exigindo separar identidade estática e ocorrência real. Um único leitor examinou o alvo; o segundo agente leu apenas documentos, sem parsing ou publicação.

## 2. Identidade: do inventário ao registro capturado

- **Equipamento:** `BeheadedWeaponsManager.onEquippedItemsUpdated` (23192) consulta o item equipado no slot em48/55, chama `Weapon.create` em56 e preserva a referência resultante até escrevê-la em mainWeapons no índice231. Auditoria das definições explícitas do registrador14 entre57 e235 não encontrou redefinição. Chamadas intermediárias e efeitos por alias não foram provados inofensivos.
- **Classe concreta:** `Weapon.create` (4903) testa grupos de item4/5/6 antes de selecionar o identificador contido em InventItemKind. O tipo enum84 declara a variante Weapon(String); o ramo dessa variante fornece sua String em74–76. Em1198–1205, a comparação com o identificador **StartSword** conduz a1752–1754: alocação, construtor4858 e retorno. Não se atribuem nomes comerciais aos números de grupo. O construtor4858 encaminha os mesmos argumentos a4904.
- **Despacho herdado:** StartSword, tipo924, herda get_cycle1827, isReady1852, canStartChargeEarly1855, prepare1865 e dynOnAttackAnim1870. Não se generaliza para armas que sobrescrevem esses slots. Seus métodos de dano não foram abertos.
- **Pareamento de dados e skill:** 4904:67–68 obtém wInfos de InventItem.getWeaponData; este consulta Cdb.getWeapon com o identificador em535:110–112. Há alternativa por commonProps.item e retorno nulo em535:167–181. O corpo de Cdb não foi examinado, nem a tabela extraída.
- **Captura do registro:** 4904:83–99 percorre strikeChain;154–156 cria WeaponSkill com callback _executeImpl e aplica o mesmo registro;157–163 captura a closure virtual29 da arma, a skill e o registro numa closure35971, guardada em dynOnAttackAnim. A skill é anexada ao array skills em179. initSkill herdado1838 é retorno vazio.
- **Seleção atual:**1825 retorna skills[get_cycle];1826 retorna wInfos.strikeChain[get_cycle]. O getter1827 lê _cycle. O construtor pede cycle0 em4904:183–184, mas o setter1828 possui alternativa condicionada a affix que escolhe o último índice. Portanto, **não se presume sempre o primeiro golpe**.
- **Identidade da captura:** sob o pareamento construído e sem substituição posterior dos arrays/callbacks, skills[k] carrega o registro strikeChain[k] capturado na construção.35971 entrega exatamente a skill e o registro capturados à closure da arma. Não busca um animId global pelo nome da arma em cada quadro.

Esse resultado identifica um percurso concreto por classe e slot/cycle. O valor literal de animId, o número de golpes configurados e a configuração dynamicCharge dessa instalação não foram lidos em assets. Nenhum ponto foi concedido por esses dados desconhecidos.

## 3. Comando e prioridade das guardas

Índices abaixo são posições de operações HLB, base zero; não são endereços nativos, quadros apresentados ou unidades de tempo.

### Entrada imediata

O índice de referências localiza Hero.preUpdate2135:2874 chamando HeroWeaponsManager.preUpdate4842; **o corpo amplo de Hero.preUpdate não foi reaberto**. Em4842:99–115, uma coleção affects no índice11, quando não vazia, evita updateWeapons. Não foi inventado o nome desse efeito.

4833 percorre os slots mainWeapons e chama4834. Em4834:0–18, o mesmo índice de slot seleciona a arma e seu código weaponInputs. Sem arma ou com isUnconscious verdadeiro, retorna em33–38. A consulta de cinematic em46–47 deixa a intenção manual falsa; modo automático é uma alternativa em48–51.

No ramo dynamicCharge=0 (52–57), o acesso ao controle exige passar por manualLock, isLocked, exclusividade e suspendTimer (58–81). Em82–96, padA é consultado pelo código de ação. Resultado verdadeiro salta97→204, escreve intenção verdadeira e chega a615 por209. O caminho por teclado tem chamada Key.isPressed em198; não se reconstruiu sua implementação.

2445 verifica habilitação do pad, índice válido e usa gc ou percorre activeGamepads.2456 exige device não nulo e testa **toggles[código] igual a1**. Essa é a fronteira de observação de input: não houve leitura de evento físico, driver ou execução de controle.

### Ordem no caminho de uso

| Ordem | Evidência | Consequência local |
|---|---|---|
| 1 |4834:615–622 | Intenção verdadeira pode emitir weaponButtonPressedSignal **antes** de aceitar a arma. Sinal não prova ataque autorizado. |
| 2 |4834:623–633 | Intenção com requireRelease retorna; ausência de intenção pode limpar requireRelease. |
| 3 |4834:634–638→4835 | Chama canUseWeapon com arma, herói, slot, intenção por referência e código de input. |
| 4 |4835:0–194 | Calcula alternativa de manter pressionado: tag/opção holdToAttack, chaves de cooldown e controle. Para intenção já verdadeira, esse cálculo é desviado. Não foi expandida toda a repetição de bindings. |
| 5 |4835:195–209 | isReady deve passar. Há bloqueio adicional específico de BaseShield; StartSword não herda essa classe. |
| 6 |4835:210–213 | Exige intenção, alternativa de hold ou anticipateNext. Sem nenhuma, retorna falso. |
| 7 |4835:214–227 | canStartChargeEarly pode dispensar controlsLocked; charging ainda é consultado. Se bloqueado/carregando, requer canCancel e tryToCancelCharge bem-sucedido. |
| 8 |4835:228–241 | Só retorna verdadeiro se a coleção weaponControlLocks do slot estiver vazia. Dados nulos podem falhar por NullCheck, não constituem rejeição graciosa demonstrada. |
| 9 |4834:639–645 | Após aprovação, tryToUse1868 retorna true no método base; calcula velocidade, chama hook onWeaponUse e então prepare virtual25. |

1852 encaminha isReady à skill corrente.1513 rejeita cooldown positivo quando dynHasCooldown é verdadeiro, rejeita chargeF positivo e por fim retorna active. O callback padrão1523 retorna true.1621:40–73 inicia active verdadeiro e campos de carga/cooldown;1494 os configura posteriormente. Mutações posteriores não foram inventariadas exaustivamente.

controlsLocked2070 inclui destroyed, awake falso, nível ausente, cinematic, duas chaves de cooldown não nomeadas, bloqueios do controle, isUnconscious e uma condição de mapa com máscara64. Não se atribuiu nome a flags sem prova. canStartChargeEarly1855 combina duas presenças em cooldown derivadas de permanentId; é uma exceção concreta ao bloqueio simples, não licença universal. isChargingSkill2116 consulta armas e skills ativas quando herói vivo e não destruído. canCancel1883 lê wInfos.isACancel; a política interna de tryToCancelCharge não foi ampliada.

O hook intermediário não foi omitido: o override Beheaded23205 referencia a base4846; esta, em0–5, cancela antecipação, pede cancelMainSkills e grava lastWeaponUsed **antes** de prepare. Restante de tutoriais/cooldowns foi apenas indexado. Não se afirma ausência de efeitos intermediários.

### Preparação e alternativas posteriores

1865 valida disponibilidade de munição quando aplicável; em138–150, munição insuficiente e ausência da tag de exceção levam ao hook de falta de munição e retorno. Em151 registra velocidade;177 chama onBeforeCurSkillPrepare (base1864 vazio);179 limpa affixesDone;180–183 seleciona a skill e chama OldSkill.prepare. O booleano retornado é obtido, mas não controla retorno nesse ponto: hooks posteriores ainda existem. **Prepare da arma não equivale automaticamente à entrada bem-sucedida da skill.**

1502 revalida isReady; se falhar, retorna false sem iniciar. Ao aceitar, zera attackAnimDone/fxDone. Carga máxima não positiva passa pelo callback de início e execute; carga positiva escreve chargeF usando chargeMaxF/chargeMul e chama início de carga.

Se canUseWeapon falha,4834:647–688 pode registrar anticipateNext, sob condições adicionais de entidades, dynamicCharge, prontidão/ciclo e item. Não se interpretou anticipateNext como uma fila ilimitada ou atribuiu duração. Em689–782, ausência de intenção com arma carregando pode pedir interrupt em ramos específicos de item e dynamicCharge1/2/3. Com intenção verdadeira,689 salta esses ramos. Outras políticas de direção/carga depois783 não foram reconstruídas. O resultado é uma cadeia condicionada, não uma prova de sobrevivência de qualquer carga até o próximo update.

## 4. Da carga ao pedido visual

### Estado lógico e momento da solicitação

WeaponSkill herda update1525, prepare1502 e execute1503; sobrescreve getCastSpeed com1894.

1525:0–110 verifica destruição/vida, consciência e coleções de efeitos antes do avanço. Destruição pode encerrar; estado de vida pode resetar carga/cooldown; inconsciência durante carga pode chamar interrupt. Coleções affects9/23 não vazias impedem o trecho de avanço examinado. Nomes desses efeitos não foram deduzidos.

Em111–116, chargeF recebe sua redução por tmod e getCastSpeed.1894 multiplica o resultado base pela velocidade da arma. **Não se inferem segundos, FPS nem velocidade observada.** Em117–127, com attackAnimDone falso e comparação de limiar satisfeita (hitFrame pelo menos chargeF, para valores ordenados), escreve o marcador verdadeiro e invoca dynOnAttackAnim.1499:8–11 havia configurado hitFrame a partir do campo homônimo do registro multiplicado por2; isso **não prova quadro de dano**.

Em1525:183–197, carga não positiva, valor não alterado pelo callback intermediário e ausência de carga dinâmica levam a execute; a alternativa dinâmica conserva uma pequena carga positiva.1503:3–9 fornece uma segunda oportunidade para solicitar a animação se o marcador ainda estava falso. O marcador é gravado **antes** da chamada visual. Depois há FX, resetCharge, cooldown opcional e dynOnExecute em25. O callback de execução foi ligado ao _executeImpl na construção4904:154–155/1895/1621:79–80.

Portanto, **pedido visual e execução lógica são canais distintos**. Não foi analisado cálculo de dano, colisão ou autoridade. O nome hitFrame e o marcador attackAnimDone não confirmam acerto ou playback.

### Registro → grupo → instância → quadro

35971 encaminha a captura ao slot29 da arma, resolvido como1870 para StartSword.1870:0–2 não pede animação quando animId é nulo.3–12 obtém owner.spr, seu gerenciador e chama play1182 com o mesmo animId; os dois argumentos opcionais são nulos.15 pede stopOnLastFrame; sua implementação não foi ampliada.

A HashLink14 já documentou1913/1216: a construção do gerenciador pode guardar uma visão virtual187 do próprio HSprite. Esse vínculo local é reaproveitado, com condição sobre cache existente, callback onAnimManAlloc e ausência de substituições posteriores.

A ampliação dirigida de1182 fecha o elo que faltava:

| Posições | Observação |
|---|---|
|0–28| Defaults: uma reprodução e flag falsa. Busca grupo; grupo ausente, anim nula ou vazia retorna antes de criar/inserir instância. |
|29–50| Em condições de pilha existente chama stopWithoutStateAnims; cria AnimInstance com manager.spr/nome, faz push e grava needUpdates=true. Não chamar a leitura de destroyed desse bloco de retorno geral: ela altera o ramo de parada anterior. |
|53–109| Consulta transição do grupo atual para o da primeira instância; pode inserir uma instância de transição no início.1203 procura a primeira correspondência from/to, aceitando marcador S_STAR e callback cond verdadeiro. A transição precisa passar validações adicionais de dados em1182. |
|110–141| Seleciona stack[0]; obtém quadro em sua sequência frames por cursor, com alternativa reverse. Índice fora dos limites fornece0 nesse acesso. |
|142–156| Pode chamar onEnterFrame antes da solicitação ao sprite. Efeitos do callback são condição de preservação do rastro. |
|157–178| Grupo diferente: contrato virtual set com grupo/quadro em169. Mesmo grupo e quadro diferente: contrato virtual setFrame em177. Quadro igual evita nova chamada. lastFrame é atualizado em178. |

1215:30–39 inicia cursor0 e guarda spr/group;49–65 valida dados;66–81 obtém **group.anim** e o guarda em instance.frames. Não são assets extraídos: apenas procedência tipada do índice solicitado.

Para um gerenciador/pilha elegível sem transição e com referências preservadas, a instância selecionada corresponde ao pedido do ataque. Com transição válida, **o primeiro pedido pode ser da transição**. Não se inventa que o grupo de ataque é sempre o primeiro a aparecer.

O destino HSprite.set1915, no caminho de troca de grupo, escreve groupName em68, consulta group/frameData e, se válido, chama HSprite.setFrame1916 em188 com o quadro recebido. Destroyed, biblioteca/grupo ausentes ou dados inválidos mudam esse caminho. A HashLink14 prova1916:0–1 escrita de frame e guardas posteriores, seguida da busca de dados. Esse é o limite de solicitação/quadro lógico, **não comprovação de pixels**.

O avanço posterior1210 e sua convergência no mesmo contrato setFrame são reaproveitados das HashLink05/14. **Não há cadeia comprovada1210→1178**; não foi repetida a pesquisa de tempo/DirectX.

## 5. Grafo causal e timeline

Setas representam encaminhamento local sob as guardas descritas. Pontilhadas indicam condição de estado, despacho ou identidade. Não é trace de uma partida.

```mermaid
flowchart TD
  EQ["Inventário do slot → Weapon.create<br/>ramo StartSword → mainWeapons"] --> W["Arma e skills[k]<br/>registro strikeChain[k] capturado"]
  IN["Estado GamePad.toggles + binding weaponInputs"] --> CMD["Intenção em updateWeapon"]
  CMD --> G{"Release, readiness, locks,<br/>charging e cancel permitido"}
  G -->|rejeição| R["Sem prepare; alternativa de antecipação condicionada"]
  G -->|aceitação| H["onWeaponUse → prepare da arma"]
  W --> H
  H --> P{"OldSkill.prepare: pronta?"}
  P -->|não| N["Não inicia a skill"]
  P -->|sim| C["Reinicia marcadores; carga ou execução imediata"]
  C -. "carga sobrevive às interrupções" .-> U["update: limiar + attackAnimDone falso"]
  C --> E["execute: pedido visual se ainda pendente"]
  U --> CB["dynOnAttackAnim → closure35971"]
  E --> CB
  W --> CB
  CB --> A["1870: registro.animId → AnimManager.play"]
  A --> V{"Grupo e anim válidos?"}
  V -->|não| X["Retorno; pedido não comprova reprodução"]
  V -->|sim| ST["Instância na pilha; transição opcional"]
  ST --> FR["stack[0].frames[cursor ou reverse]"]
  FR --> S["Grupo diferente: set<br/>mesmo grupo: setFrame se quadro mudou"]
  S -. "receptor HSprite e dados válidos" .-> SF["1915 → 1916<br/>frame lógico / frameData"]
  E --> EX["Canal separado dynOnExecute → _executeImpl"]
  SF -. "execução/render não observados" .-> PX["Pixels: desconhecidos"]
```

Timeline lógica: equipamento e captura → consulta de intenção → guardas → hook de uso → preparação aceita → carga/limiar ou execução imediata → callback visual → validação do grupo → seleção de instância/quadro → solicitação. A execução lógica tem callback separado. Não se acrescentam milissegundos ou duração da antecipação.

## 6. Aplicação original proposta ao NARULEM

**Somente proposta documental para handoff futuro.** Sol define autoridade, IDs e contratos; Codex integra apresentação quando houver missão. Nenhum evento abaixo é afirmado como API já existente.

| Caso de QA original | Critério proposto |
|---|---|
| Comando durante bloqueio | Registrar motivo de rejeição; nenhum pedido visual autoritativo nasce só do botão/sinal. |
| Arma trocada ou ação cancelada | Vincular pedido a ID de ação, ID de arma e revisão/época; pedido antigo não muda a nova apresentação. |
| Pedido duplicado ou callback reentrante | Definir deduplicação por ação; separar “pedido emitido”, “clip aceito” e “quadro apresentado”. |
| Clip/grupo indisponível | Diagnóstico/fallback original sem conceder dano nem marcar falsamente reprodução concluída. |
| Transição antes do ataque | Telemetria identifica transição e clip de destino separadamente, sem perder a identidade da ação. |
| Carga interrompida antes do limiar | Cancelar o pedido pendente conforme contrato lógico, sem depender de um sprite chegar a certo frame. |
| Pausa visual ou baixo FPS | Autoridade de combate permanece no servidor; avanço de apresentação não concede hits. |
| Callback altera estado durante pedido | Revalidar época/identidade e medir resultado, evitando uso de referências obsoletas. |

São testes a desenhar/implementar quando autorizados, **não executados nesta pesquisa**. Não portar fórmulas, dados de arma, timings ou implementação proprietária. Separar intenção, autorização, ação e apresentação é o princípio geral aproveitável.

## 7. Limitações falsificáveis

1. Qual valor de animId/dynamicCharge/charge está efetivamente configurado para cada golpe StartSword? Não lido; não extrair assets para preencher por conveniência.
2. Quem produz toggles e como é mapeado o dispositivo físico? A fronteira desta missão é a consulta imediata do consumidor.
3. Todas as mutações de arrays, closures, managers e hooks preservam a identidade? Não provado globalmente; relatório indica construções locais e condições.
4. Quando a carga é cancelada, qual janela de dano/impacto continua válida? Não respondido; não transformar pesquisa19 em execução automática20.
5. Qual grupo/quadro aparece em uma partida e com qual timing? Não observado. Valores não finitos, callbacks arbitrários, exceções e condições globais não foram exauridos.
6. Qual efeito tem cada chave de cooldown/affect não nomeada? Desconhecido; números localizados não receberam rótulos intuitivos.

Essas lacunas não são pontuadas. Os cinco gates avaliam o percurso estático delimitado, não essas perguntas adicionais.

## 8. Método, inventário e preservação

Lidos AGENTS, AI_CONTEXT, PROJECT_STATE, task ativa e plano integral na main; reutilizados02–05/14 e o contexto das demais missões sem abrir DirectX. Sol IDLE conferido novamente antes da publicação. Checkout local ainda vazio/incompleto, preservado; Git do terminal sem autenticação recuperada. Leitura e publicação pela conexão GitHub autorizada.

CrashLink0.0.9/Python3.12.14; wheel e69 arquivos instalados reconferidos. Uma desserialização HLBv5 em RAM, consumo exato:37.529 funções,477 nativos,25.210 tipos. Parsing7,750s. Índice sobre3.700.891 operações, não decompilação integral.

O índice foi ajustado duas vezes, sem novo parsing: resolução dos slots por protótipos herdados e exclusão de CallClosure como referência direta (seu operando é registrador). **Três passes de indexação no total**, final sem erros reportados. Resultados preliminares incompletos não sustentam as conclusões. Closures foram resolvidas por captura nos corpos pertinentes; índice nominal não resolve reflexão/aliases/runtime universalmente.

**39 corpos novos nesta investigação +3 ampliações anteriores;2.644 posições únicas exibidas.** Ampliações:1182 para guardas/pilha/pedido imediato;1215 para origem de frames/cursor;1870 para opcionais de play. “Novo” aqui distingue o inventário reutilizado02–05/14; referências anteriores sem interpretação de corpo não contam como inspeção antiga. A missão19 não fixou teto numérico de corpos. A candidata36226/Club foi descartada após inspeção curta, sem expandir sua família. Metadados adicionais de23205,1848 e chamadas posteriores não equivalem a interpretação integral.

| f@ | Método | Posições vistas/total | Janelas inclusivas | Cobertura |
|---|---|---:|---|---|
| 36226 | f@36226 | 32/32 | 0–31 | novo nesta investigação |
| 1865 | tool.Weapon.prepare | 195/214 | 0–100, 120–213 | novo nesta investigação |
| 4904 | tool.$Weapon.__constructor__ | 166/274 | 0–104, 130–190 | novo nesta investigação |
| 4834 | tool.hero.HeroWeaponsManager.updateWeapon | 348/2047 | 0–100, 195–215, 565–790 | novo nesta investigação |
| 4833 | tool.hero.HeroWeaponsManager.updateWeapons | 11/11 | 0–10 | novo nesta investigação |
| 1502 | tool.skill.OldSkill.prepare | 47/47 | 0–46 | novo nesta investigação |
| 4835 | tool.hero.HeroWeaponsManager.canUseWeapon | 163/242 | 0–100, 180–241 | novo nesta investigação |
| 1868 | tool.Weapon.tryToUse | 2/2 | 0–1 | novo nesta investigação |
| 1513 | tool.skill.OldSkill.isReady | 14/14 | 0–13 | novo nesta investigação |
| 1525 | tool.skill.OldSkill.update | 211/216 | 0–210 | novo nesta investigação |
| 1503 | tool.skill.OldSkill.execute | 57/57 | 0–56 | novo nesta investigação |
| 35971 | f@35971 | 6/6 | 0–5 | novo nesta investigação |
| 1825 | tool.Weapon.get_curSkill | 15/15 | 0–14 | novo nesta investigação |
| 1826 | tool.Weapon.get_curSkillInf | 13/13 | 0–12 | novo nesta investigação |
| 1852 | tool.Weapon.isReady | 4/4 | 0–3 | novo nesta investigação |
| 1855 | tool.Weapon.canStartChargeEarly | 33/33 | 0–32 | novo nesta investigação |
| 1827 | tool.Weapon.get_cycle | 2/2 | 0–1 | novo nesta investigação |
| 1182 | libs.heaps.slib.AnimManager.play | 180/180 | 0–179 | ampliação anterior |
| 535 | tool.InventItem.getWeaponData | 117/182 | 0–85, 110–125, 167–181 | novo nesta investigação |
| 2070 | en.Hero.controlsLocked | 107/107 | 0–106 | novo nesta investigação |
| 1915 | libs.heaps.slib.HSprite.set | 192/192 | 0–191 | novo nesta investigação |
| 1215 | libs.heaps.slib._AnimManager.$AnimInstance.__constructor__ | 83/83 | 0–82 | ampliação anterior |
| 4842 | tool.hero.HeroWeaponsManager.preUpdate | 117/117 | 0–116 | novo nesta investigação |
| 1883 | tool.Weapon.canCancel | 4/4 | 0–3 | novo nesta investigação |
| 1894 | tool.WeaponSkill.getCastSpeed | 8/8 | 0–7 | novo nesta investigação |
| 1828 | tool.Weapon.set_cycle | 16/16 | 0–15 | novo nesta investigação |
| 4858 | tool.weap.$StartSword.__constructor__ | 2/2 | 0–1 | novo nesta investigação |
| 1895 | tool.$WeaponSkill.__constructor__ | 3/3 | 0–2 | novo nesta investigação |
| 2445 | tool.Controller.padIsPressed | 41/41 | 0–40 | novo nesta investigação |
| 1499 | tool.skill.OldSkill.useWeaponSkillInfos | 38/38 | 0–37 | novo nesta investigação |
| 1870 | tool.Weapon.dynOnAttackAnim | 19/65 | 0–18 | ampliação anterior |
| 4903 | tool.$Weapon.create | 130/1815 | 0–30, 54–115, 1198–1206, 1738–1765 | novo nesta investigação |
| 1494 | tool.skill.OldSkill.setTimers | 14/14 | 0–13 | novo nesta investigação |
| 1203 | libs.heaps.slib.AnimManager.getTransition | 33/33 | 0–32 | novo nesta investigação |
| 23192 | tool.hero.weap.BeheadedWeaponsManager.onEquippedItemsUpdated | 117/466 | 0–95, 215–235 | novo nesta investigação |
| 1621 | tool.skill.$OldSkill.__constructor__ | 54/82 | 28–81 | novo nesta investigação |
| 2456 | libs.heaps.GamePad.isPressed | 20/20 | 0–19 | novo nesta investigação |
| 1523 | tool.skill.OldSkill.dynHasCooldown | 2/2 | 0–1 | novo nesta investigação |
| 2116 | en.Hero.isChargingSkill | 17/17 | 0–16 | novo nesta investigação |
| 1864 | tool.Weapon.onBeforeCurSkillPrepare | 1/1 | 0–0 | novo nesta investigação |
| 1838 | tool.Weapon.initSkill | 1/1 | 0–0 | novo nesta investigação |
| 4846 | tool.hero.HeroWeaponsManager.onWeaponUse | 9/224 | 0–8 | novo nesta investigação |

Auditorias de referências, desvios e definições explícitas complementam as janelas. Não houve prova formal de todos os caminhos/aliases. As descrições acima são autorais; **nenhum bytecode, pseudocódigo do jogo, assets ou dumps foi publicado**.

| Integridade | Valor |
|---|---|
| EXE autorizado |18.080.256 bytes|
| SHA256 antes e depois | `3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025` |
| HLB em RAM |offset388.880;17.686.448 bytes;SHA256 `09a74c75bb083aead0b12c18ecd16eb39fc18412db7e6bde84b3b3fcea644fdc`|
| Wheel |SHA256 `d6e0f73e9706c7a15faa9a88d6352e5ae61f047089b0cb523e6fc788503b8290`|
| Leitor |406,171s;28 requisições incluindo fechamento;exit0;stderr vazio|

A task tinha SHA com63 caracteres, faltando um c. O hash completo do plano canônico e do histórico coincidiu com o arquivo; a divergência é registrada sem alterar o prompt original arquivado. Procedência operacional: declaração anterior do usuário de cópia Steam e comparação histórica; não houve nova autenticação de licença nem confirmação do rótulo comercial35.8.

Preparação iniciada20:45:49 BRT; parser pronto20:47:40; inspeção concluída aproximadamente20:54 BRT,24/10. Bem abaixo do teto de4h. Cota compartilhada observada:0% inicialmente,51% no checkpoint e73% ao encerrar análise; semanal39→50%. Não é medição exclusiva desta missão. Encerramento com margem para documentação/publicação; não se procurou consumir a cota inteira.

Processo com audit hook recusando escrita, rede/subprocessos e mutações, sem alegar sandbox do SO. Nenhum jogo/VM/DLL executado; nenhum arquivo proprietário alterado. Não instalou ferramentas, criou arquivos de análise em disco ou tentou limpeza. Temporários anteriormente bloqueados e arquivos únicos preservados.

## 9. Entrega e parada

Somente **seis documentos explicitamente pedidos**: este relatório com evidências/diagrama, PROJECT_STATE, placar do plano, roteiro, prompt integral arquivado e lane Codex IDLE. A referência genérica a cinco arquivos no plano não elimina a atualização adicional explícita do placar.

Validação documental: escopo de paths, preservação integral do prompt e histórico, conteúdo/SHAs dos seis blobs e commit/ref remotos. Nenhum build/teste de gameplay é aplicável a esta alteração documental; propostas de QA não executadas. Publicação pela conexão GitHub, sem declarar checkout local recuperado.

**Missão encerrada; lane Codex IDLE. HashLink20 permanece PLANNED e não foi iniciada.**
