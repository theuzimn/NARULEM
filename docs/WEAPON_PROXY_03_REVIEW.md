# Weapon Proxy 03 — espadão piloto

**Histórico:** o usuário reprovou a auto-interseção e a repetição espacial desta candidata. A fonte atual foi incrementada pelo [Proxy 04](WEAPON_PROXY_04_REVIEW.md); para reproduzir exatamente o 03, usar o commit `12d3defbdfd6cec9168bbbf3706accf5a2264100`. Os exports 03 continuam preservados para comparação. A validação antiga abaixo não verificava a auto-interseção volumétrica introduzida na missão 04.

**POLISH — aprovação estética pendente.** Esta missão responde ao feedback de que as mãos do Proxy 02 continuavam comprimidas perto do peito. O piloto altera somente o espadão; a propagação depende de aprovação explícita e de outra missão.

## Mudança

As mãos agora percorrem trajetórias autorais em coordenadas da cena. O cabo continua preso rigidamente à mão principal; a mão de apoio acompanha o segundo grip. O quadril inicia a transferência, o torso acompanha e os braços chegam ao alcance. A extensão é resolvida com comprimentos fixos, sem alongar ossos ou esconder um alvo inalcançável.

- `stance_idle`: lâmina baixa e diagonal para trás, mãos abaixo do esterno, base aberta e respiração discreta.
- `attack_01`: preparação alta, corte descendente com braços abertos, finalização baixa e retorno prolongado.
- `attack_02`: carga baixa, corte ascendente, mãos acima da linha dos ombros e recuperação ampla.
- `attack_03`: preparação para trás, varredura ampla para a frente e finalização sustentada antes do retorno.
- `defend_parry_test`: subida da guarda baixa, absorção com quadril/tronco e retorno compatível com a nova stance.

O pé dianteiro levanta durante o passo e pousa antes do alcance. O calcanhar traseiro participa do impulso mantendo a ponta apoiada. Cabelo, tecido e bolsa acompanham com pequena defasagem. Não foram acrescentados efeitos para disfarçar o movimento.

| Clip | Proxy 02 | Piloto 03 |
|---|---|---|
| stance_idle | 16 quadros / 8 fps / 2,00 s | 24 / 12 / 2,00 s |
| attack_01 | 16 / 18 / 0,89 s | 40 / 24 / 1,67 s |
| attack_02 | 16 / 18 / 0,89 s | 44 / 24 / 1,83 s |
| attack_03 | 16 / 18 / 0,89 s | 44 / 24 / 1,83 s |
| defend_parry_test | 16 / 18 / 0,89 s | 32 / 24 / 1,33 s |

São tempos de autoria visual. Não alteram frame data, cooldown, stamina, hitbox ou regras de combate. A recuperação ocupa aproximadamente o último terço de cada ataque; não é somente uma mudança de velocidade no player.

## Fonte e revisão

- Fonte editável incrementada: `art/weapons/proxy01/greatsword.blend`. O diretório histórico é mantido para não duplicar fontes; o arquivo anterior está no commit `10385b963ad88624578bc43766d4d71162c50fd6`.
- Receita incremental: `tools/character_pipeline/weapon_proxy03.py`.
- Exports: `client/public/art-review/weapon-proxy03/`, cinco atlas de oito colunas, cinco comparações GIF, cinco pranchas, manifest e galeria offline.
- Galeria: abrir `client/public/art-review/weapon-proxy03/index.html` diretamente, ou `/art-review/weapon-proxy03/index.html` no servidor existente.

O modo **Tempo real** mantém os FPS de cada versão e segura a pose final do antes enquanto o piloto termina. O modo **Mesma fase** ajusta o antes apenas para comparar poses e informa isso na tela. GIFs usam tempo real com pausa de 350 ms no final dos ataques; não devem ser usados para medir a duração pelo período completo do loop. Pranchas são alinhadas por fase e identificadas como diagnóstico.

O percurso das duas mãos pode ser sobreposto no player. O indicador de hand travel mede o deslocamento da mão principal **em relação ao peito**, reduzindo a falsa impressão de ganho causada somente por translação do corpo. A prancha também mostra braços e grips sobre a imagem pixelada. Medidas são evidência técnica, não critérios automáticos de aprovação estética.

## Reprodução e limites

No checkout, com Blender e Python/Pillow disponíveis:

```text
blender --background --python tools/character_pipeline/weapon_proxy03.py -- --export-only --render
python tools/character_pipeline/pack_weapon_proxy03.py
blender --background --python tools/character_pipeline/audit_weapon_proxy03.py
node tools/character_pipeline/check_weapon_proxy03.mjs
```

Sem `--export-only`, a receita substitui as curvas dos cinco clips do espadão. Para conservar futuras edições manuais, exportar o `.blend` salvo. `--clips` limita a edição/exportação; nenhuma opção seleciona outras famílias. Renders intermediários ficam em `test-results/weapon-proxy03`, ignorado pelo Git.

Rig de segmentos com 30 ossos e pesos rígidos; sem dedos individuais, controles IK de artista ou simulação física de massa. Enquadramento, geometria, materiais, bindings, paleta e escala pixelada continuam os anteriores. Os tempos novos não estão integrados ao gameplay. A avaliação de elegância/peso continua sendo do usuário; esta entrega para no piloto.

## Validação

Resultados finais são registrados em `validation.json`, `source-validation.json` e `browser-validation.json` dentro da pasta de revisão. Os hashes antigos do espadão nos relatórios 01/02 pertencem aos commits históricos, não ao arquivo incrementado nesta missão.

**PASS, 13/10/2026:** 184 quadros renderizados da fonte salva/reaberta, cinco actions alteradas, geometria/rig/câmera/bindings conservados e oito outras fontes byte a byte idênticas à base `10385b9`. Erro máximo de grip: 0,226 mm; deslizamento máximo da ponta traseira: 0,00042 mm. Nenhuma mudança de comprimento de braços/pernas, desencaixe, invasão da margem pixelada ou ponta da lâmina abaixo do chão detectada. Todas as ações retornam à nova guarda; idle fecha na chave 25.

| Ataque | Amplitude horizontal da mão relativa ao peito, antes → depois | Extensão máxima do cotovelo direito, depois |
|---|---|---|
| attack_01 | 9,72 → 22,41 px | 161,2° |
| attack_02 | 4,99 → 19,44 px | 157,7° |
| attack_03 | 8,24 → 27,43 px | 162,2° |

Inspeção dos cinco atlas e três pranchas de ataque: mãos em posições distintas na carga/alcance/finalização, retorno gradual e desaceleração até a guarda. Auditoria auxiliar somente leitura confrontou imagens e percurso relativo ao peito para evitar repetir o defeito anterior. Limites visuais observados: as mãos se sobrepõem parcialmente nas poses altas; os ataques 01 e 03 compartilham finalização/retorno semelhantes e se distinguem principalmente na preparação. Estes pontos ficam expostos para a revisão humana, sem aprovação automática.

Chromium offline: cinco clips/184 quadros percorridos, imagens carregadas, hashes da fonte/atlas, controles, 1×/0,5×, tempo real com retenção da pose anterior, comparação por fase e viewport 390 px passaram, sem erro JavaScript. Capturas desktop/mobile inspecionadas. Não houve campanha histórica de gameplay nem teste físico de hardware.


## Entrega e armazenamento

Entrega integrada a `main` no commit `12d3defbdfd6cec9168bbbf3706accf5a2264100`; HEAD remoto e hashes dos 16 binários (fonte/atlas/GIFs/pranchas) conferidos após o push.

**Pendência operacional / BLOCKED — limpeza local:** revisão automática recusou a remoção antes da execução com `blocked by policy`, sem motivo adicional. Permanecem 188 arquivos / 7.194.487 bytes em `test-results/weapon-proxy03`, seis logs / 57.148 bytes e cache da receita / 21.371 bytes: total **7.273.006 bytes**. Nenhuma limpeza realizada; 0 bytes liberados. Não contornar a recusa por outra ferramenta. Pendências das missões 01/02 continuam separadas.
