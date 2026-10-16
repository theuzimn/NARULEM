# NPC modular 01 — piloto visual

Missão explícita de 16/10/2026, lane Codex. **POLISH, aprovação estética pendente.** A tarefa do espadão 05c foi preservada integralmente em `tasks/pending/weapon-proxy05c.md`; não foi executada. Este piloto não substitui NPCs do gameplay.

## O que existe

Fonte editável: `art/characters/npc-modular01/narulem_npc_modular01.blend`. Receita: `tools/character_pipeline/npc_modular01.py`. Uma malha corporal contínua original, com duas formas compatíveis (`Basis` masculina e shape key `Female`), um armature de 25 ossos, 11 sockets e nove materiais reutilizados. As bases facetadas estavam definidas como direção, mas ainda não existiam como fontes próprias no snapshot inicial; foram construídas nesta missão sem alterar o herói Foundation/motion nem as fontes de armas.

O corpo tem proporções humanas completas, cerca de 1,86 m na autoria, cabeça de aproximadamente 0,25 m, cintura, pelve e articulações modeladas. A superfície é unificada e reduzida em planos; não usa esferas aparentes nas juntas. As duas variantes compartilham topologia, pesos, comprimentos dos ossos e actions. A forma feminina altera discretamente cintura, pelve e tórax; a roupa continua sendo a principal fonte de volume e identidade.

## Seis combinações, uma biblioteca

| Preset | Base | Diferenças principais |
|---|---|---|
| Oren / ferreiro | Masculina | Rosto amplo, cabelo curto, barba longa, avental, botas, luvas, martelo no cinto |
| Nália / comerciante | Feminina | Rosto oval, cabelo preso, colete, saia dividida, bolsa, medalhão |
| Íria / guarda | Feminina | Rosto angular, cabelo curto, peitoral, capacete aberto, tabardo e luvas |
| Tavo / trabalhador | Masculina | Rosto oval, cabelo médio, bigode, chapéu de palha, calça curta, sandálias, foice |
| Sera / viajante | Feminina | Rosto angular, cabelo longo, casaco, mochila, lenço e botas |
| Beren / civil | Masculina | Rosto amplo, cabelo médio grisalho, barba curta, colete, bolsa e sapatos |

Nomes são rótulos deste estudo, sem criar NPC narrativo, diálogo ou quest. A guarda demonstra roupa de profissão; não recebeu comportamento ou animação de combate.

São **33 módulos**: três rostos, quatro cabelos, três pelos faciais, duas camisas, quatro camadas externas, três peças inferiores, três calçados e onze acessórios. `none` é ausência de peça, não um asset. O catálogo da prévia mostra cada peça real isolada e a quantidade de presets que a reutilizam. Os mesmos nove materiais mudam de paleta entre as montagens; não há textura exclusiva por NPC.

As peças de roupa usam pesos no mesmo esqueleto; acessórios rígidos usam o osso adequado. Os sockets padronizam cabeça, cabelo, chapéu, torso, cintura, mãos L/R, costas, laterais L/R e ferramenta. O modelo salvo abre no ferreiro; `configure()` troca a montagem sobre os mesmos datablocks, sem recriar malha ou action. Presets completos ficam no metadata da cena e no manifesto de exportação. Uma combinação nova deve respeitar os slots e ser revisada: este piloto não promete que todas as permutações arbitrárias de chapéu/cabelo/camadas sejam compatíveis.

## Movimento e exportação

Oito actions comuns: `idle`, `shift`, `look`, `gesture`, `hand`, `wave`, `bow` e `walk`. Idle/gesto/caminhada foram renderizados para todos os seis presets: **432 quadros, 18 atlas**. Os outros cinco clips são fontes editáveis verificadas estruturalmente, ainda sem revisão pixelada completa.

24 quadros por clip, idle/gesto a 12 fps e caminhada a 24 fps; chave 25 fecha o loop e não é exportada. Corpo, membros e roupas usam o mesmo movimento em todos os presets. Cabelo, abas e mochila possuem movimento secundário por ossos compartilhados. Não há animação exclusiva por NPC.

Pipeline: fonte salva e reaberta → Cycles CPU com materiais em faixas calculadas pelas normais → RGBA 192×256 → nearest-neighbor 96×128 → paleta global de até 64 cores/alpha binário. Vistas de autoria 384×512, frente/3⁄4/lado/costas. Iluminação estilizada gravada no albedo, sem normal map novo. As dimensões são uma aproximação de revisão do gameplay, não uma integração de escala aprovada no mundo.

Prévia: `client/public/art-review/npc-modular01/index.html`. Seis personagens lado a lado, detalhe selecionável, 1×/0,5×, pausa/stepping, escala nativa/ampliada, três clips, bases, vistas e catálogo. A página pode ser servida pelo Vite existente em `/art-review/npc-modular01/index.html` ou aberta offline.

## Validação e limites

`validation.json` registra reabertura da fonte, um rig comum, pesos normalizados, matrizes finitas, ausência de escala dos ossos e fechamento dos oito ciclos em 2.352 amostras. `attachment-validation.json` registra sockets, continuidade entre segmentos, apoio e distância dos punhos ao envelope do torso para os três clips exportados. `export-validation.json` e `browser-validation.json` registram integridade dos pixels e funcionamento da prévia. Os relatórios da fonte e do export final apontam para SHA256 `6ddbb4c4e32c40060ce89dc6f2b7ac46d5f6d49c8bd7a524861f2725a9daf680`. Export final: 61 cores globais, alpha binário, sem recorte na borda. O navegador percorreu os 432 quadros e confirmou 1×/0,5×, pausa/stepping, loop, filtros de módulos, imagens/hashes, desktop/390 px, HTTP200 e zero erros JS.

A auditoria adicional passou em 864 amostras: erro máximo dos sockets 6,07e-8 m, descontinuidade máxima dos segmentos 1,33e-6 m; o apoio inferior ficou entre 0,021696 e 0,022000 m no sistema de autoria (sola nominal em0,022 m). Um excesso de alcance de 13 mm encontrado inicialmente foi corrigido baixando a pelve 3,5 cm, sem aumentar tolerâncias.

Pranchas de movimento, vistas e pixels em escala nativa foram inspecionados. A máscara interna do corpo foi corrigida para manter canelas/tornozelos visíveis sob saia, calça curta e sapatos. Máscaras de pele coberta são uma ferramenta padrão de montagem de roupas; não substituem a inspeção dos membros visíveis.

Limites: rosto simples, mãos sem dedos articulados, marcha ainda econômica, saia dividida deformada pelos ossos e ausência de simulação de tecido. A checagem de punho/torso é discreta e não constitui prova contínua de colisão de todas as superfícies. Escalas e variações corporais extremas, combinações não demonstradas e clips adicionais exigem nova revisão. O rig é compartilhado pelos NPCs deste piloto; não foi declarado intercambiável com o rig antigo do herói sem retarget. NPCs importantes poderão acrescentar módulos/actions próprios sobre esta estrutura em missão futura.

Não houve mudança em gameplay, servidor, IA, diálogo, quests, mapas, saves, catálogo de animações do herói ou assets jogáveis. Nenhum inimigo/boss/população adicional foi produzido. Testes históricos do jogo não foram repetidos.

## Reprodução

Com Blender 5.2 e Python/Pillow disponíveis, a partir da raiz do repositório:

```text
blender -b -t 2 --python-exit-code 1 --python tools/character_pipeline/npc_modular01.py -- --build --validate --stills --render
blender -b -t 2 --python-exit-code 1 --python tools/character_pipeline/audit_npc_modular01.py
python tools/character_pipeline/pack_npc_modular01.py
node tools/character_pipeline/check_npc_modular01.mjs
```

`--build` recria somente a fonte dedicada do piloto: não usar após edição manual sem preservá-la. Para reexportar uma fonte editada manualmente, omitir `--build`. Renders intermediários vão em `test-results/npc-modular01`, fora do Git. As fontes, receitas, atlas e evidências finais vão ao repositório. Parar no piloto e aguardar avaliação estética.


## Entrega verificada e limpeza

Produção enviada a `main` e `codex/npc-modular01`, commit `f46acff5377cf9ddb955d456ee2be5619436dd67`. HEAD remoto confirmado; 142 arquivos (124 binários) comparados ao remoto, com igualdade byte a byte nos binários e equivalência de finais de linha nos textos. Manifesto em `client/public/art-review/npc-modular01/delivery-validation.json`.

**Limpeza local BLOCKED:** revisão automática recusou a exclusão antes da execução com `blocked by policy`, sem motivo adicional. Nenhum arquivo removido, zero bytes liberados. Permanecem 519 arquivos / 18.413.387 bytes de renders temporários, cinco logs, um cache próprio e backup Blender reproduzível. Alvos conferidos dentro do checkout e sem reparse points. Não houve tentativa de contornar o bloqueio; pendências de limpeza das missões anteriores não foram repetidas. Fontes, prévia e saves preservados.
