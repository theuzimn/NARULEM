# Changelog

## ART — Weapon Proxy 03 — 13/10/2026

- Piloto exclusivo do espadão: guarda baixa, percursos amplos das mãos, extensão de braços e preparação/recuperação mais longas em três ataques; defesa ajustada à nova guarda.
- Fonte Blender incremental e comparação pixelada 02/03, com tempo real, inspeção por fase e percurso das mãos. Ainda POLISH; aprovação estética pendente.
- Outras oito famílias e gameplay preservados. Processo e validação em `docs/WEAPON_PROXY_03_REVIEW.md`.

## ART — corrida atlética v4 — 12/10/2026

- Refinamento original de apoio/propulsão/recuperação de perna, braços e estabilidade do tronco, mantendo postura humana e16f/24fps.
- Fonte Blender e atlas versionados; comparação offline v3/v4 no atalho VER_ANIMACOES.cmd. Catálogo248entradas,14POLISH,zeroAPPROVED.
- Fonte/export/prancha/leitor offline/build verificados. Gameplay e versões anteriores preservados. GitHub pausado por pedido do usuário antes de commit/push.

## ART — estudo de referência — 12/10/2026

- Análise de 13 trechos do vídeo fornecido pelo usuário (356 capturas amostradas), além do panorama de seleção e das sete imagens estáticas únicas. Timestamps, cortes, oclusões e limites de timing registrados.
- Brief de autoria para postura humana/heroica, apoios, braços, relação corpo–arma, secundários e personalidade de NPCs em `docs/REFERENCE_VIDEO_STUDY.md`.
- Leitor offline reproduzível para evidências privadas, com passo por amostra, timestamps e notas, fora do runtime. Referências estáticas preservadas por hash na pasta de estudo.
- Bible corrigida para colocar a corrida heroica v3 na continuidade, preservando a v2 recusada apenas como comparação. Entradas, estados de produção e assets do catálogo não mudaram; nenhum clip novo produzido.

## ART — Animation Bible / corrida heroica — 05/10/2026

- Catálogo de 247 entradas, cobrindo os 224 IDs solicitados e dez transições, mais referências/candidatos; 14 filtros no Lab e estados de produção explícitos. Nenhuma aprovação automática.
- Rig Blender de 30 ossos, torso lombar/torácico, pescoço, cabelo e bolsa; nove clips v2 exportados com pranchas, GIFs e revisão quadro a quadro.
- `ART_run_heroic_v3` responde à rejeição da silhueta feral da v2: coluna mais alinhada, quadril mais alto, cabeça reposicionada, braços mais abertos e mesma cadência de 16f/24fps. V2 preservada para comparação.
- Corrigida inversão de orientação ao cruzar uma direção vertical do osso; v3 usa quaternions consecutivos compatíveis.
- Lab carrega exports sob demanda, distingue planejamento de sprites reais, segura o último quadro de one-shots e oferece retry. Galeria v3 independente disponível pelo HTML/atalho Windows, sem login no jogo.
- Aéreo/dash continuam rascunhos de autoria não exportados; estados/armas seguem a ordem gradual. Gameplay, servidor e saves preservados.

## ART 01 — Character Foundation — 05/10/2026

- Modelo original editável em Blender 5.2.2 LTS, rig de 24 ossos, três actions e 48 renders reabertos e validados.
- Conversão cel/nearest com paleta global de 32 cores; atlas separado de 1024×240, quadros 64×80 e juntas reais projetadas da câmera.
- Animation Lab com seleção Beta/Foundation, comparação por fase, carregamento sob demanda e recuperação de export ausente. Enquadramento recalculado ao redimensionar.
- Galeria offline, pranchas, GIFs, quatro vistas do modelo e documentação em `docs/CHARACTER_FOUNDATION_01.md`.
- Candidato sem armas/normais, sujeito à avaliação estética. Gameplay, corpo legado, saves e versão 0.4.0 preservados.

## BETA 0.4 — 04/10/2026

### Added
- Fluxo de boot, menu, credencial Continuar, conexão em etapas e recuperação de falhas.
- Animation Lab local com quadro a quadro, velocidade, direção, cenários e guias.
- Scripts de fundação Blender e empacotamento offline; modelo 3D ainda não executado.

### Changed
- Preferências v4 com migração aditiva; 51 faixas e dez atlas de combate por família.
- Dano continua autoritativo, com janelas e fases compartilhadas com a apresentação.

### Fixed
- Empunhadura secundária, cotovelos na morte, poses aéreas repetidas e prompt sobre o ator de laboratório.
- Recuperação após autenticação recusada, prazo para primeiro snapshot e entrada somente após recursos reais.
- Limite de FPS conserva o tempo transcorrido entre quadros omitidos.

### Character
- Herói humanoide original de 64×80, casaco petróleo, lenço bege e rig articulado editável.
- Mapas normais 2.5D aproximados para corpo, armas e nove materiais do cenário.

### Animation
- Início de caminhada/corrida, virada, ápice, aterrissagem forte, dano pesado, knockback e gestos de interação.
- Cadeia AFK com variação; fontes, tiras, GIF e revisão ordenada de 41 faixas corporais.

### Combat
- Buffer autoritativo de 140 ms e regras de cancelamento por fase, com descarte em interrupções.
- Sete famílias corporais, mãos/ponta compartilhadas, dupla empunhadura e trilhas na janela ativa.

### Presentation
- Câmera, hitstop, flashes e feedback por superfície; limites de conforto configuráveis.
- Ilustração original do vale no menu e feedback de carregamento sem temporização fictícia.

### Graphics
- Low/Medium/High/Ultra/Custom/Auto, resolução interna e limites de FPS/partículas reais.
- Light2D limitado a oito fontes, alternativa Canvas e prévia RGB dos normais.

### Environment
- Vento coerente entre grupos, chuva, névoa, água, fogo, folhagem e feixes segmentados em Elyra.
- Culling explícito de props e transparência contextual do primeiro plano.

### UI
- Cinco categorias de ajustes, foco por teclado, créditos, controles e persistência local.
- Mensagens de erro, retry e saída para renderer compatível.

### Performance
- Orçamentos compartilhados de partículas, pools limitados e cadência de atualização ambiental.
- Canvas usa deslocamento inteiro de folhagem em vez de rotacionar grandes texturas transparentes.
- Métricas distinguem FPS real, heap, estimativa de textura, objetos e draw calls indisponíveis.

### Mobile
- UI responsiva, escala, opacidade de controles e regressão de joystick/ações em retrato e paisagem.
- Validação em emulação Chromium; aparelho físico não testado.

### Known Issues
- Blender não disponível: sprites são produzidos pelo rig 2D; nenhum render 3D concluído é alegado.
- Mira vertical extrema não possui poses corporais correspondentes. Normais são aproximados.
- Todos os atlas ficam residentes; memória de textura não diminui proporcionalmente ao perfil.
- Resultados de WebGL, desempenho e demais limites estão em VALIDACAO.md e RELATORIO-BETA-0.4.md.

## BETA 0.3 — 02/10/2026

### Added
- Atlas com 12 macro-regiões e mapa local; bíblia geográfica com 15 dimensões por território.
- Bosque de Elyra, 3.600 unidades de largura, nove plataformas e duas conexões.
- Flora, quest Memória das Raízes, três totens, segredo elevado e quatro itens regionais.
- Espinheiro Errante, Lobo da Névoa e Ancião Florescente (elite).
- Ambiente regional sincronizado: céu aberto, chuva, névoa e vento.

### Changed
- Quarenta faixas de animação, incluindo cadeia AFK, dez guardas e ferramentas.
- Novos campos de descoberta e quest migram de forma aditiva dos saves anteriores.
- Ferramentas locais permitem prévia de animação e clima temporário.

### Fixed
- Limites de 1.600 unidades em inimigos, knockback e projéteis ao expandir regiões.
- Sombra sobre plataformas e câmera vertical durante exploração das copas.
- Sobreposição de nomes no atlas e excesso de detalhes no fundo de Elyra após inspeção.
- Recuperação do martelo acima do chão e avisos de boss sem rerasterizar texto a cada quadro.

### Visual
- Redesign incremental do viajante, expressões, cabelo, capa, material e juntas.
- Tiles, árvores, samambaias, poças, arcos, totens, flor e ninho originais de Elyra.
- Camadas de fundo, luz suave, impacto angular e poeira da freada/corrida.

### Combat
- Curvas contínuas por tipo de golpe, trail pela ponta e duas mãos com encaixes reais.
- Hurt de criaturas refinado; elite com telegraph, ondas, golpe no chão e resistência ao stagger.
- Janelas, stamina, dano e progressão continuam sob autoridade do servidor.

### Weapons
- As 30 armas e dez categorias permanecem; stances e gestos de ferramenta próprios.
- Novos materiais regionais sem acrescentar crafting nesta versão.

### UI
- Atlas em pergaminho, seleção acessível, zoom e separação entre regiões presentes/futuras.
- Diário regional, condição climática, indicação de elite, retorno visual de stamina/cooldowns.
- Diário touch recolhível, feedback de botões e controles mínimos de 44 pixels.

### Known Issues
- Dez macro-regiões ainda são planos; física lateral usa plataformas e volumes simplificados.
- Aliados podem se sobrepor; não há reconexão automática nem recuperação de conta.
- Canvas por CPU não representa desempenho WebGL; celular/GPU físicos e audição real pendentes.
- Aviso de bundle do Phaser permanece; medições da versão estão em VALIDACAO.md.
- 53 tipos de item para 48 espaços, sem descarte/baú; recompensas únicas excedentes ficam pendentes.


## BETA 0.2 — 01/10/2026

### Added
- Pipeline editável de pixel art com PNGs incluídos, manifest, folha de contato e catálogo gerado.
- Preferências locais, diagnóstico de renderização e benchmark reproduzível.
- Weapon Lab autorizado pelo servidor apenas em desenvolvimento local.

### Changed
- Alpha evoluída dentro de client/server/shared; arquitetura de rede e repositório SQLite preservados.
- Inventário aumentado de 24 para 48 espaços. Saves antigos recebem migração aditiva.
- Ferreiro e suporte da caverna passam a fornecer coleções de armas.

### Fixed
- Bandeirolas com corda e dois postes ancorados no chão.
- Arma acompanha a mão por quadro, em vez de flutuar junto ao corpo.
- Arbustos deixam de esconder os combatentes; nomes próximos a NPCs sobem para evitar sobreposição.
- Enquadramento desktop corrigido para reduzir o subsolo vazio; pixels arredondados também no retrato.
- Trocar arma não reinicia cooldown nem cancela gratuitamente a recuperação.
- Recompensas únicas adicionais ficam pendentes quando falta espaço.

### Visual
- Herói/NPCs redesenhados, inimigos maiores e Guardião de 192×240.
- Novas árvores, casas e 18 tipos de elementos de cenário; texturas de couro, pergaminho e metal.
- Entrada, fases e morte do boss; camada de fase cobre o campo inteiro.

### Combat
- Ataques autoritativos com preparação, fase ativa e recuperação; mira travada ao iniciar.
- Um contato por alvo/intervalo, dois contatos programados nas adagas, corredor de estocada e arcos distintos.
- Stamina, stagger, recuo e técnica Q por categoria; dash cancela o golpe sem devolver custo/cooldown.
- Animações de corpo e arma, parry/perfect distintos, hit-stop local, trilhas curtas, poeira e pós-imagens.

### Weapons
- Dez categorias e 30 armas inéditas, mais Espada de Teste compatível com a alpha.
- Sprites, ícones, stats, pivôs, materiais, lore e fontes de obtenção definidos em dados.
- Equipamento sincronizado e persistido. Picareta2× mineração; katana+4 stamina no perfect.

### UI
- HUD, retrato, barras, arsenal equipado, bolsa e cartões com comparação.
- Raridade comunicada por nome e símbolo, além da cor.
- Cinzel e Alegreya Sans locais, com licenças OFL incluídas.
- Áudio separado em três volumes; tremor, flashes, qualidade, escala e tela cheia.
- Toque em retrato/paisagem e alvos de ação de pelo menos44px.

### Known Issues
- Validação gráfica automatizada usa Canvas/CPU; desempenho em WebGL e celulares físicos ainda não medido.
- Áudio procedural não passou por audição em dispositivo físico; não é mixagem final.
- Armas ainda requerem balanceamento com jogadores. Alcances e hurtboxes são volumes de gameplay, não colisão por pixel.
- Jogadores podem ocupar a mesma posição e sobrepor sprites. Não há separação física entre aliados.
- Não há crafting, venda/descarte, recuperação de conta ou reconexão automática.
- Bundle Phaser gera aviso de tamanho no Vite; build concluída sem erro.
