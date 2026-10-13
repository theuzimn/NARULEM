# NARULEM ART — Character Foundation 01

Entrega de 05/10/2026. Fundação 3D executada e validada, disponível como candidato no Animation Lab. **Aprovação estética do usuário pendente.** Não promover este corpo para o gameplay nem iniciar as armas antes dessa avaliação. A comparação visual é o critério de decisão; passar em testes não comprova, sozinho, o salto artístico solicitado.

## 1. Raiz real e continuidade

Raiz usada: `C:/Users/jessi/Documents/Codex/2026-09-30/files-pasted-by-the-user-quero/outputs/narulem`. Os comandos abaixo partem dela; os arquivos do pipeline usam caminhos relativos. Nenhuma cópia paralela do jogo foi criada. Git continua ausente; não houve commits, publicação nem alteração de saves.

Foram lidos integralmente `AGENTS.md` e os documentos de arte existentes. A referência original `../../work/beta4-input/narulem_3d_pixel_reference.png` e as pranchas `test-results/beta4/motion/` foram abertas. A referência orienta cabelo castanho assimétrico, casaco petróleo, couro e lenço de areia; nenhum sprite de outro jogo foi usado.

## 2–3. Blender encontrado e executado

Blender **5.2.2 LTS**, executável local `C:/Program Files/Blender Foundation/Blender 5.2/blender.exe`, fora do PATH. `where.exe blender` não encontrou entrada; a instalação comum foi localizada, a versão consultada e a execução background com `bpy` passou. Node 24.19.0 e Python 3.12.14 também foram conferidos.

A antiga afirmação de ausência do Blender descreve a entrega Beta 0.4 em 04/10, não o ambiente atual. O script legado `build_character.py` continua preservado e não foi usado para produzir o novo protagonista.

## 4. Arquivo editável

- `art/characters/foundation01/narulem_foundation01.blend`: cena real salva e reaberta; modelo, materiais, armature, câmera e três actions.
- `tools/character_pipeline/foundation01.py`: receita original que reconstrói a cena.
- `tools/character_pipeline/export_foundation01.py`: exporta o `.blend` editado sem reconstruir nem sobrescrever a fonte artística.
- `tools/character_pipeline/pack_foundation01.py`: pixelização, atlas, manifesto e comparação.
- `tools/character_pipeline/foundation-review.html`: fonte da galeria offline.

**Se editar o `.blend` manualmente, use o exportador.** Executar novamente o construtor substitui a cena gerada; guarde uma fonte de trabalho antes de reconstruí-la. Nenhum script abre a sessão interativa do artista.

## 5. Design e anatomia

Viajante original com cabeça e mandíbula modeladas, dois olhos, nariz, orelhas, cabelo em mechas assimétricas, ombros arredondados, tronco afunilado, cintura, quadril, dois braços/mãos, duas pernas/joelhos e botas com sola. Roupa: túnica petróleo com abas separadas, gola alta, faixa de couro diagonal, cinto, fivela, bolsa, braçadeiras, luvas com polegar e dedos agrupados, lenço com duas pontas.

A construção possui **74 objetos de malha e 3.540 vértices**. Perfis afunilados e volumes arredondados substituem a construção corporal retangular. A sombra do membro distante é mais escura para ajudar sua leitura. O modelo foi inspecionado em perfil, três quartos, frente e costas; essa inspeção levou à correção da gola e da metade distante do rosto, além de ajustes na postura e no cabelo.

## 6. Rig

**24 ossos** com hierarquia: root, pelvis, spine, chest, head, braços/antebraços/mãos, coxas/canelas/pés, quatro segmentos de lenço, duas abas e ponta de cabelo. Pesos por segmento preservam a estética facetada; todos os vértices têm associação válida e soma de pesos igual a 1.

Pernas são posicionadas por solução geométrica e gravadas como poses; não há controladores IK interativos prontos para animadores. O rig usa escalas compensatórias na hierarquia e variação de comprimento no tecido. Não deve ser descrito como pele contínua com deformação muscular ou rig de produção cinematográfica. As juntas usadas no Lab são projetadas dos ossos avaliados no `.blend` reaberto.

## 7. Três animações

| Action | Quadros exportados | FPS | Ciclo | Revisão |
|---|---:|---:|---:|---|
| ART01_idle | 16 | 8 | 2 s | Respiração, peso, balanço discreto de braços, cabelo e lenço |
| ART01_walk | 16 | 16 | 1 s | Apoio/passagem, joelhos, oposição dos braços e rotação de quadril/tórax |
| ART01_run | 16 | 24 | 0,667 s | Inclinação, flexão maior, passagem aérea, braços dobrados e tecido atrasado |

As actions contêm poses 1–16 e uma chave 17 igual à 1 para fechar o ciclo. A chave 17 não entra no atlas. O FPS de autoria está nas propriedades de cada action e no manifesto; o Blender abre em idle a 8 FPS. Não foram produzidas 50 faixas nem antecipadas animações de armas.

## 8. Render real

Cycles **CPU**, 8 amostras, transparência RGBA, 256×320, câmera ortográfica fixa (escala 2,36), sem denoiser. Materiais usam quatro bandas discretas determinadas pelas normais reais da superfície e uma direção artística fixa. São materiais de emissão com sombreamento cel calculado, não iluminação física de área. A luz de área da cena é referência de edição; não governa os materiais de emissão.

Os 48 renders finais foram refeitos pelo exportador depois de reabrir o `.blend`. Quatro renders maiores, 512×640, documentam o modelo por outros ângulos. O jogo continua 2D.

## 9. Conversão deliberada para pixel

Redução nearest-neighbor para 64×80, alpha binário a partir do limiar 128, **paleta global de 32 cores compartilhada pelos 48 quadros**, sem dithering, sem interpolação e sem recentralizar cada pose. A paleta é calculada conjuntamente para evitar variações de cor entre quadros. As bandas cel e a geometria são a base do contraste; não há filtro de desfoque, contorno dilatado ou retoque oculto sobre as fontes.

## 10. Exports e acesso

- `art/characters/foundation01/frames/{idle,walk,run}/00.png…15.png`: renders fonte.
- `art/characters/foundation01/projection.json`: contratos e juntas por frame.
- `art/exports/foundation01/{player.png,manifest.json}`: export revisável.
- `client/public/assets/characters/foundation01/{player.png,manifest.json}`: candidato do Lab.
- Atlas **1024×240**, 16 colunas, três linhas, pivot de comparação `(32,76)`.
- `test-results/art-foundation01/index.html`: galeria offline interativa, com pausa, anterior/próximo, 0,25/0,5/1/2×, espelhamento e juntas.
- `test-results/art-foundation01/frames-*.png`, `comparison-*.png/gif`: pranchas completas e comparações.
- `test-results/foundation01/`: capturas e resultado do teste do Animation Lab.

No jogo local com DEV autorizado: abrir **Animation Lab → Personagem → Foundation 01 · Blender → pixel**. O modo Beta permanece com suas 51 faixas; Foundation expõe somente três. Armas, hitboxes e normais ficam indisponíveis nessa prévia. O atlas é carregado sob demanda e pode ser recarregado; uma falha de export mostra erro recuperável no Lab. O corpo antigo segue no gameplay.

## 11. Comparação com Beta 0.4

Mesmo tamanho de quadro, escala de pixels, linha de apoio e albedo neutro, com Beta à esquerda e Foundation à direita. As comparações são alinhadas por fase; o tempo antigo é deliberadamente remapeado para comparar poses, e os tempos nativos estão informados. Não confundir esses GIFs com comparação de velocidade nativa.

Diferenças verificáveis: volumes 3D reais, silhueta corporal afunilada, cabeça/cabelo modelados, mãos e botas volumétricas, rotação corporal, percurso mais contínuo de joelhos/cotovelos e 16 poses distintas por ciclo. Foram inspecionados todos os quadros das três pranchas, os quatro ângulos do modelo e capturas de Lab com e sem juntas. Sobreposições de membros ainda acontecem em parte do ciclo lateral; não equivalem a ausência de membros na malha.

Esta é uma proposta visual para decidir a direção do protagonista. Não há aprovação estética atribuída ao usuário nem afirmação de equivalência às referências de qualidade.

## 12. Validação executada

- Blender: versão, execução, salvar/reabrir, materiais/armature/câmera, pesos, três actions, render das 48 poses e quatro ângulos a partir da fonte reaberta.
- Fechamento: malhas avaliadas nas chaves 1 e 17 idênticas nas três actions (erro máximo medido 0).
- Export: RGBA, dimensões, transparência, margens, 32 cores, 16 quadros distintos em cada faixa, juntas preservadas e hashes. GIFs reabertos para verificar número de frames e duração.
- Lab: carregamento sob demanda, falha/retry sem reabrir menu, três faixas/48 quadros, direções, pausa, anterior/próximo com retorno circular, velocidades, juntas, comparação e modo antigo; jogador real mantém posição, equipamento e região. Banco `:memory:`.
- Typecheck, build e lint passaram. Aviso de bundle Vite maior que 500 kB continua conhecido (~1,44 MB / 414 kB gzip).
- Galeria offline: imagens/controles e links conferidos; evidência em `review-validation.json`.

Resultados detalhados: `test-results/art-foundation01/blender-validation.json`, `export-validation.json`, `review-validation.json` e `test-results/foundation01/browser-results.json`. A bateria histórica de gameplay não foi repetida.

## 13. Limitações

Sem normal map do candidato, integração de combate/empunhaduras, transições entre estados, animação facial/piscar, dedos individuais ou malha contínua com pesos suaves. Os sprites já incluem a luz cel fixa. Não foram feitos playtest humano, avaliação externa de animador ou teste físico de GPU/celular. O ensaio do navegador foi Canvas headless. Revisão no retrato estreito é possível, mas o espaço de inspeção é menor; prefira desktop/galeria para anatomia.

O limite de aceitação artística pedido pelo usuário continua sendo uma decisão visual, não uma porcentagem que o pipeline possa medir. A fonte antiga e os saves estão preservados. O ZIP histórico Beta 0.4 não foi reempacotado como se esta missão fosse uma nova beta.

## 14. Reprodução e próxima continuidade

PowerShell, na raiz do projeto:

```powershell
$blenderArt = 'C:/Program Files/Blender Foundation/Blender 5.2/blender.exe'
$pythonArt = 'C:/Users/jessi/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/python.exe'
# Reconstruir a fonte somente quando essa for a intenção:
& $blenderArt --background --python tools/character_pipeline/foundation01.py
# Reabrir e exportar a fonte atual, preservando edições manuais:
& $blenderArt --background art/characters/foundation01/narulem_foundation01.blend --python tools/character_pipeline/export_foundation01.py -- --render --views
& $pythonArt -X utf8 tools/character_pipeline/pack_foundation01.py
npm run test:art01
npm run build
```

Próximo ponto: avaliar esta comparação com o usuário e refinar o protagonista conforme o feedback. Após aprovação da fundação, seguir ART 02 (start/stop/turn/jump/fall/land/dash/idles longos). Espada e armas continuam em ART 03/04. O agente Game não deve aplicar os três ciclos isoladamente ao gameplay, pois isso alternaria corpos incompatíveis nos estados restantes.
