# Hero Character Foundation 02 — missão concluída para avaliação

Status de produção: **CONCLUÍDA**. Status artístico: **POLISH / aprovação estética pendente**.

Resultado: bases M/F facetadas, rig de 23 ossos, 10 poses em quatro vistas, idle e compressão/recovery, preview 3D/64×80/56×70. Fonte independente dos NPCs; nenhum runtime alterado. Estudo obrigatório de body mechanics aplicado; original LFS remoto verificado com o SHA256 solicitado.

Validação: 122 amostras 3D, 200 renders, 80 poses/vistas e 96 quadros no navegador; controles e pixels passaram. Limites e reprodução em `docs/HERO_CHARACTER_FOUNDATION_02_REVIEW.md`. Envio e limpeza: `docs/PROJECT_STATE.md`; evidência remota junto da fonte após verificação.

**PARAR.** Não iniciar Proxy05c sem avaliação estética e nova missão.

---

## Fechamento em 17/10/2026

Entrega no `main`: produção `46b7101` e integridade portátil `d1cd8a1`; oito arquivos críticos relidos do GitHub, hashes conferidos. Original LFS conferido integralmente em `a64a886`. Registros persistentes junto da fonte. Limpeza automática recusada antes da execução: `BLOCKED`, 0 bytes liberados, sem contorno. A prévia permanece disponível; parada para avaliação estética mantida.

## Prompt preservado

# Codex — tarefa atual

Status: **READY**
Owner: **CODEX**
Lane: **VISUAL / HERO CHARACTER FOUNDATION**

# Missão: Hero Character Foundation 02 — corpo facetado definitivo + compatibilidade de rig + preview pixel

## Contexto confirmado

O NPC Modular 01 foi concluído e validado como piloto visual separado. Ele provou que uma malha humana facetada, full-scale, com proporções completas e topologia compartilhada M/F funciona no pipeline. Fonte útil para estudo: `art/characters/npc-modular01/narulem_npc_modular01.blend`; revisão: `docs/NPC_MODULAR_01_REVIEW.md`.

O herói/jogador, porém, continua usando as fundações anteriores. `Foundation 01` melhorou muito o corpo antigo, mas ainda não corresponde à direção artística definida pelo usuário agora. Fonte histórica: `art/characters/foundation01/narulem_foundation01.blend`; revisão: `docs/CHARACTER_FOUNDATION_01.md`.

O usuário definiu como direção permanente:

- corpo humano completo, não chibi;
- autoria 3D em escala normal/full-scale;
- anatomia estilizada por planos/facetas suaves;
- silhueta humana legível;
- NÃO parecer uma soma de cilindros, esferas e blocos simples;
- formas mais bonitas e definidas em peito, costas, ombros, braços, cintura, pelve, coxas, joelhos e pernas;
- referências de animação 3D cinematográfica servem apenas como princípio de acabamento; não copiar personagem existente;
- a escala percebida no jogo deve vir de câmera/render/pixelização, não de deformar o corpo para ficar pequeno;
- pequenas imperfeições podem ser suavizadas pela leitura pixelada, mas clipping/interpenetração real continua reprovado.

Decisão permanente: `D-014` em `docs/DECISIONS.md` e direção em `docs/ART_DIRECTION.md`.

O espadão 05c está preservado em `tasks/pending/weapon-proxy05c.md` e NÃO deve ser executado antes desta fundação ser revisada pelo usuário.

## Leia primeiro

1. `AGENTS.md`
2. `docs/AI_CONTEXT.md`
3. `docs/PROJECT_STATE.md`
4. `docs/DECISIONS.md`
5. `docs/ART_DIRECTION.md`
6. `docs/CHARACTER_FOUNDATION_01.md`
7. `docs/NPC_MODULAR_01_REVIEW.md`
8. `docs/CHARACTER_ARTICULATION_DIRECTION.md`
9. este arquivo

Não fazer varredura ampla do repositório.

---

# Objetivo

Criar `Hero Character Foundation 02` como nova candidata visual do personagem jogável, sem substituir o personagem atual do runtime nesta missão.

A entrega deve provar quatro coisas:

1. o novo corpo é visualmente muito melhor que a Foundation 01;
2. o corpo mantém articulação suficiente para animação de combate;
3. a versão reduzida/pixelizada continua legível e bonita;
4. o novo corpo pode receber depois o Proxy 05c pose-to-pose sem retrabalho estrutural grande.

---

# 1. Corpo-base masculino e feminino

Criar duas formas-base compatíveis com a mesma linguagem visual:

- `Hero Male Base`;
- `Hero Female Base`.

Preferência: compartilhar topologia e, se tecnicamente sensato, o mesmo rig/estrutura de ossos para reduzir custo futuro. Não é obrigatório usar shape key se isso prejudicar o resultado visual; qualidade e compatibilidade vêm antes da conveniência.

As duas bases devem:

- ter proporções humanas estilizadas completas;
- não ser chibi;
- não ter cabeça exageradamente grande;
- não parecer manequim geométrico de cilindros/esferas;
- ter planos anatômicos simplificados e elegantes;
- manter silhueta clara em frente, 3/4, lado e costas;
- ter mãos e pés suficientemente definidos para leitura na animação, sem exigir detalhamento microscópico;
- ter ombros/clavículas, cotovelos, pelve/quadril e joelhos visualmente compreensíveis;
- permitir torção de tronco e separação pelve/peito.

Não adicionar roupa final nesta missão. Usar material/base neutra de revisão; somente cobertura mínima neutra se necessária para apresentação visual.

---

# 2. Direção de forma

O usuário aprovou uma linguagem de corpo "quadrado, mas não quadrado":

- planos/facetas visíveis;
- volumes anatômicos definidos;
- superfícies estilizadas e limpas;
- músculos/ossos sugeridos por forma e plano, não por realismo anatômico extremo;
- transições mais interessantes que simples tubos/cilindros;
- aparência de personagem de animação 3D de alto nível, porém original do Narulem.

Tratar como referência de PRINCÍPIO, não cópia de Arcane ou de qualquer personagem existente.

Evitar:

- torso em bloco retangular;
- braços e pernas como tubos uniformes;
- juntas como bolas aparentes;
- cintura/pelve sem forma;
- mãos como cubos sem leitura;
- excesso de subdivisão suave que apague os planos;
- anatomia realista demais que vire outro estilo.

---

# 3. Reuso inteligente do NPC Modular 01

O NPC Modular 01 já contém uma malha humana facetada M/F validada.

Antes de construir do zero, inspecione essa fonte e determine se partes da topologia, proporções, shape language ou solução de superfície podem ser reutilizadas/adaptadas para o herói.

Regras:

- NÃO sobrescrever a fonte dos NPCs;
- NÃO acoplar o herói ao sistema modular de NPC por conveniência;
- NÃO assumir que o rig de 25 ossos dos NPCs é intercambiável com o herói;
- se reutilizar geometria/topologia, registrar exatamente o que foi reaproveitado e o que foi alterado;
- se houver conflito entre reuso e qualidade do herói, priorizar o herói.

Objetivo: evitar refazer trabalho já resolvido sem transformar NPC e herói na mesma coisa.

---

# 4. Rig / articulação

A nova fundação deve ser compatível com a direção permanente de articulação corporal:

`feet/base -> knees -> pelvis/hips -> spine/abdomen -> chest -> clavicles/shoulders -> arms -> forearms -> wrists/hands -> weapon`

Requisitos mínimos:

- pelve e peito podem rotacionar com defasagem;
- coluna/lombar/tórax permitem torção controlada;
- ombros/clavículas participam;
- braços conseguem abrir/estender sem colar ao peito;
- cotovelos e punhos mantêm leitura;
- pernas mantêm apoio estável;
- cabeça pode responder/atrasar sem parecer desconectada;
- deformação não deve colapsar barriga, axila, virilha ou ombro em poses normais.

Pode preservar/retargetar o rig atual do herói ou criar uma revisão compatível se necessário, mas não reconstruir sistema de gameplay. Esta missão é de autoria visual.

Se uma mudança de rig exigir alteração de contratos/runtime/gameplay, registrar `BLOCKER` em vez de alterar silenciosamente a lógica.

---

# 5. Teste de deformação obrigatório

Antes de aprovar a base, testar poses extremas de revisão, mesmo sem criar animações finais:

- braços elevados;
- braços cruzando à frente do tronco;
- extensão lateral;
- torção de peito/pelve em sentidos diferentes;
- inclinação para frente;
- agachamento/stance baixo;
- passo largo;
- pose de carga de espadão;
- pose defensiva/parry diagonal;
- follow-through de ataque.

Objetivo: encontrar cedo regiões onde braço entra em barriga/peito, ombro afunda, cintura colapsa ou perna atravessa pelve.

Não esconder interpenetração real com pixelização.

---

# 6. Pixelização / escala visual

O usuário quer manter o modelo 3D grande/completo e reduzir a dimensão no jogo/render.

Criar comparação visual de pelo menos:

- render 3D de autoria;
- versão pixel na escala atual da Foundation 01;
- uma alternativa de pixelização levemente mais grossa/coarser para testar se pequenas deformações ficam menos perceptíveis sem destruir anatomia e silhueta.

Não integrar a nova escala ao gameplay ainda.

A comparação deve responder:

- rosto/cabeça continuam legíveis?
- dois braços e duas pernas continuam separados?
- ombro/cotovelo/joelho continuam perceptíveis?
- cintura/pelve ainda leem bem?
- pequenas irregularidades desaparecem sem virar borrão?
- o corpo continua bonito parado e em pose?

Não aumentar detalhe que desaparece completamente na escala final.

---

# 7. Preview obrigatório

Criar uma página de revisão `hero-foundation02` ou equivalente com:

- Foundation 01 vs Foundation 02;
- masculino e feminino;
- frente;
- 3/4;
- lado;
- costas;
- close simples de cabeça/ombro/torso/mão/pelve/perna;
- poses extremas de deformação;
- versão pixel em escala nativa;
- alternativa de pixelização mais grossa;
- controles de zoom sem blur;
- indicação clara de que é `POLISH / aprovação estética pendente`.

Não é necessário criar dezenas de animações.

---

# 8. Animações usadas apenas para validação

Usar somente clips básicos já existentes ou poses curtas suficientes para avaliar deformação:

- idle;
- walk/run breve se útil;
- jump/dash somente se já forem reaproveitáveis sem grande trabalho;
- poses estáticas de ataque/parry para testar corpo.

NÃO produzir ataques finais nesta missão.
NÃO executar o Proxy 05c ainda.

---

# 9. Critérios de aceitação

A missão só está pronta para mostrar ao usuário quando:

- o corpo novo não parece cilíndrico/geométrico básico;
- há salto visual claro sobre Foundation 01;
- masculino e feminino compartilham linguagem artística;
- proporções continuam humanas completas e não chibi;
- torso, ombros, braços, pelve e pernas têm planos/formas mais definidos;
- deformações graves não aparecem nas poses de teste;
- pixelização preserva leitura;
- ao menos uma opção de escala/pixelização reduz pequenas imperfeições sem degradar demais a silhueta;
- nenhuma mudança de gameplay/servidor foi feita;
- NPC Modular 01 permanece intacto;
- Proxy 05c permanece pendente e preservado.

---

# 10. Não fazer

- não integrar ao gameplay automaticamente;
- não substituir o herói atual do runtime;
- não executar Proxy 05c ainda;
- não criar roupa final;
- não criar cabelo final;
- não criar sistema de customização completo;
- não mexer em NPCs além de consultar/reusar tecnicamente a fonte quando útil;
- não alterar inimigos/bosses;
- não adicionar VFX;
- não alterar combate, dano, stamina, cooldown, hitbox, combo, servidor, saves ou quests;
- não copiar personagem de Arcane ou de qualquer outra obra.

---

# 11. Entrega / stop condition

Ao concluir:

1. publicar preview comparativo;
2. registrar fonte editável e scripts usados;
3. registrar se houve reuso do NPC Modular 01;
4. registrar validações de deformação/rig;
5. atualizar `docs/PROJECT_STATE.md` e documento de revisão específico;
6. marcar esta task como concluída/arquivada;
7. commit/push;
8. verificar o remoto antes de afirmar que foi enviado;
9. PARAR e aguardar aprovação estética do usuário.

Depois da aprovação desta fundação, a próxima missão prevista é retomar `tasks/pending/weapon-proxy05c.md` e aplicar os ataques pose-to-pose no corpo aprovado.
