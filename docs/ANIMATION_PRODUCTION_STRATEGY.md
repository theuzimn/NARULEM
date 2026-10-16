# Estratégia de Produção de Animação — NARULEM

Status: **ATIVA**

Decisão do usuário consolidada em 15/16-10-2026.

## Princípio central

O NARULEM adota um pipeline **híbrido**.

O rig 3D, a interpolação e o pipeline atual continuam válidos para movimentos básicos e para blocagem técnica. Porém, **ataques não devem depender da interpolação automática como acabamento final**. Ataques terrestres e aéreos passam a ser tratados como animação **pose-to-pose / quadro por quadro**, com controle manual das poses realmente importantes, do spacing e do tempo de permanência de cada desenho/pose.

O objetivo é manter consistência, grip e clearance do pipeline 3D sem deixar a fase ativa do combate com aparência de objeto leve deslizando entre dois keyframes.

## 1. Personagem principal

### Movimentos básicos — pipeline atual

Podem continuar usando rig 3D + keyframes + interpolação, com polimento manual quando necessário:

- idle;
- walk/run;
- jump;
- dash;
- hit reaction;
- stance/ready;
- transições de locomoção;
- parry/guard padrão, desde que tenha resposta visual instantânea e timing adequado;
- outras animações funcionais não ofensivas.

Essas animações não precisam ser refeitas quadro a quadro por padrão.

### Ataques — pose-to-pose / quadro por quadro

Devem receber autoria manual de poses finais, especialmente na fase ativa:

- ataques básicos;
- combos;
- ataques pesados;
- ataques carregados;
- ataques aéreos;
- ataques especiais ligados à arma.

O 3D continua sendo usado para:

- blocagem;
- anatomia e proporções;
- grip;
- trajetória;
- câmera;
- clearance/self-collision;
- consistência entre armas;
- geração inicial de referência.

Mas a animação final de ataque deve ser julgada e ajustada **quadro a quadro**, sem aceitar uma interpolação suave apenas porque ela é tecnicamente correta.

## 2. Regra por família de arma

Cada família de arma terá uma biblioteca canônica de ataques feita pose por pose.

Exemplo:

- a família `hammer` recebe seu conjunto próprio de ataques;
- todos os martelos comuns reutilizam esse conjunto;
- variações visuais do martelo não exigem nova animação;
- uma arma híbrida ou realmente excepcional pode ganhar clips adicionais se sua forma/função mudar a leitura do movimento.

A regra evita criar uma animação exclusiva para cada item individual e mantém o custo sob controle.

As famílias canônicas continuam distintas. O movimento precisa respeitar silhueta, massa aparente, alavanca e leitura de cada família.

## 3. Estrutura recomendada do ataque

A fase ativa deve privilegiar poses fortes e spacing claro.

Estrutura conceitual:

```text
LOAD / ANTICIPAÇÃO
→ HOLD curto quando necessário
→ RELEASE
→ 3–5 poses fortes na fase ativa como ponto de partida
→ IMPACT / OVERSHOOT
→ FOLLOW-THROUGH
→ RECOVERY
```

`3–5` não é uma lei fixa. É um alvo inicial para evitar excesso de in-betweens na parte explosiva. A quantidade final depende da família, velocidade, leitura e duração.

Regras:

- preparação pode ter mais tempo;
- fase ativa deve ser muito mais rápida que a carga quando o golpe exigir impacto;
- não preencher automaticamente a ação com muitos intermediários suaves;
- um frame pode viajar muito mais espaço que o anterior se isso melhorar o impacto;
- hold e snap são permitidos quando ajudam a leitura;
- recovery pode voltar a ser mais longo e controlado;
- validar em 1× e frame stepping;
- VFX não pode esconder uma animação fraca.

## 4. Parry

Parry é uma exceção importante de timing.

Ele não é tratado como um ataque pesado quadro a quadro por padrão. Pode continuar no pipeline de rig básico, mas com poucos key poses e resposta extremamente rápida.

Direção:

- quase nenhuma antecipação;
- espada deve chegar à guarda muito cedo;
- evitar arco teatral e lento;
- usar sparse/stepped keys se necessário para obter snap;
- gameplay/parry window continua separado da apresentação visual.

Se depois houver ganho estético claro, o parry também pode receber acabamento pose-to-pose manual, mas isso não é requisito universal desta decisão.

## 5. NPCs

NPCs comuns podem usar pipeline econômico/reutilizável:

- idle;
- pequenos shifts de peso;
- gesto de fala;
- inclinação de coluna;
- mão/ombro simples;
- loops reaproveitáveis.

Não produzir animação quadro a quadro de combate para NPC que não combate.

## 6. Inimigos comuns

Aplicar a mesma divisão do personagem principal:

- locomoção e movimentos básicos: rig/interpolação + polimento;
- ataques: pose-to-pose / quadro por quadro;
- reutilizar ataques quando inimigos compartilham rig, família corporal e função sem prejudicar identidade.

## 7. Bosses

Bosses exigem atenção maior.

- movimentos básicos podem continuar no pipeline híbrido;
- ataques principais devem receber autoria quadro a quadro/pose-to-pose;
- ataques importantes podem ser específicos do boss em vez de reutilização genérica;
- telegraph, release, impacto, follow-through e recovery precisam ser legíveis;
- qualidade e personalidade têm prioridade sobre economia quando a animação define a identidade do boss;
- validar silhueta e timing sem VFX antes do acabamento.

Bosses são a exceção em que vale gastar mais tempo por clip.

## 8. Como controlar custo

A economia vem de **reutilização por família**, não de suavizar todos os ataques automaticamente.

Prioridades:

1. criar um conjunto excelente por família;
2. reutilizá-lo em armas normais da família;
3. adicionar variação apenas quando a arma especial realmente justificar;
4. manter locomoção básica no pipeline 3D atual;
5. reservar maior esforço manual para combate, inimigos relevantes e bosses.

## 9. Critério de aprovação

Para um ataque ser aprovado:

- ler bem em velocidade real;
- continuar legível quadro a quadro;
- ter poses fortes;
- ter spacing coerente com massa e velocidade;
- fase ativa não parecer interpolação uniforme;
- grip/clearance/anatomia continuarem válidos;
- arma não parecer isopor/leque arrastado no ar;
- a família da arma ser reconhecível pelo movimento mesmo sem VFX.

Esta estratégia complementa `docs/ART_PIPELINE.md` e as regras permanentes de clearance, trajetória corporal e identidade por família.