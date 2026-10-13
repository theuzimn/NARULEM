# Pipeline de arte — Beta 0.4

**Atualização ART 01, 05/10/2026:** Blender 5.2.2 LTS está disponível e foi executado. A fundação real está em `art/characters/foundation01/narulem_foundation01.blend`, com pipeline novo `foundation01.py` → `export_foundation01.py` → `pack_foundation01.py`. Seus três ciclos são candidatos separados no Lab. Consulte [Character Foundation 01](CHARACTER_FOUNDATION_01.md). O texto a seguir documenta a produção histórica da Beta 0.4 jogável, preservada.

A arte da Beta 0.4 é original e reproduzível por `npm run assets`. Em 04/10, Blender não havia sido encontrado. Portanto, **os sprites jogáveis dessa entrega vêm do rig 2D articulado e da rasterização procedural**, não de renders 3D. O script Blender legado era preparação offline. `npm run assets` não reconstrói os exports ART 01; use o pipeline específico acima.

## Fonte e reprodução

- `shared/animation-data.ts`: 51 faixas, 10 posturas, juntas, poses, inclinação das armas e encaixes. Os ataques possuem 8 poses, separadas em 3 de preparação, 3 de contato e 2 de recuperação.
- `scripts/art/hero.ts`: corpo humano de aproximadamente 74 px, rosto, pescoço, ombros, cintura, pernas, braços, botas, casaco azul petróleo e lenço bege. A hierarquia desenha membros distantes, roupa, membro próximo e cabeça.
- `scripts/art/characters.ts`: seleção de personagem/NPC; os NPCs mantêm a fonte anterior.
- `scripts/art/weapons.ts`: armas originais, pivot `(24,72)` em imagens 96×96.
- `scripts/art/normals.ts`: aproximação 2.5D das normais a partir de máscara e relevo largo; não equivale a um bake físico de um modelo 3D.
- `scripts/generate-assets.ts`: exportação de albedo/normais, atlas de combate por categoria, ícones, ambiente e manifesto.
- `scripts/motion-review.ts`: tiras corpo + arma para revisão das dez famílias.

Execute `npm run assets`, `npx tsx scripts/motion-review.ts` e `npm run build`. O manifesto acompanha a origem e a geometria. As tiras estão em `test-results/beta4/motion/`; cada faixa pode ser inspecionada quadro a quadro no Animation Lab local.

## Contratos de exportação

O atlas principal tem 512×4080 px: 8 colunas de 64×80, 51 linhas, sem interpolação. Dez atlas adicionais de combate têm 512×720 px, 9 linhas cada. A altura fica abaixo de 4096. Imagens normais usam exatamente as mesmas dimensões e alpha. O personagem pode ser substituído por imagens produzidas em Blender mantendo esses contratos e o ponto de apoio central inferior.

`handAttachment` converte juntas para o espaço do ator. Armas seguem `weaponAngle` da pose, com espelhamento aplicado uma única vez. A segunda mão das armas pesadas e longas é resolvida sobre o cabo; testes toleram até 1,5 px de arredondamento. As trilhas amostram a ponta renderizada durante a janela ativa, com histórico de até sete pontos. O servidor mantém sua própria geometria de acerto; o desenho não determina dano.

A direção vertical livre da mira continua governando o acerto autoritativo. As poses são faixas laterais e não possuem variantes verticais de corpo inteiro. Essa diferença visual precisa de uma etapa futura de mira/IK, particularmente em ângulos extremos; não é ocultada por efeitos.

## Checklist de revisão de uma nova animação

1. Silhueta e anatomia em cada pose: duas pernas e dois braços, admitindo sobreposição natural.
2. Apoio dos pés, centro do quadril, preparação, contato e recuperação.
3. Contato de punhos com o cabo em ambas as direções.
4. Movimento da ponta e janela ativa com guias ligadas; VFX desligados para revisar o corpo.
5. Albedo e normal alinhados, alpha limpo, nenhuma amostra vazando de uma célula para outra.
6. Reprodução 0,25×, 0,5×, 1× e 2×, seguida de comparação no mundo e em tela de toque.

Use fontes próprias ou licenciadas. Não há sprites extraídos de outros jogos. As fontes tipográficas e dependências estão documentadas em `THIRD_PARTY.md`.

## Adicionar uma faixa ou uma família

1. Defina nome, linha, quantidade de quadros, FPS e loop em `ANIMATIONS`, preservando as faixas já referenciadas. Se o atlas exceder 4096 px, divida-o; não aumente silenciosamente a exigência de textura.
2. Escreva a pose em `characterPose`: primeiro quadril, pés e tronco; depois cotovelos, punhos, roupa e cabelo. Para ação de arma, ajuste a trajetória e o segundo apoio em conjunto.
3. Associe a faixa à máquina de estados (`animation-state.ts`) ou ao `animationKey` da definição compartilhada da arma. Durações de preparação/contato/recuperação pertencem ao servidor.
4. Para nova família, acrescente sua guarda e `WEAPON_GRIPS`, desenhe o albedo em `scripts/art/weapons.ts` e declare pivô, escala e ponta em `shared/weapons.ts`. Confirme a mão principal, a secundária quando usada e ambas as direções.
5. Regenere assets e tiras, confira normal/albedo com dimensões iguais, revise no Animation Lab sem trilhas e execute os testes de animação/combate. Só então calibre VFX e som.

O caminho Blender futuro, incluindo modelagem, câmera, redução de resolução, paleta e limpeza manual, está em [CHARACTER_3D_TO_PIXEL.md](CHARACTER_3D_TO_PIXEL.md). O caminho executado desta versão mantém cores inteiras desenhadas diretamente em pixels; não aplica filtro de pixelização a uma imagem arbitrária.
