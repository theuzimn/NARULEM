# HashLink 20 DEEP — fases, impacto e sincronização do ataque

**25/10/2026 — CONCLUÍDA NO RECORTE ESTÁTICO CONDICIONAL.** Base remota: `4e9fc851fb15b0a1f624570d2a3bf3420ccbe579`. Cinco gates PASS: **50% → 60% operacional** na campanha (baseline40% estimado +10 gates comprovados nas missões19/20). Não é percentual de cobertura do jogo, reprodução runtime, qualidade visual ou implementação do NARULEM.

O percurso continua sendo a **StartSword equipada / skill e registro strikeChain[k]** identificados na [HashLink19](DEAD_CELLS_HASHLINK19_ATTACK_INPUT_REPORT.md). Agora há um elo causal condicionado até aplicação lógica do resultado e escrita de vida de um receptor Mob/Entity. O marcador hitFrame solicita apresentação; não confirma colisão, dano nem pixels. Preparação, execução e recuperação abaixo são descrições de campos/transições concretos, sem inventar um enum de fases ou duração de janela ativa.

## 1. Gates e fronteiras de confiança

Índices f@N:i são posições HLB base zero, não endereços nativos, segundos ou quadros apresentados.

| Gate | Resultado | Evidência principal | Fronteira |
|---|---|---|---|
| 1. Preparação → execução → recuperação | PASS / +2 |19:1502/1525/1503;20:1848:0–169;1507;1505;1525:198–215;1886:0–10| Transições locais e elegibilidade demonstradas. Recovery não é sinônimo de clip idle nem de duração medida. |
| 2. Combo, cancelamento e interrupção | PASS / +2 |19:4835,1883,4834;20:4832,1869,1504,1857,1854,1849,1887/1888,1884,4828| Quem tenta cancelar, veto e ordem demonstrados. Retorno true de tentativa não garante interrupção aceita. |
| 3. Evento de impacto e autoridade lógica | PASS / +2 |4856:99–112→4857:8–9→6976→36010/36011/36013→6812:26→1068:0→852:207–211| Pedido lógico e um caminho condicionado até escrita de life. Não é geometria completa, dano observado ou todos os tipos de alvo. |
| 4. Animação, FX e feedback | PASS / +2 |19:1525/1503/35971/1870/1182;20:35972/1875;4856:1–12;1848:33–43;1196| Canais e ordem local separados. Nenhuma prova de frames exibidos, hitstop percebido ou independência universal de callbacks. |
| 5. Timeline, casos limite e aplicação original | PASS / +2 |Seções5–7, com evidência por cenário e contratos propostos separados| Matriz documental de QA; nenhum teste de combate/browser implementado ou executado. |

Um leitor abriu o alvo; revisão auxiliar somente documental conferiu a suficiência dos gates e os limites. Sem parsing paralelo. As lacunas da seção8 **não recebem pontos**.

## 2. Preparação, execução e recuperação

### Evidência anterior reutilizada

A19 demonstrou: consulta de input por slot; canUseWeapon; bloqueios/requireRelease; hook onWeaponUse; disponibilidade de munição; seleção de skills[k]; e OldSkill.prepare. O registro usado pelo callback visual foi capturado ao construir a skill. O ramo manual detalhado exige dynamicCharge=0, condição que **não foi presumida como valor observado da tabela StartSword**.

1502 revalida readiness, zera attackAnimDone/fxDone e inicia carga ou execução imediata.1525 reduz chargeF por tmod e velocidade da skill; pode solicitar animação e FX nos seus limiares. Ao atingir término da carga, o ramo não dinâmico chama execute se os callbacks preservarem as condições.1503 solicita apresentação pendente, faz resetCharge, pode iniciar cooldown e depois chama dynOnExecute. Isso coloca o início de cooldown **antes** do callback lógico; não há três blocos temporais disjuntos universalmente demonstrados.

**Novo:**1507:0–2 escreve chargeF negativo.1505:0–11 usa duração opcional positiva convertida por secToFrames, senão coolDownMaxF, e grava coolDownF. O nome da conversão não mede FPS ou segundos efetivos nesta investigação.

### Execução da mesma arma

| Local | Encaminhamento observado |
|---|---|
|1848:0–6| Retorna se arma ou owner destruído. |
|1848:7–22| Obtém área corrente quando disponível; pede doAreaEffect1880 e depois onExecute virtual33, resolvido como StartSword4856 para a classe escolhida. |
|1848:23–32| Revalida destruição após callback e pede onInvisibilityBreakingAction. |
|1848:33–43| Booleano de onExecute e flags de som controlam pedido playHitSfx. Esse booleano não mede dano. |
|1848:44–166| Predicado de combo antecipado controla dois registros de cooldown por identidade de arma. |
|1848:167–169| Pede setCycleLossCD e incrementCycle, depois retorna. Retornos anteriores evitam esse trecho. |

4856 chama primeiro a implementação base1878. Também pede feedback de viewport e, sob condições, impulso do herói **antes** de percorrer adversários. A base e doAreaEffect têm outros efeitos/ramificações: foram indexadas, não integralmente examinadas. Portanto, o loop detalhado a seguir **não é afirmado como única fonte de efeitos ou hits de toda a execução**.

### Recuperação e disponibilidade

1525:198–215 avança cooldown positivo com tmod e getCooldownSpeed. Se o resultado fica **estritamente abaixo de zero**, zera e chama dynOnCoolDownComplete. Se chegar exatamente a zero, esse trecho não chama o callback; a readiness já admite cooldown não positivo, sob suas demais guardas. Não classificar isso como bug sem execução/contrato.

1527 aplica cooldownSpeedMul e tem alternativa condicionada a affects85 e tipo Mob. Não substituir esse fator pela velocidade visual ou pela velocidade da arma sem prova.1889 apenas contém uma condição de item que chama stopCritFeedback; não é o reset geral de cycle.

Recovery lógico compreende prontidão da skill, bloqueios de controle e manutenção/expiração de chain; esses mecanismos podem se sobrepor. A19 já localizou lockControls/cancelamento no final de1503 e controlsLocked2070. Não se reconstruiu aqui o scheduler completo dos locks nem a duração de todos os cooldowns.

**Retorno visual:**1196 substitui a pilha de animações por uma coleção vazia e pede applyStateAnims1209. Não foi provado qual estado/clip será escolhido nem que seja idle. Término de cooldown, término de animação e retorno a uma postura visível são eventos distintos.

## 3. Do pedido de impacto à autoridade lógica

### Produtor: execução, alvo e registro

Em4856:86–112, StartSword obtém opponentsIterator, percorre alvos e chama Weapon.canHit1860 com área opcional nula. Somente quando o predicado passa chama hitFromWeapon4857. O retorno de onExecute passa a true depois desse pedido, **sem consultar sucesso ou dano causado**. Assim, o pedido de som em1848 não é confirmação de vida reduzida. Iterador/objetos inválidos podem falhar por NullCheck; não representam rejeições graciosas provadas.

1860, nas janelas examinadas, seleciona areas[cycle] quando não recebe área, rejeita destruição/vida inelegível/canBeHit falso e trata área ausente. Distingue forma circular/retangular, posição, direção e consultas do mapa; os ramos finais também envolvem categorias de entidade/affects. **Somente184 de2170 posições foram abertas.** Não foi reconstruída toda a geometria, oclusão ou todos os callbacks. Não foi desenhada hitbox efetiva nem atribuída janela em frames.

4857:0–6 encaminha a referência opcional de cycle ao método base1881. Na chamada estudada ela é nula;1881 não solicita troca de cycle nesse caso. Em4857:8–9, cria AttackData e pede AttackUtils.hit com o mesmo alvo. A alternativa de último golpe pode pedir bump posteriormente, **sem testar o resultado retornado pelo canal de impacto**; impulso também não prova dano.

18589:0–14 consulta get_curSkillInf1826 quando o registro opcional é nulo e encaminha owner/power/tier ao construtor de dados18626. Grava propriedades do registro, multiplicadores e sourceWeapon em97. O resultado permanece ligado à arma, mas consulta **registro corrente**: não é a captura imutável do callback visual. A correspondência com strikeChain[k] exige arrays/cycle preservados durante callbacks; o incremento explícito normal em1848 vem depois do pedido. Não se provou ausência global de mutação reentrante.

### Consumidor: decisão, cálculo e aplicação

6976:0–18 recebe AttackData/Entity. Faz hitInit, consulta attackTarget.shouldMissEarly e, se rejeitado cedo, escreve o sentinel global4128 em hitResult, pede onAttackMissedEarly e retorna. Caso contrário, a ordem local é:

1. preAttack;
2. updateAffixes;
3. updateHitResult;
4. updateDamages;
5. preHitResultUpdate;
6. applyHitResult;
7. postHitResultUpdate.

O contrato attackTarget é Virtual388, com nomes e assinaturas de métodos identificáveis.36010 chama updateHitResult e grava seu retorno no mesmo AttackData. O método base6805 combina tags, orientação/bloqueio, affects e resultados anteriores; não se deduz sucesso apenas pelo nome hit. Os globais comparados são tipados HitResult, mas **não se atribuiu variante nominal ao global4128**. Ele é chamado aqui de sentinel da rota applyMiss. Sua única escrita direta indexada fica no entrypoint; esse corpo não foi aberto.

No contrato base6802, shouldMissEarly retorna verdadeiro se game ausente/pausado, cinematic, alvo sem vida/destruído, ou reprovação de canBeHit/canBeHitBy/canReceiveAttack. São predicados locais; slots virtuais e condições de identidade continuam relevantes. Não equivalem a um estudo completo de pausa/parry.

36011:232–309 consulta bônus/reduções/caps do alvo e, quando disponível, da fonte; usa hitResult, chama computeFinalDmg e escreve finalDmg, ajustando-o por computeDamageNegation. A função produtora completa e o cálculo anterior com aleatoriedade não foram expandidos. O elo imediato para finalDmg é demonstrado, **não seu valor numérico ou a fórmula inteira de dano**.

36013 compara hitResult com4128. Na igualdade pede attackTarget.applyMiss; no outro ramo pede applyHit, depois callbacks opcionais de fonte/onHit. Esses callbacks também não provam que life mudou. Hooks anteriores podem alterar o pacote: o relatório descreve ordem e guardas, não imutabilidade.

### Um receptor concreto condicionado até a escrita de vida

A cadeia abaixo corrige o risco de tratar o slot nominal Entity como destino concreto de qualquer alvo:

- Mob.createAttackTarget975:0–10 cria MobAttackTarget8083, chama21386 e escreve sua visão Virtual388 em Entity.attackTarget.
- 21386 chama6819;6819 guarda a mesma entidade em parent. MobAttackTarget herda o método applyHit6812 de AttackTargetImpl5091.
- 6812:0–23 pode aplicar affixes por callback dinâmico. Depois,24–26 pede parent.applyAttackResult no slot62.
- Para o receptor declarado **Mob**, slot62 resolve **1068**, não852 diretamente.1068:0 chama a base Entity.applyAttackResult852 com o mesmo objeto e AttackData.
- 852:0–18 rejeita life não positiva ou finalDmg não positivo. Demais ramos tratam affects, absorção e caps. No caminho ordinário alcançável sob essas guardas,207–209 reduz life pelo valor calculado e211 registra inflictedDmg; há também a alternativa de redução unitária48–52. Depois pede callbacks de dano/prevenção de morte, condicionados ao estado.
- O ramo applyMiss6813 solicita onAttackMissed; não chama applyAttackResult nesse corpo.

Isso comprova **um elo causal estático até uma escrita de estado de combate**, com receptor construído, herança e override explicitados. Subclasses, substituição de attackTarget, callbacks que alteram estado, outcomes absorvidos e prevenção de morte impedem universalizar o resultado. Nenhum valor de dano foi observado.

**Fronteira da autoridade:** neste percurso, a tentativa é produzida pela execução lógica da skill/arma e passa por elegibilidade geométrica e avaliação do alvo. Não há necessidade demonstrada de um pixel ou frame apresentado confirmar o hit. Isso **não é prova universal de independência de animação**, pois callbacks/efeitos fora do recorte podem interagir. Dead Cells não foi executado; autoridade de servidor é uma proposta própria do NARULEM, não uma arquitetura de rede atribuída ao jogo estudado.

## 4. Combo, cancelamento e sincronização

### Quem tenta cancelar e o que realmente se encerra

A19 comprovou a ordem de canUseWeapon4835: prontidão/intenção, early-charge ou controles, consulta de carga e, quando necessário, canCancel1883 e tryToCancelCharge4832; locks do slot ainda são verificados depois. canCancel consulta isACancel da arma solicitada; não é uma autorização universal sobre qualquer ação.

4832 percorre mainWeapons em ordem, pede tryToCancel1869 e retorna na primeira resposta verdadeira.1869 pode rejeitar cancelamento por outra arma quando cannotBeCanceledByWeapon está marcado; tem ainda guarda específica de escudo. Não transformar esse ramo em regra de StartSword.

Quando acha skill com chargeF positivo,1869:67–76 primeiro pede stopWithStateAnims1196, depois interrupt1504 e retorna true. **1504 pode rejeitar por ignoreInterrupt ou carga já não positiva. O booleano de1869 indica tentativa encaminhada, não confirmação da interrupção.** A pilha visual pode ser limpa antes dessa decisão. Isso é uma divergência possível no fluxo estático; não foi reproduzida como defeito.

1504 aceito calcula progresso normalizado, chama resetCharge e startCooldown, pode pedir parada visual sob guardas de sprite/affects23 e então chama dynOnInterrupt. A closure35973 encaminha skill e progresso ao callback capturado;1857 remove lastFx de seu parent somente quando progresso<1 e referências válidas, e limpa lastFx. Não foi demonstrado cancelamento de todo efeito existente.

1856 é outra porta: se arma não destruída e skill corrente disponível, encaminha interrupt. Cancelamento aceito antes da execução encerra a carga local; não desfaz um hit já solicitado nem prova a reversão de efeitos de outras fontes.

### Próximo golpe e expiração

1854 exige registro corrente válido, earlyCombo presente e earlyCombo menor que lockCtrlAfter. Quando passa,1848 atualiza dois cooldowns identificados pela arma; as mesmas famílias de chave foram conferidas nos operandos já estudados de canStartChargeEarly1855. Isso liga o produtor ao mecanismo de elegibilidade antecipada, **sem inferir duração efetiva, ordem global do scheduler ou liberar todos os locks**.

1849 pede cycle seguinte ou zero quando isLastCycle1850. O setter1828 já estudado na19 tem exceção por affix, então pedido de zero não garante primeiro golpe em todas as configurações.

1887 registra timeout da chain por permanentId;1888 consulta a mesma chave. Em1886:0–10, carga não positiva, cycle>0 e ausência desse timeout levam a cancelChain1884. Esta pode pedir interrupt se ainda estiver carregando e pede set_cycle(0). Portanto, recuperação/expiração da sequência não depende somente do fim de um clip. Não se afirma que cooldown de skill e timeout de chain sejam o mesmo relógio.

anticipateNext é oportunidade condicionada de uso em4834/4835, reutilizada da19.4828 percorre armas e o limpa; o hook onWeaponUse4846 pede essa limpeza antes de preparar a arma. Não há prova de fila ilimitada, quantos comandos ficam retidos ou duração em milissegundos.

### Relação com apresentação

| Canal | Disparo e consumo | O que NÃO significa |
|---|---|---|
| Animação do ataque |1525 compara chargeF ao hitFrame, marca attackAnimDone antes do callback;1503 tem fallback.35971→1870→AnimManager.play, já fechado na19.| Marcador não é hit confirmado nem reprodução concluída. Grupo ausente pode rejeitar o pedido. |
| FX/release |1525 usa limiar fxStartFrame e fxDone;1503 tem fallback.35972→1875 pede releaseSfx sob flags; fxId válido leva a Fx.playWeaponAnim3751 e grava lastFx.| Não prova duração, pixels, forma do efeito ou impacto aceito. |
| Velocidade do FX |1875 consulta skill corrente/getCastSpeed ao pedir Fx.playWeaponAnim; recebe registro capturado na closure.| Registro capturado e skill corrente exigem identidade preservada. Não comprova sincronismo visual exato. |
| Feedback de execução |4856 pede viewport/impulso antes de testar adversários.1848 pode pedir hitSfx quando o loop encaminhou pelo menos uma tentativa.| Câmera, impulso e som não certificam perda de vida. |
| Feedback do alvo |1068 chama a aplicação lógica base antes de ramo condicionado que pede Fx.globalShieldHit3917.| Pedido de efeito não prova frame visível, dano positivo ou regra completa de escudo. |
| Cancelamento visual |1196 limpa stack e chama applyStateAnims;1857 pode remover lastFx.| Não comprova clip idle nem interrupção lógica aceita. |

## 5. Timeline causal

Linha temporal por ordem de chamadas, não por duração ou FPS:

| Momento | Evento | Condição / exceção |
|---|---|---|
| T0 | Intenção e identificação da arma/skill |19: bloqueios, release e elegibilidade ainda podem rejeitar. |
| T1 | Hook de uso, munição e prepare |Hook pode ocorrer antes da rejeição posterior; preparo da arma não garante preparo da skill. |
| T2 | Carga; pedidos visuais/FX por limiar |Carga pode ser interrompida; latches são gravados antes das chamadas. Carga não positiva pode ir direto à execução. |
| T3 | execute: apresentação pendente, reset de carga, cooldown opcional |Cooldown pode começar antes do callback lógico de ataque. |
| T4 | _executeImpl, base/área, StartSword e tentativas por alvo |Destruição, canHit, rejeição antecipada e hooks podem mudar o caminho. |
| T5 | Decisão do alvo → finalDmg → aplicação condicional |Um percurso Mob→Entity pode escrever life; zero/absorção/guards mudam o resultado. |
| T6 | Som condicionado, timeout/avanço de cycle |Depende de retornos prévios; tentativa não certifica sucesso. |
| T7 | Elegibilidade do próximo uso ou expiração da chain |Readiness, locks, antecipação, cancelamento e cooldowns separados. |
| V | Pilha/grupo/quadro solicitado e state anims |Canal visual relacionado; nenhum quadro exibido foi observado. |

```mermaid
flowchart TD
  I["Input, arma e guards — evidência19"] --> P{"Munição e prepare aceitos?"}
  P -->|não| R["Rejeição ou antecipação condicionada"]
  P -->|sim| C["Carga e marcadores da skill"]
  C -->|limiar| V["Pedido de animação e FX"]
  C -->|término não dinâmico ou execução imediata| E["execute: fallback visual, resetCharge, cooldown"]
  E --> X["_executeImpl → área/base → StartSword.onExecute"]
  X --> G{"canHit para o alvo"}
  G -->|sim| A["AttackData corrente → AttackUtils.hit"]
  A --> M{"shouldMissEarly / hitResult / hooks"}
  M -->|rejeição| MISS["Rota de miss"]
  M -->|ramo applyHit| H["AttackTargetImpl → Mob1068 → Entity852"]
  H --> D{"life, finalDmg, affects e absorção permitem?"}
  D -->|sim| L["Escrita lógica de life e inflictedDmg"]
  X -->|sobrevive aos callbacks| N["Som condicionado → timeout → avanço de cycle"]
  N --> REC["Readiness / locks / expiração da chain"]
  C --> CANCEL["Tentativa de cancelamento"]
  CANCEL --> VS["Limpar stack e pedir state anims"]
  CANCEL --> Q{"interrupt aceita?"}
  Q -->|sim| END["Reset de carga, cooldown, callback de FX"]
  Q -->|não| KEEP["Carga pode permanecer"]
  V -. "dados e callbacks válidos" .-> FRAME["Grupo / quadro solicitado — evidência19"]
  FRAME -. "não observado" .-> PIX["Apresentação em pixels"]
```

Setas sólidas resumem encaminhamentos locais com as condições do texto. A seta X→N não implica que todo alvo recebeu dano; M inclui hooks que podem alterar o resultado. Não representa trace real.

## 6. Casos limite sustentados

| Cenário | Resultado/limite confirmado |
|---|---|
| Munição insuficiente sem exceção |1865:138–150, reutilizado: retorna antes de prepare da skill; não chamar o sinal de botão de autorização. |
| Controles/slot bloqueados |4835 da19: early-charge só dispensa parte das guardas; charging e locks do slot continuam relevantes. |
| Cancelamento durante carga com ignoreInterrupt |1869 pode limpar stack e retornar true, enquanto1504 recusa. Revalidar resultado lógico e visual separadamente. |
| Cancelamento aceito antes de execute |1504 reset de carga/cooldown e callback; não há retroatividade comprovada para hits anteriores. |
| Charge termina sem ter solicitado visual/FX |1503 contém fallback; pedir não equivale a apresentar, sobretudo se dados do grupo ausentes. |
| Alvo morto/destruído, game pausado/cinematic |6802 pode recusar cedo; callbacks prévios e outros ramos não são desfeitos automaticamente. |
| canHit passa mas alvo rejeita depois |4856 booleano pode ficar true e1848 pode pedir som; não prova damage>0. |
| finalDmg não positivo ou absorvido |852 pode retornar sem escrita ordinária de life ou reduzir o valor; applyHit não basta para afirmar dano. |
| Cooldown chega exatamente a zero |1525 não entra no callback reservado a negativo, mas1513 já pode estar pronta; não presumir mesmo evento. |
| Último golpe / timeout da chain |1849 solicita reset e1886 pode cancelar a chain; setter tem alternativa por affix. |
| Callback muda cycle, objeto ou receptor |Pareamento original não prova preservação global; identidade da ação exige validação no uso. |
| Parry, janelas completas e combinação específica |NÃO CONCLUÍDOS: nomes de bloqueio/escudo não demonstram uma state machine inteira de parry. |

## 7. Handoff original de testes para NARULEM

**Propostas documentais, não contratos existentes nem testes executados.** Não importar timings, fórmulas, dados ou implementação proprietária. Sol define regras/IDs; Codex só integra apresentação sob missão posterior.

| Teste proposto | Contrato servidor — Sol | Cliente visual — Codex | VFX/áudio |
|---|---|---|---|
| Input rejeitado por bloqueio ou recurso |Resposta explícita com motivo e identidade da tentativa; nenhuma ação aceita só pelo botão.|Distinguir intenção prevista de ação aceita.|Não disparar confirmação de acerto por intenção. |
| Preparação aceita e execução |Identidade própria de ação/arma/etapa e transições autorizadas.|Clip pode antecipar/apresentar conforme contrato, sem gerar dano.|Evento de release separado de impacto confirmado. |
| Cancelamento aceito vs negado |Resultado explícito e revisão da ação; não retornar confirmação só por encaminhar pedido.|Limpar/retomar apresentação conforme resultado, testar carga preservada.|Remover apenas efeitos vinculados à ação cancelada. |
| Pedido visual duplicado ou reentrante |Sequência/idempotência definidos pelo servidor.|Deduplicação por ação/revisão, sem reaplicar transição antiga.|Evitar som/trilha duplicados. |
| Colisão candidata, rejeição tardia e dano zero |Separar candidato, resultado de hit e dano aplicado.|Não depender de sprite alcançar um quadro para validar dano.|Feedback diferente para release, miss, defesa e dano, conforme evento próprio. |
| Troca de arma/cycle durante callback |Revalidar identidade/época do comando.|Clip recebido não pode assumir a arma atual sem vínculo.|Efeito tardio não segue objeto reutilizado incorretamente. |
| Próximo golpe e expiração |Servidor define janela, buffer e elegibilidade originais.|Transição visual mantém legibilidade sem liberar combo localmente.|Efeito residual tem política explícita de término. |
| Cooldown exato vs ultrapassado |Definir igualdade/overshoot e evento único de disponibilidade.|Retorno visual não serve de relógio autoritativo.|Não usar término de efeito para reabrir ataque. |
| Pausa visual, 0,5×/1× e salto de delta |Resultado de combate independente do ritmo do preview.|Testar marcador emitido, clip aceito e quadro apresentado separadamente.|Não repetir impacto ao recuperar frames perdidos. |
| Clip/grupo indisponível |Ação lógica não depende da existência de asset visual.|Fallback original diagnosticável, sem falsificar “clip concluído”.|Efeito ausente não altera damage/hit. |

**Fronteira de implementação — BLOCKER SOL se uma missão visual precisar desses dados:** nenhum evento/ID acima foi adicionado ao projeto. Não há autorização nesta pesquisa para criar lógica, campos compartilhados ou servidores. Também não há aprovação estética implícita.

## 8. Incógnitas e ponto de retomada delimitado

- Valores efetivos de charge/dynamicCharge, animId/fxId, quantidade de golpes e timings da StartSword não foram extraídos. Não converter campos em frames apresentados/FPS.
- Geometria completa de1860, ramo de área1880 e efeitos de base1878 permanecem parciais/indexados. O loop detalhado não cobre toda possibilidade de dano.
- createFromHero18626, computeFinalDmg36015, parte inicial de36011, affixes e hooks podem ser estudados apenas se houver nova pergunta/autorização. Sem necessidade para afirmar valores de dano nesta missão.
- Parry completo, sobrevivência de todos os callbacks, alterações por alias e subclasses de Mob não foram exauridos. Global4128 não recebeu identidade nominal baseada apenas no nome applyMiss.
- Qual state animation/idle sucede uma interrupção e quando um clip realmente termina permanece desconhecido. applyStateAnims1209 foi somente destino identificado.
- A ordem global entre fixedUpdate/cooldown/control locks e eventos concorrentes não foi medida. Nenhuma execução do jogo, servidor, colisão real, VFX ou pixel foi observada.

Esses pontos delimitam o alcance, não criam missão automática. Se houver complemento autorizado, reutilizar este inventário/19, começar pela pergunta faltante e conferir novamente integridade. **Não iniciar HashLink21.**

## 9. Método, custo e preservação

Main, AGENTS, AI_CONTEXT, PROJECT_STATE, task, plano completo e relatório19 consultados; regras de lanes e Sol IDLE conferidos. Checkout local continua vazio/incompleto, com .git e sem recuperação alegada. Entrega pela conexão GitHub autorizada, sem reset/clonagem ou sobrescrita local. Topos antigos de PROJECT_STATE/plano ainda descreviam20 como planejada enquanto a task e roteiro já estavam ativos; task ativa foi a fonte de autorização, agora consolidada nesta entrega.

Python3.12.14 / CrashLink0.0.9. Wheel e69 arquivos do pacote iguais ao exemplar verificado. Uma desserialização HLBv5 em RAM;37.529 funções,477 nativos e25.210 tipos; consumo do payload exato. Parsing7,781s; índice inicial3,032s sobre3.700.891 operações, zero erros. Índice nominal usa herança; CallClosure é registrador dinâmico, não ID direto de função. Filtros dirigidos posteriores de tipos/escritas/conversões complementaram o índice, sem novo parsing ou decompilação completa.

**40 corpos novos nesta investigação e uma ampliação de1525;1.900 posições únicas exibidas em janelas.** A ampliação198–215 fecha o callback211–215 ausente da19, reutilizando contexto do decremento. Conferência dos quatro operandos constantes de1855 já estudados não foi tratada como novo corpo. Metadados de chamadas/campos e fluxo de controle complementam a leitura; referências indexadas não equivalem a corpos interpretados.

| f@ | Método | Posições vistas/total | Janelas inclusivas | Cobertura |
|---|---|---:|---|---|
| 1848 | tool.Weapon._executeImpl | 170/170 | 0–169 | novo nesta investigação |
| 4856 | tool.weap.StartSword.onExecute | 113/113 | 0–112 | novo nesta investigação |
| 4832 | tool.hero.HeroWeaponsManager.tryToCancelCharge | 23/23 | 0–22 | novo nesta investigação |
| 1856 | tool.Weapon.interrupt | 8/8 | 0–7 | novo nesta investigação |
| 1504 | tool.skill.OldSkill.interrupt | 65/65 | 0–64 | novo nesta investigação |
| 1854 | tool.Weapon.canComboNextSkillEarly | 20/20 | 0–19 | novo nesta investigação |
| 1849 | tool.Weapon.incrementCycle | 11/11 | 0–10 | novo nesta investigação |
| 4857 | tool.weap.StartSword.hitFromWeapon | 23/23 | 0–22 | novo nesta investigação |
| 1875 | tool.Weapon.dynOnFxFrame | 29/29 | 0–28 | novo nesta investigação |
| 1507 | tool.skill.OldSkill.resetCharge | 3/3 | 0–2 | novo nesta investigação |
| 1505 | tool.skill.OldSkill.startCooldown | 12/12 | 0–11 | novo nesta investigação |
| 1860 | tool.Weapon.canHit | 184/2170 | 0–85, 880–945, 2138–2169 | novo nesta investigação |
| 1881 | tool.Weapon.hitFromWeapon | 8/8 | 0–7 | novo nesta investigação |
| 1869 | tool.Weapon.tryToCancel | 80/80 | 0–79 | novo nesta investigação |
| 1887 | tool.Weapon.setCycleLossCD | 69/69 | 0–68 | novo nesta investigação |
| 1889 | tool.Weapon.onCooldownEnd | 4/4 | 0–3 | novo nesta investigação |
| 1850 | tool.Weapon.isLastCycle | 15/15 | 0–14 | novo nesta investigação |
| 18589 | tool.atk.$AttackUtils.createFromHeroWeapon | 99/99 | 0–98 | novo nesta investigação |
| 6976 | tool.atk.$AttackUtils.hit | 19/19 | 0–18 | novo nesta investigação |
| 1525 | tool.skill.OldSkill.update | 18/216 | 198–215 | ampliação anterior |
| 1857 | tool.Weapon.dynOnInterrupt | 19/19 | 0–18 | novo nesta investigação |
| 1884 | tool.Weapon.cancelChain | 8/8 | 0–7 | novo nesta investigação |
| 36013 | tool.atk.$AttackUtils.applyHitResult | 32/32 | 0–31 | novo nesta investigação |
| 1886 | tool.Weapon.fixedUpdate | 46/750 | 0–45 | novo nesta investigação |
| 1888 | tool.Weapon.hasCycleLossCD | 15/15 | 0–14 | novo nesta investigação |
| 4828 | tool.hero.HeroWeaponsManager.cancelWeaponsAnticipation | 20/20 | 0–19 | novo nesta investigação |
| 1527 | tool.skill.OldSkill.getCooldownSpeed | 27/27 | 0–26 | novo nesta investigação |
| 36010 | tool.atk.$AttackUtils.updateHitResult | 8/8 | 0–7 | novo nesta investigação |
| 1196 | libs.heaps.slib.AnimManager.stopWithStateAnims | 7/7 | 0–6 | novo nesta investigação |
| 35973 | f@35973 | 5/5 | 0–4 | novo nesta investigação |
| 6812 | tool.atk.AttackTargetImpl.applyHit | 28/28 | 0–27 | novo nesta investigação |
| 975 | en.Mob.createAttackTarget | 11/11 | 0–10 | novo nesta investigação |
| 6802 | tool.atk.AttackTargetImpl.shouldMissEarly | 59/59 | 0–58 | novo nesta investigação |
| 35972 | f@35972 | 6/6 | 0–5 | novo nesta investigação |
| 21386 | tool.atk.atkTargets.$MobAttackTarget.__constructor__ | 5/5 | 0–4 | novo nesta investigação |
| 852 | Entity.applyAttackResult | 227/227 | 0–226 | novo nesta investigação |
| 1068 | en.Mob.applyAttackResult | 97/97 | 0–96 | novo nesta investigação |
| 6819 | tool.atk.$AttackTargetImpl.__constructor__ | 2/2 | 0–1 | novo nesta investigação |
| 6813 | tool.atk.AttackTargetImpl.applyMiss | 4/4 | 0–3 | novo nesta investigação |
| 6805 | tool.atk.AttackTargetImpl.updateHitResult | 223/223 | 0–222 | novo nesta investigação |
| 36011 | tool.atk.$AttackUtils.updateDamages | 78/310 | 232–309 | novo nesta investigação |

Leitor em RAM:398,234s;14 requisições incluindo fechamento;exit0;stderr vazio. Preparação começou25/10/2026 às10:22:34 BRT, parser pronto10:23:56 e análise encerrada aproximadamente10:30:24 BRT. O disparo agendado carregava01:27, mas **esses são os horários efetivamente observados desta execução**, após a mensagem do usuário. Não se contabilizou espera como pesquisa.

Cota compartilhada observada:0% inicialmente,41% no checkpoint e50% próximo ao encerramento; semanal0→8%. Durante a documentação,66% da janela e10% semanal foram observados. Não é consumo exclusivo da missão. Investigação encerrada por gates sustentados, muito antes do teto de4h e com margem para documentação/publicação.

| Integridade | Valor confirmado |
|---|---|
| EXE autorizado |18.080.256 bytes|
| SHA256 antes/depois |`3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`|
| HLB em RAM |offset388.880;17.686.448 bytes;SHA256 `09a74c75bb083aead0b12c18ecd16eb39fc18412db7e6bde84b3b3fcea644fdc`|
| Wheel verificado |SHA256 `d6e0f73e9706c7a15faa9a88d6352e5ae61f047089b0cb523e6fc788503b8290`|

Análise estática com audit hook de leitura: recusava escrita, rede/subprocessos e mutações; não é alegação de sandbox do SO. Nenhum Dead Cells/VM/DLL executado; executável intacto; nenhum código, dump ou asset proprietário publicado. REA/Ghidra não acionados por não haver pergunta nativa, nem ferramentas reinstaladas. Não foram criados arquivos de análise em disco nem feita limpeza; temporários com remoção bloqueada e arquivos únicos preservados.

## 10. Entrega e parada

Somente seis documentos autorizados: relatório com evidências/diagrama, PROJECT_STATE, plano/placar, roteiro, prompt integral arquivado e lane Codex IDLE. Validação documental inclui comparação de paths, conteúdo/SHAs dos seis blobs e commit/ref remotos. Testes de gameplay/browser não se aplicam a esta alteração documental; os testes propostos acima não foram executados.

**HashLink20 encerrada no recorte estático condicional; Codex IDLE. HashLink21–24 continuam PLANNED e não iniciadas.** Nenhuma alteração de gameplay, assets, servidor, PR #6/#7 ou lane Sol.
