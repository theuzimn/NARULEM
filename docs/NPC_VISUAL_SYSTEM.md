# Sistema Visual Modular de NPCs — NARULEM

Status: **ATIVO COMO DIREÇÃO DE PRODUÇÃO**

## Piloto confirmado — 16/10/2026

O NPC modular01 implementa uma malha corporal com duas formas, um rig de 25 ossos, 11 sockets, 33 módulos e seis composições. A prévia está em `client/public/art-review/npc-modular01/index.html`; fonte, montagem, validações e limitações em [NPC_MODULAR_01_REVIEW.md](NPC_MODULAR_01_REVIEW.md). Estado **POLISH**, aprovação estética pendente. Não integrado ao gameplay; não equivale a uma população pronta ou compatibilidade automática com qualquer combinação de peças. A direção canônica abaixo permanece vigente.

## Objetivo

NPCs comuns do Narulem devem ser baratos de produzir sem parecer cópias exatas entre si. A estratégia é compartilhar corpo-base, rig e animações, e variar principalmente aparência externa, silhueta secundária e materiais.

## Base compartilhada

- usar as mesmas bases humanas estilizadas do projeto, masculina e feminina, com o corpo full-scale facetado definido pela direção artística;
- compartilhar um rig compatível sempre que possível;
- manter pontos de encaixe consistentes para cabeça/cabelo, torso, cintura, mãos e acessórios;
- não criar um modelo corporal totalmente novo para cada NPC comum.

## Camadas modulares

Um NPC pode ser montado combinando módulos como:

- cabeça/rosto;
- cabelo;
- barba, bigode ou outros pelos faciais quando aplicável;
- tom/material de pele;
- roupa de torso;
- parte inferior da roupa;
- calçados;
- luvas/braçadeiras;
- chapéus, capuzes e acessórios;
- cintos, bolsas, aventais, ferramentas e itens de profissão;
- paleta de cores e materiais.

As peças devem respeitar o mesmo rig/base para minimizar retrabalho e permitir reutilização de animações.

## Variação sem novo corpo

Para evitar efeito de clones, NPCs podem receber pequenas variações controladas que não exijam novo esqueleto, por exemplo:

- escala geral discreta;
- pequenas diferenças de largura de ombros/quadril e volume de roupa;
- cabelo e silhueta de cabeça diferentes;
- postura/stance diferente;
- acessórios e objetos de profissão;
- paletas distintas;
- combinações de roupa em camadas.

Essas variações são ferramentas de identidade visual, não padrões físicos obrigatórios nem hierarquia estética.

## Animações reutilizáveis

NPCs não combatentes devem compartilhar uma biblioteca pequena e bem-polida:

- idle;
- shift de peso;
- olhar para lados;
- gesto de fala;
- aceno;
- gesto de mão;
- inclinação curta de tronco;
- caminhar quando necessário.

O mesmo clip pode ser reutilizado em muitos NPCs quando a leitura continuar natural. Roupa, cabelo e acessórios podem adicionar secondary motion sem exigir reautoria corporal completa.

NPCs combatentes seguem a estratégia de animação do personagem/inimigos: locomoção básica reutilizável e ataques tratados conforme a família de arma ou função.

## NPCs importantes

NPCs narrativos, líderes, comerciantes marcantes ou personagens recorrentes podem quebrar parcialmente o padrão e receber:

- rosto/silhueta próprios;
- roupa exclusiva;
- penteado/acessórios exclusivos;
- uma ou duas animações características;
- pequenas alterações de proporção compatíveis com o rig.

Ainda assim, reutilizar a base e o esqueleto é preferível quando não prejudicar identidade.

## Critério de sucesso

O sistema funciona quando dois NPCs que usam o mesmo corpo-base parecem pessoas/personagens diferentes em gameplay por causa de cabeça, cabelo, roupa, acessórios, paleta, postura e contexto, sem exigir novo modelo e nova animação para cada um.
