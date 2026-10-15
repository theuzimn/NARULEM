# Estudo de referência de movimento — 15/10/2026

Status: **ATIVO COMO REFERÊNCIA DE AUTORIA / NÃO É ASSET DO JOGO**

Este documento resume a análise inicial de sete vídeos privados fornecidos pelo usuário para estudar movimento humano com implementos. Os MP4s e os frames extraídos **não são versionados no repositório**; somente conclusões/timestamps e regras derivadas entram no cérebro do projeto.

Objetivo: usar movimento real para melhorar o Narulem sem copiar uma performance específica 1:1. Baseball, golfe e tênis são usados como fontes de biomecânica, timing, transferência de peso, torção e follow-through. A linguagem final continua própria de cada arma do Narulem.

## Material recebido

Todos os arquivos foram recebidos em 640×360 ou próximo disso, a ~30 fps de arquivo final. Como os materiais incluem slow motion, a taxa de arquivo não impede análise quadro a quadro: a ação original já foi desacelerada antes da codificação final.

### Ref A — baseball, câmera lateral

- duração aproximada: 32,57 s;
- 640×360; ~29,97 fps;
- contém um swing desacelerado com corpo inteiro e taco legíveis;
- janela prioritária para estudo: aproximadamente **19,30 s → 25,80 s**.

Leitura útil:

- carga inicial com transferência para trás e tronco enrolado;
- pé/perna da frente estabelecem base antes da maior aceleração;
- pelve começa a abrir antes de peito/ombros/mãos completarem a descarga;
- mãos permanecem relativamente atrasadas por parte da abertura do quadril;
- rear foot/pé de trás pivota e acompanha a rotação;
- o objeto acelera fortemente apenas depois da preparação;
- depois do trecho mais rápido, corpo e objeto continuam pelo follow-through em vez de pararem secos.

Aplicação ao espadão: excelente referência para **separação pelve–peito**, base/brace, atraso das mãos, aceleração tardia e absorção do final do arco.

### Ref B — golfe, compilação multiângulo

- duração aproximada: 480 s;
- 640×360; 30 fps;
- vários swings e atletas/ângulos.

Uso principal: variedade de soluções corporais, comparação de finish/follow-through e leitura de diferentes câmeras. Menos apropriado para tracking contínuo de um único swing por causa dos cortes.

### Ref C — golfe, compilação multiângulo

- duração aproximada: 631,03 s;
- 640×360; ~29,97 fps;
- muitos swings completos e diferentes enquadramentos.

Uso principal: biblioteca de referência para não overfitar um único corpo/movimento. Bom para comparar amplitude de rotação, finish e relação dos pés com a rotação do tronco.

### Ref D — golfe, dois ângulos sincronizados

- duração aproximada: 55,22 s;
- 520×360; ~29,81 fps;
- mesmo swing mostrado simultaneamente de frente e perfil/3⁄4;
- janela prioritária: aproximadamente **20,61 s → 42,13 s**.

Esta é a melhor referência de golfe para tracking manual/semiautomático porque dois ângulos tornam a torção menos ambígua.

Leitura útil:

- backswing acumula rotação antes da descarga;
- pelve, peito e mãos não se comportam como um bloco único;
- no começo do downswing, a base e a pelve começam a reorganizar/abrir enquanto a parte superior ainda retém parte da rotação;
- o implemento fica atrasado na cadeia e acelera depois;
- após a passagem pelo ponto de maior velocidade, braços e tronco continuam em arco amplo;
- o calcanhar/pé traseiro sobe e a base termina reorganizada para sustentar o finish.

Aplicação ao espadão: referência muito forte para **contrarrotação**, atraso entre segmentos, arco grande, continuação do corpo e recovery que não é simplesmente voltar para a pose.

### Ref E — tênis, câmera ampla

- duração aproximada: 169,60 s;
- 640×360; 30 fps;
- enquadramento distante com corpo inteiro.

Uso principal: footwork, base, recuperação entre golpes e relação do deslocamento lateral com a preparação do swing. Menos indicado para detalhes de punho/cotovelo por causa da distância.

### Ref F — tênis, câmera traseira/3⁄4

- duração aproximada: 415,30 s;
- 640×360; 30 fps;
- vários golpes com boa leitura de base e rotação.

Uso principal: apoio dos pés, giro de quadril, retorno ao estado pronto e compensação do braço livre.

### Ref G — tênis, câmera oblíqua mais próxima

- duração aproximada: 550,52 s;
- 640×360; ~29,97 fps;
- vários forehands repetidos;
- janela prioritária para um ciclo claro: aproximadamente **156,00 s → 164,00 s**.

Leitura útil:

- preparação não começa apenas no braço: pernas/base e tronco entram antes;
- braço livre ajuda a organizar equilíbrio/rotação;
- ombro, cotovelo e mão não atingem todas as fases ao mesmo tempo;
- tronco abre enquanto a raquete acelera por fora;
- depois do contato, o braço continua e cruza/eleva no follow-through;
- o personagem retorna ao estado pronto com passos/ajustes, não por snap instantâneo.

Aplicação: ótima referência para **clavícula/ombro, braço livre, punho, overlap e recovery**. Para espadão, usar a cadeia corporal, não a leveza da raquete.

## Conclusão biomecânica comum

Os três esportes reforçam a mesma ideia útil para o Narulem: movimentos potentes não parecem um robô girando um objeto porque os segmentos do corpo não chegam todos juntos ao pico.

Direção visual alvo:

`base/pés → joelhos → pelve → tronco/peito → ombros/clavículas → braços → antebraços → mãos → implemento`

Isto não deve ser entendido como uma ordem rígida frame a frame, mas como uma **propagação de energia e velocidade com pequenas defasagens**.

Para o espadão, o erro atual “isopor/leque” acontece quando:

- o objeto começa fácil demais;
- a velocidade é uniforme demais;
- pelve/peito/ombros/mãos parecem presos no mesmo relógio;
- quase não existe custo visual para inverter direção;
- a arma desacelera e para sem exigir que o corpo absorva o momento;
- o recovery parece uma interpolação geométrica de volta à pose.

## Aplicação específica ao espadão

Não copiar a trajetória de taco/raquete/taco de golfe 1:1. O espadão tem outra massa, comprimento, centro de massa e gramática de combate.

Transferir principalmente:

- **load/anticipation**: base e tronco criam preparação antes da lâmina ganhar velocidade;
- **hip–chest separation**: pelve e peito não giram como peça única;
- **late acceleration**: o trecho ativo pode ficar claramente mais rápido que a preparação;
- **whole-body follow-through**: arma e corpo continuam após o pico;
- **deceleration under load**: braços/tronco/base precisam frear a massa;
- **recovery as control**: o personagem reorganiza a arma, não apenas volta para a chave inicial;
- **counterbalance**: cabeça, tronco, pés e ombros compensam a massa para manter o centro de massa crível.

O espadão precisa parecer um objeto com momento/inércia. A sensação desejada é diferente de “resistência do ar”: o corpo precisa demonstrar que está acelerando e freando uma massa grande.

## Proposta de tracking/retarget

Para estudos futuros, marcar por frame quando visível:

- root/centro de massa aproximado;
- pelve/quadril;
- peito/esterno;
- cabeça;
- ombros L/R;
- cotovelos L/R;
- punhos/mãos L/R;
- joelhos L/R;
- tornozelos/pés L/R;
- grip principal;
- grip secundário quando existir;
- ponta/cabeça do implemento.

Processo recomendado:

1. escolher um único swing limpo;
2. definir os eventos principais (ready/load, plant, início da descarga, pico ativo, follow-through, recovery);
3. rastrear pontos corporais e do implemento;
4. normalizar espaço por altura/largura corporal e tempo por fase;
5. usar os dados como **curvas-alvo**, não como cópia rígida;
6. retarget para o rig do Narulem preservando anatomia, grips e clearance;
7. exagerar moderadamente torção/pose apenas quando necessário para sobreviver ao downscale;
8. validar lado a lado em 3D e pixel.

## Pequeno passe de forma do personagem

Além da animação, o usuário pediu um personagem um pouco mais definido e articulado sem virar um modelo detalhado demais.

Direção permitida:

- separar melhor clavícula/ombro da caixa torácica;
- dar leitura um pouco melhor a braço, antebraço e punho;
- definir cintura/pelve para a torção ficar visível;
- joelho/tornozelo mais legíveis quando isso ajudar a base;
- volume corporal esbelto/atlético estilizado, com definição muscular discreta apenas para leitura de forma;
- não perseguir microanatomia que desaparece na pixelização;
- não reconstruir o personagem inteiro.

Qualquer mudança de malha/rig precisa preservar comprimentos, grips, envelopes de clearance e compatibilidade com o pipeline 3D → pixel.

## Evidência científica usada como apoio

O estudo visual privado é coerente com literatura de biomecânica já consultada:

- baseball batting: transferência de peso, trunk coil e sequência de rotação quadril → ombros; Welch et al., 1995, PMID 8580946;
- baseball hitting: coordenação pelve/tórax/mão e análise de alta frequência; Punchihewa et al., 2020/2021, PMID 33419341 e 33922919;
- golf: revisão sistemática de 92 estudos sobre kinematics, swing plane e kinematic sequence; Bourgain et al., 2022, PMID 35736831;
- tennis forehand: rotação axial de pelve/tronco e contribuição do ombro para velocidade da raquete; Reid et al., 2013, PMID 24149800.

## Prioridade para o Proxy 05

Para o próximo passe do espadão, usar principalmente:

1. Ref A (baseball) para load, plant, hip–chest separation e aceleração;
2. Ref D (golfe dois ângulos) para torção, atraso entre segmentos e follow-through;
3. Ref G (tênis próximo) para clavícula/ombro, braços, punhos e recovery.

Refs B/C/E/F ficam como material de variação/checagem e não precisam ser reproduzidos integralmente.
