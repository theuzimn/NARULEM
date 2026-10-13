# Revisão de movimento — Beta 0.4

**Revisão adicional ART 01 em 05/10/2026:** três ciclos Blender (16 quadros cada), quatro vistas do modelo e comparação Beta/Foundation estão em `test-results/art-foundation01/`. Fonte reaberta, exports e Lab validados; aprovação estética do usuário pendente. Ver [relatório ART 01](CHARACTER_FOUNDATION_01.md). A revisão abaixo é o histórico do corpo que continua no gameplay.

Revisão visual em 3–4 de outubro de 2026. Foram abertas as nove pranchas ordenadas do corpo, as duas pranchas de arma/corpo e capturas do laboratório. A revisão cobre 41 faixas corporais e as dez famílias de posturas/armas. Não é somente inspeção de uma pose estática nem substitui playtest humano.

## Evidência ordenada

| Prancha em `test-results/beta4/motion/` | Faixas inspecionadas | Foco |
|---|---|---|
| review-01.png | idle, walk, run, startWalk, startRun | respiração, apoio dos pés, balanço e transição |
| review-02.png | stop, turn, jumpStart, jump, apex | freada, virada e antecipação de salto |
| review-03.png | fall, land, hardLand, dash, dashEnd | silhueta no ar, compressão e recuperação |
| review-04.png | hurt, hurtHeavy, knockback, death, parry | reação do tronco, braços e queda |
| review-05.png | perfect, attack1, attack2, attack3, attackThrust | guarda e preparação/contato/recuperação |
| review-06.png | attackSlam, attackSweep, attackDouble, idleShift, idleLook | arcos e mudança de peso |
| review-07.png | idleAdjust, idleRest, idleShoulder, interact, pickup | mãos, inclinação e gestos secundários |
| review-08.png | mine, dig, gather, consume, open | ações de ferramentas e interação |
| review-09.png | activate | extensão do braço e retorno |
| weapons-review-01.png | espada curta, espada, montante, katana, foice | corpo acompanhado da arma real |
| weapons-review-02.png | martelo, lança, adagas, picareta, pá | empunhadura, ponta e ataques característicos |

As tiras individuais contêm todos os quadros de cada faixa. As dez posturas também aparecem como `stance*.png`, `categoria-stance*.png` e nas capturas `grip-*.png`. O GIF `hero-motion.gif` reproduz 17 famílias; a galeria permite acessar o restante sem depender dele.

## Correções decorrentes da revisão

- Reduzido o afastamento exagerado dos cotovelos e encurtada a separação visual do pescoço.
- Corrigidos cotovelos elevados na pose final de morte; braços agora acompanham a queda do corpo.
- Acrescentadas variações de membros, cabelo e tecido nas faixas aéreas e no dash, que antes repetiam a mesma pose.
- Reposicionado o ator de prévia e ocultados prompts de NPC no laboratório para evitar texto sobre o rosto.
- Aumentada a margem das tiras de armas para acomodar martelo, foice e montante sem cortar a trajetória.
- Ajustada a cobertura dos dedos sobre o cabo na apresentação em jogo. O segundo apoio usa solução geométrica da pose compartilhada.

## Verificação funcional complementar

O teste Beta 0.4 percorre as dez empunhaduras, pausa, avança quadros, espelha a direção, inspeciona mapas RGB e confirma que a prévia não equipa uma arma no servidor. A regressão do arsenal equipa dez categorias pelo inventário e confirma dano dentro da janela ativa com mouse real. Testes puros conferem juntas e tolerância de até 1,5 px para a segunda mão. A cadeia AFK natural, sua interrupção, salto, dash, parry e ação de arma também são exercidos no navegador.

## Limites da revisão

Os frames resultam de um rig 2D desenhado por código; o modelo Blender preparado ainda precisa ser executado e revisado. A anatomia e o movimento são estilizados, com pouca resolução para dedos e rotação de tronco. A mira vertical autoritativa não possui variantes correspondentes de corpo inteiro; ângulos extremos podem divergir da orientação da lâmina desenhada. A solução de duas mãos mantém contato geométrico, mas ainda pode se beneficiar de poses artísticas específicas para cada arma. Não houve captura de movimento, avaliação em dispositivo físico ou avaliação por animador externo.
