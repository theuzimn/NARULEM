# Weapon Proxy 01 — revisão de corpo e arma

**Continuidade de 13/10/2026:** as fontes Blender nessa mesma pasta receberam o polish incremental [Weapon Proxy 02](WEAPON_PROXY_02_REVIEW.md). Os pixels e relatórios de Proxy 01 continuam como comparação histórica; seus hashes de fontes referem-se ao commit `805279a21ffd05574c2639c21552d322976fbdf9`, não às fontes atuais já editadas. Não reexecutar o construtor antigo para continuar a revisão 02.

Missão exclusivamente visual, baseada na prancha `docs/references/weapon_proxy_reference_board.webp`. Os modelos são grayboxes originais de silhueta/proporção: uma espada funcional, espadão, adaga, foice, machado, pá, varinha, cajado e duas manoplas formando uma família. Sem textura, raridade, VFX ou som final.

## Fontes e revisão

- Fontes editáveis: `art/weapons/proxy01/<familia>.blend`, nove arquivos comprimidos, cada um com o personagem, o proxy e cinco actions.
- Rig reutilizado: Traveler ART01, 30 ossos, fonte motion-v4 preservada. A altura do personagem continua próxima de 1,9 m; lâminas/cabos variam de aproximadamente 0,4 a 1,7 m.
- Receita: `tools/character_pipeline/weapon_proxy01.py`, usando o solver existente `motion_rig.py`.
- Exportador pixel: `tools/character_pipeline/pack_weapon_proxy01.py`, reutilizando alpha, paleta e quantização do pipeline Foundation.
- Galeria autônoma: `client/public/art-review/weapon-proxy01/index.html`. Funciona por arquivo local, sem login/servidor, e pelo caminho `/art-review/weapon-proxy01/index.html` quando o Vite já estiver em execução.
- Cada família tem atlas, GIF e comparação Blender/pixel; `families.gif` compara as nove. Os assets ficam somente nessa pasta de revisão, sem cópia paralela de exports e sem substituir assets jogáveis.

## Conteúdo e intenção

Cada família contém `stance_idle`, `attack_01`, `attack_02`, `attack_03` e `defend_parry_test`: 45 clips, 16 quadros exportados por clip, total de 720 quadros. A postura fecha com uma chave 17 não exportada. Ataques e defesa retornam à guarda e seguram a pose final no player. A sequência de três ataques é uma proposta visual; não define combo autoritativo.

| Família | Ataques e identidade | Empunhadura | FPS visual de ação |
|---|---|---|---:|
| Espada | corte descendente, retorno ascendente e estocada | uma mão, contraposição do braço livre | 24 |
| Espadão | preparação ampla, varrida reversa e subida pesada | duas mãos, base mais baixa | 18 |
| Adaga | entrada curta, corte próximo e golpe oblíquo | uma mão, alcance curto e retorno rápido | 30 |
| Foice | arco amplo, varrida de retorno e puxada do gancho | duas mãos no cabo longo | 20 |
| Machado | descida da cabeça, corte reverso e impacto oblíquo | uma mão, compressão de quadril marcada | 22 |
| Pá | escavação ascendente, empurrão do cabo e golpe descendente | duas mãos, uso utilitário | 21 |
| Varinha | indicação curta, extensão frontal e gesto alto | gesto compacto com intenção do torso | 22 |
| Cajado | estocada, varrida e alavanca descendente | duas mãos e extremidades funcionais | 23 |
| Manoplas | direto, cruzado da mão oposta e subida | punhos presos às duas mãos | 28 |

A postura usa 8 FPS em todas as famílias. A fonte abre nessa postura a 8 FPS; ao selecionar outra action no Blender, ajustar o FPS da cena ao valor da propriedade `fps` da action. Esses números são apenas tempos autorais de revisão; nenhum frame data, custo, dano, parry, hitbox ou cooldown do jogo foi alterado. O GIF conjunto alinha fases para comparação; os GIFs individuais e cartões da galeria conservam os tempos autorais.

## Corpo, grips e câmera

O quadril desloca peso, as pernas comprimem e dão um passo com elevação durante avanço/retorno, o peito contrapõe a cintura e os braços alcançam os grips por um solve de dois segmentos sem alongamento. Cachecol, cabelo e bolsa recebem acompanhamento moderado do movimento. A espada foi produzida e inspecionada antes das outras famílias; nessa revisão aumentou-se a transferência de peso e a participação da base.

`weapon_root` é filho rígido do osso da mão direita, com bind constante; não tem curvas de rotação independentes. `grip_primary`, `weapon_tip` e `trail_base` são filhos do proxy. Espadão, foice, pá e cajado têm `grip_secondary`. O cajado também tem `trail_butt`. As manoplas usam `weapon_root_left`, `grip_primary_left` e `knuckle_left/right`, evitando uma ponta de lâmina sem significado.

O plano do cabo se afasta do torso ao girar para guardas horizontais. A posição da mão de apoio é resolvida sobre o grip secundário em cada quadro autoral. A tolerância técnica é de 0,5 mm (menos de 0,02 pixel nesta câmera); o máximo efetivamente medido fica em `validation.json`.

Câmera ortográfica fixa para todas as famílias, com espaço para lâminas longas. Render Cycles CPU RGBA 288×256, reduzido por nearest-neighbor para 144×128, alpha binário e uma paleta conjunta de 32 cores, sem dithering. A margem maior é exclusiva da revisão de armas; não muda o contrato 64×80 do personagem jogável. Não há recentralização por quadro nem blur no player. A comparação Blender/pixel conserva um único render representativo por família; os renders intermediários são descartáveis.

## Reprodução

Executar da raiz do repositório, usando o Blender instalado e Python com Pillow:

```text
blender --background --python-exit-code 1 --python tools/character_pipeline/weapon_proxy01.py -- --proxies
blender --background --python-exit-code 1 --python tools/character_pipeline/weapon_proxy01.py -- --family sword
python tools/character_pipeline/pack_weapon_proxy01.py --family sword
# Revisar espada antes de seguir família por família.
blender --background --python-exit-code 1 --python tools/character_pipeline/weapon_proxy01.py -- --family all
python tools/character_pipeline/pack_weapon_proxy01.py
node tools/character_pipeline/check_weapon_proxy01.mjs
```

`--proxies` reconstrói as nove fontes; `--family` recria as actions dessa família. Não executar esses comandos sobre edição manual que se deseje preservar. Para exportar um `.blend` editado sem reautorar a animação:

```text
blender --background --python-exit-code 1 --python tools/character_pipeline/weapon_proxy01.py -- --family sword --export-only
python tools/character_pipeline/pack_weapon_proxy01.py
```

O pack completo espera os renders das nove famílias; reconstruí-los com `--family all --export-only` após a limpeza. `--family sword` no pack cria uma revisão parcial e substitui o índice: usar o pack completo antes da entrega final.

## Validação e limites

Evidências compactas na pasta de revisão: `validation.json` (fontes, atlas, contagens, grips, alpha, paleta e enquadramento) e `browser-validation.json` (player offline, 45 clips, controles e viewport estreita). Pranchas de todos os quadros e logs brutos são evidências temporárias locais, não outra biblioteca de assets.

Estado artístico: **BLOCKOUT, aprovação estética pendente**. O rig herdado usa pesos de segmentos e poses resolvidas; não foram adicionados controladores IK de artista ou dedos articulados. As manoplas cobrem a mão simplificada existente. A validação do grip se refere aos quadros autorais exportados, não a todo subframe de uma edição futura. Sem solver de colisão de malhas, integração ao gameplay, VFX, sons ou avaliação de combate real. A inspeção visual continua necessária ao editar o arquivo.

Não houve necessidade de mudar contratos de lógica. Estas nove famílias são ferramentas de produção e não redefinem o arsenal canônico. Fontes anteriores, corrida v4, catálogo de animações jogáveis, servidor, inventário, mapas, menus e HUD permanecem preservados.

Após o envio verificado ao GitHub, limpar apenas `test-results/weapon-proxy01` e caches desta missão identificados; conservar as nove fontes comprimidas e a pasta única de revisão no checkout. Não apagar saves, referências privadas nem outros resultados históricos para esta missão.

## Entrega e limpeza — 13/10/2026

Arquivos enviados a `theuzimn/NARULEM`, branch `main`, commit `805279a21ffd05574c2639c21552d322976fbdf9`. HEAD remoto e hashes das fontes/atlas reconferidos depois do envio. Resumo da missão em `tasks/archive/2026-10-13-codex-weapon-proxy01.md`; lane visual IDLE, aprovação estética pendente.

**Limpeza local bloqueada:** a política de execução recusou a remoção da pasta temporária, inclusive a tentativa simplificada com caminho literal, retornando apenas `blocked by policy`. A pasta `test-results/weapon-proxy01` foi conferida dentro do checkout, ignorada pelo Git e sem reparse points; permanecem 773 arquivos / 27.514.783 bytes. Permanecem também os caches `motion_rig.cpython-313.pyc` e `pack_foundation01.cpython-312.pyc` em `tools/character_pipeline/__pycache__/`, 46.268 bytes. Nenhuma remoção foi executada e o espaço liberado foi 0 bytes. Não contornar a recusa por outra ferramenta. As fontes editáveis e a prévia útil continuam preservadas no checkout e no GitHub.
