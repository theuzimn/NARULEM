# Estado Atual do Narulem

Última atualização deste cérebro: **2026-10-12**.

## Regra de confiança

Este documento descreve o último estado **confirmado por inspeção do snapshot Beta 0.3** e decisões posteriores de planejamento. Depois que o código atual for sincronizado com o GitHub, o repositório passa a prevalecer sobre esta fotografia histórica.

## CONFIRMADO — versão inspecionada

Última versão inspecionada pelo chat principal: **Beta 0.3**.

### Fundação técnica conhecida

- jogo 2D online, browser-first;
- arquitetura separada em cliente/servidor/shared;
- cliente baseado em TypeScript + Phaser + Vite;
- servidor Node.js + TypeScript com comunicação multiplayer em tempo real/Colyseus na fundação usada nas versões iniciais;
- persistência inicial local com abstração planejada para migração futura a PostgreSQL;
- servidor autoritativo para regras importantes;
- suporte pensado para PC/web/mobile e evolução para PWA/wrappers instaláveis.

A estrutura exata deve ser reconfirmada quando o código for importado para este repositório.

## CONFIRMADO — gameplay e conteúdo

- Vale de Narulem como região inicial existente;
- Bosque de Elyra como segunda região jogável significativa;
- clima sincronizado com estados como céu aberto, chuva, névoa e vento;
- mapa mundi com 12 macro-regiões planejadas;
- mapa local;
- multiplayer funcional como pilar do projeto;
- inventário, drops, coleta/mineração e interações básicas;
- quests e segredos;
- Guardião do Vale como boss existente;
- elite/inimigos próprios em Elyra;
- parry e perfect parry;
- dash;
- stamina;
- categorias variadas de armas;
- HUD e controles mobile em evolução.

## CONFIRMADO — arsenal

A Beta 0.2/0.3 consolidou 10 famílias de arma como referência atual:

1. espada curta;
2. espada;
3. espadão;
4. katana;
5. foice;
6. martelo;
7. lança;
8. adagas duplas;
9. picareta;
10. pá.

A Beta 0.2 possuía pelo menos 30 armas novas, além de arma de teste/legado. Os IDs e números exatos devem ser lidos do código quando sincronizado.

## CONFIRMADO — animação da Beta 0.3

A infraestrutura foi ampliada para cerca de 40 tracks/faixas de animação, incluindo locomotion, long idles, ações e stances por categoria de arma.

Porém, a avaliação visual concluiu que **quantidade de tracks não resolveu a qualidade de animação**.

Problemas ainda observados:

- personagem rígido;
- silhueta variando pouco entre poses;
- tronco excessivamente vertical;
- leitura fraca dos dois braços e duas pernas em várias ações;
- arma nem sempre parece realmente segurada;
- ataques ainda dependem demais de arco/VFX em vez de corpo conduzindo a arma;
- animações precisam de anticipation, weight, follow-through, center of mass e secondary motion melhores.

## CONFIRMADO — Elyra

Elyra foi um salto visual importante e possui identidade própria com floresta, água, ruínas, névoa, vegetação, NPC/interações, inimigos e elementos condicionados ao clima.

Problemas observados:

- repetição perceptível de árvores/assets;
- plataformas/geometria ainda muito visíveis como construção de fase;
- cenário em alguns pontos parece mais sofisticado que o personagem.

## PLANEJADO — mundo macro

O mapa mundi trabalha com as seguintes regiões de referência:

- Vale de Narulem;
- Bosque de Elyra;
- Escarpas de Ferro;
- Profundezas de Noctel;
- Pântano do Crepúsculo;
- Deserto de Solvar;
- Cordilheira Celeste;
- Ilhas Partidas / Mar das Ilhas Partidas;
- Ruínas de Asterion;
- Terras Quebradas;
- Submundo/Camadas Profundas de Ildra;
- Além do Véu / região secreta futura.

Nomes e fronteiras podem evoluir. Estar no mapa não significa estar jogável.

## PLANEJADO — Beta 0.4

A Beta 0.4 foi definida como um grande **Animation & Presentation Overhaul**. Ela ainda não deve ser considerada implementada sem código/capturas que provem isso.

Prioridades:

- personagem melhor definido;
- pipeline original 3D → rig → animação → render low-res → pixel sprite;
- animações de alta qualidade em vez de apenas mais frames;
- overhaul de ataques/espada/stances/grip;
- main menu de jogo real;
- loading screen real;
- fluxo boot → loading → menu → conexão → mundo;
- settings com Low/Medium/High/Ultra/Custom;
- ambiente animado;
- vento/foliage;
- iluminação dinâmica 2D;
- light shafts/god rays;
- normal maps seletivos;
- melhor câmera, VFX, áudio e integração visual;
- Animation Lab para revisão quadro a quadro.

Leia `docs/BETA_0.4_VISION.md` para detalhes.

## Estado do repositório

No momento da criação deste cérebro, o repositório GitHub foi criado primeiro como **cérebro/documentação**. O snapshot local completo do jogo ainda precisa ser sincronizado aqui.

Até essa importação ocorrer:

- não invente caminhos de código como se fossem confirmados;
- não considere este repositório uma cópia completa da Beta 0.3;
- a primeira tarefa operacional é conectar/importar a pasta local preservando este cérebro.
