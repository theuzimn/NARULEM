# Codex — tarefa atual

Status: **DONE — produção e entrega visual**
Pendência operacional: **BLOCKED — limpeza local**
Owner: **CODEX**
Lane: **VISUAL / 3D WEAPON PROXIES / ANIMATION / PIXEL EXPORT**

# Missão: proxies 3D de armas + animações corpo/arma + pixelização

## Objetivo

Criar **modelos 3D proxy/graybox neutros** das famílias visuais desta missão, usar esses proxies para construir e validar animações próprias de cada família **junto com o personagem**, e depois exportar os resultados pelo pipeline **3D -> low-res -> pixel** já existente/planejado no Narulem.

Esta missão é SOMENTE para proxies de animação, animações corpo+arma e pixelização dos testes. **Não criar as versões finais coloridas/raras das armas e não alterar gameplay.**

## Leia primeiro

1. `AGENTS.md`
2. `docs/AI_CONTEXT.md`
3. `docs/PROJECT_STATE.md`
4. `docs/ART_PIPELINE.md`
5. `docs/WEAPON_PROXY_REFERENCE.md`
6. este arquivo

Não faça varredura do repositório inteiro.

## Referência visual obrigatória

Usar o quadro:

`docs/references/weapon_proxy_reference_board.webp`

As imagens servem como **referência de silhueta, proporção e categoria**, não como ordem para copiar textura, cor ou acabamento final.

Os proxies desta missão devem ser **sem textura final, sem material raro e visualmente neutros/cinza**, simples o suficiente para iterar animação rápido.

## Famílias/proxies desta missão

Criar proxies para:

1. espada — usar as duas referências de espada apenas para decidir uma silhueta-base funcional;
2. espadão;
3. adaga;
4. foice;
5. machado;
6. pá;
7. varinha;
8. cajado;
9. manoplas.

IMPORTANTE: estes proxies são ferramentas de produção/animação. Esta lista **não altera por si só o arsenal canônico de gameplay**. Não mexer em dados/stats/inventário para encaixar famílias novas.

## Regra central: a arma NÃO pode animar sozinha

Toda animação deve ser uma performance coordenada de **personagem + arma**.

PROIBIDO entregar algo em que:

- a arma gira/flutua na mão;
- o personagem fica praticamente parado enquanto a arma faz todo o movimento;
- apenas braço/mão movem sem participação convincente do corpo;
- a arma atravessa a mão porque o grip não acompanha;
- o centro de massa do personagem ignora peso/alavanca da família.

O corpo deve conduzir a ação quando fizer sentido:

- pés/base;
- quadril/pelvis;
- tronco;
- ombros;
- cotovelos;
- mãos;
- cabeça/olhar quando útil;
- follow-through e recovery;
- secondary motion do personagem quando já suportado pelo rig.

A arma acompanha as mãos/grips e a trajetória nasce do movimento corporal, não de rotação independente decorativa.

## Estrutura mínima de cada proxy

Cada proxy deve possuir, de forma consistente no pipeline:

- `weapon_root` / pivot;
- `grip_primary`;
- `grip_secondary` quando a família precisar;
- `weapon_tip` ou ponto funcional equivalente;
- anchors úteis para trail/preview quando aplicável.

Para manoplas, adaptar semanticamente os pontos às duas mãos em vez de forçar `weapon_tip` sem sentido.

## Identidade física por família

As animações NÃO podem ser o mesmo clip com o mesh trocado.

Cada família precisa transmitir peso, alcance e forma próprios:

- **espada:** equilibrada, fluida, corpo e lâmina em conjunto;
- **espadão:** duas mãos, grande antecipação, peso, base baixa, follow-through forte;
- **adaga:** curta, ágil, próxima do corpo, recuperação rápida;
- **foice:** arcos amplos e alavanca longa; corpo acompanha varridas;
- **machado:** sensação de cabeça pesada e impacto concentrado;
- **pá:** postura utilitária, ataques físicos próprios sem parecer espada;
- **varinha:** gesto compacto, mão/antebraço + torso intencional; sem VFX final nesta missão;
- **cajado:** duas mãos quando apropriado, alcance e alavanca do bastão inteiro;
- **manoplas:** combate centrado em punhos e corpo; as manoplas devem acompanhar as mãos, sem parecer objetos independentes.

## Set mínimo de animação por família

Produzir e revisar pelo menos:

1. `stance_idle` — postura equipada que mostre como o personagem sustenta/usa a família;
2. `attack_01`;
3. `attack_02`;
4. `attack_03` — os três ataques devem formar uma sequência visual coerente sem precisar alterar lógica de combo;
5. `defend_parry_test` — teste visual de defesa/parry apropriado à família.

Não inventar dano, stamina, hitbox, frame data, cooldown ou regra de parry. Esta missão trata **somente da apresentação/animação**.

Se o timing lógico atual impedir a apresentação desejada, registrar `BLOCKER` em vez de alterar a lógica silenciosamente.

## Ordem de execução

### Fase A — proxies

1. confirmar escala do personagem/rig já existente;
2. criar todos os proxies graybox em escala consistente;
3. validar grips/pivots/proporções em pose estática;
4. não adicionar textura final nem detalhes caros.

### Fase B — animação

Depois dos proxies existirem:

1. animar **personagem + proxy** juntos;
2. começar pela espada como referência de qualidade;
3. validar o padrão antes de propagar;
4. seguir família por família;
5. se o rig/proxy-base estiver ruim, corrigir antes de gerar dezenas de clips.

### Fase C — pixelização

Depois de cada família ter animação funcional:

1. renderizar com câmera/escala controladas;
2. produzir saída low-res;
3. aplicar pixelização/quantização apropriada;
4. evitar blur/antialiasing inadequado;
5. conferir leitura de silhueta e grip quadro a quadro;
6. gerar preview/spritesheet/strip de revisão conforme o pipeline atual permitir.

**Regra obrigatória:** a arma pode existir em 3D como fonte editável, mas a saída visual 2D de revisão desta missão deve ser **pixelada**. Não entregar apenas o render 3D limpo.

## Arquivos finais da missão

Preservar no GitHub somente o que for necessário e recuperável:

- fontes Blender editáveis dos proxies/animações;
- scripts/receitas realmente necessários ao pipeline;
- exports pixelados úteis para revisão;
- documentação curta do processo;
- capturas/previews necessárias para aprovação.

Não versionar caches, renders temporários redundantes, backups repetidos, build output ou arquivos gigantes reproduzíveis sem necessidade.

## O que NÃO fazer

- não criar armas finais de Ferro/Lunarita/Noctélio/etc.;
- não fazer texturas finais;
- não criar VFX finais;
- não criar sons;
- não alterar servidor;
- não alterar inventário;
- não alterar stats/dano/stamina/cooldown;
- não redefinir hitboxes;
- não mexer em quests/mapa/menu/HUD;
- não promover automaticamente estes proxies para armas jogáveis finais;
- não substituir a arte atual do jogo sem aprovação estética do usuário.

## Critérios de aceitação

A missão só está pronta quando:

- existem proxies 3D neutros para todas as 9 famílias listadas;
- os proxies têm escala/grips/pivots coerentes;
- cada família possui seu set mínimo de animações;
- o **personagem inteiro participa** das ações, não apenas a arma;
- as famílias têm identidade de movimento diferente;
- as armas permanecem presas corretamente às mãos durante os clips;
- cada família possui saída pixelada para revisão;
- os arquivos fonte necessários foram enviados ao GitHub;
- uma galeria/preview permite comparar as famílias;
- nenhuma regra de gameplay foi alterada para facilitar o visual.

## Validação

Usar inspeção visual como requisito real:

- vista normal de gameplay;
- câmera/frame stepping quando disponível;
- verificar silhouette, center of mass, grip, contato dos pés e follow-through;
- checar que a arma não desliza/rola dentro da mão;
- comparar o render 3D com a saída pixelada;
- não alegar aprovação estética: mostrar preview no chat para o usuário aprovar.

## Economia / execução

- single-agent por padrão;
- reutilizar rig, câmera, scripts e pipeline existentes;
- não criar detalhe de proxy que será descartado;
- automatizar export repetitivo quando seguro;
- trabalhar família por família dentro desta missão;
- não investigar partes do projeto sem relação direta.

## Resultado ao concluir

Produção e revisão técnica concluídas em 13/10/2026. Entrega enviada e conferida em `main`, commit `805279a21ffd05574c2639c21552d322976fbdf9`. Limpeza local bloqueada pela política de execução; não foi concluída.

- Branch de produção: `codex/weapon-proxies`, integrada por fast-forward e enviada a `main`. HEAD local e remoto conferidos; hashes de fontes e atlas reconferidos depois do envio.
- Nove proxies: espada, espadão, adaga, foice, machado, pá, varinha, cajado e manoplas (par).
- Cinco clips por família: stance_idle, attack_01/02/03 e defend_parry_test; 45 clips / 720 quadros. Estado artístico BLOCKOUT, aprovação estética pendente.
- Fontes: `art/weapons/proxy01/<familia>.blend` (nove arquivos comprimidos, ~4,42 MB). Rig/corpo motion-v4 preservado; pivôs, grips e pontas funcionais presentes.
- Exports e player: `client/public/art-review/weapon-proxy01/` (~6,12 MB), atlas 2304×640 por família, frames 144×128, alpha binário, paleta única de 32 cores. GIFs, comparação render/pixel e player offline com pausa/passo/velocidades/espelho/juntas.
- Reprodução e limites: `docs/WEAPON_PROXY_01_REVIEW.md`.
- Validação: Blender 5.2.2 LTS, fontes reabertas, 45 actions exportadas; grips e comprimentos de membros conferidos. Erro máximo de grip: 0,223 mm. Pés sem deslocamento entre amostras de contato contínuo; elevação no avanço/retorno. Sem corte no enquadramento.
- Inspeção: 80 poses por família nas pranchas completas, comparações Blender/pixel e galeria. Chromium offline percorreu os 720 quadros, controles e pose final; viewport 390 px sem overflow; zero erros JavaScript.
- Integridade: SHA256 das fontes/atlas conferidos. Sem mudança de servidor, gameplay, arsenal, hitboxes, inventário, mundo, menu/HUD ou assets jogáveis existentes. Não foi repetida a bateria histórica do jogo.
- Limites: rig por segmentos; sem dedos/IK de artista, solver de colisão de malhas, VFX/som final ou integração jogável. Grips validados nos quadros de export, não em todo subframe arbitrário de futuras edições.
- BLOCKER operacional: a ferramenta recusou a limpeza local com `blocked by policy`, sem informar motivo mais específico. A tentativa simplificada com caminho literal também foi recusada. Nenhuma arma final/colorida iniciada; não há blocker de contrato/gameplay.
- Limpeza realizada: nenhuma; espaço liberado: 0 bytes. Permanecem 773 arquivos / 27.514.783 bytes em `test-results/weapon-proxy01`, pasta absoluta conferida dentro do checkout, ignorada pelo Git e sem reparse points. Também permanecem dois caches identificados em `tools/character_pipeline/__pycache__/` (`motion_rig.cpython-313.pyc` e `pack_foundation01.cpython-312.pyc`, 46.268 bytes no total). Fontes e previews úteis permanecem no checkout e no GitHub. Não contornar a recusa de execução por outra ferramenta.
- Encerramento de produção: resumo arquivado; lane Codex IDLE para nova produção, com esta pendência operacional registrada. Não recomeçar os proxies nem promover BLOCKOUT ao gameplay. Aguardar feedback estético ou nova missão explícita.
