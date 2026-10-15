# Direção de articulação corporal — NARULEM

Status: **ATIVA COMO DIREÇÃO DE AUTORIA / POLISH**

Este documento registra uma regra visual permanente para personagem e combate. O objetivo é aumentar a sensação de articulação, torção, inércia corporal e secondary motion sem transformar o personagem em um corpo de borracha.

## Princípio central

O corpo não deve se comportar como blocos rígidos ligados apenas por ombro/cotovelo/quadril. O movimento de uma arma grande precisa percorrer o personagem como uma cadeia articulada.

Como referência conceitual, pensar em uma tira/régua metálica flexível: quando uma extremidade recebe impulso, a resposta percorre o restante com pequena defasagem, balanço e retorno. No Narulem esse princípio deve ser **muito mais controlado e humanoide**, nunca cartunesco ou elástico demais.

Referências externas como Fall Guys podem servir somente para entender o princípio geral de overlap/elasticidade visual. Não copiar animações, poses, timing, personagens ou estilo específico de outra obra.

## Cadeia corporal desejada

Quando o golpe pedir força, a leitura deve poder passar por:

`pés/base -> joelhos -> pelve/quadril -> coluna/abdômen -> peito -> clavículas/ombros -> braços -> antebraços -> punhos/mãos -> arma`

E no follow-through a resposta pode voltar parcialmente pela cadeia, com amortecimento.

## Tronco

O tronco precisa ter mais vida do que uma peça única rígida.

Priorizar, quando útil:

- contrarrotação entre pelve e peito;
- torção progressiva da coluna;
- inclinação lateral e frontal controlada;
- atraso pequeno do peito em relação ao quadril na aceleração;
- atraso pequeno da cabeça/parte superior no início e recuperação posterior;
- compressão/expansão visual sutil durante antecipação e descarga;
- retorno com amortecimento em vez de snap para a pose neutra.

A arma pesada deve produzir consequência visível no torso. O personagem não pode mover um espadão enorme enquanto o eixo pelve-peito-cabeça permanece praticamente congelado.

## Ombros, braços e mãos

Os braços atuais podem ser preservados como base, mas devem ganhar um pouco mais de leitura articulada quando isso sobreviver à pixelização.

Desejável:

- clavícula/ombro participando do alcance;
- rotação de braço e antebraço coerente com o grip;
- punho orientando a empunhadura sem parecer soldado;
- pequena diferença de fase entre ombro, cotovelo e mão;
- mão principal e mão de apoio legíveis no cabo;
- extensão/retração sem esmagar o braço contra o tórax;
- detalhe adicional somente quando melhorar a silhueta final pixelada.

Não é obrigatório criar dedos individuais se eles não forem legíveis no sprite final.

## Articulações auxiliares / rig

Se o rig atual não permitir a torção e o overlap necessários, é permitido adicionar **controles ou ossos auxiliares de autoria** de forma incremental, por exemplo em coluna, peito, clavículas, pescoço, antebraços ou punhos.

Regras:

- não reconstruir o personagem do zero;
- não quebrar os clips existentes sem necessidade;
- não alterar contratos de gameplay/runtime silenciosamente;
- registrar qualquer osso/controle novo e seu propósito;
- preservar comprimentos corporais e volumes de clearance;
- manter compatibilidade com o pipeline 3D -> pixel;
- não confundir controles de autoria com hitboxes ou física de gameplay.

## Secondary motion corporal

Atrasos e balanço devem ser sutis, mas perceptíveis:

- quadril pode iniciar antes do peito;
- peito pode conduzir os ombros;
- ombros podem chegar antes da cabeça terminar sua resposta;
- braços/mãos podem continuar a trajetória enquanto o tronco começa a absorver o golpe;
- após a fase ativa, torso/cabeça/roupa podem ter pequena continuação e amortecimento.

O objetivo é evitar movimento perfeitamente sincronizado de todas as partes, porque isso deixa o personagem mecânico e sem massa.

## Limites

Reprovar quando:

- o corpo parecer uma mola/cartoon exagerada;
- coluna ou membros dobrarem de modo anatomicamente impossível;
- o personagem ficar “mole” sem controle;
- a torção quebrar volumes de clearance/self-collision;
- a arma ou membros atravessarem o corpo;
- o efeito existir só em 3D mas desaparecer completamente na saída pixelada;
- aumentar articulação destruir legibilidade da silhueta.

## Pixelização

Como parte da articulação se perde ao reduzir para pixel art, a autoria 3D pode usar **ênfase moderada** de pose/torção para que a leitura sobreviva ao downscale. Não usar alongamento de membro ou deformação extrema só para aparecer no sprite.

A validação deve comparar 3D e pixel lado a lado e confirmar que pelo menos a intenção principal de torção, contrarrotação e follow-through permanece visível.

## Aplicação atual

O primeiro piloto desta direção é o espadão do Weapon Proxy 05. Somente depois de aprovação estética ela deve ser propagada para outras famílias.
