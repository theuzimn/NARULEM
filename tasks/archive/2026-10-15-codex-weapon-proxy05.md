# Conclusão — Weapon Proxy 05 (15/10/2026)

**Produção e validação concluídas; POLISH, aprovação estética pendente.** Prancha PNG válida conferida visualmente antes da autoria; SVG corrompido removido e desbloqueio enviado em `b3e9739`. Escopo técnico preservado. Três ataques do espadão com carga, aceleração tardia, pelve antecipada e absorção do tronco. Sem alterações em outras famílias ou gameplay.

Fonte editável: `art/weapons/proxy01/greatsword.blend`, SHA256 `f813b12135a757a2e9786fe6a171c7cccde8833961f2ac2fad29960c02f9ef96`. Prévia pixelada04/05 em `client/public/art-review/weapon-proxy05/index.html`: 228 quadros, 1×/0,5×, pausa/stepping/pranchas/curvas. Fonte reaberta: 1.797 amostras, mais 66 nas passagens próximas, sem colisões reprovadas. Amplitude preservada em 401 fases equivalentes; guarda/defesa e outras oito armas preservadas. Browser offline/HTTP e 390 px passaram; pranchas/capturas/diagnóstico 3D inspecionados.

Detalhes, limites e reprodução: `docs/WEAPON_PROXY_05_REVIEW.md`. Amostragem não é prova matemática contínua, e testes não aprovam estética. Parar no piloto e aguardar feedback; nenhuma propagação ou passe de VFX. A tentativa de limpeza dos temporários05 foi bloqueada; registro no fechamento abaixo. Pendências antigas não foram repetidas.

---

## Missão executada (conteúdo preservado)

# Codex — tarefa atual

Status: **COMPLETE — entrega técnica; aprovação estética pendente**
Owner: **CODEX**
Lane: **VISUAL / WEAPON ANIMATION POLISH**

# Missão: Weapon Proxy 05 — peso, inércia e articulação corporal do espadão

## Contexto

O Weapon Proxy 04 resolveu o problema estrutural principal: três ataques distintos, trajetória contornando o corpo, volumes de clearance/self-collision e ausência de interpenetrações reprovadas na validação técnica.

O usuário aprovou essa fundação como suficientemente boa para continuar, mas identificou dois problemas estéticos importantes:

1. **o espadão ainda parece leve demais, como um pedaço de isopor/leque grande**: a arma parece oferecer quase só resistência do ar, sem massa/inércia real;
2. **o corpo ainda parece articulado de menos**, especialmente no tronco. O movimento da arma precisa produzir consequência visível em pelve, coluna, peito, ombros e cabeça, com overlap/defasagem controlados.

A referência conceitual dada pelo usuário é o comportamento de uma régua/tira metálica flexível: um impulso em uma ponta provoca balanço e resposta no restante. No Narulem isso deve ser MUITO mais contido, humanoide e pesado — não um corpo cartunesco de borracha.

O usuário também forneceu sete vídeos privados em slow motion/compilações de baseball, golfe e tênis. A análise/timestamps e conclusões estão em `docs/MOTION_REFERENCE_STUDY_2026_10_15.md`. Os vídeos/frames não estão no repositório e não devem ser copiados para ele.

Esta missão continua SOMENTE no espadão. Não propagar para outras famílias e não adicionar o pacote final de VFX ainda. Primeiro provar que o movimento cru, graybox/pixel, já comunica massa e articulação.

## Leia primeiro

1. `AGENTS.md`
2. `docs/AI_CONTEXT.md`
3. `docs/PROJECT_STATE.md`
4. `docs/ART_PIPELINE.md`
5. `docs/CHARACTER_ARTICULATION_DIRECTION.md`
6. `docs/MOTION_REFERENCE_STUDY_2026_10_15.md`
7. `docs/references/weapon_proxy05_motion_board.png`
8. `docs/WEAPON_PROXY_04_REVIEW.md`
9. este arquivo

Não fazer varredura ampla do repositório.

## Referência visual obrigatória

Antes de editar qualquer animação, **abra e inspecione visualmente**:

`docs/references/weapon_proxy05_motion_board.png`

Não basta ler o arquivo como texto/base64. Renderize/abra a imagem para revisão visual.

Essa prancha é uma referência de movimento para o Proxy 05. Ela mostra, de forma estilizada, uma biblioteca maior de poses e transições para espadão, incluindo:

- neutral stance;
- guarded stance;
- low/loaded stance;
- step-in/wind-up;
- horizontal slash;
- rising slash;
- diagonal high-to-low slash;
- overhead slash;
- descending strike;
- heavy lunge/thrust;
- advancing step slash;
- spinning/rotational variant;
- parry/deflect;
- guarded recovery;
- follow-through;
- reset to neutral.

A imagem **não é spritesheet final, não é autorização para copiar literalmente cada pose e não substitui os vídeos reais**. Use-a para compreender:

- variedade de silhuetas;
- amplitude das pernas e do tronco;
- direção dos arcos;
- posição relativa do espadão em cada fase;
- transferência de peso;
- preparação, ação, follow-through e recuperação;
- como um espadão deve ser segurado com as duas mãos de forma legível.

A prancha foi gerada como referência conceitual e pode conter pequenas imperfeições visuais. **Não reproduzir defeitos da imagem.** O rig 3D, clearance, anatomia e biomecânica validada têm prioridade.

O usuário quer conseguir olhar a nova animação e reconhecer claramente a influência combinada do estudo de baseball/golfe/tênis e da prancha visual, mas o resultado final deve permanecer original do Narulem.

## Objetivo

Fazer o espadão parecer realmente pesado e fazer o personagem reagir a esse peso com uma cadeia corporal mais rica.

Preservar tudo que já foi conquistado no Proxy 04:

- trajetórias distintas de `attack_01/02/03`;
- clearance/self-collision;
- mãos viajando no espaço;
- braços com extensão real;
- arma contornando o corpo;
- três ataques visualmente diferentes;
- stance baixa/lateral;
- nenhuma alteração de gameplay.

## Grounding obrigatório no estudo de movimento real

Antes de reautorizar os ataques, usar `docs/MOTION_REFERENCE_STUDY_2026_10_15.md` como referência biomecânica.

Prioridade:

1. Ref A / baseball: load, plant, separação pelve–peito, atraso das mãos, aceleração e follow-through;
2. Ref D / golfe em dois ângulos: contrarrotação, atraso entre segmentos, grande arco e continuação do corpo;
3. Ref G / tênis próximo: clavícula/ombro, braço livre/contrapeso, punho e recovery.

Não copiar pose/performance frame a frame nem tentar transformar espadão em taco/raquete. Extrair **relações de timing e cadeia corporal** e adaptar à massa, comprimento e gramática já aprovada do espadão.

A animação deve mostrar que o personagem está acelerando e depois freando uma massa grande. O objetivo é eliminar a sensação de objeto leve movimentado lentamente por resistência do ar.

## Problema que deve desaparecer

Reprovar qualquer versão em que:

- a lâmina mude de direção instantaneamente como um objeto sem massa;
- o personagem consiga iniciar/parar o espadão sem esforço visual;
- quadril, torso, ombros, cabeça e mãos acompanhem tudo em sincronia perfeita;
- pelve e peito pareçam uma peça única rígida;
- o tronco quase não torça apesar de um arco amplo de espadão;
- a cabeça fique congelada no eixo enquanto o corpo descarrega força;
- o golpe mantenha velocidade quase uniforme do começo ao fim;
- a arma pare seca no final do arco;
- o recovery pareça apenas “voltar para a pose”;
- o personagem pareça mole/cartunesco em vez de articulado e pesado;
- o espadão continue lembrando um leque/bloco de isopor grande movido no ar.

## Direção de peso/inércia

Não resolver apenas diminuindo FPS ou deixando tudo lento.

A sensação de peso deve nascer do **timing desigual e da relação corpo ↔ arma**:

- antecipação perceptível;
- início com resistência/inércia;
- aceleração clara durante o arco;
- fase ativa mais rápida que a preparação;
- desaceleração/follow-through depois do pico;
- corpo absorvendo o final;
- centro de massa e pés compensando a massa aparente;
- mudança de direção exigindo nova preparação;
- recovery suficiente para vender retomada de controle.

Mesmo sem cor, partículas, shake ou trail, a leitura deve ser: **“isso é pesado”**.

## Direção de articulação corporal

Aplicar `docs/CHARACTER_ARTICULATION_DIRECTION.md` neste piloto.

A cadeia visual desejada é aproximadamente:

`pés/base -> joelhos -> pelve/quadril -> coluna/abdômen -> peito -> clavículas/ombros -> braços -> antebraços -> punhos/mãos -> arma`

Requisitos:

- criar contrarrotação perceptível entre pelve e peito quando o golpe pedir;
- adicionar torção progressiva do tronco, não apenas rotação do corpo inteiro como bloco;
- permitir inclinação frontal/lateral controlada;
- usar pequena defasagem entre quadril, peito, ombros e cabeça;
- fazer a cabeça acompanhar com atraso e recuperação sutis, sem efeito de mola exagerado;
- fazer o torso continuar um pouco após a fase ativa e amortecer no recovery;
- o corpo deve parecer receber e devolver a energia do espadão;
- preservar anatomia, volumes de clearance e legibilidade pixelada.

### Braços e mãos — pequeno passe adicional

Os braços atuais são uma base aceitável, mas podem ganhar um pouco mais de leitura se isso sobreviver ao downscale:

- clavícula/ombro participando do alcance;
- rotação de braço/antebraço coerente com o grip;
- punhos menos “soldados”;
- pequena diferença de fase ombro -> cotovelo -> mão;
- mão principal e apoio mais legíveis no cabo;
- detalhe adicional somente se melhorar a silhueta pixelada.

Não é necessário criar dedos individuais se não houver ganho visual real.

## Pequeno passe de forma/silhueta do personagem

O usuário autorizou um refinamento discreto do corpo para melhorar a leitura de articulação no 3D e no sprite final.

Permitido, apenas se necessário e incremental:

- separação visual melhor de clavícula/ombro em relação ao tórax;
- braço/antebraço/punho um pouco mais legíveis;
- cintura/pelve mais clara para a torção aparecer;
- joelho/tornozelo mais legíveis se ajudarem a base;
- silhueta corporal esbelta/atlética estilizada, com definição anatômica discreta suficiente para ler volumes e articulações.

Regras:

- não reconstruir o personagem inteiro;
- não perseguir microdetalhe que desaparece na pixelização;
- não alterar proporções centrais só por estética;
- preservar comprimentos dos membros, grips, rig funcional e envelopes de clearance;
- se a malha mudar, revalidar os pontos de self-collision/clearance relevantes;
- comparar 3D vs pixel para comprovar que o refinamento realmente sobrevive ao downscale.

## Rig / articulações auxiliares

Se o rig atual impedir a torção e o overlap necessários, é permitido adicionar **controles ou ossos auxiliares de autoria**, somente no piloto e de forma incremental.

Pode considerar, se realmente necessário:

- um ou mais controles adicionais de coluna/peito;
- clavículas/ombros mais independentes;
- controle de pescoço/cabeça;
- forearm twist/punho;
- controles auxiliares que produzam overlap sem alterar o runtime.

Regras obrigatórias:

- não reconstruir o personagem do zero;
- não quebrar clips existentes sem necessidade;
- não alterar contratos de gameplay/runtime;
- registrar exatamente qualquer osso/controle novo;
- preservar comprimentos dos membros;
- atualizar/validar os volumes de clearance caso o rig mude;
- controles de autoria NÃO são hitboxes nem física de gameplay.

## Ataques

Revisar `attack_01`, `attack_02` e `attack_03` do Proxy 04.

Cada um deve manter sua gramática espacial atual:

- `attack_01`: arco lateral pesado;
- `attack_02`: ascendente oblíquo;
- `attack_03`: descendente diagonal.

Não refazer novamente as direções aprovadas. O foco é peso, timing, torção corporal, overlap, follow-through e recovery.

A stance/defesa só devem ser ajustadas se necessário para manter continuidade do novo corpo articulado.

A prancha visual contém movimentos extras além dos três ataques do piloto. **Eles servem como vocabulário de pose/movimento e como referência futura; não expandir o escopo desta missão para implementar todos os 16 movimentos.** Nesta missão, absorver as melhores ideias da prancha nos três ataques existentes.

## Referências externas

Pode usar o princípio geral de overlap/secondary motion observado em jogos com personagens muito articulados e as referências esportivas já resumidas no estudo, mas NÃO copiar poses, animações, timing, personagem, rig ou estilo de outra obra.

O resultado precisa continuar sendo original do Narulem.

## Comparação obrigatória

A prévia deve permitir comparar Proxy 04 vs Proxy 05 separadamente para `attack_01/02/03`.

Mostrar:

- reprodução 1× com timing autoral real;
- 0,5× para inspeção;
- pausa e frame stepping;
- identificação clara do clip;
- spritesheet/prancha equivalente;
- se possível, visualização simples da velocidade da ponta/grip ao longo do tempo;
- comparação em que seja possível perceber pelve, peito, ombros e cabeça, não apenas a arma;
- se houver passe de malha/silhueta, comparação simples 04/05 em pose neutra e numa pose de ataque.

Se forem adicionados controles/ossos auxiliares, incluir uma captura/diagnóstico simples da cadeia do rig para revisão técnica.

Não usar VFX, shake, blur ou trails nesta prévia principal. Precisamos julgar a massa e a articulação em estado cru.

## Critérios de aceitação

- Codex confirma que abriu e inspecionou visualmente `docs/references/weapon_proxy05_motion_board.png` antes da autoria;
- espadão deixa de parecer leve/isopor/leque;
- preparação comunica esforço e massa;
- arco possui aceleração e desaceleração legíveis;
- mudanças de direção não são instantâneas;
- corpo inteiro absorve o final do golpe;
- pelve e peito não se comportam como bloco único;
- torção do tronco é perceptível no 3D e ainda legível no pixel;
- cabeça/ombros têm overlap controlado, não movimento perfeitamente síncrono;
- braços e mãos ganham pequena melhora de articulação sem comprometer o grip;
- follow-through é convincente;
- recovery comunica amortecimento e retomada de controle;
- pequena melhoria de silhueta/anatomia ajuda a ler articulações sem mudar a identidade do personagem;
- nenhuma colisão/auto-interseção é reintroduzida;
- três ataques continuam distintos;
- personagem não fica borrachudo/cartunesco;
- nenhuma mudança em dano, stamina, hitbox, cooldown, combo, servidor ou saves.

## Não fazer

- não adicionar VFX final nesta missão;
- não adicionar screen shake/hit-stop ao gameplay ainda;
- não mexer nas outras oito famílias;
- não criar arma final/texturizada;
- não alterar lógica de combate;
- não sacrificar clearance para poses mais dramáticas;
- não mascarar peso ruim diminuindo apenas o playback global;
- não transformar o personagem em ragdoll/mola exagerada;
- não reconstruir o personagem inteiro;
- não copiar os vídeos privados ou frames para o repositório;
- não copiar cegamente defeitos visuais ou poses impossíveis da prancha.

## Próxima etapa planejada, fora desta missão

Depois de o usuário aprovar o peso cru, a articulação corporal e a leitura da silhueta do espadão, uma missão separada poderá testar game feel visual original do Narulem: trails, partículas, impacto, shake, timing visual e outros efeitos, mantendo sincronização com os contratos de combate.

## Stop condition

Parar quando o espadão Proxy 05 estiver renderizado/pixelado, os três ataques puderem ser comparados individualmente com o Proxy 04 e o usuário puder avaliar claramente:

1. peso/inércia da arma;
2. torção e articulação do corpo;
3. overlap/secondary motion controlado;
4. pequena melhoria de leitura corporal, se aplicada;
5. preservação do clearance e das trajetórias aprovadas;
6. influência visual da prancha e do estudo esportivo sem cópia literal.

Mostrar a prévia e aguardar aprovação estética do usuário antes de qualquer propagação ou passe de efeitos.

**Fechamento remoto — 16/10/2026:** produção enviada a `main` e `codex/weapon-proxy05`, commit `864554ea46c49a274eef2a8b5e5e4e1cd92a9f07`. HEAD remoto e conteúdo dos 40 arquivos conferidos, incluindo 18 binários e a referência PNG; SVG corrompido ausente. `delivery-validation.json` registra hashes e verificação. Lane Codex IDLE, aguardando aprovação estética.

**Limpeza local BLOCKED:** revisão automática recusou a exclusão antes da execução com `blocked by policy`, sem motivo adicional. Nenhum arquivo removido; **0 bytes liberados**. Permanecem 303 arquivos / 42.686.979 bytes em `test-results/weapon-proxy05`, nove logs / 71.741 bytes e um cache / 35.259 bytes: **313 arquivos / 42.793.979 bytes**. Levantamento somente leitura confirmou pasta dentro do checkout e zero reparse points. Não contornar a recusa. Preview, fontes e saves preservados; pendências antigas 01/02/03/04 não foram repetidas.
