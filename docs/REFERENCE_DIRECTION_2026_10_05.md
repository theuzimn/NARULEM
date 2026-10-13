# Referências visuais — direção original de NARULEM

Análise das nove imagens enviadas pelo usuário em 05/10/2026, identificadas por ele como referências de Dead Cells. O objetivo é estudar legibilidade, construção de pose e processo de animação para reimaginar o protagonista original de NARULEM. A referência não substitui a identidade do personagem nem fornece sprites para o jogo.

A direção vigente continua **humana, atlética, heroica e elegante**. A corrida intensa v2 foi recusada por aparência curvada/animalesca. A candidata v3 permanece em revisão, com quadril alto, coluna menos dobrada, cabeça próxima do eixo do tronco e braços naturais. As imagens não anulam esse feedback.

Este documento cobre apenas as imagens estáticas. O estudo temporal das amostras preservadas do vídeo está em [REFERENCE_VIDEO_STUDY.md](REFERENCE_VIDEO_STUDY.md), consolidado em 12/10/2026. Nenhuma conclusão temporal foi extraída das imagens estáticas. Nenhuma modelagem, animação, mudança de runtime ou gameplay foi executada nesta análise.

## 1. Evidência disponível

Os nove arquivos originais foram abertos individualmente por inspeção visual. O formato foi conferido por Pillow e pela estrutura de chunks PNG, sem confiar apenas na extensão.

| Referência | Dimensões reais | Formato / modo | Quadros | Observação |
|---|---:|---|---:|---|
| `ref-01.png` | 430×214 | PNG / RGB | 1 | Personagem parado em cenário lateral de ponte/ruínas. |
| `ref-02.png` | 529×339 | PNG / RGB | 1 | Captura de sprite ampliado em interface de edição. |
| `ref-03.png` | 462×428 | PNG / RGB | 1 | Modelo 3D com controles visíveis em pose suspensa. |
| `ref-04.png` | 500×278 | PNG / RGB | 1 | Personagem no ar junto a uma estrutura vertical. |
| `ref-05.png` | 500×208 | PNG / RGB | 1 | Pose de ação em cenário lateral, com apoios separados. |
| `ref-06.png` | 300×193 | PNG / RGB | 1 | Captura de editor 3D com personagem e objeto/proxy de arma. |
| `ref-07.png` | 300×193 | PNG / RGB | 1 | Outra captura do editor, com enquadramento diferente. |
| `ref-08.png` | 300×193 | PNG / RGB | 1 | Duplicata byte a byte da referência 07. |
| `ref-09.png` | 300×193 | PNG / RGB | 1 | Duplicata byte a byte da referência 06. |

Todos retornaram `n_frames=1`, `is_animated=false`, sem duração de quadro e sem chunk `acTL`. Portanto, nenhum é GIF ou APNG animado disfarçado. São **sete imagens únicas**, não nove amostras de movimento. Na referência 02, os valores 150×150 pertencem à interface capturada; o arquivo recebido mede 529×339. O quadriculado também está gravado nos pixels RGB, não é transparência utilizável como asset.

As imagens permitem observar silhueta, apoios desenhados, espaço entre membros, distribuição de cor, relação do personagem com o fundo e posição de controles. Não permitem medir FPS, antecipação, recuperação, duração de contato, fase aérea de um ciclo, atraso de tecido, aceleração ou fechamento de loop. Poses de quadros diferentes não devem ser ordenadas artificialmente para simular um ciclo que não foi recebido.

## 2. Análise individual

### Referência 01 — leitura do personagem em cenário

**Observável:** o personagem ocupa uma parte pequena do quadro, mas mãos/antebraços e pernas claras se destacam sobre o ambiente azul escuro. O tronco tem uma massa mais escura e um acento quente ao redor do pescoço/cabeça. A postura apresenta pernas separadas e braços afastados o bastante para não virarem um único bloco. A cena contém muitos detalhes, mas a hierarquia de valores mantém a figura reconhecível.

**Transferível:** testar o protagonista de NARULEM na escala real de jogo e em fundos distintos, mantendo rosto, mãos, apoios e direção do torso legíveis. Usar grandes grupos de valor antes de detalhes pequenos. Conservar a identidade atual — cabelo castanho assimétrico, casaco petróleo, couro e lenço de areia — com separação tonal suficiente.

**Não demonstrado:** respiração, oscilação de idle, piscar, vento, duração da pausa ou frequência de gestos. Não copiar a cabeça flamejante, o arranjo de roupa ou a combinação de cores do personagem de referência.

### Referência 02 — pose ampliada em pixel

**Observável:** um joelho sobe à frente enquanto a outra perna se estende para trás; braços ocupam lados diferentes do torso. O afastamento cria espaços negativos claros entre cotovelo/cintura e entre as pernas. As grandes manchas de cor distinguem torso, roupa inferior e extremidades. A cabeça/gola não é usada como área de detalhe facial convencional. A pose tem uma diagonal de energia, mas não depende de uma faixa luminosa para comunicar ação.

**Transferível:** construir silhuetas que continuem legíveis quando pausadas; abrir joelho, cotovelo e calcanhar por meio de apoios e articulações coerentes. Reservar pixels para as separações importantes, em vez de ornamentação que desaparece a 1×. Usar o espaço negativo como critério de revisão da corrida e do aéreo.

**Não demonstrado:** se o quadro pertence à corrida, salto, esquiva ou outro estado; altura real do salto; duração da suspensão; posição do contato seguinte. Uma pose com membros abertos não autoriza curvar permanentemente o tronco de NARULEM nem abaixar o quadril de toda a corrida.

### Referência 03 — rig/modelo 3D em pose

**Observável:** quadril e peito orientados de modo diferente, joelho frontal elevado, perna oposta estendida, cotovelos afastados e mãos diferenciadas. Volumes de ombro, antebraço, coxa e bota são amplos e simples. Existem linhas/caixas de controle em torno da cabeça, mãos, pés e raiz. A pose e os grupos de roupa se parecem fortemente com a referência 02.

**Transferível:** autorar a pose completa no Blender, com cadeia quadril → coluna → peito → membros, e conferir como ela reduz para pixels. Separar controles úteis para root, quadril, peito, cabeça, mãos e pés ajuda a revisar apoio e arcos. A correspondência visual entre 02 e 03 é uma referência de processo, coerente com o pipeline Blender → render → pixel já usado por NARULEM.

**Não demonstrado:** pesos, quantidade de ossos, existência de IK, solver, constraints, interpolação, renderizador ou histórico de export dessa fonte. Linhas de controle visíveis não comprovam o funcionamento de um rig. Não reconstruir sua malha, suas proporções particulares ou seus controles por cópia.

### Referência 04 — silhueta aérea em contexto vertical

**Observável:** a figura está separada do chão, próxima a uma parede/estrutura. Uma perna recolhida e outra mais estendida quebram a simetria; braços se afastam do torso. Pequenos acentos claros ajudam extremidades e corpo a se destacar da arquitetura e da vegetação escura.

**Transferível:** revisar jump rise, apex e fall também sobre fundos complexos. Manter diferença entre as pernas e clareza dos pés para preparar a leitura de pouso. A pose aérea deve reorganizar o corpo, e não apenas deslocar uma pose de idle para cima.

**Não demonstrado:** direção da velocidade, contato com a parede, subida versus queda, wall jump, escalada, duplo salto ou fase específica. Não criar nenhuma dessas mecânicas para justificar esta imagem; NARULEM continua usando o salto e a física existentes.

### Referência 05 — pose de ação com base aberta

**Observável:** pernas bem separadas e joelhos em níveis diferentes; braços abertos e torso com uma orientação distinta da linha das pernas. A figura forma uma silhueta horizontal ampla. O acento luminoso da cabeça e as extremidades claras ajudam a leitura em um fundo azul escuro.

**Transferível:** no futuro trabalho de ataques, fazer a base dos pés e a rotação do tronco sustentarem o alcance das mãos/arma. Construir contraste entre preparação compacta, extensão de ação e recuperação. Revisar a silhueta corporal sem VFX, antes de adicionar trilha ou impacto.

**Não demonstrado:** a imagem não estabelece qual golpe está sendo executado, o instante de dano ou se o quadro é antecipação, contato ou recuperação. Não copiar a pose quadro a quadro nem presumir o timing de um combo a partir desse único estado.

### Referência 06 — ferramenta de autoria e objeto de arma

**Observável:** interface de um editor 3D com viewport, linha do tempo e personagem em pé. Há um objeto alongado à esquerda do corpo, com uma região magenta destacada, e controles/contornos visíveis. O enquadramento é pequeno; a resolução não permite ler com segurança os nomes de actions ou controles.

**Transferível:** usar um objeto 3D real ou proxy honesto para testar grip, alcance e centro de massa. A massa da arma deve modificar pernas, quadril, tronco e mão de apoio. Mostrar a pose no editor e o resultado pixelizado lado a lado é uma boa evidência de autoria.

**Não demonstrado:** tipo exato da arma, massa, escala física, vínculo às mãos, funcionamento do rig, trajetória de ataque ou existência de um ciclo completo. Proxy permanece BLOCKOUT e não vira arma final porque aparece em uma captura de viewport.

### Referência 07 — outra captura do editor

**Observável:** personagem e objeto de arma em outra posição dentro do viewport, com composição geral semelhante à referência 06. Há timeline visível, mas os seus detalhes não são legíveis o bastante para inferir ações ou chaves. A pose parece próxima de uma postura de espera/arma carregada.

**Transferível:** conferir enquadramento e escala consistentes nas nossas comparações. Manter arma, mãos e pés dentro da área de render, incluindo suas posições extremas.

**Não demonstrado:** a mudança de posição na tela não prova root motion; pode resultar de câmera, zoom ou navegação no editor. As referências 06 e 07 não serão tratadas como dois frames consecutivos de uma animação.

### Referência 08 — repetição da referência 07

O SHA256 é idêntico ao de 07 (`f53798527d8022d6a2d119e2fcf1276a7d2c2a091c6f6b67a31fe13840c2beb2`). Foi aberta individualmente e não acrescenta pose nem informação temporal. Preserva-se a ordem do envio para rastreabilidade, sem duplicar seu peso na análise.

### Referência 09 — repetição da referência 06

O SHA256 é idêntico ao de 06 (`6d6020664f8cc049e5e1171816d33f7a6c9b7fbd789bd2a9ced3a374d41f5afa`). Também foi aberta individualmente. Aplica-se a análise de 06; repetição do arquivo não demonstra uma sustentação de pose ao longo do tempo.

## 3. Matriz de aplicação a NARULEM

| Movimento | Evidência estática útil | Reimaginação original a autorar | Revisão necessária no material temporal |
|---|---|---|---|
| **Idle** | 01: contraste em escala real; 06/07: postura com objeto. | Quadril alto e apoio assimétrico sutil; peito livre; braços naturais; respiração pequena sem parecer robô; cabelo/lenço/abas com resposta independente. Manter rosto humano e roupa própria. | Verificar duração da respiração, interrupção de gestos e retorno à base. Não deduzir esses tempos das capturas. |
| **Walk / run** | 02/03: espaços negativos, joelho alto, extensão oposta e contraposição. Não identificam um ciclo completo. | Preservar a v3 humana/atlética: cabeça sobre o tronco, inclinação moderada, joelho conduzindo e perna traseira empurrando; braços passam naturalmente junto ao quadril, sem mãos recolhidas diante do peito. Separar contato, absorção, propulsão e suspensão com timing próprio. | Estudar contato, passagem, fase aérea, relação quadril/ombros, arcos de mãos/pés e atraso de acessórios em sequência. Comparar o mesmo número de quadros/FPS antes de julgar energia. |
| **Jump / fall / land** | 02/03/04: assimetria das pernas, corpo suspenso e leitura contra cenário. | Preparação visual breve; extensão de impulso; reorganização na subida; ápice próprio; pés preparando queda; absorção por pernas/quadril/coluna. Respeitar a trajetória existente e não atrasar o input. | Distinguir subida/ápice/queda pela sequência real, e contato pela evidência do chão. Verificar continuidade entre fases e mudança dos secundários sem inventar wall jump ou outra mecânica. |
| **Attack / weapon stance** | 05: base e torso distribuindo a ação; 06/07: arma/objeto participa da pose. | Quando chegar a vez da espada e existir modelo real, criar sua postura, grip, antecipação, trajetória e recuperação. Pernas/torso conduzem a arma; cada família terá disciplina distinta. VFX apenas reforçam ação corporal já legível. | Medir relações de preparação/ação/recuperação do material estudado como princípio, sem transplantar frames, durações exatas ou combos. As janelas e cancelamentos de NARULEM continuam autoritativos. |

## 4. Princípios de design transferíveis

1. **Silhueta antes de detalhe.** A 1×, reconhecer cabeça, direção do peito, joelho condutor, mão e pé de apoio. A pose precisa funcionar sem contorno de arma/VFX cobrindo as articulações.
2. **Blocos tonais com função.** Separar membro distante e próximo; proteger contraste de rosto/mãos. Ajustar a paleta original de petróleo, couro, areia e castanho, sem reproduzir a combinação característica das referências.
3. **Energia pelo corpo inteiro.** Quadril organiza o peso; peito compensa; ombros e braços formam arcos; cabeça estabiliza. A energia da corrida vem da passada e dos apoios, sem voltar à coluna dobrada e silhueta animalesca da v2.
4. **Assimetria legível e controlada.** Joelhos, cotovelos e ombros não precisam coincidir, mas extremidades continuam ligadas ao corpo e ao peso. Não exagerar abertura a ponto de sugerir braços soltos.
5. **Secundários subordinados ao corpo.** A roupa e o cabelo próprios de NARULEM deverão atrasar e recuperar em relação ao movimento principal. As imagens mostram formas, mas esse atraso ainda precisa ser autorado e visto em movimento.
6. **Do 3D ao pixel, com revisão em ambas as escalas.** A pose deve ser convincente no Blender e sobreviver à redução para 64×80. Preservar pivô, apoio e margens; revisar contorno e espaços negativos no tamanho final.
7. **Arma muda postura.** Um proxy pode ajudar a resolver grip e alcance; versão final depende do modelo verdadeiro e da família, sem reciclar corpo de espada para martelo.

## 5. O que estas imagens não autorizam concluir

Não há evidência suficiente aqui para descrever animações completas de NPCs/inimigos, IA, janelas de dano, aceleração, técnicas do renderizador original ou parâmetros do rig alheio. Também não há licença de assets indicada: são referências de estudo fornecidas pelo usuário, não materiais a extrair/reempacotar como sprites de NARULEM.

Não criar novas ações, itens, quests, mapas ou lógica de servidor a partir das imagens. Sprint, ataque de dash, bloqueio sustentado e estados aéreos condicionais continuam dependentes do sistema real. Nenhuma referência torna um candidato APPROVED automaticamente.

## 6. Continuidade do estudo

O vídeo enviado depois recebeu estudo separado, consolidado em 12/10 em `REFERENCE_VIDEO_STUDY.md`, com timestamps, distinção entre observação e proposta, cortes, câmera e oclusões registrados. A revisão usa amostras já extraídas: a ausência atual do MP4 limita a análise de ciclos completos e timing fino. Não confundir FPS da captura com poses únicas de autoria.

O estudo consolidado fornece um brief para a próxima autoria original, preservando Foundation 01, v2 recusada e v3 candidata para comparação. A revisão temporal mais fina depende de recuperar a fonte; nenhuma modelagem v4 ou novo conjunto de clips foi produzido nesta etapa.

## 7. Identificação dos originais

A numeração segue a ordem do envio. A análise usou os arquivos originais abaixo, em `C:/Users/jessi/AppData/Local/Temp/`. Em 12/10/2026, os nove arquivos foram conferidos pelos hashes abaixo e preservados como `ref-01.png` a `ref-09.png` em `../../../work/dead-cells-study/static-references/`, relativo a este documento, com `manifest.json`. São referências privadas fora do runtime e do pacote do jogo. O caminho `art/references/user-2026-10-05/` indicado anteriormente era uma intenção não executada e foi corrigido.

| Referência | Nome original | SHA256 |
|---|---|---|
| 01 | `codex-clipboard-cc52b6f4-e7e6-4153-828c-c2b2c64ed490.png` | `0ceb0e18377562450bb0c6af6a74232503a2de5d39ef585d44870bc0a920e18b` |
| 02 | `codex-clipboard-9a01f226-d469-482f-9371-3d6579a79ea1.png` | `84ef566dce2d0095be9a5234e96b2b08df9adfbeabfc115c2b440bc9d4cda6b9` |
| 03 | `codex-clipboard-e9386d92-077b-4a00-8164-99bdab0c551c.png` | `35fb4574e0179b299ab1cb4243aa75dea593428c37cd4807ce2b23a3b02498e8` |
| 04 | `codex-clipboard-4afd437c-5922-46f3-907f-1d15b8af3163.png` | `5bc4193b672d307b59aacfbe78993d2d05b87bc8edce598498c1fd1e2383818a` |
| 05 | `codex-clipboard-eb95bd82-287b-44a7-87fd-9e138df4668c.png` | `4ba27e704177e9100488a61c6379ecb67cd74d6a8c5ff7595dfa84c02a131911` |
| 06 | `codex-clipboard-b3ea0cdb-1d1f-4cec-aa5f-8381e8860fee.png` | `6d6020664f8cc049e5e1171816d33f7a6c9b7fbd789bd2a9ced3a374d41f5afa` |
| 07 | `codex-clipboard-19f4ef2d-580b-46b8-9de4-724fa8d04bf0.png` | `f53798527d8022d6a2d119e2fcf1276a7d2c2a091c6f6b67a31fe13840c2beb2` |
| 08 | `codex-clipboard-544a1a22-5cd5-42fe-baa4-607aba7f2563.png` | `f53798527d8022d6a2d119e2fcf1276a7d2c2a091c6f6b67a31fe13840c2beb2` |
| 09 | `codex-clipboard-4474d54b-9c70-4dff-8960-2cf4eeb10b2b.png` | `6d6020664f8cc049e5e1171816d33f7a6c9b7fbd789bd2a9ced3a374d41f5afa` |
