# Configurações gráficas — Beta 0.4

Os perfis alteram apresentação local. Física, dano, número de inimigos, recompensas e snapshots continuam iguais. Auto sugere um perfil uma vez; escolher um perfil ou ajustar um controle é uma decisão persistida em `narulem:preferences:v4`. O arquivo v2 é migrado preservando volumes e conforto. Armazenamento bloqueado mantém os ajustes durante a sessão.

| Controle | Low | Medium | High | Ultra |
|---|---:|---:|---:|---:|
| Resolução interna | 75% | 100% | 100% | 125% |
| Limite inicial de FPS | 60 | 60 | 60 | 60 |
| Orçamento total de partículas | 36 | 72 | 128 | 208 |
| VFX | baixo | médio | alto | alto |
| Clima | baixo | médio | alto | ultra |
| Fundo | baixo | médio | alto | alto |
| Folhagem / parallax | não | sim | sim | sim |
| Primeiro plano | não | não | sim | sim |
| Água / partículas ambientais | não | sim | sim | sim |
| Luz dinâmica | não | sim | sim | sim |
| Normais WebGL | não | não | sim | sim |
| Feixes de luz | não | suaves | completos | completos |
| Sombras de ator | simples | simples | contato + altitude | contato + altitude |
| Transições UI | não | sim | sim | sim |

Uma edição gráfica cria o perfil Custom. Resolução varia de 50% a 150%, FPS de 30/60/120, partículas de 24 a 256. A taxa real depende da máquina e da taxa de atualização do navegador. O limitador conserva o tempo das atualizações omitidas. A interface HTML permanece em pixels CSS enquanto o mundo muda de resolução; a mira converte para a escala interna.

## Efeito de cada opção

- Animação do ambiente congela folhagem, água, fogo, chuva e movimento dos grupos ambientais; NPCs usam a pose parada. O combate permanece animado.
- Folhagem controla a rotação suave de grupos de árvores/arbustos e as gramíneas de uma única camada. Em Canvas, as copas usam deslocamentos inteiros de poucos pixels para evitar o custo de rotacionar grandes áreas transparentes por CPU. Não são criados milhares de tweens.
- Clima distribui o orçamento entre chuva/folhas e 2/4/7 bandas de névoa. Desativar remove sua camada visual, sem mudar o clima autoritativo ou condições da quest.
- Fundo reduz camadas distantes; parallax muda seus fatores de deslocamento. Primeiro plano reduz a camada próxima, com transparência contextual perto do personagem. Elementos necessários à leitura de segredos permanecem.
- Água controla ondulação da superfície do sprite; não é uma simulação de fluidos. Sombras são formas de contato/altitude dos atores, sem mapa de sombra dinâmico.
- Luz dinâmica usa halos estilizados em Canvas. Em WebGL, `Light2D` possui um pool limitado a 5 ou 8 fontes e uma reserva para contatos do combate. Normais são aplicadas ao personagem, armas e nove materiais do ambiente.
- Raios em Elyra são cones segmentados que partem de aberturas entre copas, modulados pelo vento e clima. São um efeito 2D; não são ray tracing, bloom ou volumetria física.
- Partículas compartilham um orçamento entre combate, clima, ambiente e folhas. Indicadores críticos de combate têm prioridade. Anéis/legendas/afterimages possuem pools separados pequenos e limitados, por serem indicadores de ação.
- Transições UI, tremor, flashes, alto contraste, tamanho da UI, opacidade touch, diário e chat têm aplicação real. Volumes geral/música/efeitos são buses separados.

## Renderers e medição

`?renderer=canvas` força o caminho compatível e mostra que iluminação por normais está indisponível. O laboratório ainda permite inspecionar o mapa RGB como imagem. Sem esse parâmetro, Phaser tenta WebGL e faz seu fallback suportado. Falha de arquivo ou carregamento sem progresso oferece recarregar e abrir em Canvas. Não há opção de bloom, SSAO ou pós-processamento fictício.

`window.__NARULEM_METRICS__` contém FPS de quadros efetivamente atualizados, renderer, perfil, resolução, partículas, objetos, fontes/feixes ativos e estimativa RGBA das texturas. `drawCalls` é `null`: não se converte quantidade de objetos em uma contagem inventada de draw calls. Heap JavaScript exclui memória do driver. Estimativa de textura não inclui cópias de driver, mipmaps nem overhead interno.

A inicialização mantém os atlas preparados disponíveis para mudar arma/perfil sem pausa. Isso ocupa memória também nos perfis baixos; carregamento sob demanda de atlas/normais é uma melhoria futura. Resultados medidos e limites do ambiente estão no relatório de validação e em `test-results/beta4/performance.json`.
