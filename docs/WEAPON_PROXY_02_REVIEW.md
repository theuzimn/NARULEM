# Weapon Proxy 02 — corpo conduzindo a arma

**Continuidade 03:** o feedback do usuário apontou mãos ainda próximas demais do peito. A revisão seguinte usa somente o espadão como piloto; ver [WEAPON_PROXY_03_REVIEW.md](WEAPON_PROXY_03_REVIEW.md). A fonte `greatsword.blend` foi incrementada. Os hashes e testes deste relatório descrevem o commit histórico `df815a895e2b3d82e8cf664244828dbd37f2f4b8`; os exports 02 permanecem como comparação.

Revisão incremental das fontes entregues em Weapon Proxy 01. Candidatos em **POLISH, aprovação estética pendente**. A missão trata somente de animação e revisão pixelada; não altera gameplay.

## Resultado e escopo

Foram alterados **22 dos 45 clips**: os nove `attack_03`, doze clips secundários identificados pela revisão e a postura equipada do espadão. Os outros **23 clips conservam suas curvas originais**, verificadas contra o commit `805279a21ffd05574c2639c21552d322976fbdf9`. Nenhum proxy foi reconstruído ou teve proporção/material alterados.

| Família | Clips alterados | Intenção da revisão |
|---|---|---|
| Espada | attack_01, attack_02, attack_03 | Passo e quadril antecipam a extensão; torso acompanha cortes e estocada. |
| Espadão | stance_idle, attack_01/02/03, defend_parry_test | Guarda mais baixa e aberta; compressão dos joelhos, preparação mais carregada e recuperação sustentada; defesa absorve com quadril. |
| Adaga | attack_03 | Preparação compacta, avanço curto e ombro acompanhando o corte. |
| Foice | attack_01, attack_02, attack_03 | Transferência de peso e giro de cintura/peito acompanham haste e gancho. |
| Machado | attack_01, attack_02, attack_03 | Preparação corporal e descarga para a frente/baixo, com continuação do torso. |
| Pá | attack_01, attack_03 | Compressão e extensão na escavação; descarga corporal no golpe descendente. |
| Varinha | attack_03 | Gesto compacto com intenção do ombro e torso, sem VFX. |
| Cajado | attack_02, attack_03 | Alavanca guiada pelo torso; plano da haste ajustado na varrida para reduzir alinhamento com a câmera. |
| Manoplas | attack_02, attack_03 | Cruzado e uppercut com transferência de peso, giro de ombro e elevação do calcanhar traseiro mantendo a ponta apoiada. |

As poses separam temporalmente o impulso do quadril, o acompanhamento do peito e a chegada das mãos. A recuperação retém a distribuição de peso antes do retorno. O proxy continua rigidamente ligado ao osso da mão, sem curvas próprias de rotação. O solver posiciona o segundo apoio no cabo; não foram acrescentados controles IK de artista.

Preservados: nove meshes de armas, personagem/rig de 30 ossos, materiais, câmera, bindings, IDs, cinco actions por fonte, 16 quadros por clip e os FPS autorais de Proxy 01. Os tempos são de revisão artística; não definem frame data de gameplay.

## Fontes e comparação

- Fontes atuais: `art/weapons/proxy01/<familia>.blend`, editadas no lugar. As fontes anteriores continuam recuperáveis no commit de Proxy 01 citado acima; não foi criada uma segunda coleção de arquivos Blender.
- Edição incremental: `tools/character_pipeline/weapon_proxy02.py`, reutilizando `weapon_proxy01.py` e `motion_rig.py`. Abre as fontes salvas e substitui apenas as chaves dos clips escolhidos; não chama o construtor de proxies.
- Pixelização: `tools/character_pipeline/pack_weapon_proxy02.py`.
- Galeria: `client/public/art-review/weapon-proxy02/index.html`, offline ou em `/art-review/weapon-proxy02/index.html` no servidor já existente. Filtro de família, antes/depois simultâneos, velocidades, pausa, passos, espelho e juntas. Clips conservados aparecem como **PRESERVADO**.
- GIFs `*-attack03.gif`: pares antes/depois com o FPS autoral de cada família. `families-attack03.gif`: comparação das nove famílias por fase, explicitamente diferente de reproduzir cada FPS nativo.
- Atlas novos contêm somente os **352 quadros alterados**; os 368 quadros conservados são lidos diretamente da pasta de revisão 01. A comparação também referencia os pixels antigos, sem duplicá-los.

Render real Cycles CPU RGBA 288×256, nearest-neighbor para 144×128, alpha binário e **a mesma paleta de 32 cores da versão anterior**. Câmera e enquadramento fixos; não há recentralização, blur ou aceleração artificial para vender o movimento.

## Reprodução

Executar a partir da raiz, com Blender e Python/Pillow instalados:

```text
# Prioridade: editar, exportar e revisar attack_03; inclui a guarda do espadão.
blender --background --python-exit-code 1 --python tools/character_pipeline/weapon_proxy02.py -- --family sword --stage primary --render
python tools/character_pipeline/pack_weapon_proxy02.py --family sword
# Prosseguir por família após a inspeção. Os demais clips são uma lista explícita.
blender --background --python-exit-code 1 --python tools/character_pipeline/weapon_proxy02.py -- --family all --stage primary --render
blender --background --python-exit-code 1 --python tools/character_pipeline/weapon_proxy02.py -- --family all --stage secondary --render
python tools/character_pipeline/pack_weapon_proxy02.py
blender --background --python-exit-code 1 --python tools/character_pipeline/audit_weapon_proxy02.py
node tools/character_pipeline/check_weapon_proxy02.mjs
```

Para reexportar edições manuais, usar `--family all --stage all --render --export-only`: lê as actions salvas sem reautorar as poses. As opções sem `--export-only` substituem as chaves dos clips selecionados. Não executar o construtor antigo de Proxy 01 para continuar esta revisão. Após limpar temporários, reexportar todos os clips alterados antes do pack completo. O pack `--family` produz um índice parcial; o pack completo restaura as nove famílias.

## Validação e limites

- `source-validation.json`: reabertura das nove fontes, comparação de geometria/rig/câmera/bindings com o commit anterior, identificação das 22 actions alteradas e 23 idênticas; avaliação dos 720 quadros das fontes, grips e apoio traseiro.
- `validation.json`: 352 quadros novos, limites do atlas, alpha, paleta, hashes das fontes/atlas e comparação de deslocamentos projetados. Medir mais deslocamento não equivale a aprovar uma animação.
- `browser-validation.json`: reprodução offline, comparação dos 720 pares de quadros, attack_03 a 1×/0,5×, controles, filtro, pose final e viewport 390 px.
- Resultado técnico: todas as verificações acima passaram. Erro máximo de grip **0,244 mm**; deslocamento máximo da ponta do pé traseiro **0,0003 mm**. Zero erros JavaScript no player.
- Pranchas de antes/depois dos 22 clips inspecionadas. Ajustados apoios que excediam o alcance das pernas, impulso do calcanhar das manoplas e leitura da varrida do cajado. Não foi repetida a bateria histórica do jogo.

Limites: rig por segmentos, sem dedos articulados, sem solver de colisão de malhas ou IK de artista. A segunda mão pode ficar parcialmente encoberta pelo cabo/corpo nas poses altas de foice/espadão/cajado; os grips também são verificados geometricamente. A varinha permanece deliberadamente pequena e neutra. Validação numérica refere-se aos quadros inteiros exportados, não a subframes arbitrários de futura edição. Não há VFX, som, armas finais, integração ao gameplay ou avaliação de combate real. Aprovação estética exige feedback do usuário.

## Entrega e limpeza

Branch de produção: `codex/weapon-proxy02`, a partir de `3120879`, integrada a `main`. Entrega no commit `df815a895e2b3d82e8cf664244828dbd37f2f4b8`; HEAD remoto e hashes das fontes/atlas conferidos depois do envio. Missão arquivada em `tasks/archive/2026-10-13-codex-weapon-proxy02.md`, lane visual IDLE.

Intermediários desta missão ficam em `test-results/weapon-proxy02` e logs `test-results/weapon-proxy02-*.log`; são reproduzíveis. O bloqueio de limpeza da pasta **weapon-proxy01** pertence à missão anterior e não foi contornado. Conservar fontes e prévias úteis no checkout/GitHub, sem ZIPs ou exports paralelos.

A limpeza automática da missão 02 também foi **bloqueada pela política de execução**, antes da remoção, com a resposta `blocked by policy` e sem motivo adicional. Permanecem 387 arquivos / 14.324.272 bytes na pasta temporária, oito logs e o cache da receita (150.483 bytes): **14.474.755 bytes pendentes**. Nenhuma remoção executada e 0 bytes liberados. Não contornar a recusa por outra ferramenta. O resultado útil está preservado no GitHub.
