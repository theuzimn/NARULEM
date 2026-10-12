# Narulem Beta 0.4 — Vision

## Status

**PLANEJADO.** Este arquivo é visão de release, não prova de implementação.

A Beta 0.4 deve ser o maior salto de apresentação do Narulem até agora, com foco em personagem, animação, combate, menus, gráficos e ambiente.

Não transformar esta visão inteira em uma única missão Codex. Ela deve ser quebrada em microtarefas pelo protocolo Sol ↔ Codex.

## 1. Personagem

Meta:
- silhueta humana/estilizada clara;
- dois braços e duas pernas legíveis;
- mãos e grip coerentes;
- torso/pelvis/ombros definidos;
- cabelo/tecido com secondary motion;
- postura por arma;
- integração melhor com cenário/iluminação.

## 2. Pipeline 3D → Pixel

Objetivo planejado:

```text
modelo 3D original
→ rig
→ animação
→ câmera ortográfica
→ render low-res
→ pixelização controlada
→ spritesheet
→ jogo 2D
```

Usar Blender se disponível para autoria; não depender de Blender em runtime.

Validar modelo/rig antes de produzir dezenas de animações.

## 3. Animação

Prioridades:
- idle vivo;
- long idles;
- walk;
- run;
- start/stop/turn;
- jump/fall/land;
- dash;
- hurt/death;
- interactions;
- stances por arma;
- ataques com anticipation/impact/follow-through/recovery.

Qualidade > quantidade.

## 4. Espada e combate

Refazer a apresentação do combo básico para que:
- corpo conduza a arma;
- ombro/torso participem;
- momentum continue entre hits;
- trails sigam trajetória real;
- impacto alinhe com evento lógico;
- hit-stop, som, partículas e câmera sejam sincronizados.

## 5. Demais famílias

Cada uma deve ter cinética própria:
- espada curta;
- espada;
- espadão;
- katana;
- foice;
- martelo;
- lança;
- adagas duplas;
- picareta;
- pá.

## 6. Main Menu

Fluxo de apresentação alvo:

```text
BOOT
→ LOADING
→ MAIN MENU
→ CONNECTING/SYNC
→ WORLD
```

Main menu deve parecer jogo real, com opções apropriadas:
- Continuar quando houver save válido;
- Jogar;
- Configurações;
- Controles quando fizer sentido;
- Créditos;
- Sair apenas onde a plataforma suporta.

Background animado original do Narulem.

## 7. Loading real

Mostrar progresso real de:
- fonts;
- sprites/atlases;
- shaders;
- maps;
- audio;
- world/client init.

Separar loading de assets de conexão/autenticação/sync.

## 8. Configurações

Categorias desejadas:
- Gráficos;
- Áudio;
- Controles;
- Gameplay;
- Acessibilidade.

Presets:
- Low;
- Medium;
- High;
- Ultra;
- Custom;
- Auto Detect/Recommended.

## 9. Ultra

Ultra deve enriquecer visual com custo controlado:
- foliage animation;
- partículas;
- parallax;
- foreground;
- dynamic 2D lighting;
- normal maps seletivos;
- god rays/light shafts;
- weather melhor;
- água/névoa melhor;
- VFX completos.

Não usar “ray tracing” como promessa técnica se o efeito real for shader/occlusion/light shafts 2D.

## 10. Ambiente vivo

Animar de forma escalável:
- copas;
- galhos;
- grama;
- arbustos;
- bandeiras;
- bandeirolas;
- água;
- fog;
- folhas;
- pólen/poeira;
- fogo;
- ambient particles.

Criar sistema de vento com direção, força, gust e variação.

## 11. Elyra

Refinar sem reconstruir tudo:
- mais variantes de árvores;
- menos repetição;
- plataformas melhor escondidas por cenário;
- foliage/wind;
- god rays atravessando copas;
- partículas em feixes de luz;
- foreground/parallax seletivos.

## 12. Animation Lab

Ferramenta DEV planejada para:
- escolher animação/arma/stance;
- pause/play;
- frame anterior/próximo;
- velocidade 0.25x/0.5x/1x/2x;
- hitboxes/hurtboxes;
- grip/pivot/tip;
- normal map/lighting;
- geração de strips/clips.

## 13. Performance

Medir:
- FPS/frame time;
- memória;
- partículas;
- atlas size;
- draw calls/renderer stats quando disponível;
- custo de shaders.

Low deve continuar bonito e funcional em hardware fraco/mobile.

## 14. Mobile

Manter touch e UI legíveis.

Não usar Ultra como padrão no celular.

Permitir redução de:
- partículas;
- light shafts;
- normal maps;
- layers;
- foreground;
- foliage secundário.

## 15. Microtarefas recomendadas

Exemplo de decomposição:

1. pipeline técnico 3D→pixel;
2. modelo base;
3. rig;
4. idle;
5. walk/run;
6. jump/dash;
7. sword stance;
8. sword combo;
9. outras weapon stances;
10. main menu;
11. loading;
12. settings/presets;
13. wind/foliage;
14. god rays;
15. Animation Lab;
16. review/performance.

Cada item pode ser dividido ainda mais.

## Critérios de sucesso

- personagem não parece bloco/retângulo;
- duas mãos/pernas são legíveis;
- arma parece segurada;
- ataque não depende de VFX para parecer ataque;
- movement é prazeroso de observar/controlar;
- menu parece jogo real;
- loading faz parte da experiência;
- Ultra mostra mundo vivo sem destruir performance;
- sistemas multiplayer/lógicos permanecem preservados.
