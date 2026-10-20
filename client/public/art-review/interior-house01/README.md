# Casa do Vale — INTERIOR HOUSE01

Protótipo independente de arte e interação, **APROVAÇÃO VISUAL PENDENTE**.

Na raiz do repositório, com Node 24 e dependências instaladas:

```sh
npx tsx scripts/art/interior-house01.ts
npx vite --host 127.0.0.1 --port 5174
```

Abrir `http://127.0.0.1:5174/art-review/interior-house01/index.html`. Usar uma porta livre; um Vite já existente pode servir a mesma rota. A página precisa de HTTP local para carregar módulos/PNG; não abrir por `file://`. Não precisa iniciar servidor de jogo nem fazer login.

**Controles:** A/D ou setas movem o proxy; E próximo à porta alterna interior/fachada. No celular, segurar as setas e tocar o botão da porta. Recomeçar restaura o interior. Seletor de objetos mostra cada sprite isolado sobre transparência.

Baixo/Alto afetam somente o brilho e as partículas decorativas desta página. Ambos usam o mesmo canvas 480×272, coordenadas e sprites. Não são os presets do jogo. `prefers-reduced-motion` mantém os detalhes de luz estáticos.

Fontes originais:

- `scripts/art/interior-house01.ts` — oito receitas/atlases, reutilizando apenas o utilitário de rasterização `scripts/art/pixels.ts`.
- `assets/manifest.json` — dimensões nativas, quadros, pivôs e SHA256.
- `preview.js` — montagem fixa da sala, navegação demonstrativa e UI.
- `index.html` e `style.css` — página de revisão responsiva.

Os oito tipos são sala/fachada, porta, mesa, cadeira, cama, armário, lanterna e proxy. Decoração da parede, piso, janela e tapete fazem parte da sala; cerâmica e linho fazem parte da mesa. Não foram importadas imagens de chats ou de outros jogos.

O proxy é apenas referência humana de escala, sem relação com a Foundation02. O deslocamento ocorre em uma faixa livre à frente dos móveis; não há motor de colisões, mapas reais, rede do jogo, persistência, saves, inventário ou autoridade de gameplay. A fachada é outro quadro do cenário deste protótipo, não uma nova região.

Verificação focalizada, na raiz:

```sh
npx tsx tests/interior-house01.ts
```

O teste cria e fecha seu próprio Vite de prévia em loopback. Não cria servidor de jogo nem banco de dados.
