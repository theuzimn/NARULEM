# Codex — tarefa atual

Status: **DONE — piloto produzido; aprovação estética pendente**
Owner: **CODEX**
Lane: **VISUAL / WEAPON ANIMATION POLISH**

Execução: branch `codex/weapon-proxy03`, base `10385b9`. Produção limitada ao espadão. Auditoria auxiliar somente leitura delimitada a hand travel: necessária para detectar a repetição do defeito que passou na revisão anterior; nenhuma produção paralela ou revisão das outras famílias.

# Missão: Weapon Proxy 03 — destravar braços/mãos usando o espadão como piloto

## Contexto

O usuário revisou os resultados do Weapon Proxy 02 e identificou um problema estrutural claro: apesar de haver melhora de cotovelos e ombros, **as mãos continuam próximas demais do peito em grande parte dos ataques**. A arma ainda parece fazer movimento demais sozinha, enquanto o personagem permanece comprimido.

A partir desta missão, a regra permanente registrada em `docs/ART_PIPELINE.md` é obrigatória: mãos devem viajar no espaço, braços precisam realmente estender quando o golpe pede alcance, e o corpo inteiro deve conduzir a arma.

## Leia primeiro

1. `AGENTS.md`
2. `docs/AI_CONTEXT.md`
3. `docs/PROJECT_STATE.md`
4. `docs/ART_PIPELINE.md`
5. `docs/WEAPON_PROXY_02_REVIEW.md`
6. este arquivo

Não faça varredura ampla do repositório.

## Objetivo desta missão

**NÃO revisar novamente as nove famílias de uma vez.**

Usar o **espadão** como piloto e provar uma nova linguagem de animação com:

- mãos saindo claramente da região do peito;
- maior amplitude de braço;
- extensão real dos cotovelos;
- arma sendo conduzida pelo corpo, não girando independentemente;
- peso e alavanca coerentes com uma arma grande;
- ataques lentos, amplos e comprometidos;
- recuperação longa e legível.

Somente depois de aprovação estética do usuário esta lógica visual poderá ser propagada às outras famílias em missões seguintes.

## Problema que deve desaparecer

Reprovar qualquer resultado em que:

- as duas mãos ficam quase estacionárias em frente ao peito;
- o cotovelo mexe mas a mão praticamente não muda de posição;
- o espadão gira ao redor do grip enquanto o torso fica rígido;
- o personagem segura a arma pesada comprimida contra o corpo sem compensação de peso;
- o movimento parece um boneco parado com uma arma orbitando;
- o ataque tem alcance visual curto apesar do tamanho do espadão.

## Direção do espadão

### Stance / preparação

A pose equipada não deve manter o espadão vertical e colado ao peito como padrão.

Buscar uma pose que comunique peso, por exemplo:

- lâmina baixa e diagonal para trás/ao lado do corpo;
- mãos afastadas do esterno;
- base mais aberta;
- joelhos com flexão sutil;
- quadril compensando o peso;
- tronco não totalmente vertical quando a alavanca pedir compensação.

Não copiar literalmente uma pose específica de outra obra; usar apenas princípios físicos e de legibilidade.

### Ataques

Para `attack_01`, `attack_02` e `attack_03` do espadão:

- criar preparação perceptível;
- transferir peso entre os pés;
- usar quadril + torso + ombros para iniciar/conduzir o golpe;
- permitir que uma ou ambas as mãos façam deslocamento amplo;
- estender os braços de verdade na fase ativa quando apropriado;
- manter as duas mãos no grip quando o clip pedir empunhadura de duas mãos;
- usar trajetórias amplas, não micro-rotações perto do peito;
- mostrar follow-through consistente com o peso;
- fazer recovery mais longo que espada/adaga;
- evitar snaps artificiais entre poses.

O personagem deve parecer que **move o espadão**, não que o espadão move sozinho.

## Referência conceitual de movimento

O usuário aprovou como princípio visual ataques de armas longas em que o corpo cria grandes arcos e linhas de ação: preparação aberta, braços viajando, extensão durante o golpe e finalização longa.

Usar isso como princípio de animação, sem copiar frames, personagens ou efeitos de outra obra.

## Medida qualitativa obrigatória: hand travel

Antes/depois deve mostrar claramente que as mãos percorrem distância visível na tela.

Ao revisar frame a frame:

- marque mentalmente/visualmente a posição das mãos na preparação;
- compare com active/impact/follow-through;
- se elas permanecerem concentradas no mesmo pequeno círculo sobre o peito, a revisão falhou;
- cotovelo mexer sozinho não conta como solução.

## Entrega desta missão

Trabalhar SOMENTE no espadão e entregar:

1. `stance_idle` revisado;
2. `attack_01` revisado;
3. `attack_02` revisado;
4. `attack_03` revisado;
5. `defend_parry_test` apenas se a nova pose/alcance exigir ajuste para manter coerência;
6. preview pixelado;
7. comparação lado a lado ou before/after suficiente para o usuário perceber hand travel, extensão e peso;
8. fonte Blender editável preservada.

## Critérios de aceitação

- mãos saem visualmente da região do peito durante os ataques;
- existe extensão real dos braços;
- pés/quadril/torso/ombros participam;
- centro de massa acompanha o espadão;
- stance comunica uma arma grande/pesada;
- os ataques são mais longos e lentos visualmente que os de arma leve;
- arma permanece presa corretamente às mãos;
- nenhum clip parece arma orbitando uma mão quase fixa;
- saída final de revisão continua pixelada;
- nenhum gameplay/timing lógico/dano/stamina/hitbox é alterado.

## Não fazer

- não revisar as outras oito famílias nesta missão;
- não criar armas finais/coloridas;
- não alterar stats ou servidor;
- não redesenhar personagem;
- não substituir gameplay atual automaticamente;
- não promover para APPROVED sem o usuário ver e aprovar.

## Stop condition

Parar quando o novo **espadão piloto** estiver pronto e mostrado para aprovação estética.

Se a nova linguagem for aprovada, uma missão posterior poderá propagá-la para espada, foice, machado, cajado, manoplas e demais famílias.

Ao concluir, registrar commit, clips alterados, fonte Blender, exports pixelados, validação e limitações; marcar DONE e arquivar a missão.


## Resultado da execução — 13/10/2026

Cinco clips do espadão revisados: stance_idle, attack_01, attack_02, attack_03 e defend_parry_test (ajuste necessário à guarda baixa). Fonte editável incremental em `art/weapons/proxy01/greatsword.blend`; 184 quadros pixelados e comparação em `client/public/art-review/weapon-proxy03/index.html`. Receita/exportação e limites em `docs/WEAPON_PROXY_03_REVIEW.md`.

Validação de fonte reaberta, geometria/rig/bindings/câmera, grips, comprimentos, apoio traseiro, fechamento, pixelização, atlas e player offline passou. Os hashes das outras oito fontes permanecem idênticos. Gameplay, servidor, regras, saves e assets jogáveis preservados. Aprovação estética humana pendente; parar no piloto, sem propagação.

Branch `codex/weapon-proxy03`, base `10385b963ad88624578bc43766d4d71162c50fd6`. Entrega integrada a `main` no commit `12d3defbdfd6cec9168bbbf3706accf5a2264100`; HEAD remoto e hashes dos 16 binários (fonte/atlas/GIFs/pranchas) conferidos após o push.

**Pendência operacional / BLOCKED — limpeza local:** revisão automática recusou a remoção antes da execução com `blocked by policy`, sem motivo adicional. Permanecem 188 arquivos / 7.194.487 bytes em `test-results/weapon-proxy03`, seis logs / 57.148 bytes e cache da receita / 21.371 bytes: total **7.273.006 bytes**. Nenhuma limpeza realizada; 0 bytes liberados. Não contornar a recusa por outra ferramenta. Pendências das missões 01/02 continuam separadas.
