# Arsenal da Beta 0.2

30 armas novas + a Espada de Teste preservada para compatibilidade com a alpha. Dados gerados de shared/weapons.ts e materials.ts. Dano e tempos abaixo são do primeiro golpe; cada combo tem seus próprios multiplicadores. Velocidade é ataques/s nominal. Stagger é duração em milissegundos para inimigos comuns.

| Categoria | Arma | Dano | Vel. | Alcance | Stamina | Material | Origem |
|---|---|---:|---:|---:|---:|---|---|
| Espada Curta | Faca da Patrulha | 13 | 3.85 | 66 | 3 | Ferro do Vale | Ferreiro da vila: próximas armas do kit |
| Espada Curta | Curva de Lunarita | 15 | 4.23 | 66 | 3 | Lunarita | Arsenal lunar na caverna |
| Espada Curta | Presa do Crepúsculo | 17 | 3.7 | 66 | 3 | Essência do Crepúsculo | Lobos / Sentinelas |
| Espada | Espada do Alvorecer | 18 | 2.78 | 92 | 4 | Ferro do Vale | Ferreiro da vila: próximas armas do kit |
| Espada | Lâmina da Névoa Serena | 21 | 3.05 | 92 | 4 | Vidro de Névoa | Arsenal lunar na caverna |
| Espada | Juramento de Aural | 23 | 2.67 | 92 | 4 | Noctélio | Quest Ecos das Ruínas |
| Espadão | Espadão de Aço Cinzento | 34 | 1.29 | 126 | 11 | Aço Cinzento | Ferreiro da vila: próximas armas do kit |
| Espadão | Fio do Horizonte Pálido | 39 | 1.42 | 126 | 11 | Lunarita | Arsenal lunar na caverna |
| Espadão | Bastião do Guardião | 44 | 1.24 | 126 | 11 | Fragmento do Guardião | Primeira vitória contra o Guardião |
| Katana | Sabre da Chuva Mansa | 17 | 3.39 | 96 | 4 | Ferro do Vale | Ferreiro da vila: próximas armas do kit |
| Katana | Fio da Lua Baixa | 19 | 3.73 | 96 | 4 | Lunarita | Arsenal lunar na caverna |
| Katana | Último Poente | 22 | 3.26 | 96 | 4 | Essência do Crepúsculo | Lobos / Sentinelas |
| Foice | Foice de Raiz Férrea | 24 | 1.71 | 142 | 8 | Raiz Férrea | Ferreiro da vila: próximas armas do kit |
| Foice | Arco da Maré Clara | 27 | 1.88 | 142 | 8 | Lunarita | Arsenal lunar na caverna |
| Foice | Foice Noctélia | 31 | 1.64 | 142 | 8 | Noctélio | Altar secreto |
| Martelo | Martelo do Pedreiro | 38 | 1.31 | 82 | 12 | Ferro do Vale | Ferreiro da vila: próximas armas do kit |
| Martelo | Malho de Asterita | 43 | 1.44 | 82 | 12 | Asterita | Arsenal lunar na caverna |
| Martelo | Sino da Vigília | 49 | 1.26 | 82 | 12 | Fragmento do Guardião | Primeira vitória contra o Guardião |
| Lança | Lança das Veredas | 20 | 2.35 | 166 | 5 | Ferro do Vale | Ferreiro da vila: próximas armas do kit |
| Lança | Agulha do Céu Velado | 23 | 2.59 | 166 | 5 | Vidro de Névoa | Arsenal lunar na caverna |
| Lança | Espinho Ancestral | 26 | 2.26 | 166 | 5 | Osso Ancestral | Quest Ecos das Ruínas |
| Adagas Duplas | Gêmeas do Bosque | 16 | 3.85 | 58 | 3 | Ferro do Vale | Ferreiro da vila: próximas armas do kit |
| Adagas Duplas | Duas Gotas de Névoa | 18 | 4.23 | 58 | 3 | Vidro de Névoa | Arsenal lunar na caverna |
| Adagas Duplas | Sussurros do Crepúsculo | 21 | 3.7 | 58 | 3 | Essência do Crepúsculo | Lobos / Sentinelas |
| Picareta | Picareta da Encosta | 22 | 1.74 | 87 | 7 | Ferro do Vale | Ferreiro da vila: próximas armas do kit |
| Picareta | Dente de Lunarita | 25 | 1.91 | 87 | 7 | Lunarita | Arsenal lunar na caverna |
| Picareta | Quebra-Ecos | 28 | 1.67 | 87 | 7 | Noctélio | Lobos / Sentinelas |
| Pá | Pá do Caminhante | 21 | 2.06 | 108 | 6 | Ferro do Vale | Ferreiro da vila: próximas armas do kit |
| Pá | Pá da Terra Prateada | 24 | 2.27 | 108 | 6 | Lunarita | Arsenal lunar na caverna |
| Pá | Sepultadora de Promessas | 27 | 1.98 | 108 | 6 | Noctélio | Altar secreto |

## Ritmo de cada categoria

Preparação / ativo / recuperação do primeiro golpe do modelo do Vale. O cliente usa os mesmos tempos que o servidor.

| Categoria | Tempos (ms) | Movimento inicial | Stagger | Contatos |
|---|---|---|---:|---:|
| Espada Curta | 65 / 80 / 115 | slash-down | 100 | 1 |
| Espada | 95 / 100 / 165 | slash-down | 160 | 1 |
| Espadão | 260 / 155 / 360 | slash-down | 390 | 1 |
| Katana | 85 / 65 / 145 | thrust | 135 | 1 |
| Foice | 185 / 170 / 230 | hook | 220 | 1 |
| Martelo | 290 / 100 / 375 | slam | 500 | 1 |
| Lança | 140 / 90 / 195 | thrust | 155 | 1 |
| Adagas Duplas | 45 / 110 / 105 | double | 75 | 2 |
| Picareta | 205 / 105 / 265 | hook | 270 | 1 |
| Pá | 155 / 115 / 215 | sweep | 245 | 1 |

## Materiais e lore

### Ferro do Vale

Nasce nas encostas onde as primeiras casas foram erguidas. Tem a cor das manhãs frias.

Origem: Pedreiras do vale. Raridade: COMMON.
 
### Aço Cinzento

Temperado devagar, guarda a disciplina dos antigos vigias.

Origem: Sentinelas das ruínas. Raridade: UNCOMMON.
 
### Lunarita

A pedra clara conserva um brilho mesmo quando nenhuma luz entra na gruta.

Origem: Veios profundos da caverna. Raridade: RARE.
 
### Noctélio

Escuro por fora, violeta na fratura. O silêncio parece pesar ao seu redor.

Origem: Sentinelas das ruínas. Raridade: RARE.
 
### Asterita

Pequenos pontos dourados percorrem seu interior como viajantes num céu de pedra.

Origem: Minérios da caverna. Raridade: RARE.
 
### Vidro de Névoa

Translúcido e frio, revela a forma das coisas sem mostrar suas cores.

Origem: Altar secreto. Raridade: RARE.
 
### Essência do Crepúsculo

Uma lembrança da hora em que o bosque muda de voz.

Origem: Lobos do bosque. Raridade: RARE.
 
### Osso Ancestral

Ninguém no vale reconhece a criatura. As marcas gravadas são mais jovens que o osso.

Origem: Sentinelas das ruínas. Raridade: RARE.
 
### Raiz Férrea

Cresce entre pedras e aprende sua resistência. Ainda guarda o cheiro da terra.

Origem: Criaturas do bosque. Raridade: UNCOMMON.
 
### Fragmento do Guardião

Um pedaço da vigília do vale. Mesmo partido, vibra quando alguém se aproxima.

Origem: Guardião do Vale. Raridade: EPIC.
 

## Histórias das armas

**Faca da Patrulha** — As patrulhas do vale confiavam nela quando os caminhos estreitavam.

**Curva de Lunarita** — Sua curva acompanha os veios claros encontrados na pedra.

**Presa do Crepúsculo** — Dizem que o bosque só revela esta presa a quem ouve seu último canto.

**Espada do Alvorecer** — Uma guarda simples, polida pelas mãos de aprendizes.

**Lâmina da Névoa Serena** — O fio parece desaparecer quando atravessa a luz fria.

**Juramento de Aural** — A inscrição pede proteção, jamais obediência. Foi deixada por quem voltou das ruínas.

**Espadão de Aço Cinzento** — O aço cinzento exige espaço e decisão.

**Fio do Horizonte Pálido** — Uma lâmina longa como a lembrança de uma noite sem estrelas.

**Bastião do Guardião** — As linhas da guarda repetem os pilares do Santuário. O peso honra quem sustentou o vale.

**Sabre da Chuva Mansa** — Forjada para cortar com o movimento inteiro do corpo. Traço funcional: Foco sereno: perfect parry recupera +4 de stamina.

**Fio da Lua Baixa** — O reflexo chega um instante depois do fio. Traço funcional: Foco sereno: perfect parry recupera +4 de stamina.

**Último Poente** — Seu cabo escuro guarda os nós de uma despedida antiga. Traço funcional: Foco sereno: perfect parry recupera +4 de stamina.

**Foice de Raiz Férrea** — A raiz viva foi curvada sem jamais se partir.

**Arco da Maré Clara** — Sob a lua, o arco parece recolher gotas de luz.

**Foice Noctélia** — A lâmina escura desenha círculos onde antes só havia sombra.

**Martelo do Pedreiro** — Marcas de obra transformadas em marcas de batalha.

**Malho de Asterita** — Asterita pulsa no núcleo a cada impacto.

**Sino da Vigília** — O Guardião caiu, mas o som da vigília permanece.

**Lança das Veredas** — Feita para manter os perigos longe dos primeiros viajantes.

**Agulha do Céu Velado** — Fina o bastante para parecer um raio atravessando a névoa.

**Espinho Ancestral** — Um osso sem espécie conhecida forma a ponta. A pedra o guardou por eras.

**Gêmeas do Bosque** — Duas lâminas curtas feitas da mesma barra de ferro.

**Duas Gotas de Névoa** — Cada fio reflete uma metade da mesma lua.

**Sussurros do Crepúsculo** — Parecem leves demais até o instante em que encontram resistência.

**Picareta da Encosta** — Abriu túneis antes de aprender a abrir caminho em combate. Traço funcional: Veio aberto: dobra o rendimento da mineração.

**Dente de Lunarita** — Sua ponta reconhece a luz escondida nos veios. Traço funcional: Veio aberto: dobra o rendimento da mineração.

**Quebra-Ecos** — Talhada para romper a pedra que insiste em lembrar. Traço funcional: Veio aberto: dobra o rendimento da mineração.

**Pá do Caminhante** — Uma ferramenta honesta, equilibrada por um ferreiro curioso.

**Pá da Terra Prateada** — A terra cai de sua lâmina como poeira de estrelas.

**Sepultadora de Promessas** — Encontrada onde ninguém mais cava. No cabo: “O que perdemos ainda semeia.”

## Obtenção e limites

- Ferreiro: interaja novamente para receber a próxima das 10categorias do Vale. Não há custo de moeda nesta Beta.
- Caverna: suporte em x620, próximo aos veios. Cada interação entrega a próxima arma lunar.
- Guarda: Juramento de Aural e Espinho Ancestral ao concluir a quest.
- Altar: Foice Noctélia e Sepultadora de Promessas, além do anel existente.
- Guardião: Bastião do Guardião e Sino da Vigília, além da Insígnia, na primeira vitória.
- Lobos: Presa do Crepúsculo, Último Poente e Sussurros do Crepúsculo. Sentinelas: Quebra-Ecos. Recompensas de estreia determinísticas.
- Recompensas únicas têm chaves persistidas; quando falta espaço, ficam pendentes para tentativa posterior.
- Picareta dobra a mineração; katana devolve +4 stamina em perfect parry. Os demais materiais/trilhas não anunciam bônus fictícios.
- Crafting, raridade aleatória, encantamento, descarte, venda e troca entre jogadores ficam para versões futuras.