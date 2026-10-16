# NPC modular01 — entrega

Status: **DONE / POLISH — aprovação estética pendente**

Um corpo compartilhado com variantes M/F,25 ossos,11 sockets,33 módulos, seis NPCs, oito actions/três clips renderizados,432 quadros. Revisão e limitações em `docs/NPC_MODULAR_01_REVIEW.md`; prévia em `client/public/art-review/npc-modular01/index.html`. Gameplay preservado. A task 05c permanece pendente separadamente, sem execução.

## Missão recebida (histórico)

# Codex — NPC modular 01

Status: **IN_PROGRESS**
Owner: **CODEX**
Lane: **VISUAL / CHARACTER / NPC SYSTEM**
Base: b109bb4

Missão explícita recebida em 16/10/2026. Substitui a prioridade do espadão 05c nesta execução; seu prompt foi preservado integralmente em tasks/pending/weapon-proxy05c.md, sem implementação. Lane Sol IDLE. Auxiliar limitado a packer/galeria/checagem visual para trabalhar em paralelo com a autoria Blender, sem sobreposição.

Estamos continuando o projeto NARULEM no repositório privado:

theuzimn/NARULEM

Antes de agir, sincronize o GitHub e leia somente o necessário nesta ordem:

1. AGENTS.md
2. docs/AI_CONTEXT.md
3. docs/PROJECT_STATE.md
4. docs/DECISIONS.md
5. docs/ART_DIRECTION.md
6. docs/NPC_VISUAL_SYSTEM.md
7. docs/ANIMATION_PRODUCTION_STRATEGY.md
8. tasks/CODEX_CURRENT_TASK.md

Não faça varredura ampla do repositório.

==================================================
MISSÃO — SISTEMA MODULAR VISUAL DE NPCs
==================================================

Owner: CODEX
Lane: VISUAL / CHARACTER / NPC SYSTEM

OBJETIVO

Criar a fundação visual modular dos NPCs humanos do Narulem para que dezenas ou centenas de NPCs diferentes possam ser produzidos reutilizando:

- corpo-base;
- rig;
- animações;
- pontos de encaixe;
- estrutura de render/pixelização.

A identidade de cada NPC deve vir principalmente da combinação de módulos externos, sem exigir um personagem 3D completamente novo para cada NPC.

A regra canônica já está documentada em:

docs/NPC_VISUAL_SYSTEM.md

Trate esse documento como fonte de verdade.

==================================================
1. CORPOS-BASE
==================================================

Usar como direção as bases humanas já definidas para o Narulem:

- base masculina;
- base feminina;
- proporções humanas completas;
- NÃO chibi;
- corpo facetado/estilizado;
- anatomia simplificada por planos;
- evitar aparência de cilindros + esferas;
- articulações legíveis;
- silhueta limpa;
- modelo 3D pode ser grande e detalhado;
- escala do personagem no jogo será controlada no render/sprite.

Não criar dez corpos novos.

Começar com essas bases compartilhadas e permitir apenas pequenas variações compatíveis com o mesmo rig.

==================================================
2. SISTEMA MODULAR
==================================================

Planejar e prototipar módulos intercambiáveis para:

CABEÇA / ROSTO
- alguns formatos de rosto/cabeça compatíveis com o mesmo pescoço/rig;
- não precisam ser modelos totalmente novos;
- variações suficientes para quebrar efeito de clone.

CABELO
- curto;
- médio;
- longo;
- preso;
- variações masculinas/femininas/neutras quando fizer sentido.

PELOS FACIAIS
- sem barba;
- barba curta;
- barba maior;
- bigode;
- outras variações simples.

ROUPA — TORSO
Exemplos:
- camisa simples;
- túnica;
- roupa de trabalhador;
- avental;
- roupa de comerciante;
- roupa de guarda;
- casaco/colete.

ROUPA — PARTE INFERIOR
- calça;
- calça curta;
- saia/túnica inferior;
- variações simples coerentes com o mundo.

CALÇADOS
- bota;
- sapato simples;
- sandália ou equivalente do mundo;
- pé/calçado de trabalho quando apropriado.

ACESSÓRIOS
- cinto;
- bolsa;
- mochila pequena;
- chapéu;
- capuz;
- lenço;
- braçadeira;
- luvas;
- ferramentas de profissão;
- objetos carregados quando necessário.

CORES / MATERIAIS
Permitir variação de:
- tecido;
- couro;
- metal;
- madeira;
- cores;
- combinações de paleta.

Não criar centenas de texturas exclusivas se uma solução de materiais/paletas reutilizáveis resolver.

==================================================
3. PONTOS DE ENCAIXE
==================================================

Definir encaixes consistentes para:

- cabeça;
- cabelo;
- torso;
- cintura;
- mãos;
- costas;
- cabeça/chapéu;
- acessórios laterais;
- ferramentas.

As peças devem poder ser substituídas sem quebrar o rig ou exigir nova animação corporal.

Se possível, preservar um único esqueleto humano compartilhado entre grande parte dos NPCs.

==================================================
4. VARIAÇÃO SEM EFEITO DE CLONE
==================================================

O sistema deve permitir pequenas mudanças controladas como:

- escala geral discreta;
- leve diferença de largura de ombros;
- leve diferença de quadril;
- volume vindo principalmente da roupa;
- postura;
- cabeça;
- cabelo;
- acessórios;
- paleta;
- combinação de peças.

Não criar deformações exageradas do corpo-base só para fingir variedade.

O objetivo é que dois NPCs que usam a mesma base pareçam personagens diferentes durante gameplay.

==================================================
5. ANIMAÇÕES COMPARTILHADAS
==================================================

NPC comum não-combatente deve reutilizar uma biblioteca econômica:

- idle;
- shift de peso;
- olhar para os lados;
- gesto de conversa;
- movimento simples de uma mão;
- aceno;
- pequena inclinação de tronco;
- caminhada.

Não fazer animações exclusivas para cada NPC comum.

Cabelo, roupa e acessórios podem adicionar secondary motion quando barato e útil.

NPC combatente NÃO entra neste piloto, exceto para garantir compatibilidade futura com o mesmo rig.

==================================================
6. NPCs IMPORTANTES
==================================================

O sistema precisa permitir exceções futuras.

NPC narrativo/importante pode receber:

- rosto único;
- cabelo único;
- roupa única;
- acessório marcante;
- pequena variação corporal compatível;
- uma ou duas animações próprias.

Mas ainda deve reutilizar corpo/rig quando isso não prejudicar sua identidade.

==================================================
7. PILOTO VISUAL OBRIGATÓRIO
==================================================

Não produza dezenas de NPCs.

Crie apenas um piloto pequeno que prove o sistema.

Usando a MESMA base/rig, monte pelo menos 6 NPCs visualmente diferentes, por exemplo:

1. ferreiro;
2. comerciante;
3. guarda;
4. agricultor/trabalhador;
5. viajante;
6. NPC civil comum.

Pode usar masculino e feminino entre eles.

Eles devem parecer personagens diferentes principalmente por:

- cabeça;
- cabelo;
- roupa;
- acessórios;
- paleta;
- postura/contexto.

Não vale apenas trocar a cor da camiseta.

==================================================
8. PRÉVIA
==================================================

Criar uma página/revisão visual mostrando:

- corpo-base;
- módulos disponíveis;
- pelo menos 6 combinações;
- frente/3-4 quando útil;
- comparação dos NPCs lado a lado;
- versão pixelizada na escala aproximada do gameplay;
- pelo menos idle/gesto simples usando o rig compartilhado em alguns exemplos.

Mostrar claramente quais partes são compartilhadas e quais são modulares.

==================================================
9. QUALIDADE VISUAL
==================================================

Direção:

- corpo estilizado facetado;
- visual bonito mesmo antes de roupa;
- não parecer boneco feito de cilindros;
- silhueta legível;
- roupa deve ajudar a quebrar a forma;
- detalhes precisam sobreviver à redução para pixel;
- não exagerar microdetalhe que desaparece na escala final;
- personagem não deve ser chibi.

Priorizar leitura e identidade a tamanho de textura ou complexidade.

==================================================
10. PERFORMANCE / PRODUÇÃO
==================================================

O sistema precisa ser economicamente viável.

Evitar:

- rig novo por NPC;
- animação nova por NPC;
- mesh corporal novo por NPC;
- dezenas de materiais duplicados;
- peças que exigem ajuste manual exclusivo toda vez.

Objetivo:
combinar peças rapidamente e gerar variedade com baixo retrabalho.

==================================================
11. NÃO FAZER
==================================================

- não alterar gameplay;
- não alterar servidor;
- não alterar quests;
- não mexer em IA de NPC;
- não mexer em diálogo;
- não criar sistema procedural de gameplay;
- não refazer mapas;
- não criar uma população inteira;
- não trabalhar em inimigos/bosses nesta missão;
- não copiar personagens de Arcane ou qualquer outro jogo/série;
- referências externas servem apenas para princípios de forma/qualidade.

==================================================
12. VALIDAÇÃO
==================================================

Confirmar:

- módulos encaixam corretamente;
- rig compartilhado continua funcionando;
- roupas não quebram movimentos básicos;
- nenhum clipping grave em idle/caminhada/gesto;
- versão pixel continua legível;
- seis NPCs parecem suficientemente distintos;
- não há mudanças fora do escopo.

==================================================
13. ENTREGA
==================================================

Ao terminar:

1. criar preview visual;
2. registrar o que foi criado;
3. registrar módulos existentes;
4. registrar limitações;
5. atualizar docs/PROJECT_STATE.md;
6. atualizar documentação específica se necessário;
7. commit/push;
8. verificar o remoto antes de afirmar que foi enviado;
9. parar e aguardar aprovação estética do usuário.

NÃO expandir automaticamente para todos os NPCs do jogo.

STOP CONDITION:
piloto modular funcional + 6 NPCs distintos + preview pixelizado + validação do rig compartilhado.
Depois disso, PARE.

## Entrega verificada e limpeza

Produção enviada a `main` e `codex/npc-modular01`, commit `f46acff5377cf9ddb955d456ee2be5619436dd67`. HEAD remoto confirmado; 142 arquivos (124 binários) comparados ao remoto, com igualdade byte a byte nos binários e equivalência de finais de linha nos textos. Manifesto em `client/public/art-review/npc-modular01/delivery-validation.json`.

**Limpeza local BLOCKED:** revisão automática recusou a exclusão antes da execução com `blocked by policy`, sem motivo adicional. Nenhum arquivo removido, zero bytes liberados. Permanecem 519 arquivos / 18.413.387 bytes de renders temporários, cinco logs, um cache próprio e backup Blender reproduzível. Alvos conferidos dentro do checkout e sem reparse points. Não houve tentativa de contornar o bloqueio; pendências de limpeza das missões anteriores não foram repetidas. Fontes, prévia e saves preservados.
