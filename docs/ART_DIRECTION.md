# Direção Artística — Narulem

## Objetivo

Narulem deve parecer um action RPG 2D de alta qualidade, com identidade própria, legibilidade forte e animação rica.

## Referências de qualidade

### Dead Cells
Usar como referência de princípios para:
- fluidez;
- timing;
- silhueta;
- impacto;
- trails/VFX;
- profundidade;
- iluminação;
- ambientes vivos;
- game feel.

### Castlevania: Symphony of the Night
Usar como referência de princípios para:
- personagem bem definido;
- leitura anatômica;
- poses elegantes;
- variedade de animações;
- roupa/cabelo reagindo ao movimento;
- clareza de ação.

## Proibição de cópia

Não copiar personagens, sprites, frames, poses frame a frame, armas reconhecíveis, inimigos, HUD, VFX, cenários, paletas distintivas, música, áudio ou assets.

Narulem deve atingir qualidade comparável sem perder originalidade.

## Personagem

Problema atual observado na Beta 0.3:
- corpo ainda rígido;
- leitura fraca dos dois braços/pernas;
- sensação de bloco/retângulo;
- arma nem sempre parece segurada;
- cenário às vezes parece mais sofisticado que o protagonista.

Meta visual:
- cabeça, pescoço, torso, cintura e pelvis legíveis;
- dois braços e duas pernas claros na maior parte das poses;
- mãos coerentes com grip;
- ombros/cotovelos/joelhos perceptíveis;
- cabelo e tecido com secondary motion;
- silhueta marcante;
- integração de shading/outline/iluminação com o cenário.

### Base corporal 3D canônica — direção aprovada em 16/10/2026

O personagem base **não deve ser chibi** e não deve ser modelado como uma coleção aparente de cilindros, esferas e blocos simples. A base 3D pode ter proporção humana estilizada completa e permanecer grande/legível durante a autoria; o tamanho percebido no jogo será resolvido por câmera, escala de render e sprite, não achatando a anatomia do modelo.

Direção formal:
- proporções humanas estilizadas completas, sem cabeça excessivamente grande;
- volumes corporais definidos por **planos e formas facetadas suaves**, com leitura clara de tórax, cintura, pelve, ombros, braços, antebraços, coxas e pernas;
- aparência semi-realista estilizada, mais próxima de concept art/3D cinematográfico do que de manequim geométrico;
- superfícies podem ser simplificadas e angulares para sobreviver à redução para pixel, mas não devem parecer primitivas de modelagem expostas;
- silhueta deve continuar limpa em frente, 3/4, lado e costas;
- articulações precisam ter volume suficiente para animar sem parecer tubos conectados;
- corpo masculino e feminino podem compartilhar o mesmo princípio de construção, mantendo diferenças de silhueta e proporção de forma neutra e funcional;
- cabelo, rosto, roupa e equipamentos são camadas posteriores; primeiro validar o corpo-base e a leitura no tamanho real do jogo;
- a redução para o sprite final deve preservar a sensação de personagem completo, apenas menor em tela.

A referência visual aprovada pelo usuário é o tipo de modelagem facetada/planar estilizada visto em personagens 3D de animação cinematográfica. Referências externas servem apenas para princípio de forma e acabamento; o modelo final do Narulem deve ser original.

## Animação

Qualidade > quantidade.

Princípios:
- anticipation;
- timing;
- spacing;
- arcs;
- center of mass;
- weight;
- follow-through;
- overlapping action;
- recovery;
- squash/stretch sutil quando apropriado;
- poses fortes.

Uma animação não está pronta apenas porque possui muitos frames.

## Armas

Cada família precisa de postura corporal própria.

A arma deve parecer fisicamente conectada às mãos.

Armas de duas mãos devem mostrar duas mãos quando apropriado.

Trails devem acompanhar trajetória real da arma, não funcionar como arco genérico escondendo animação ruim.

## Ambiente

Objetivo de mundo vivo:
- copas/galhos;
- grama/arbustos;
- bandeiras/bandeirolas;
- água;
- névoa;
- partículas ambientais;
- folhas;
- fogo;
- poeira/pólen;
- foreground ocasional;
- parallax.

Evitar repetição excessiva de assets. Elyra precisa de mais variantes de árvores, raízes e formas.

## Geometria de fase

Gameplay pode usar colisões simples, mas o visual deve esconder blocos/plataformas artificiais quando possível usando:
- raízes;
- galhos;
- ruínas;
- pedras;
- pontes;
- arquitetura quebrada;
- terreno natural.

## Iluminação

Direção desejada:
- iluminação dinâmica 2D;
- normal maps seletivos;
- light shafts/god rays;
- occlusion masks;
- luz de sol, tochas, cristais, magia e ataques;
- contato/sombras estilizados.

Não confundir isso com ray tracing físico real. O resultado visual importa mais que o nome técnico.

## Presets gráficos

Low deve preservar legibilidade e boa animação.

Ultra pode adicionar:
- mais foliage animation;
- partículas;
- parallax completo;
- foreground;
- god rays;
- normal-map lighting;
- água/névoa melhor;
- VFX mais ricos.

Ultra não é licença para sacrificar FPS sem ganho visual real.

## UI

Interface deve parecer parte de um jogo, não formulário HTML.

Mapa mundi pode evoluir para estética de objeto/cartografia do mundo: papel, tinta, anotações, símbolos e descoberta progressiva.

## Regra final

Quando houver conflito entre “mais detalhe” e “melhor leitura”, priorizar leitura, silhueta, timing e coerência visual.
