# HashLink 21 DEEP — locomoção, salto, esquiva e seleção visual

Data: 25/10/2026. Owner: Codex / pesquisa estática e apresentação. **CONCLUÍDA NO RECORTE ESTÁTICO CONDICIONAL; cinco gates PASS, +10 pontos: 60→70% operacional.** A pontuação mede os objetivos desta campanha, não cobertura do jogo nem funcionamento observado. Não houve execução de Dead Cells ou implementação no NARULEM.

## 1. Resultado e gates

Foi reconstruído um percurso condicionado de herói Beheaded: entrada horizontal → intenção/direção → reforço de velocidade; pedido de salto → guardas de skill → velocidade vertical; atualização física → contato → callbacks de aterrissagem. O contraste é **DodgeRoll**, a esquiva de locomoção, e não toda habilidade cujo nome contenha Dash.

O estado físico e a apresentação têm mecanismos distintos. Há animações automáticas por predicados e prioridade, mas uma instância visual que não seja de estado pode impedir essa substituição. A esquiva solicita animação explícita e velocidade visual própria. Isso não torna a animação autoridade sobre posição ou combate.

| Gate | Resultado | Evidência principal | Certeza e limite |
|---|---|---|---|
| 1. Input e movimento horizontal | PASS / +2 | E01–E03 | Consumidor, guardas, direção, reforço e atrito confirmados; origem física do dispositivo e scheduler global não examinados. |
| 2. Chão/ar, salto e aterrissagem | PASS / +2 | E04–E07 | Predicados, velocidade e dispatch de contato confirmados; percurso depende de configuração/receptor/colisões. Não é uma trajetória executada. |
| 3. Esquiva, bloqueios e prioridade | PASS / +2 | E04, E08–E10 | Elegibilidade, concorrência de skills, escrita de velocidade e saídas locais confirmadas; extensões e efeitos de combate permanecem condicionais. |
| 4. Seleção visual, velocidade e direção | PASS / +2 | E11–E14; HashLink19/14 | Ar/descida e esquiva chegam a pedido de grupo/instância/quadro sob guardas; corrida parcialmente coberta. Não se comprovam pixels. |
| 5. Síntese e QA original | PASS / +2 | Seções 7–9 | Diagramas, comparação e casos de teste propostos, com donos e oráculos explícitos. **Nenhum desses testes foi executado.** |

Não se pontuaram como descobertas: coyote time, animação literal idle, invulnerabilidade integral, valores reais das tabelas, ordem runtime de skills, timing medido, pixels ou qualidade estética.

## 2. Fonte, método, integridade e custo

- Main consultada: `6ef4272af118743ef5ed5e39097a163168f69d95`. Leituras: AGENTS, contexto canônico, estado, decisões, regras de lanes/concorrência, tarefa Codex/Sol, PROMPT3 e regras do plano, entregas anteriores pertinentes. Sol estava IDLE e foi reconferido antes da publicação.
- Checkout `C:\Users\mathe\Documents\ChatGPT\Narulem` continua incompleto: apenas estrutura Git, branch local sem commit e sem remoto recuperado. Preservado; consulta e entrega pela conexão GitHub autorizada. Não se declara sincronização/recuperação integral do disco.
- Exemplar autorizado, de origem Steam declarada e anteriormente comparada: `C:\Users\mathe\Downloads\Dead.Cells(v35.8+ALL.DLC) By G.A\Dead.Cells.v35.8.ALL.DLC\deadcells.exe`, **18.080.256 bytes**. SHA256 antes e depois: `3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`. Identidade do binário, sem inferir versão comercial de metadados vazios.
- Python **3.12.14**, CrashLink **0.0.9**, em `C:\Users\mathe\Tools\Narulem\crashlink-0.0.9\Scripts\python.exe`. Conferidos 69 arquivos instalados contra o wheel previamente recuperado, SHA256 `d6e0f73e9706c7a15faa9a88d6352e5ae61f047089b0cb523e6fc788503b8290`. Sem reinstalação.
- HLB v5 incorporado: offset 388880, 17.686.448 bytes; SHA256 `09a74c75bb083aead0b12c18ecd16eb39fc18412db7e6bde84b3b3fcea644fdc`. **Uma desserialização em RAM**, sem salvar HLB, dumps, assets, descompilação ou código proprietário.
- Parsing 7,625 s; índice de referências 3,032 s, 3.700.891 posições indexadas e zero erros de resolução no índice. 37.529 funções, 477 nativas, 25.210 tipos são contagens do módulo, **não corpos investigados integralmente**.
- Investigação por metadados e janelas: **66 funções com janelas inspecionadas, 5.131 posições únicas nas janelas**, mais buscas pontuais de metadados/escritores/chamadas. Inventário completo na seção 11; 47 corpos integralmente cobertos e 19 parcialmente cobertos. Nenhum corpo da lista de evidências anteriores protegidas foi reaberto; os elos antigos foram reutilizados documentalmente. A soma das janelas não inclui cada resultado de metadados esparso e não é porcentagem de cobertura.
- Leitor aberto por **572,391 s**, aproximadamente 17:59–18:08 BRT; encerrado com **exit 0**, stderr vazio e hash idêntico. Preparação iniciada às 17:57:58 BRT. Não se consumiu o teto de quatro horas.
- Cota compartilhada observada: 0% no início, 27%, 49% e 58% durante os checkpoints; reserva mantida para relatório/publicação. Cota não equivale a minutos de análise. Um leitor do alvo; revisão auxiliar exclusivamente documental para conferir os cinco gates e evitar confusão entre ordem física e apresentação.
- O processo Python aplicou restrições de auditoria contra escrita, rede e execução de subprocessos; isso não é alegação de sandbox do sistema operacional. Foi executado somente o leitor, nunca o jogo/VM/DLLs do alvo. REA/Ghidra não foram necessários; nenhuma nova investigação DirectX.
- Nenhuma limpeza local, mudança de configuração, automação, alteração de gameplay/assets ou ação nos PRs #6/#7. Temporários protegidos e arquivos únicos preservados.

## 3. Entrada horizontal e física

### E01 — intenção, bloqueios e direção

Em `en.Hero.preUpdate f@2135:0–100`, o ramo ativo passa por awake e inconsciência, zera **frameWalkSpd** em 8–9 e só processa movimento após guardas de controles, affects, moveBlocked e moveControlled. A resolução já conhecida de controlsLocked é reaproveitada da19. `Entity.moveBlocked f@825:0–61` testa listas de affects; não atribuímos nomes de stun/congelamento aos índices sem prova.

`Hero.moveControlled f@2071:0–6` consulta um cooldown do herói; Beheaded sobrescreve em `18877:0–10`, incorporando a base e outro cooldown. São guardas de movimento, não constatação de um estado efetivamente ativo.

O consumidor obtém ControllerAccess e opções de inversão, usa as ações numéricas **11/13**, bindings, teclas ou eixo analógico/dead zone. As guardas incluem manualLock, bloqueio do controlador pai, exclusividade e suspensão temporal. As janelas 315–365 e 410–440 mostram o resultado do eixo e o ramo negativo; 575–610 e 940–990 mostram direção negativa e intensidade absoluta. As janelas 1042–1065, 1590–1611 e 1970–2010 mostram a via oposta e a escrita de direção positiva/intensidade.

Mudança de direção pode chamar onDirChange antes da escrita de dir e zerar accelFactor sob condição sobre direção/velocidade anteriores. Isso é **intenção e orientação**, não deslocamento instantâneo. O dispositivo, produtor de eventos do sistema operacional e todos os bindings equivalentes não foram reabertos.

### E02 — manter impulso e ordem local

Em `Hero.fixedUpdate f@2153:3590–3690`, a chamada **Entity.fixedUpdate f@950 ocorre em 3620**, antes do ramo de reforço horizontal. Depois, frameWalkSpd positivo, listas de affects e cooldown condicionam a atualização de accelFactor, walkCycle e velocidade. O componente usa runSpd, accelFactor, dir e frameWalkSpd, com modificadores; a soma chega à escrita de dx em `3810–3890`, especialmente 3869–3870.

Não se publica uma fórmula total: o trecho intermediário contém modificadores por estado/props e não foi integralmente aberto. Não afirmar que o novo reforço já causou deslocamento na integração que ocorreu **antes**. Sua utilização depende da próxima chamada pertinente e de outras escritas.

A via chama isPlayingAttackAnim e, sob resultado verdadeiro, stopWithStateAnims em 3673 e trecho adjacente. É interrupção/retorno **visual**; não prova cancelamento lógico do ataque, como estabelecido pela20.

### E03 — deslocamento, desaceleração e parada

`Entity.fixedUpdate 950:254` chama `updatePositionXY 949`. As janelas `949:0–62,310–340` mostram combinação de dx/bdx, direção e integração horizontal por passos limitados, escrevendo xr em336. Colisões, posição celular e envoltórios condicionam o trajeto; não foi reconstituído todo o solucionador.

Em `949:1730–1747`, dx recebe atrito temporário ou padrão, e pequenas magnitudes podem ser zeradas; bdx tem tratamento separado. Como preUpdate zera a intenção a cada atualização, ausência de comando não reforça dx nessa via, enquanto a velocidade existente pode persistir e decair. **Soltar o comando não equivale a zerar imediatamente posição ou velocidade.** Colisões e outros estados também podem interromper o deslocamento.

## 4. Skills, salto, ar e aterrissagem

### E04 — receptor, configuração e prioridade local

`HeroMainSkillsManager.__constructor__ 4796:0–35` percorre infos.skills, chama a fábrica4794 e adiciona instâncias à lista. A fábrica reconhece os identificadores JumpBeheaded e DodgeRoll e escolhe seus construtores em `4794:47–55,83–91,138–152`. Isso comprova a possibilidade configurada, **não os valores/ordem da tabela em uma partida**; esses dados não foram extraídos.

`2135:2872–2880` chama os gerenciadores de armas, main skills e active skills nessa ordem local. `4706:0–38` faz preUpdate das skills, depois consulta input e prepare; encerra a busca quando uma preparação é aceita. A posição na lista importa, mas a prioridade absoluta salto versus esquiva não foi inferida.

`4746:0–28` condiciona habilitação a itens exigidos/proibidos; os helpers/tabelas de dados são fronteira. `4768:0–11` exige ausência de cooldown e de estado ativo. `4757:0–23` revalida canUse, trata outra main skill ativa por tryInterruptBy e só então chama start. `4722:0–21` procura a primeira ativa; `4758:0–8` consulta canBeInterruptedBy, cancela a antiga e avisa a nova se permitido.

Metadados de vtable: DodgeRoll tipo21414 e JumpBeheaded tipo21416 herdam canBeInterruptedBy do4770, cujo corpo retorna verdadeiro. Isso permite a substituição **nesse mecanismo e depois das guardas**, não uma regra universal de cancelamento de qualquer ação.

### E05 — pedido e aceitação do salto

`Jump.isUsingInputs 10527:0–47,150–171,280–333` consome ação0 após habilitação e locks. A chamada padIsPressed2445 reutiliza o caminho de input conhecido da19. Há alternativa de holdToJump, blackboard e collisionMode; evento de input sozinho não é salto aceito.

`Jump.canUse 10526:0–179` acrescenta à base: moveBlocked, cooldown específico e tratamento de controlsLocked com tentativa de cancelar charge. Reutilizamos a ressalva da20: retorno verdadeiro de tryToCancelCharge pode representar encaminhamento, não confirmação de interrupção final.

O predicado de apoio considera mapa/colisão inferior, altura local em relação a getGroundYr e dy nulo, com alternativa de inclinação e pequena velocidade vertical. Fora desse apoio há permissões por cooldown734003200 ou dois valores de collisionMode. **Não chamamos esse cooldown de coyote time** e não inferimos seu prazo.

`Jump.onStart 10528:0–99` distingue ramo relacionado ao topo de escada, normalJump e cancelamento por affect. O slot40 do receptor JumpBeheaded resolve para35049. `Jump.normalJump 10529:0–95` publica jumpSignal e modifica estado de hold; o sinal não é a escrita física.

Em `JumpBeheaded.normalJump 35049:28–171`, o ramo remove velocidade adicional vertical negativa, atribui **dy a partir de potência configurada com sinal negativo** em44–53 e depois aplica modificadores por estado, item/plataforma. A rotina completa tem2.002 posições; outros ramos posteriores não foram proclamados cobertos. Não se inferem altura, segundos, unidade de velocidade ou número de saltos em runtime.

### E06 — estado aéreo e integração vertical

`949:1930–1960,2035–2108` contém guardas de affects/hasGravity e um ramo que soma gravidade modificada a dy. Isso não demonstra gravidade universal. `949:2225–2270` relaciona dy/bdy, sentido vertical e fallStartY; `2428–2456` integra yr em passos e consulta getGroundYr. Não equiparamos o nome de uma variável a unidade física medida.

O grounded usado nos predicados é uma condição geométrica/velocidade; sua negação caracteriza o candidato aéreo. Não é necessário inventar uma enum central contendo todos os estados. Há condições distribuídas entre colisão, skills, cooldowns e apresentação.

### E07 — contato, pouso e retorno

No caminho `949:2457–2461,3170–3250`, a seleção por CollisionMode e os testes de mapa, inclinação, velocidade e ignoreGround condicionam o contato. Se alcançado o bloco3234–3247, ele limpa ignoreGround, ajusta yr à altura consultada, chama onTouchGround e depois onLand com getCurFallHeight.

A enum CollisionMode tipo320 declara Normal, All, None, Ladder, Pully, WallGrab, IgnoreOneWay e IgnoreWalls. Isso ajuda a interpretar o switch, mas **não resolve automaticamente a identidade dos globals1405/1406/4043** usados em outras comparações. O solucionador inteiro de slopes, passagens e plataformas não foi aberto.

Para Beheaded, slots91/85 resolvem respectivamente a `Hero.onTouchGround2049` e `Hero.onLand2050`. `2049:0–6` chama a base917 e publica touchGroundSignal; `917:33–35` zera bdy/dy, com tratamento horizontal condicionado antes disso. `2050:58–140` pode limpar a animação somente para dois grupos específicos e fora do affect23, depois publica landSignal com o argumento recebido. Não há prova de uma animação de aterrissagem obrigatória/universal.

Assim, o contato físico precede os sinais nesse caminho. A condição de contato não é deduzida da chegada a um frame visual. Os ramos de landStun, dano de queda e todos os receptores dos sinais estão fora do recorte.

## 5. Contraste: DodgeRoll

### E08 — comando, guardas e combate

`Dodge.preUpdate21545:0–8` lê holdToDodge antes da atualização base. `21547:0–48,150–175,190–207,300–320` usa ação1 por held ou pressed conforme opção; uma chave pendente de cooldown também pode manter a solicitação. Não se atribui duração real a esse buffer.

`Dodge.canUse21548:0–16` exige a base, ausência de moveBlocked e collisionMode diferente de global4043. `prepare21546:0–122` trata controles bloqueados e tentativa de cancelar charge, podendo registrar pedido pendente e retornar falso, ou delegar à preparação base. A preparação base aplica novamente as guardas e a concorrência E04. Spam de input não é permissão incondicional para reativar.

Em `Dodge.onStart21549:38–52`, há affect3 por duração configurada, pedido de cancelWeaponsAnticipation4828 e interruptHeroSkills2118. Este último, `2118:0–12`, verifica vida/destruição e encaminha aos gerenciadores de armas e active skills. A semântica de4828 e os limites de cancelamento são reaproveitados da20. **Chamadas de interrupção não certificam que todo ataque foi interrompido**, e affect3 não basta para afirmar uma política completa de invulnerabilidade.

### E09 — atividade e velocidade própria

`start4760` registra duração/estado ativo na skill e no herói, então chama o onStart virtual; `isActive4769` consulta a presença da chave ativa. `4748` atualiza o cooldown da skill a partir de Game.ME.tmod e modificador de estado; escolhe atividade/inatividade, e hold sem input pode cancelar.

`4707:0–17 → 4751:0–8` atualiza apenas skill habilitada, escolhendo activeFixedUpdate/passiveFixedUpdate. O índice localizou a chamada ao gerenciador em `2153:5986`; esse índice não é nova prova do scheduler global. No DodgeRoll, slot5 resolve35009, que possui guardas como stopDodgeOnCliff e pode chegar à chamada `35009:390 → applyDodgeMovement35017`.

Em `35017:0–195,300–330,430–483`, ignoreGround pode impedir a escrita. O predicado de apoio seleciona componentes distintos para solo/ar. Eles usam direção e velocidade configurada, com fatores/modificadores, e a soma escreve dx em482. Isso é movimento próprio da esquiva, além do fluxo de corrida. Não copiamos seus coeficientes para NARULEM nem afirmamos equivalência de distância física e speed visual.

### E10 — término, cancelamento e retorno condicionado

A construção4795 registra o callback virtual de cooldown;1911/1896 o guardam. `1897:0–56` decrementa frames pelo argumento recebido, remove instâncias vencidas e chama onComplete com nome/índice derivados da tabela de metadados. `4773:0–22` encaminha o nome ativo para end e o nome cooldown para prontidão. A associação completa da tabela RTTI com cada chave numérica não foi reextraída: o término por esse nome é um caminho **condicional**, sem tempo real afirmado.

`end4761:0–91` remove marcas de atividade, arma cooldown e chama onEnd. `DodgeRoll.onEnd35013` pode pedir extendDodgeRoll sob condições, ou chegar a `35018:0–58`: consulta obstáculo adiante e reduz dx ou o zera. Portanto, expiração não implica parada imediata em todos os ramos.

`cancel4759:0–42,70–94` só age quando ativo, remove marcas ativas e encaminha onCancel. `35014:0–64 → 21550:0–46` tem guarda de affect3; sob ela limpa o affect e chama stopWithStateAnims1196. O override também reduz dx sob sua condição. **O retorno visual ao estado não é garantido por qualquer tentativa de cancelamento.** O callback pode recolocar uma animação de estado adequada ao corpo atual; não se provou um clip idle fixo.

## 6. Ponte até grupo, quadro, velocidade e direção

### E11 — estados visuais com prioridade

`Beheaded.initAnims18872:20–220` cria/obtém sprite e AnimManager e registra predicados. `registerStateAnim1204:0–29` define padrões de speed/loop, cria registro1212, ordena e solicita avaliação. O comparador33730 usa comparação de prioridade em ordem decrescente.

Os dois predicados integralmente examinados:
- `23247:0–158`: guardas de cooldown/modos, **negação do apoio**, dy não negativo e ausência de outra chave temporal. Registro com **global4859 / prioridade11** em18872. Interpretado como candidato de descida/vertical não negativa, não como literal de asset confirmado.
- `23248:0–143`: guardas semelhantes e negação do apoio, sem a restrição final de dy da anterior. Registro **global4860 / prioridade10**. Candidato aéreo mais geral; não afirmar que sempre vence na subida, pois existem candidatos de maior prioridade.

`23254`, capturado para grupos de runAnims, verifica igualdade com getRunAnimId, limiar de dx/estado, apoio ou cooldown e ramos de input/cinematic. **Somente179 de1.022 posições foram abertas**. Não reconstruímos a política inteira de corrida, nem o literal retornado por18871. O gate4 é sustentado pelos predicados aéreos completos e pela esquiva explícita, não por extrapolação desse trecho.

### E12 — prioridade visual e pedido concreto

`applyStateAnims1209:0–178` percorre os candidatos, testa callbacks e usa o primeiro aplicável. A guarda inicial preserva, quando o gerenciador está vivo e há pilha, uma instância superior que **não é de estado**. Isso permite que um golpe/esquiva explícita prevaleça visualmente; não demonstra prioridade lógica de gameplay.

Dependendo do estado corrente, a rotina mantém o grupo, retoma instância pausada ou pede play1182, loop/pauseOnLastFrame, speed e marca isStateAnim. Um callback de término também pode ser instalado. O índice encontra seus chamadores em1196,1204 e1210:10; o avanço temporal1210 é evidência reaproveitada05–14.

Da19/14, sem reabrir esses corpos: play1182 cria/seleciona grupo e instância, pode atravessar transição antes do grupo final; callback/contrato chegam, sob receptor e dados válidos, a **HSprite.set1915 → setFrame1916**, com frame lógico/frameData. A ligação local via get_anim1913/construtor1216 pressupõe cache/receptor não substituídos. Grupo solicitado, instância, pedido de quadro e pixels são fatos diferentes.

### E13 — esquiva explícita e speed

`DodgeRoll.onStart35012:1193–1212,1250–1300` mostra uma guarda derivada de affect61: no caminho sem esse impedimento,1283 pede **play com global6292**. A via seguinte calcula speed a partir de propriedades do herói, combo/modificadores e gerenciador de active skills; `1420–1469` escreve a velocidade da instância quando o gerenciador/pilha permitem.

Outro ramo de activeFixedUpdate pede grupo4865 e speed em `35009:360–389`. Suas guardas anteriores não foram integralmente abertas; não tratamos essa variante como reprodução obrigatória. Os IDs de globals são localizadores de evidência, não arquivos de animação exportados ou nomes de clips confirmados.

### E14 — orientação do sprite

`Entity.spriteUpdate905:58–72` marca alteração de transformação e atribui scaleX a partir de sprScaleX e dir; scaleY usa a escala vertical própria. É a ponte concreta entre orientação lógica e sinal de escala horizontal, sob chegada a esse método. Se sprScaleX não tiver o valor esperado, dir sozinho não garante uma imagem específica. Override/scheduler, câmera e pixels não foram observados.

## 7. Diagramas e ordem causal

Os diagramas representam ligações condicionais estáticas, não uma captura de execução nem pseudocódigo do alvo.

```mermaid
flowchart TD
  I["Controller: eixo, ações, locks"] --> P["2135: intenção e direção"]
  P --> F["2153: atualização física base primeiro"]
  F --> X["950 → 949: posição, atrito, gravidade, colisão"]
  F --> A["Depois: reforço de dx por intenção"]
  A -. "outra utilização física; scheduler não medido" .-> X
  I --> M["4706: skills configuradas, input e prepare"]
  M --> G["4757: guardas e concorrência local"]
  G --> J["JumpBeheaded: potência → dy"]
  J -. "quando integrado" .-> X
  X --> C["contato condicionado: ajustar yr"]
  C --> T["2049 → 917: zerar dy/bdy; sinal"]
  C --> L["2050: onLand e landSignal"]
  G --> D["DodgeRoll ativo"]
  D --> V["35017: componente próprio → dx"]
  V -. "quando integrado" .-> X
  D --> Q["término/cancelamento/possível extensão"]
```

```mermaid
flowchart LR
  B["estado físico e cooldowns"] --> S["predicados de ar/descida"]
  S --> R["1209: prioridade e guarda da pilha"]
  D["DodgeRoll.onStart"] --> P["1182: pedido de grupo / instância"]
  D --> SP["speed visual sob guardas"]
  R --> P
  P -. "evidência19/14, receptor e dados válidos" .-> H["HSprite.set → setFrame"]
  DIR["dir e sprScaleX"] --> FL["905: scaleX"]
  H -. "sem execução observada" .-> PIX["pixels DESCONHECIDOS"]
  FL -. "sem execução observada" .-> PIX
  L["pouso/cancelamento condicionado"] --> STOP["1196: retorno aos estados"]
  STOP --> R
```

## 8. Matriz comparativa e princípios originais

| Situação | Decisão física/lógica localizada | Apresentação localizada | Fronteira / princípio original |
|---|---|---|---|
| Iniciar/manter corrida | Intenção reiniciada, guardas, direção e reforço de dx | runAnims tem predicado configurado; dir alimenta scaleX | Não confundir input, velocidade e deslocamento; não copiar limiares. |
| Soltar/inverter | Sem reforço no ramo; atrito e direção/accelFactor condicionais | Mudança de orientação e candidatos de estado | Não cortar o corpo visualmente por simples key-up; validar apoio e desaceleração próprios. |
| Salto aceito | Skill preparada e dy por potência; modifiers | Sinal de salto separado; candidato aéreo por geometria/velocidade | Um sinal não prova impulso aceito. Visual consome confirmação/estado adequado. |
| Ar/descida | Não apoio; dy/bdy integrados sob regras de colisão | Candidato descendente mais prioritário que candidato aéreo geral | Separar subida, ápice e queda em especificação própria; sem copiar grupos. |
| Aterrissagem | Contato ajusta yr, zera dy/bdy, onLand | Sinais e limpeza de grupos específicos | Contato físico e pose de absorção devem concordar; nenhum frame concede grounded. |
| Esquiva | Guardas, concorrência, atividade/cooldown, velocidade própria | play explícito e speed; pilha pode prevalecer sobre estados | Pedido, aceitação e reprodução são observáveis separados. |
| Fim/cancelamento | Pode estender, reduzir/parar ou remover atividade | Retorno a estados é condicionado | Não assumir idle universal ou cooldown como relógio de pixels. |

Aplicação **PROPOSTA**, sem código/contrato novo: o servidor/Sol decide aceitação, apoio, velocidade, cooldown, prioridade e correção. A apresentação/Codex usa estados/eventos aprovados para antecipação, impulso, voo, contato e recuperação, mantendo ombros/axilas/apoio coerentes e uma silhueta humana. Nada aqui autoriza copiar curvas, poses, coeficientes, tabelas ou clips de Dead Cells.

## 9. QA original proposto — não executado

Usar futuramente apenas fixtures e assets originais do NARULEM. Dados e nomes de eventos abaixo são conceitos de observação, **não schema aprovado**.

| Caso | Procedimento proposto | Oráculo e responsabilidade |
|---|---|---|
| 1× / 0,5× | Reproduzir o mesmo registro autoritativo em duas velocidades de prévia; comparar instantes equivalentes do tempo de apresentação | Codex: mesma identidade de estado/clip/quadro no mesmo tempo acumulado, respeitando a política aprovada. Reduzir velocidade visual não muda regras servidor. |
| Delta irregular | Comparar sequência regular com deltas irregulares de igual soma, incluindo um salto maior | Codex: progresso conforme relógio Lab/contrato; não exigir que todo frame seja exibido. Sol valida limites de integração se houver teste físico autorizado separado. |
| Começo e parada | Iniciar em repouso, manter comando, soltar; observar intenção, velocidade e apoio separadamente | Sol: aceleração/frenagem conforme regra original. Codex: nenhuma corrida congelada após stop confirmado, nem alegar parada física no key-up. |
| Inversão | Trocar direção durante movimento, voo e ação prioritária | Sol define aceitação/facing; Codex verifica transformação, braço/arma e continuidade sem deslocamento fictício. |
| Salto rejeitado/aceito | Mesmo input com guardas alternadas; depois salto autorizado e voo | Sol: impulso só quando aceito. Codex: não iniciar um takeoff definitivo por mera tentativa rejeitada. |
| Ápice e queda | Registrar subida, vizinhança de velocidade vertical zero e queda, inclusive deltas irregulares | Codex: transições estáveis sem alternância espúria; limiares são decisão original posterior, não valores extraídos. |
| Pouso e novo salto | Contato e input de salto próximos; repetir em dois ticks adjacentes | Sol especifica ordem/aceitação. Codex não impõe pose de pouso que esconda salto aceito; evita evento de contato duplicado. |
| Spam de esquiva | Pressionar repetidamente, manter botão, repetir durante cooldown e durante outra ação | Sol: uma aceitação por transação válida, rejeições rastreáveis. Codex: pedido rejeitado não reinicia arbitrariamente a instância. |
| Esquiva no ar/solo | Mesmo comando com apoio diferente e borda/obstáculo | Sol define deslocamento e guardas próprios. Codex escolhe variante apenas com contrato; nenhuma autoridade física pelo sprite. |
| Esquiva × golpe/salto | Tentar interrupção em estados permitidos e proibidos; distinguir pedido e confirmação | Sol: resultado inequívoco. Codex: preservar ou transicionar conforme resultado, sem tratar feedback como cancelamento. |
| Cancelar ou terminar | Comparar cancelamento aceito, término normal e extensão autorizada | Sol confirma lifecycle. Codex retorna ao estado atual (ar/solo/etc.), não a idle fixo; nenhuma animação anterior residual. |
| Pausa/frame stepping | Pausar apenas prévia e avançar quadros | Codex: relógio/pose consistente; não conceder impulso, hit, cooldown ou landing pelo stepping. |
| Contato e peso corporal | Revisar frente/3/4/lado/costas, 1× e frame stepping com assets próprios | Codex: pé apoiado, COG e absorção legíveis, braços conectados, sem auto-interseção escondida por pixelização/VFX. Aprovação estética continua do usuário. |

**BLOCKER SOL para uma futura implementação**, não impedimento desta entrega de pesquisa: qualquer necessidade de novos contratos de aceitação, prioridade, grounded, cancelamento ou orientação deve ser especificada/aprovada pelo Sol. Não duplicar a lógica no cliente nem editar shared/servidor para “completar” o visual.

## 10. Limitações e ponto de retomada

**Confirmado:** operações locais, tipos, vtables indicadas, guardas efetivamente abertas, escritas e pedidos enumerados. **Condicional:** configuração das skills, ramo de colisão atingido, conservação do receptor/sprite, disponibilidade de dados de animação e callback correto. **Hipótese não adotada:** nomes coloquiais para cooldowns/affects, equivalência de speed visual e velocidade física, prioridade global determinada somente por nome. **Desconhecido:** execução, duração/unidades reais, pixels, dados concretos, sensação de controle e política integral de todos os estados.

Uma extensão específica, se futuramente autorizada, pode partir de: (a) ramos não abertos de23254/getRunAnimId18871 para política completa de corrida; (b) dispatch/identidade dos sinais e ordem global do loop; (c) trecho geométrico completo de949 para slopes/plataformas; (d) tabela RTTI de cooldowns, extensões35019 e guardas restantes de35009/35013. Esses itens **não foram necessários para afirmar os cinco gates delimitados**, mas impedem extrapolação ao jogo completo. Não são autorização para nova pesquisa.

## 11. Inventário reproduzível

Índices de instrução HLB começam em zero e os intervalos são inclusivos. A tabela contém localizadores e cobertura, não dumps/código. Filtrar metadados por tipo/assinatura, resolver herança/vtables e verificar as janelas no mesmo SHA permite auditar as conclusões. Uma função com janela parcial não foi examinada integralmente.

| f@ | Identidade nominal | Posições em janelas / total do corpo | Intervalos inspecionados |
|---|---|---:|---|
| 825 | Entity.moveBlocked | 62/62 | 0–61 |
| 905 | Entity.spriteUpdate | 57/781 | 0–18; 45–82 |
| 917 | Entity.onTouchGround | 37/37 | 0–36 |
| 949 | Entity.updatePositionXY | 587/3828 | 0–62; 310–340; 1710–1785; 1930–1960; 2035–2108; 2110–2145; 2225–2270; 2428–2485; 2507–2530; 2995–3020; 3060–3100; 3170–3250 |
| 950 | Entity.fixedUpdate | 21/3237 | 240–260 |
| 1204 | libs.heaps.slib.AnimManager.registerStateAnim | 30/30 | 0–29 |
| 1209 | libs.heaps.slib.AnimManager.applyStateAnims | 179/179 | 0–178 |
| 1212 | libs.heaps.slib._AnimManager.$StateAnim.__constructor__ | 10/10 | 0–9 |
| 1896 | tool.Cooldown.init | 46/50 | 0–20; 25–49 |
| 1897 | tool.Cooldown.update | 57/57 | 0–56 |
| 1911 | tool.$Cooldown.__constructor__ | 16/16 | 0–15 |
| 2049 | en.Hero.onTouchGround | 7/7 | 0–6 |
| 2050 | en.Hero.onLand | 144/366 | 0–55; 58–145 |
| 2071 | en.Hero.moveControlled | 7/7 | 0–6 |
| 2118 | en.Hero.interruptHeroSkills | 13/13 | 0–12 |
| 2135 | en.Hero.preUpdate | 373/13251 | 0–100; 315–365; 410–440; 575–610; 940–990; 1042–1065; 1590–1611; 1970–2010; 2868–2883 |
| 2153 | en.Hero.fixedUpdate | 182/13788 | 3590–3690; 3810–3890 |
| 4705 | tool.hero.HeroMainSkillsManager.init | 19/19 | 0–18 |
| 4706 | tool.hero.HeroMainSkillsManager.preUpdate | 39/39 | 0–38 |
| 4707 | tool.hero.HeroMainSkillsManager.fixedUpdate | 18/18 | 0–17 |
| 4722 | tool.hero.HeroMainSkillsManager.tryInterruptBy | 22/22 | 0–21 |
| 4746 | tool.HeroMainSkill.isEnabled | 29/29 | 0–28 |
| 4748 | tool.HeroMainSkill.preUpdate | 50/50 | 0–49 |
| 4750 | tool.HeroMainSkill.passivePreUpdate | 1/1 | 0 |
| 4751 | tool.HeroMainSkill.fixedUpdate | 9/9 | 0–8 |
| 4757 | tool.HeroMainSkill.prepare | 24/24 | 0–23 |
| 4758 | tool.HeroMainSkill.tryInterruptBy | 9/9 | 0–8 |
| 4759 | tool.HeroMainSkill.cancel | 68/95 | 0–42; 70–94 |
| 4760 | tool.HeroMainSkill.start | 110/110 | 0–109 |
| 4761 | tool.HeroMainSkill.end | 92/92 | 0–91 |
| 4768 | tool.HeroMainSkill.canUse | 12/12 | 0–11 |
| 4769 | tool.HeroMainSkill.isActive | 7/7 | 0–6 |
| 4770 | tool.HeroMainSkill.canBeInterruptedBy | 2/2 | 0–1 |
| 4773 | tool.HeroMainSkill.onCooldownEnd | 23/23 | 0–22 |
| 4794 | tool.$HeroMainSkill.create | 122/162 | 0–68; 83–93; 120–161 |
| 4795 | tool.$HeroMainSkill.__constructor__ | 24/24 | 0–23 |
| 4796 | tool.hero.$HeroMainSkillsManager.__constructor__ | 36/36 | 0–35 |
| 10526 | tool.mainSkills.Jump.canUse | 180/180 | 0–179 |
| 10527 | tool.mainSkills.Jump.isUsingInputs | 124/334 | 0–47; 150–171; 280–333 |
| 10528 | tool.mainSkills.Jump.onStart | 100/100 | 0–99 |
| 10529 | tool.mainSkills.Jump.normalJump | 96/96 | 0–95 |
| 18872 | en.hero.Beheaded.initAnims | 201/1182 | 20–220 |
| 18877 | en.hero.Beheaded.moveControlled | 11/11 | 0–10 |
| 21545 | tool.mainSkills.Dodge.preUpdate | 9/9 | 0–8 |
| 21546 | tool.mainSkills.Dodge.prepare | 123/123 | 0–122 |
| 21547 | tool.mainSkills.Dodge.isUsingInputs | 114/321 | 0–48; 150–175; 190–207; 300–320 |
| 21548 | tool.mainSkills.Dodge.canUse | 17/17 | 0–16 |
| 21549 | tool.mainSkills.Dodge.onStart | 31/906 | 35–65 |
| 21550 | tool.mainSkills.Dodge.onCancel | 47/47 | 0–46 |
| 23247 | f@23247 | 159/159 | 0–158 |
| 23248 | f@23248 | 144/144 | 0–143 |
| 23249 | f@23249 | 17/17 | 0–16 |
| 23250 | f@23250 | 8/8 | 0–7 |
| 23254 | f@23254 | 179/1022 | 0–80; 185–240; 980–1021 |
| 23255 | f@23255 | 20/20 | 0–19 |
| 23256 | f@23256 | 8/8 | 0–7 |
| 23257 | f@23257 | 11/11 | 0–10 |
| 23258 | f@23258 | 12/12 | 0–11 |
| 33730 | f@33730 | 9/9 | 0–8 |
| 35009 | tool.mainSkills.DodgeRoll.activeFixedUpdate | 58/392 | 0–25; 360–391 |
| 35012 | tool.mainSkills.DodgeRoll.onStart | 238/1470 | 0–90; 1170–1215; 1250–1300; 1420–1469 |
| 35013 | tool.mainSkills.DodgeRoll.onEnd | 96/364 | 0–20; 90–108; 235–256; 330–363 |
| 35014 | tool.mainSkills.DodgeRoll.onCancel | 65/65 | 0–64 |
| 35017 | tool.mainSkills.DodgeRoll.applyDodgeMovement | 281/484 | 0–195; 300–330; 430–483 |
| 35018 | tool.mainSkills.DodgeRoll.applyEndDodgeMovement | 59/59 | 0–58 |
| 35049 | tool.mainSkills.JumpBeheaded.normalJump | 170/2002 | 0–25; 28–171 |

Reutilização documental: [HashLink19 — input e grupo/quadro](DEAD_CELLS_HASHLINK19_ATTACK_INPUT_REPORT.md), [HashLink20 — cancelamento lógico/visual e fases](DEAD_CELLS_HASHLINK20_COMBAT_PHASES_REPORT.md), [HashLink14 — binding HSprite e pedido de frame](DEAD_CELLS_HASHLINK14_FALLBACK_FRAME_REPORT.md), pesquisas05–13 para origem temporal já registrada. Consultas de metadados incluíram candidatos não abertos; elas não equivalem a leitura integral de seus corpos.

## 12. Entrega e encerramento

A entrega contém exclusivamente seis documentos: este relatório, PROJECT_STATE, roteiro, placar/plano, prompt integral arquivado e lane Codex IDLE. Os diagramas, evidências e QA ficam neste relatório para respeitar a lista fechada. Publicação por commit e atualização de main com comparação do pai esperado; conteúdo e SHA dos seis blobs conferidos no remoto antes de anunciar a entrega.

Nenhum teste/browser do NARULEM foi executado nesta missão documental. Sem assets ou código de terceiros publicados, sem alteração de jogo, saves, Blender, outras lanes ou temporários protegidos. **Lane Codex IDLE. HashLink22 não iniciada e nenhuma automação criada.**
