# Hero Character Foundation 02 — revisão da candidata

16/10/2026 · **POLISH / aprovação estética pendente**. A produção desta missão termina na prévia da fundação. Proxy 05c não foi executado e permanece em `tasks/pending/weapon-proxy05c.md`.

## Resultado e fonte editável

Nova base humana adulta, masculina/feminina, com anatomia simplificada por planos. Cabeça proporcional, tórax com esterno/peitoral e costas, cintura, pelve, ombros, braços e pernas contínuos. Não há roupa ou cabelo final. O material neutro permite revisar volumes sem textura ou efeitos que escondam a superfície.

- Fonte: `art/characters/hero-foundation02/narulem_hero_foundation02.blend`.
- SHA256: `787db580a271a0c658816a287d82b13474aff36ce32120dce19f7ecb93e67c86`.
- Superfície corporal compartilhada: 2930 vértices / 5168 polígonos; duas formas. Cabeça e detalhes faciais são componentes adicionais.
- Rig: 23 ossos; dois sockets de mão; 13 actions de revisão — neutra, idle, compressão/recovery e dez poses extremas. Os dois clips têm 24 quadros, 12 fps e chave 25 igual à primeira.
- Fonte histórica e NPCs permanecem separadas e intactas. O novo corpo não substitui o herói no runtime.

## Reuso técnico e mudanças reais

Foi reutilizada a topologia contínua do corpo NPC Modular 01, sua cadeia corporal de repouso e o módulo de cabeça angular. O levantamento das fontes NPC01, Foundation01 e motion-v4 está em `art/characters/hero-foundation02/source-inspection.json`.

O corpo recebeu relaxamento localizado de ombro/pelve e nova definição de planos peitorais, esterno, abdômen, escápulas, quadril e membros. A forma feminina usa transições graduais para uma cintura escapular menos larga, cintura mais marcada e quadril mais largo, preservando a linguagem e o esqueleto compartilhados. A cabeça é uma base neutra simplificada, não o rosto final do protagonista.

Pesos foram refeitos por difusão de calor, filtrando influências indevidas de pernas nos lados do torso e de braços na lombar. A orientação dos segmentos acompanha o plano real do cotovelo/joelho. Auxiliares `forearm_twist.L/R` distribuem a torção até os punhos; clavículas participam da elevação/protração. Os quatro auxiliares de roupas/cabelo/bolsa NPC foram removidos somente da cópia hero.

Cotovelos, joelhos, tornozelos e uma faixa lombar têm relaxamento físico localizado da superfície, sem subdivisão. As poses com braços baixos e a carga de duas mãos usam o controle editável `axilla_corrective`, gravado na action, para a dobra comprimida do ombro. Essas mudanças são avaliadas no 3D antes do render. Não há máscara de corpo, VFX, partes ocultas ou correção por pixelização.

As primeiras versões revelaram cruzamentos na virilha, axila, cotovelos e joelhos. Foram corrigidos pesos, orientação, alcance/clavículas e a superfície das dobras; não foram aprovadas por estarem pequenas no sprite. Não se declara que todos os movimentos futuros estão resolvidos.

## Aplicação do estudo de body mechanics

A referência foi estudada em toda a duração por amostragem visual, com revisão densa dos playbacks finais, e comparada ao transcript/estudo. Método e limites estão em `MOTION_REFERENCE_STUDY_FULL_BODY_ACTION_2026_10_16.md`. O original está no GitHub por LFS, com leitura integral remota e SHA256 confirmado; não foi usado encode proxy.

Aplicações concretas nesta fonte: braços neutros mais baixos, planos de flexão dos cotovelos revisados nas poses de torção, inclinação, base baixa e passo; clavículas ancoradas ao tórax, sem translação livre ou alongamento; avaliação das dez poses nas quatro vistas. A primeira tentativa de baixar os braços revelou dobras cruzadas na axila: foram corrigidas orientação e superfície 3D antes de exportar pixels.

Foi criado um exercício original de dois segundos, com pés plantados: carga progressiva até aproximadamente 0,66 s, extensão mais rápida até 0,92 s, absorção menor até 1,24 s e retorno ao equilíbrio. Joelhos, pelve, coluna, clavículas e braços participam. Os alvos permanecem dentro do alcance real dos membros. É teste de compressão, spacing e recovery; não é salto, rolamento, ataque, pose ou coreografia copiada do tutorial.

O teste adicional mede a continuidade peito–clavícula–úmero, comprimentos e apoio. O centro do corpo é estimado pelo centroide volumétrico da malha corporal, com densidade uniforme: uma aproximação geométrica explícita, sem alegar massa humana medida ou simulação dinâmica. Sua projeção fica dentro do polígono de apoio das solas avaliadas em todas as amostras. Frente, 3/4, lado e costas foram inspecionados; roupas e pixelização não participam dessa validação.

## Compatibilidade e limites do rig

A cadeia permite separar pelve, lombar, tórax, peito, clavículas, braços, punhos e cabeça, mantendo os pés apoiados nas poses. Comprimentos são preservados pelo solver de autoria, sem alongar membros para alcançar alvos.

O rig de 23 ossos **não é intercambiável por cópia de curvas** com Foundation01 (24) ou motion-v4/armas (30): eixos, hierarquia, offsets e comprimentos diferem. A direção corporal é compatível para autoria; retarget offline dos movimentos anteriores ainda deve ser feito em missão posterior. Nenhum contrato do runtime foi alterado. Mapeamento, eixos e controles: [compatibilidade do rig](HERO_FOUNDATION_02_RIG_COMPATIBILITY.md).

Os gabaritos de cabo nas três poses de combate mostram a relação entre as mãos. Não são uma arma final, grip definitivo nem novo ataque; não avaliam alcance, hitboxes ou timing de combate. Não há controles IK completos para edição interativa, dedos individuais, roupa, cabelo ou normal map novo.

## Prévia e comparação pixel

Página: `client/public/art-review/hero-foundation02/index.html`.

No Vite existente: `http://127.0.0.1:5173/art-review/hero-foundation02/index.html`. Incluir `index.html` para evitar o fallback do jogo. A página também abre offline, sem login ou servidor de gameplay.

Inclui:

- Foundation01 histórica vestida versus Foundation02 neutra, identificadas como etapas diferentes;
- masculino/feminino, frente/3⁄4/lado/costas, com câmera ortográfica fixa;
- closes de cabeça, ombro, torso, mão, pelve e perna;
- dez poses extremas, cada uma em frente, 3⁄4, lado e costas: braços elevados, cruzando à frente, lateral, contrarrotação, inclinação, base baixa, passo largo, carga, guarda diagonal e follow-through;
- 3D, pixels 64×80 e pixels 56×70 lado a lado, além de escala nativa;
- zoom sem blur; idle e compressão/recovery em 1×/0,5×, pausa, anterior/próximo e linha do tempo.

200 renders saíram das fontes reabertas: 12 vistas, 12 detalhes, 80 poses, 48 quadros idle e 48 quadros de compressão/recovery. Os dois tamanhos pixel usam nearest-neighbor, alpha binário e a mesma paleta global de até 32 cores. Não há recentralização por quadro; a alternativa conserva o mesmo enquadramento/proporção.

**Leitura visual:** 64×80 preserva melhor punhos, nariz e separação dos planos do joelho, e é a recomendação desta revisão. 56×70 reduz detalhes triangulares pequenos, mantém a silhueta humana e a diferença entre cintura/pelve, mas simplifica mais rosto e mãos. Continua disponível para escolha estética; nenhuma escala foi imposta ao jogo. Nas vistas de lado e em alguns passos/guardas há sobreposição projetada entre membros, conferida também nas outras vistas; projeção não equivale a cruzamento físico.

Closes mostram planos mais duros na axila e simplificação deliberada dos dedos/rosto. A neutralidade desta etapa não deve ser confundida com a identidade final vestida do herói. Aprovação técnica não significa aprovação estética.

## Validação executada

`art/characters/hero-foundation02/validation.json` registra **PASS** após reabrir o `.blend` final:

- 122 amostras: neutra + dez poses + 25 chaves de idle + 25 chaves de compressão/recovery em cada base;
- zero interseções entre faces sem vértices compartilhados da superfície corporal;
- zero cruzamentos contra os componentes da cabeça, excluindo somente a junção anatômica do pescoço;
- soma dos pesos de deformação normalizada; grupos de correção não contam como ossos;
- erro máximo de escala óssea: 0,000005603; separação máxima de juntas: 0,000001991 m;
- fechamento geométrico dos dois clips: 0 m;
- volume corporal total entre 99,02% e 104,52% da pose neutra da respectiva base. Isso monitora perda global de volume, não certifica cada músculo;
- margem mínima da projeção do centroide dentro do apoio: 53.94 mm;
- deslocamento vertical máximo da sola em relação à neutra: 1.919 mm;
- erro máximo de ancoragem/comprimento da clavícula: 0.000000121 m;
- hash da fonte NPC igual ao inspecionado.

O teste usa poses/chaves discretas, não uma prova contínua de colisão. Novos movimentos, empunhaduras e roupa precisam de revisão própria. Nenhum teste de simulação do jogo foi necessário: a mudança está isolada da execução jogável.

O empacotador e o checker da página registram hashes, dimensões, paleta, alpha, enquadramento, controles e resultado de navegador em `client/public/art-review/hero-foundation02/export-validation.json` e `browser-validation.json`. Navegador: oito vistas de base, 80 poses/vistas, 96 quadros percorridos e 384 comparações exatas de pixels; tempos 1×/0,5×, pausa, stepping, offline, desktop e 390 px conferidos. Evidências visuais ficam junto da página. Reprodução detalhada: `art/characters/hero-foundation02/README.md`.

## Preservação e parada

NPC Modular 01, Foundation01, motion-v4, fontes de armas e prompt pendente do Proxy05c foram preservados. Não houve alteração de gameplay, servidor, dano, stamina, hitboxes, lógica de combo, saves, quests, catálogo jogável ou personagem do runtime.

**PARAR para avaliação estética da Foundation02.** A conclusão de produção desta task não aprova o corpo nem autoriza iniciar o Proxy05c. Entrega remota e limpeza são registradas em `PROJECT_STATE.md` e no registro operacional da missão.
