# Contratos de Combate — Narulem

## Status

Este documento registra princípios estáveis e formato alvo. **IDs e números exatos devem ser confirmados no código sincronizado.**

## Regra principal

Gameplay decide o resultado; apresentação mostra o resultado.

Animação/VFX não devem ser a fonte final de verdade para dano, stamina, cooldown ou hit válido.

## Estrutura conceitual de ataque

Um ataque deve possuir dados semelhantes a:

```ts
{
  attackId,
  weaponFamily,
  startup,
  active,
  recovery,
  cancelWindows,
  staminaCost,
  damage,
  stagger,
  range,
  hitboxProfile,
  animationId
}
```

Os campos reais podem variar; a intenção é centralizar regra e evitar números escondidos em animação/UI.

## Fases de animação

Apresentação deve respeitar:

```text
anticipation/startup
→ active
→ impact (quando houver contato)
→ follow-through
→ recovery
```

## Combo

Combo deve ser data-driven sempre que possível.

A animação respeita timings existentes; não altera regra para “ficar bonito” sem contrato aprovado.

## Buffer e cancel windows

Devem ser definidos na lógica.

Exemplos possíveis:
- attack → next combo;
- attack → dash em janela específica;
- attack → parry em janela específica;
- landing → attack.

Não permitir cancelamento em qualquer frame por conveniência visual.

## Hit feedback

Quando o servidor/core confirma impacto, a apresentação pode consumir evento contendo dados suficientes para:
- spark/particle;
- hit-stop local/apresentacional;
- som;
- flash;
- câmera;
- trail/impact variation;
- reação visual do alvo.

O evento não deve exigir que o VFX recalcule dano.

## Parry

A lógica define:
- janela;
- validade;
- stamina/custo se houver;
- stagger/reação;
- perfect parry quando aplicável.

A apresentação define:
- pose;
- contato visual;
- spark;
- recoil visual;
- som;
- efeito original de perfect parry.

## Weapon grip

Visual deve conhecer pontos de grip/pivot/tip, mas não usar isso como única regra de hit.

## Famílias de arma

Cada família deve diferir em sensação e cinética, não só stats:
- short sword: rápido/compacto;
- sword: equilibrado;
- greatsword: grande commitment/peso;
- katana: precisão/cortes secos;
- scythe: arcos amplos;
- hammer: impacto pesado;
- spear: thrust/reach;
- dual daggers: alternância/mobilidade;
- pickaxe: ferramenta + combate;
- shovel: movimentos próprios.

## Multiplayer

Evitar transmitir frames de animação.

Sincronizar eventos significativos, por exemplo:
- attack start + attackId;
- weaponId;
- direction;
- dash;
- parry;
- hurt;
- death.

Clientes remotos reproduzem animação apropriada.

## Critério de qualidade

Se um ataque parece apenas “personagem parado + arco luminoso”, a apresentação não está pronta, mesmo que o dano funcione.

O corpo deve conduzir a arma com postura, peso e trajetória legíveis.
