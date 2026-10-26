# Animation Study 23 — princípios, diagnóstico documental e plano de polimento

**26/10/2026 — ENTREGA PARCIAL COM BLOQUEIO DE INSPEÇÃO VISUAL.** G1 e G5 PASS; G2/G3 BLOCKED; G4 INCONCLUSIVO. **+4 pontos:80→84% operacional. Não atingiu90%.** A pontuação mede entregas da campanha, não aprovação de animações ou cobertura de um jogo.

**Nenhum pixel, GIF ou clip do NARULEM foi inspecionado visualmente nesta sessão.** Foram lidos documentos, receitas, catálogo, HTML das galerias e coordenadas projetadas. Houve inspeção visual de um diagrama público de spacing, identificado abaixo. Dados e relatos históricos não foram convertidos em alegação de playback observado.

[Missão integral arquivada](../../tasks/archive/2026-10-26-codex-animation-study23-game-feel.md) · [Placar](ANIMATION_RESEARCH_40_TO_100_PLAN.md). Codex IDLE; Validation24 não iniciada.

## 1. Resultado por critério

| Gate | Resultado | Evidência e condição | Pontos |
|---|---|---|---:|
| 1 — princípios/fontes | PASS | Cinco fontes públicas lidas; diagrama de spacing realmente visto; matriz operacional com oito princípios e usos autorais |2|
| 2 — corrida/parada/transição | BLOCKED | V3/v4 e stop v2 identificados; comparação de metadados e juntas realizada, mas sem pixels,1×,0,5× ou stepping |0|
| 3 — rápido/pesado | BLOCKED | Dois casos reais identificados: Proxy02 adaga attack_03 e espadão attack_03. Perfis e trajetórias projetadas distintos; nenhum playback observado |0|
| 4 — sem VFX | INCONCLUSIVO | Checklist pronto; aplicação visual nos três casos marcada NÃO TESTADO |0|
| 5 — brief/QA | PASS | Três diagnósticos documentais, prioridades, intervenção sugerida, aceitação, pipeline, owners e bloqueios. Propostas condicionadas à inspeção, sem implementação |2|

A entrega documental do gate5 não resolve os gates visuais. Parada por fronteira de acesso aos assets, preservando margem de cota; não por consumir o teto de4h. Para complementar o Study23, recuperar acesso aos arquivos e executar as inspeções pendentes. Isso **não ativa Validation24**.

## 2. Estado real e limite de acesso

Main lida na base `10fd71b5d4040236eb608ca7a340eb9d9f153762`. AGENTS, contexto, estado, tarefa, PROMPT5, estratégia, revisão da corrida, pipeline e documentação do Lab consultados. DECISIONS/CHAT_LANES/CONCURRENCY_AND_SYNC tinham os mesmos blobs já lidos; Sol IDLE conferido. HashLink19–22 reaproveitadas apenas para separar intenção lógica, pedido visual, reprodução e autoridade. **Nenhuma investigação HLB/DirectX, parsing ou leitura do executável de Dead Cells nesta missão.**

O diretório `C:\Users\mathe\Documents\ChatGPT\Narulem` contém checkout Git incompleto, sem commits e sem remoto configurado. Não foi restaurado, substituído ou clonado. Nenhuma instalação de dependências ou ferramenta.

| Acesso tentado | Resultado observado |
|---|---|
| Conector GitHub, documentos/HTML/JSON/árvores delimitadas | Funcionou; conteúdo e SHAs disponíveis |
| `fetch_blob` e `fetch_file` para PNG existente | `UnicodeDecodeError: 'utf-8' codec can't decode byte 0x89 in position 0: invalid start byte` |
| `fetch` de PNG via API GitHub | `HTTPError: 400: GitHub Fetch only accepts UTF-8 text. (Response: None)` |
| Git HTTPS em modo sem interação | `fatal: Cannot prompt because user interactivity has been disabled.` e `fatal: could not read Username for 'https://github.com': terminal prompts disabled` |
| Navegador interno, prancha privada no GitHub | “Page not found · GitHub”, com “Sign in”; não exibiu a prancha |
| Alternativa de janela nativa | Acessibilidade indisponível e captura não validou o navegador esperado; nenhuma entrada de teclado/clique realizada |
| Navegador interno, referência pública | Funcionou; diagrama de spacing inspecionado |
| Galerias NARULEM/Blender/Lab | NÃO EXECUTADOS. HTML lido, mas prévia não montada sem os PNGs; .blend não aberto |

A existência do blob no repositório foi confirmada; **não é ausência dos assets**, e a falha do conector não prova corrupção do PNG. Não houve criação de credenciais, alteração de permissões, tentativa de contornar autenticação ou reinstalação.

Não foi produzido screenshot próprio do NARULEM, nem comparação visual antes/depois. Os registros antigos de validação continuam históricos. Browser disponível para páginas públicas não implica acesso ao repositório privado.

## 3. Fontes públicas realmente consultadas

Links diretos; consulta em26/10/2026. Somente princípios são aproveitados. Nenhuma imagem/pose/frame de referência foi copiado para o repositório.

| ID | Fonte | Consulta realizada e utilidade | Limite |
|---|---|---|---|
| S1 | Kevin Koch, [Slow In and Slow Out](https://www.animationmentor.com/blog/slow-in-and-slow-out-the-12-basic-principles-of-animation/),21/06/2017 | Texto e diagrama público vistos. Distingue duração de distribuição dos deslocamentos e chama atenção à geometria visível | Não assistidos vídeos incorporados; nenhuma medição de animação do autor |
| S2 | Dave Burgess, [Timing](https://www.animationmentor.com/blog/timing-the-12-basic-principles-of-animation/),03/07/2017 | Texto lido sobre permanência nas poses e ritmo das transições | Exemplos cinematográficos não viram parâmetros de gameplay |
| S3 | Animation Mentor/Anthony Wong, [Building Appealing Character Poses](https://www.animationmentor.com/blog/tutorial-building-appealing-character-poses-for-animation/),07/04/2026 | Resumo escrito: intenção, silhueta, linha de ação, distribuição de peso e contraposição | Tutorial em vídeo não assistido; não alegar inspeção das poses demonstradas |
| S4 | [Microsoft Learn — Animation Principles](https://learn.microsoft.com/en-us/windows/win32/lwef/animation-principles) | Texto conceitual sobre antecipação, staging, timing e continuidade de partes do corpo | Página de produto legado; não recomendação de ferramenta/runtime |
| S5 | [Cascadeur — Physics](https://cascadeur.com/help/animation/physics), seções Center of Mass/Pose Balance | Texto sobre centro de massa, projeção e apoio, distinguindo repouso de movimento | Ferramenta não instalada/testada; não prova física do NARULEM |

**Observação visual externa delimitada (S1):** o diagrama apresenta três distribuições de marcas entre extremos numerados1 e17. As concentrações de marcas variam ao longo do percurso; a terceira concentra mais marcas perto do início. Isso torna visível que manter os extremos e a contagem não fixa a distribuição do deslocamento. Foi visto no navegador o [diagrama original](https://www.animationmentor.com/wp-content/uploads/2017/06/SloInSloOut.jpg), sem download ou republicação. É um esquema estático, não um vídeo assistido.

Tentativas auxiliares de abrir literatura Pixar/Lasseter e material de Wayne Gilbert não produziram leitura utilizável; não são tratadas como fontes consultadas. Uma revisão auxiliar cuidou das fontes e da auditoria de pontuação, enquanto o agente principal verificava disponibilidade; não houve segunda pesquisa do binário.

### Matriz operacional de princípios

| Princípio | Definição operacional | O que observar/medir no NARULEM | Exemplo autoral e cuidado |
|---|---|---|---|
| Antecipação (S4) | Preparação comunica intenção antes da ação principal | Primeiro quadro que informa direção/esforço; duração até release | Espadão pode preparar base e alavanca; parry deve respeitar a resposta rápida já decidida |
| Timing/holds (S2) | Duração e permanência das poses organizam o ritmo | Tempo de preparação, passagem e recuperação separado | Não aumentar todas as fases pelo mesmo fator para fabricar “peso” |
| Spacing (S1) | Distâncias sucessivas definem aceleração percebida | Trajetória de ponta, mão, cabeça, quadril e apoio; procurar variação intencional | Pontos de controle são indícios; a leitura final depende do volume desenhado |
| Linha de ação/contraposição (S3) | Organização corporal comunica gesto e esforço | Relação cabeça–tronco–pelve e direções de ombros/quadril | Manter protagonista humano; evitar cabeça solta à frente e ombros deslocados para favorecer uma câmera |
| Apoio/peso (S5) | Sustentação e transferência tornam o esforço crível | Contato, base e recuperação; COG real quando houver rig com massas | Não exigir COG dentro dos apoios durante toda corrida/voo; pelve não equivale a centro de massa |
| Follow-through/overlap (S4) | Partes podem terminar em instantes diferentes | Frenagem do corpo e assentamento secundário após gesto principal | Roupa/cabelo não compensam grip errado ou torso imóvel |
| Silhueta/staging (S3/S4) | Intenção deve permanecer compreensível com informação reduzida | Espaços negativos, mãos, arma e direção em resolução alvo | VFX desligado; nunca esconder auto-interseção pela pixelização |
| Contraste rápido/pesado (S1/S2, aplicação proposta) | Diferenciar compromisso e absorção, não só duração total | Preparação, aceleração, frenagem e retorno comparados por fase | Golpe pesado pode ter release rápido; não é o mesmo gesto apenas desacelerado |

A tabela não estabelece fórmulas biomecânicas nem valores obrigatórios. “Natural”, “fluido” e “expressivo” precisam de revisão: passagem coerente entre poses, intenção legível e resposta adequada podem exigir holds e saltos espaciais, não suavidade uniforme.

## 4. Inventário original e proveniência

A busca foi limitada às galerias/catálogo/receitas indicados pela task e suas dependências diretas. Não foram percorridos248 clips.

| Material | Evidência nesta sessão | Situação |
|---|---|---|
| `client/public/art-review/motion-v4/index.html` | HTML e DATA lidos; blob `066d50915d08ed5b1950eb1709ee4f18d0c5ad02` | Comparação configurada com v3/Foundation,1×/0,5×,passos,juntas; funcionamento atual NÃO TESTADO |
| `art/exports/motion-v4/manifest.json` | Blob `d94cc74b7e5b9ae231a9521db27e1bbaa0274a99` |16 quadros,24FPS,loop,64×80,pivô32/76; POLISH |
| `art/animation-library/catalog.json` | Blob `f1c9d0c7e7dad76df09afc8b6fc21299109a199d` |248 entradas; destaque v4; catálogo não alterado |
| `client/public/assets/characters/motion-v2/ART_run_stop_v2.json` | Blob `649965348a9a31c27c43a7cf7ae455525ce29f02` |Stop v2 existe:20 quadros,24FPS,one-shot,POLISH |
| `client/public/art-review/weapon-proxy02/index.html` | HTML/DATA lidos; blob `113e9ed70c64bb79b1d9150c0bfe7d9a682581f1` |Selecionados apenas adaga/espadão attack_03; sem reprodução |
| `tools/character_pipeline/motion_v4.py` | Blob `27b48092ba0468cf417835e9142923eb4dada382` |Receita lida, NÃO executada |
| `tools/character_pipeline/weapon_proxy02.py` | Blob `fc33d0a3ae8ea6df8240615b3431b62637f5a783` |Perfis/autoria lidos, NÃO executados |

Blobs gráficos identificados na árvore remota, **sem inspeção de seu conteúdo visual**:

- V4 `ART_run_athletic_v4/strip.png`: `09261e3a47a739307679e05c7826e4af46883f61`.
- V3 `references/heroic-v3.png`: `230633d1c4180039c340a2d479993bf656106aeb`.
- Prancha v3/v4 `ART_run_athletic_v4/v3-v4-poses.png`: `b3c418e226d4409f7075259e65d8329c7fbf97ae`.
- Proxy02 `dagger.png`: `398baddf439c5a7263c826e790d4218f8d849d18`.
- Proxy02 `greatsword.png`: `878bdf50837244d1a36edb910c9b30c45849a76a`.

Os GIFs comparativos também constam das árvores. Sua existência não comprova que tenham sido vistos. O manifesto informa hashes históricos do atlas e do .blend; **não foram recalculados sobre bytes baixados nesta sessão**.

Os exports Proxy02 são históricos preservados. O documento WEAPON_PROXY_02_REVIEW avisa que a fonte atual do espadão recebeu revisões posteriores. Não atribuir automaticamente os pixels02 ao .blend atual nem reexecutar receita para “recuperar” uma inspeção. O proxy de adaga simples também não adiciona nova família ao catálogo canônico.

## 5. Caso A — corrida v4 versus v3 e possível parada

**Diagnóstico DOCUMENTAL/NUMÉRICO; avaliação visual BLOQUEADA.**

A revisão v3 registra a rejeição da aparência feral da v2. A v4 declara refino de contato, propulsão e recuperação do calcanhar, com peito/cabeça sustentados. São afirmações históricas de autoria, não resultado de inspeção atual.

V3 e v4:16 quadros/24FPS, duração nominal de ciclo16/24≈0,667s. A configuração não foi acelerada entre versões. Isso não mede playback do navegador. Na galeria, as referências são amostradas por fase normalizada; não generalizar esse arranjo para comparações com durações nativas diferentes.

### Evidência numérica reproduzida agora

Calculada a partir de `DATA.animations[0].joints` e `DATA.references.beta.animations.run.joints` do HTML, com índices0–15 e coordenadas projetadas no quadro64×80.

| Medida de marcador projetado | V3 | V4 | Interpretação permitida |
|---|---:|---:|---|
| Variação vertical da pelve (max−min) |2,609px|2,140px|Menor excursão vertical do marcador; não prova melhora de peso |
| Maior deslocamento horizontal cabeça−pelve |4,074px|3,323px|Menor projeção relativa máxima; não mede inclinação anatômica3D |
| Excursão horizontal da mãoR |16,212px|14,078px|Trajetória projetada mais contida; não prova braço natural/legível |
| Excursão horizontal da mãoL |16,328px|14,192px|Mesmo cuidado quanto a projeção e ocultação |
| No quadro0, footR.x−pelvis.x |7,761px|5,942px|Marcador mais próximo da base projetada nesse quadro |
| footR.y a até1px de72,203 |índices0,1,2|índices0,1,2,3,4|Mais amostras nessa faixa arbitrária de altura; NÃO detecção de contato |

A receita confirma que `footR/L` é a ponta do osso da canela, **não a sola**, e pelve é ponto do rig, **não COG calculado por massas**. A faixa de1px acima foi definida só para comparação reproduzível; não é limiar físico aprovado. Em um ciclo in-place, deslocamento do pé na tela não é automaticamente foot sliding; falta relacionar root, solo e velocidade de deslocamento.

Receita v4: apoios defasados em meia fase, compressão/elevação, inclinação moderada e oposição de quadril/peito. Isso sustenta intenção de autoria. Não valida interseções, distribuição de peso, força ou elegância.

### Stop e transições: distinção necessária

**Não falta todo material de parada.** O destino `run_stop` está PLANNED, mas o candidato `ART_run_stop_v2` está POLISH,20f/24FPS, com manifesto acessível. Também há `ART_run_start_v2` e `ART_quick_turn_v2`. A v4 exporta somente a corrida.

Não foi observada a ligação v4→stop v2. A hipótese a testar é incompatibilidade de postura/altura/apoio entre versões, não um defeito já constatado. Proposta: escolher a transição por fase/pé de apoio conforme contrato existente, preservar intenção de frenagem e continuidade de cabeça/pelve, e validar sem segurar artificialmente input. Se depender de novo dado lógico, BLOCKER SOL.

**Pendências visuais específicas:** assistir pelo menos três ciclos1× e0,5×; inspecionar0–15; revisar os dois contatos/voos e a emenda15→0; comparar v3/v4 na mesma escala; verificar braços/negativos; testar entrada e saída com o stop existente. Nada disso foi realizado agora.

## 6. Casos B e C — adaga rápida e espadão pesado, Proxy02

**Dois casos originais distintos identificados; não houve comparação visual.** Fontes: DATA da galeria e receita02. Nomes “rápido/pesado” aqui designam candidatos à comparação, não qualidade percebida demonstrada.

| Configuração | B: PROXY_dagger_attack_03 | C: PROXY_greatsword_attack_03 |
|---|---|---|
| Atlas/linha |dagger.png,linha0|greatsword.png,linha3|
| Quadros/FPS de autoria |16/30|16/18|
| Loop |false|false|
| Duração nominal16/FPS |0,533s|0,889s|
| Início nominal do último quadro15/FPS |0,500s|0,833s|
| Parâmetro de preparação normalizada da receita |load0,20|load0,33|
| Marcador denominado hit na receita |0,37|0,55|
| Parâmetro settle |0,74|0,79|

O “hit” da receita é um marco de autoria visual, **não janela de dano, frame ativo autoritativo ou colisão observada**. O player contém retenção da última pose; tempo nominal não é duração efetivamente medida nem latência. Para a receita de ataque, t é amostrado como i/15. Marcos fracionários podem ficar entre amostras, não se deve arredondá-los para declarar acerto em um frame.

### Sequência autoral documentada

A receita02 organiza preparação, avanço do corpo, peito e mãos com defasagens; follow depois do marcohit e retenção antes da recuperação. O apoio frontal é planejado antes da entrega. Isso demonstra que os dois perfis não são apenas um único clip com FPS alterado. Não demonstra que a diferença seja legível em pixels.

Métricas **calculadas sobre juntas2D**, sem reconstrução de imagens:

| Medida | Adaga | Espadão |
|---|---:|---:|
| Excursão horizontal da pelve |6,820px|9,177px|
| Excursão vertical da pelve |3,087px|4,330px|
| Excursão vertical da ponta |18,746px|86,732px|
| Soma das distâncias da ponta entre amostras consecutivas |82,307px|244,438px|
| Maior passo de ponta |25,044px,índices4→5|62,386px,índices6→7|
| Maior passo de peito |6,064px,índices3→4|5,991px,índices6→7|
| Maior passo de mãoR |17,714px,índices4→5|13,443px,índices6→7|

Soma de distâncias é caminho poligonal projetado, não energia, massa ou alcance de gameplay. Comprimento da arma, câmera e ocultações afetam a comparação; passo maior não equivale a golpe melhor. Na adaga, marcadores selecionados de pelve/peito/mão/ponta ficam repetidos em8→9→10→11 nos dados arredondados. Isso é um **trecho a revisar como hold**, não prova de congelamento de toda a imagem. No espadão, o maior deslocamento da ponta coincide com6→7; verificar a ponte de leitura nesse intervalo, sem declarar que há “teleporte” visual.

### Briefs autorais contrastantes, ainda não implementados

**B — ação rápida:** preparação compacta que já informa direção; release concentrado e mão claramente separada do torso nas poses importantes; apoio e peito participam sem transformar o corpo numa haste rígida. Recovery deve rearmar a postura com intenção. O hold8–11 merece revisão em1×: pode organizar leitura ou alongar demais a sensação de pausa; o resultado é desconhecido.

**C — ação pesada:** base e quadril comunicam sustentação antes da saída, braços percorrem espaço e a arma contorna o corpo em3D. Release pode ser explosivo; desaceleração e follow-through precisam explicar onde a massa aparente foi absorvida. O intervalo6→7 merece leitura quadro a quadro; examinar especialmente cabo/mãos/torso. Não acrescentar intermediários automaticamente: primeiro assegurar poses, profundidade e caminho seguro.

**Comparação de massa proposta:** avaliar separadamente esforço inicial, pico de velocidade, frenagem e recuperação. Não tentar “consertar” o pesado apenas tocando o FPS. Preservar biblioteca canônica por família, autoria pose-to-pose e responsabilidade do Sol sobre timings lógicos.

O feedback histórico do Proxy02 relata mãos próximas ao peito e motivou revisões posteriores. Isso é contexto do usuário/relatório, **não observação visual atual**. Grip numérico aprovado no passado não comprova clearance de volumes nem silhueta atual.

## 7. Checklist sem VFX — aplicação pendente

Os três casos têm estado **NÃO TESTADO visualmente** em todas as linhas. O player02 e seu relatório descrevem sprites sem VFX; ler isso não equivale a executar silhouette test.

| Checagem proposta | Evidência a recolher | Aceitação proposta |
|---|---|---|
| Silhueta binária |Preparação,release,extremo e recovery nos pixels originais |Intenção/direção identificáveis sem cor, textura ou efeito |
| Espaços negativos |Mãos,cabo,antebraços,pernas |Sem tangências que apaguem a ação nos key poses; justificar oclusões intencionais |
| Resolução alvo |Corrida64×80; Proxy02 144×128; nearest |Leitura no tamanho nativo e ampliado, sem depender só de zoom |
| Cabeça/ombro/axila |Frente,3/4,lado,costas na fonte quando disponível |Conexões anatômicas coerentes; não deslocar ombro para “enganar” uma câmera |
| Direção do golpe |Sequência em1× sem som/VFX |Revisor indica direção e arma ativa sem precisar do trail |
| Smear/blur |Quadros isolados e quadro anterior/seguinte |Smear autoral, se usado futuramente, não apaga grip nem mascara interseção |
| Apoio e transferência |Pé,solo/root,pelve e corpo |Contato planejado sustentado; não julgar in-place por movimento de pé isolado |
| Clearance3D |Volumes de cabeça,tronco,braços e pernas |Nenhuma passagem de arma,cabo,mãos ou membros pelos volumes; corrigir antes de pixelizar |
| Fim/transição |Última pose e primeiro estado seguinte |Sem salto não intencional; recuperação visual não altera disponibilidade lógica |
| Impacto |Pose,spacing e reação corporal sem efeitos |Corpo transmite gesto antes de áudio/câmera/VFX; não inferir dano pelo desenho |

Não foram geradas versões de silhueta, novos sprites, overlays ou capturas do projeto. Qualquer avaliação estética fica para inspeção e decisão do usuário.

## 8. Brief priorizado e responsabilidades

**PROPOSTO; nenhuma intervenção executada.** Onde a coluna descreve hipótese, falta prova visual para chamá-la de defeito. Custo é estimativa relativa, não compromisso de duração.

| Prioridade/custo | Fato ou hipótese | Intervenção sugerida | Aceitação verificável | Etapa/owner | Dependência |
|---|---|---|---|---|---|
|P0/baixo|Acesso aos pixels bloqueado|Disponibilizar os arquivos originais por acesso autenticado funcional ou pacote seletivo autorizado |Mesmos hashes; galerias carregam sem PNG ausente |Preparação/Codex |Acesso real; não exige reinstalar REA |
|P0/médio|Interseção não testada; histórico de problema no espadão|Inspecionar fonte correspondente ao export, com volumes corporais |Zero interpenetrações evidentes em key poses e amostras intermediárias; relatar limites do teste |Rig/clearance/Codex |.blend correto e ferramenta disponível |
|P1/baixo→médio|V4 tem marcadores mais contidos; elegância não comprovada|Revisar contato, impulso, braços e emenda mantendo direção humana |Comparativo v3/v4 no mesmo timing; todos16quadros e ciclos observados; decisão do usuário |Locomoção rig+polimento/Codex |PNGs/preview |
|P1/médio|Stop v2 existe, transição v4 não validada|Avaliar compatibilidade por apoio e fase antes de reautorar |Transições em cada apoio sem salto de cabeça/pelve ou atraso artificial de resposta |Transição visual/Codex |Novo estado/evento, se necessário: BLOCKER SOL |
|P1/médio|Adaga: sequência projetada tem hold8–11|Revisar função do hold e legibilidade de release |Preparação/release/recovery identificáveis em1×; resultado não depende de VFX |Pose-to-pose/Codex |Inspeção antes de alterar |
|P1/médio|Espadão: grande passo de ponta6→7|Verificar chave de ligação, extensão e absorção; ajustar poses/espaçamento se confirmado |Direção legível e trajetória3D segura, mantendo hand travel |Pose-to-pose+clearance/Codex |Fonte/export da mesma revisão |
|P2/baixo|Leitura pixel ainda não testada|Revisão de clusters/contraste e negativos depois de estrutura/timing |Leitura na resolução alvo; zero defeito estrutural escondido |Pack/cleanup/Codex |Gates estruturais antes do acabamento |
|P2/baixo|Secundários só documentados|Revisar atraso e assentamento de lenço/cabelo/roupa |Apoiam o gesto; não competem com arma ou ocultam membros |Polimento/Codex |Ação principal legível |
|P2/baixo|Pacing das galerias pode mascarar tempo|Testar pausas/deltas e distinguir galeria histórica do Lab |Tempo/índice reportados com origem clara, sem modificar relógio |QA/Codex; lógica/Sol |Task específica se correção lógica necessária |

O pipeline aprovado no projeto é híbrido: locomoção pode usar rig/interpolação com polimento; golpes importantes exigem poses autorais e spacing escolhido. Não é permitido reconstruir fontes por cima de edições manuais só para obter preview. Não se aprovam modelos, clips ou catálogos nesta entrega.

### Plano de QA a executar em complemento autorizado

1. Fixar commit e hashes dos HTMLs/PNGs/manifests. Confirmar que referências anteriores estão presentes. Escolher exatamente os três casos acima e o stop auxiliar.
2. Para cada caso, registrar playback1×,0,5×,pausa,reinício e passo anterior/próximo. Corrida: pelo menos três ciclos e emenda; ataques: preparação até pose final, sem confundir replay da galeria com combo.
3. Fazer inspeção cega de direção/intenção com imagens próprias sem VFX/som, depois com cor. Registrar quadro e motivo de cada problema, não apenas nota subjetiva.
4. Comparar tamanho nativo/nearest e uma ampliação inteira. Em browser/mobile390px e desktop, registrar viewport, zoom e se os controles permitem alcançar os quadros sem obstrução. Ainda NÃO TESTADO.
5. Validar pacing com deltas pequenos e uma pausa equivalente conforme contrato do Lab; repetir0,5×/1×,loop/one-shot. Não executar testes nem alterar relógio nesta missão.
6. Conferir .blend e volumes3D para interpenetração, grip e anatomia, inclusive entre amostras se houver interpolação. Pixels2D não certificam clearance3D.
7. Produzir propostas antes/depois somente sobre conteúdo original e mediante nova autorização de edição. Mostrar a prévia ao usuário; manter POLISH até aprovação explícita.

**Risco documental confirmado no HTML, não teste executado:** ambas as galerias históricas limitam o delta usado por tick a0,1s. A documentação do Lab descreve um relógio diferente, sem esse descarte. Não usar um vídeo da galeria sob travamento/aba inativa como medição do relógio Sol nem corrigir código nesta missão. A duração escrita no painel é metadado, não prova de tempo decorrido.

### Fluxo de revisão proposto

```mermaid
flowchart LR
  C["Contrato lógico existente — Sol"] --> I["Intenção visual autorizada"]
  I --> P["Pose, apoio, grip e clearance — autoria"]
  P --> T["Timing e spacing por fase"]
  T --> X["Pixels originais na resolução alvo"]
  X --> Q["1x, 0.5x, stepping e teste sem VFX"]
  Q --> U["Avaliação estética do usuário"]
  B["Acesso aos PNGs bloqueado nesta sessão"] -.-> X
```

Diagrama **PROPOSTO** de produção/revisão, não rastreamento do runtime. Hoje a análise chegou aos dados de autoria; os elos de observação dos pixels e aprovação não foram percorridos.

## 9. Confiabilidade e reprodução das medições

| Categoria | O que pertence a ela nesta entrega |
|---|---|
|Observação visual real |Diagrama público S1; nenhuma animação NARULEM |
|Prova documental |Blobs do catálogo/manifest/HTML/receitas; statusPOLISH/PLANNED; erros de acesso |
|Cálculo reproduzido |Ranges e distâncias entre juntas2D da galeria, sem reconstruir imagem |
|Histórico |Validações antigas Blender/Chromium, feedback de v2 e Proxy02 |
|Hipótese artística |Hold excessivo, perda de leitura no release, incompatibilidade de stop; precisam de pixels |
|Proposta |Brief, checklists, critérios e QA futuro |
|Não testado |Playback,fluidez,clearance,rig atual,impacto percebido,mobile,Lab |

Para reproduzir as contas sem alterar assets: ler o JSON embutido nos HTMLs da base indicada; selecionar a animação e, na galeria02, a família/attack_03; para cada marcador, calcular max−min por eixo e distância euclidiana entre amostras consecutivas. Não incluir a emenda final na soma dos ataques; índices são base0. Arredondamento apresentado:3 casas. Os índices de atlas são linhas, não números do catálogo. Unidades são pixels **projetados do metadado**, não metros ou pixels confirmados no framebuffer.

O JSON da galeria02 termina antes da declaração auxiliar de seleção DOM; uma primeira tentativa de parsing de toda a linha falhou e foi corrigida delimitando o objeto. Nenhum JavaScript remoto foi executado para calcular as métricas. Não foram executadas as receitas Python/Blender.

## 10. Preservação, custo e ponto de retomada

Trabalho iniciado em26/10/2026 às10:47 BRT. Checkpoint documental às10:54 BRT: cota compartilhada54% da janela de5h/8% semanal; inicialmente0%, checkpoint intermediário37%. Reserva preservada para documentação/publicação; não se tenta consumir4h. Valores de cota não equivalem a minutos de investigação.

Nenhum jogo, executável, VM ou DLL de Dead Cells foi aberto. Nenhum asset, animação, catálogo, gameplay, servidor, shared, contrato, fonte Blender, PR#6/#7, save ou arquivo único alterado. Não foi tentada limpeza dos temporários historicamente bloqueados. Não foram criados arquivos locais de preview/render; preparação de mapa em RAM não chegou a iniciar servidor. Nenhuma automação/agendamento.

**Seis documentos da entrega:** este relatório, PROJECT_STATE, roadmap, plano/placar, arquivo integral da missão e lane Codex IDLE. Publicação pela conexão GitHub, com conferência de conteúdo/blob SHA/commit remoto. A confirmação do commit é dada no chat após verificação; não se inventa previamente um hash próprio.

**Retomar na mesma Study23, mediante autorização:** recuperar PNGs/galerias/fontes correspondentes e executar G2/G3/G4; reaproveitar fontes e cálculos já publicados. Não repetir HLB, não promover os três gates pela documentação existente e não iniciar Validation24 como substituto das inspeções faltantes.
