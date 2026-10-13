# Narulem — Direção artística · Beta 0.3

Narulem busca a legibilidade, a fluidez e a resposta tátil de bons jogos de ação em pixel art. Dead Cells é uma referência de qualidade pedida para esta versão: leitura de silhueta, antecipação, recuperação e impacto. Nenhum sprite, personagem, quadro, efeito, arma, composição ou cenário desse jogo foi importado ou reproduzido. Toda a arte de jogo continua definida por receitas originais editáveis em scripts/art.

## Identidade

A identidade de Narulem combina pedra que guarda memória, madeira envelhecida, tecido de viagem, metal pálido e luz de âmbar. O losango dividido é um signo do vale. Em Elyra, ele reaparece nos entalhes dos totens, cercado por folhas em leque, raízes claras e gotas de resina. Verde mineral, marfim gasto e ouro discreto mantêm continuidade entre a vila e o novo bosque. O contraste vem da umidade, das copas altas e das clareiras luminosas.

## Personagem

A base de viajante foi preservada em 64×80 pixels: cabelo castanho assimétrico, olhos e sobrancelhas legíveis, faixa curta, luvas, bandagens, cinto, bolsa, botas e capa curta. Materiais usam sombras separadas: tecido fosco, couro escuro, metal com destaque pequeno. As poses deslocam quadril, joelhos, ombros, cabeça e mãos; cabelo e tecido reagem com atraso. Não há rotação do corpo inteiro para simular um ataque.

O idle respira e pisca ocasionalmente. Uma cadeia de 32 segundos alterna guarda, troca de apoio, olhar ao redor, ajuste do ombro e descanso. Movimento ou ação aceita reinicia a cadeia. Dez guardas mudam centro de gravidade, posição dos braços e inclinação da arma. Armas pesadas baixam o corpo; adagas abrem a base; lança estende a mão; pá e picareta têm linguagem de ferramenta.

## Animação e combate

Quarenta faixas com até oito quadros compartilham um contrato de juntas. A mesma função que desenha a luva fornece o ponto de encaixe da arma no cliente. A arma é uma imagem separada, com rastro construído a partir da trajetória da ponta. Preparação, ativo e recuperação acompanham o relógio do ataque aceito pelo servidor. Melhorias visuais não mudam janelas de dano.

Freada, antecipação visual do salto, compressão da aterrissagem e saída do dash reforçam peso. O salto não ganha atraso de input: sua antecipação é uma pose curta dentro do início da subida. Afterimages preservam o quadro do personagem. Impactos usam um pequeno brilho angular e partículas curtas; golpes pesados recebem pausa visual e câmera mais marcada. As preferências de tremor e flash continuam respeitadas. A simulação e o transporte de rede nunca param com hit-stop.

## Mundo e integração

O bosque usa troncos minerais com galhos visíveis, folhagem irregular, samambaias, poças, arcos tomados por raízes e totens. Há fundo distante, árvores intermediárias, plataformas apoiadas e detalhes próximos ao chão. Os caminhos continuam legíveis, com folhagem densa atrás dos combatentes. Sombras procuram a plataforma abaixo do personagem e enfraquecem com altura. Chuva, vento e névoa têm limites de efeitos, separados das partículas de combate.

## Interface

Cinzel e Alegreya Sans permanecem locais e licenciadas. Couro escuro, metal gasto e pergaminho conectam inventário e atlas. O mapa usa geografia desenhada em SVG, não uma grade de botões. As áreas futuras são identificadas; marcadores de descoberta refletem o servidor. No toque, o diário recolhível e o chat fechado preservam a área central. Botões de ação mantêm pelo menos 44 pixels.

## Limites artísticos

O resultado é uma beta com arte procedural original, não equivalência declarada à produção de um estúdio. Poses intermediárias, animação ambiental dos props, maior variedade de NPCs e revisão sonora com audição real continuam sendo frentes futuras. PNGs usam filtro nearest e coordenadas arredondadas; partículas e câmera devem favorecer leitura, não esconder estados de combate.
