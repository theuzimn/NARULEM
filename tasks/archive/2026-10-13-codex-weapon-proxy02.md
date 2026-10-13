# Codex — tarefa atual

Status: **DONE — produção e entrega visual**
Pendência operacional: **BLOCKED — limpeza local**
Owner: **CODEX**
Lane: **VISUAL / WEAPON ANIMATION POLISH**

# Missão: Weapon Proxy 02 — corpo conduzindo a arma

## Contexto

A missão `Weapon Proxy 01` foi concluída e enviada ao GitHub. Existem nove proxies neutros, 45 clips de corpo + arma e 720 quadros pixelados. O resultado continua em **BLOCKOUT** e ainda NÃO está aprovado esteticamente.

O usuário revisou a comparação visual e um vídeo das animações. A conclusão é clara: os proxies são suficientes para continuar, porém em vários ataques a arma está fazendo movimento demais enquanto o corpo participa pouco.

O problema principal desta missão é corrigir exatamente isso.

## Leia primeiro

1. `AGENTS.md`
2. `docs/AI_CONTEXT.md`
3. `docs/PROJECT_STATE.md`
4. `docs/ART_PIPELINE.md`
5. `docs/WEAPON_PROXY_01_REVIEW.md`
6. `tasks/archive/2026-10-13-codex-weapon-proxy01.md`
7. este arquivo

Não faça varredura ampla do repositório.

## Objetivo

Polir as animações de combate já produzidas para que **o personagem conduza cada arma com o corpo inteiro**, preservando os proxies e o pipeline existente.

A arma deve parecer carregada, guiada e acelerada pelo personagem. Ela NÃO pode parecer um objeto independente girando dentro da mão.

## Prioridade imediata

Começar pelos clips `attack_03`, porque foram os revisados pelo usuário e expõem claramente o problema.

Depois de corrigir e validar o padrão corporal de cada família em `attack_03`, aplicar a mesma lógica aos demais ataques SOMENTE quando necessário para manter coerência (`attack_01`, `attack_02` e `defend_parry_test`).

Não refazer automaticamente clips que já estejam bons apenas para gerar mudança.

## Regra central — personagem + arma são uma única performance

PROIBIDO entregar animação em que:

- a arma faz a maior parte do arco e o personagem permanece praticamente imóvel;
- o punho funciona como pivô fixo enquanto a arma gira ao redor dele;
- somente mãos/antebraços mudam e quadril/tronco/pés ignoram a ação;
- uma arma pesada parece não alterar o centro de massa;
- a arma desliza ou gira dentro do grip;
- o follow-through termina na arma, mas não continua no corpo;
- todas as famílias usam a mesma mecânica corporal com mesh diferente.

A ação deve usar, conforme a família:

- apoio dos pés;
- transferência de peso;
- joelhos;
- pelvis/quadril;
- inclinação/rotação do tronco;
- ombros;
- cotovelos;
- mãos/grips;
- cabeça/linha de ação quando útil;
- anticipation;
- impacto visual;
- follow-through;
- recovery;
- secondary motion já suportado pelo rig.

## Direção por família

### Espada

- Movimento equilibrado e fluido.
- A lâmina NÃO deve simplesmente mudar muito de ângulo enquanto o torso permanece neutro.
- Usar rotação de quadril/torso, passo ou transferência de peso quando necessário.
- O corpo deve conduzir a trajetória da lâmina.

### Espadão

É a correção mais importante de peso.

- Duas mãos convincentes.
- Base mais aberta/baixa.
- Joelho e quadril participando claramente.
- Grande anticipation.
- A arma deve arrastar o centro de massa e exigir recuperação forte.
- Evitar aparência de “espada normal aumentada”.
- A pose equipada também deve comunicar peso melhor, sem obrigatoriamente refazer o proxy.

### Adaga

- Corpo compacto e pronto para deslocamento.
- Ataque curto e rápido, mas não apenas pulso/antebraço.
- Ombro, torso e passada curta podem vender aceleração sem exagerar amplitude.
- Recovery rápido e controlado.

### Foice

- Arcos amplos devem nascer da alavanca de braços + torso + quadril.
- O personagem deve acompanhar a varrida.
- Evitar foice orbitando em torno de uma mão quase fixa.
- Mostrar recuperação compatível com haste longa.

### Machado

- Vender claramente cabeça pesada.
- O corpo prepara e descarrega o peso.
- Impacto concentrado, com recuperação que mostre inércia.
- Não deve parecer uma espada curta com cabeça diferente.

### Pá

- Manter identidade utilitária/física própria.
- Se necessário, melhorar a leitura da cabeça da pá no proxy sem transformá-la em asset final.
- Não animar como espada.
- A empunhadura e a alavanca do cabo devem influenciar torso/braços.

### Varinha

- A varinha atualmente tem leitura pequena: pode aumentar discretamente o proxy se necessário para gameplay readability, sem criar design final.
- Movimento compacto e intencional.
- Mão/antebraço participam, mas torso/ombro também precisam vender intenção.
- Não adicionar VFX final nesta missão.

### Cajado

- Explorar alavanca do bastão inteiro.
- Duas mãos quando a ação pedir.
- Tronco e quadril devem guiar a trajetória.
- Evitar sensação de objeto orbitando o personagem.
- Se a proporção atual limitar a leitura, ajuste apenas o necessário no proxy.

### Manoplas

- O golpe deve nascer do corpo: pés -> quadril -> torso -> ombro -> braço -> punho.
- Não fazer “soco de braço isolado”.
- As manoplas acompanham as mãos, não são objetos independentes.
- Se necessário, aumentar um pouco o volume do proxy para leitura pixelada, sem criar design final.

## Escopo permitido

Pode alterar:

- keyframes e curvas das animações de proxy;
- poses corporais;
- grips/constraints quando necessário para impedir deslizamento;
- pequenas proporções dos proxies quando a leitura técnica exigir;
- renders/previews pixelados;
- documentação da revisão.

## Escopo proibido

NÃO:

- criar armas finais/coloridas;
- criar variantes de Ferro/Lunarita/Noctélio/etc.;
- criar VFX finais;
- criar sons;
- alterar dano;
- alterar stamina;
- alterar cooldown;
- alterar hitboxes/hurtboxes;
- alterar regras de combo/parry;
- mudar servidor/inventário/quests/mapa/menu/HUD;
- promover estes proxies para assets jogáveis finais;
- substituir a arte atual do jogo automaticamente.

Se o timing lógico impedir uma pose/apresentação necessária, registrar `BLOCKER` e NÃO alterar a lógica silenciosamente.

## Fluxo de execução

1. Reabrir as fontes da Weapon Proxy 01.
2. Não reconstruir proxies/animações do zero.
3. Revisar `attack_03` família por família.
4. Corrigir primeiro a mecânica corporal, mantendo grip e trajetória coerentes.
5. Renderizar/pixelar novamente os clips corrigidos.
6. Comparar antes/depois.
7. Somente depois verificar se `attack_01`, `attack_02` e `defend_parry_test` repetem o mesmo defeito e corrigir apenas os necessários.
8. Produzir uma galeria ou player de revisão com comparação clara.
9. Mostrar resultado ao usuário; aprovação estética continua pendente até feedback explícito.

## Critérios de aceitação

A tarefa estará pronta quando:

- `attack_03` de todas as famílias relevantes tiver participação corporal convincente;
- espadão transmitir peso real e uso de duas mãos;
- foice e cajado usarem a alavanca longa com torso/quadril;
- machado transmitir cabeça pesada/inércia;
- manoplas mostrarem cadeia corporal completa no golpe;
- espada estiver fluida sem parecer arma girando numa mão fixa;
- adaga mantiver velocidade com corpo compacto e ativo;
- pá e varinha preservarem identidade própria;
- grips permanecerem estáveis durante os clips;
- não houver deslizamento/rotação independente da arma na mão;
- outputs de revisão continuarem pixelados;
- existir comparação antes/depois suficiente para avaliação estética;
- gameplay permanecer intocado.

## Validação visual obrigatória

Revisar em velocidade normal e frame stepping quando disponível:

- pés e contato com chão;
- centro de massa;
- quadril;
- torso;
- ombros;
- grips;
- arco/trajetória;
- anticipation;
- follow-through;
- recovery;
- leitura na resolução final pixelada.

Não considerar a missão aprovada esteticamente por conta própria.

## Resultado ao concluir

Registrar:

- commit/branch;
- clips efetivamente alterados;
- proxies que receberam apenas pequeno ajuste de proporção, se houver;
- caminhos das fontes;
- caminhos dos previews pixelados;
- validações realizadas;
- comparação antes/depois;
- limitações;
- `BLOCKER`, se houver.

Depois marcar `Status: DONE`, arquivar esta missão e deixar a lane Codex `IDLE`. Não iniciar armas finais depois desta tarefa.

## Registro de execução

Branch `codex/weapon-proxy02`, base `3120879`. Fontes Proxy 01 reabertas e alteradas incrementalmente; revisão prioritária de attack_03. Auditoria somente leitura e delimitada dos demais clips em paralelo para evitar regeneração desnecessária; nenhum segundo agente altera os arquivos.

## Resultado de produção e validação

- Branch `codex/weapon-proxy02`, base `3120879`; integrada por fast-forward a `main`. Entrega enviada no commit `df815a895e2b3d82e8cf664244828dbd37f2f4b8`. HEAD remoto e hashes de fontes/atlas conferidos depois do envio.
- 22 clips alterados, 23 preservados; tabela completa em `docs/WEAPON_PROXY_02_REVIEW.md`. Nove attack_03 prioritários, doze clips secundários e stance_idle do espadão.
- Proxies/rig/câmera/bindings preservados. Nenhum ajuste de proporção ou material; fontes existentes editadas no lugar em `art/weapons/proxy01/`.
- 352 quadros pixelados novos em `client/public/art-review/weapon-proxy02/`, player antes/depois e nove GIFs pareados attack_03 no FPS autoral. Comparação usa diretamente a revisão 01, sem duplicar os 368 quadros conservados.
- Blender 5.2.2: reabertura e comparação com a fonte 01, curvas intactas dos 23 clips preservados, 720 quadros avaliados. Desvio máximo de grip 0,244 mm; contato traseiro e comprimento dos pés conferidos.
- Alpha/paleta/enquadramento/hashes passaram; 22 pranchas comparativas inspecionadas. Player offline: 720 pares de quadros, nove attack_03 a 1×/0,5×, filtros/controles/pose final/mobile 390 px; zero erros JavaScript.
- Limites: pesos de segmentos, sem IK de artista/dedos/solver de colisão; sobreposição parcial de mãos/cabos em poses altas, varinha pequena. Validação dos quadros inteiros de export, não todo subframe possível. Estado POLISH; aprovação estética pendente.
- Nenhuma mudança de gameplay, servidor, arsenal, inventário, mapa, menu/HUD, VFX/som ou arma final.
- BLOCKER de lógica: nenhum. BLOCKER operacional: limpeza recusada pela política de execução (`blocked by policy`, sem motivo adicional), antes de executar a remoção. Não contornar por outra ferramenta. A pendência antiga de weapon-proxy01 permanece separada e intocada.
- Limpeza realizada: nenhuma, 0 bytes liberados. Permanecem 387 arquivos / 14.324.272 bytes em `test-results/weapon-proxy02`, mais oito logs `test-results/weapon-proxy02-*.log` e o cache `tools/character_pipeline/__pycache__/weapon_proxy02.cpython-313.pyc` (150.483 bytes no total). Total da pendência desta missão: **14.474.755 bytes**. Pasta absoluta verificada dentro do checkout e não rastreada pelo Git; fontes e exports úteis já enviados.
- Produção encerrada e lane Codex IDLE, aguardando feedback estético ou nova missão. Não iniciar armas finais ou integração ao gameplay.
