# Arquivo — HashLink 21 DEEP

**Encerrada em25/10/2026; Codex IDLE.** Cinco gates PASS no recorte estático condicional, +10 pontos (60→70% operacional). [Relatório e evidências](../../docs/research/DEAD_CELLS_HASHLINK21_LOCOMOTION_REPORT.md). Não equivale a cobertura total ou execução do jogo.

Uma desserialização,66 funções com janelas/5.131 posições; leitor572,391s, exit0, hash antes/depois preservado. Input, velocidade, salto/contato e esquiva ligados a decisões e pedidos visuais sob guardas. Política integral de corrida/configuração/scheduler/pixels continuam sem prova. Testes NARULEM somente propostos; nenhum gameplay, asset ou servidor alterado.

Seis documentos publicados/conferidos via conexão GitHub; main de origem6ef4272af118743ef5ed5e39097a163168f69d95, checkout incompleto preservado. Não houve agendamento nem limpeza de temporários protegidos. **HashLink22 não iniciada.**

## Prompt original integral

# CODEX — ACTIVE: HashLink 21 DEEP | locomoção, salto, dash e transições visuais

**Data da ativação:** 25/10/2026, BRT — pedido explícito do usuário: "proxima".
**Status:** ACTIVE — AUTORIZADA, MAS AINDA NÃO EXECUTADA.
**Owner:** CODEX (lane VISUAL / PESQUISA ESTÁTICA DELIMITADA).
**Base remota conferida:** `main` com a HashLink 20 encerrada no commit `87ebea0316732d6648133b549364ef31cf3be798`; placar operacional **60%** (baseline de 40% estimado, sem medir cobertura do jogo).

## Leitura obrigatória e escopo

1. Verifique o estado remoto e leia `AGENTS.md`, `docs/AI_CONTEXT.md`, `docs/PROJECT_STATE.md`, `docs/DECISIONS.md`, `docs/CHAT_LANES.md`, `docs/CONCURRENCY_AND_SYNC.md` e `tasks/SOL_CURRENT_TASK.md`. Se houver concorrência, registrar BLOCKER antes de editar arquivos compartilhados.
2. Abra `docs/research/ANIMATION_RESEARCH_40_TO_100_PLAN.md`, especialmente **PROMPT 3 — HashLink 21**, e use a documentação HashLink 05–14 e 19–20 somente como referência para relógio, estado e animação; não reabrir rotinas velhas sem justificativa.
3. A nova pergunta é **como a intenção de deslocamento, a velocidade/direção, o estado de solo/ar, o salto, a aterrissagem e o dash se transformam em decisões de estado e em pedidos de animação**, incluindo as guardas que determinam prioridade/interrupção/retorno.
4. Escolher **um percurso causal central verificável (corrida → salto → pouso, se existir)** e **um contraste útil (dash versus corrida/salto)**. Não presumir nomes, correspondência entre tipos nem que um chamador está ativo em runtime por apenas existir estaticamente.
5. **Nada de nova pesquisa de DirectX, global 10911, extração de assets ou de animações proprietárias.** Estudar princípios aplicáveis a soluções originais para o NARULEM.

## Cinco gates de evidência — até +10 pontos no placar

**Gate 1 — input e movimento horizontal (+2):** localizar origem imediata do comando, estado/direção horizontal e o fluxo que decide iniciar, manter ou parar deslocamento, com guardas e dependências confirmadas; explicitar a fronteira com dispositivos e callbacks não examinados.

**Gate 2 — chão, ar, salto e aterrissagem (+2):** rastrear predicados de grounded/airborne, pedido de salto, trajetória ou velocidade vertical e detecção de aterrissagem/retorno, distinguindo lógica de movimento de sinal de apresentação, sem inventar constante ou unidade.

**Gate 3 — dash / interrupção / prioridade (+2):** documentar elegibilidade, acionamento, bloqueios, cancelamento ou prioridade local do dash frente a corrida/salto/combate e o eventual retorno, conforme ramos efetivamente comprovados.

**Gate 4 — seleção de animação e velocidade (+2):** ligar pelo menos um dos fluxos de solo/ar/dash ao pedido concreto de grupo/clip/frame e, quando houver, velocidade, direção/flip ou transição. Diferenciar sinal enviado, instância de animação, pedido de quadro e pixels realmente exibidos.

**Gate 5 — síntese e QA original (+2):** criar grafo de dependências, tabela comparativa de corrida/salto/pouso/dash com condições, e testes próprios propostos para o NARULEM (movimento em 1× e 0,5×, FPS/delta irregular, começo/parada, ar/chão, spam de dash, aterrissagem/interrupção). Separar responsabilidades servidor autoritativo/Sol da apresentação/Codex. Documento de testes propostos não é teste executado.

**Regra da barra:** cada gate recebe `PASS`, `INCONCLUSIVO` ou `BLOCKED` e referência de evidência localizada; cada PASS vale **2 pontos do placar operacional**. O objetivo é avançar **60→70%**; 70% não é garantido nem deve ser marcado antecipadamente. A porcentagem mede cumprimento de objetivos da campanha, não engenharia reversa total do jogo de referência, qualidade de animação em runtime nem implementação NARULEM.

## Método profundo, otimizado e com limites

- **Não parar artificialmente no primeiro método.** Formular cadeia e subperguntas, procurar metadados tipados/escritores/leituras e selecionar poucos caminhos relevantes antes de examinar corpos. Resolver ramos dominantes, aliases, guardas e callbacks; não desperdiçar chamadas com leitura repetida de trechos já comprovados.
- Para o HLB, usar **CrashLink 0.0.9 / Python 3.12.14**, idealmente **uma desserialização por sessão em RAM**, com índices direcionados e análise de dependências. REA 6.7.0/Ghidra 12.1.4 apenas diante de dúvida **nativa específica**; eles não substituem o leitor HLB. Registrar contagens e cobertura real.
- Teto de **até quatro horas de investigação útil**, não meta de consumo; checkpoints de resultados a cada 40–60 minutos se realmente necessário. **Verificar orçamento compartilhado antes de investir na análise** e parar com margem para documentação/publicação; não insistir se estiver perto do limite. Se bloqueado, registrar posição exata de retomada sem simular conclusão. Uma pesquisa de quatro horas não significa funcionamento autônomo após o reset de cota.
- **Não configurar agendamento, automação ou tarefa recorrente nesta missão.** A tentativa anterior gastou cota sem disparar a continuação como desejado; não consumir recursos tentando agendar. A execução começa apenas quando o usuário iniciar o Codex e encaminhar este trabalho.
- Validar presença, procedência declarada e tamanho do exemplar autorizado: `deadcells.exe` com **18.080.256 bytes** e SHA-256 antes/depois **`3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`**. Se ausente, divergente ou sem autorização, **BLOCKER e parar**. Não baixar ou substituir binário por conta própria.
- Apenas análise estática, read-only, linguagem própria. Não executar ou instrumentar Dead Cells, VM ou DLLs; não contornar DRM, extrair/publicar sprites, HLB, dumps, pseudocódigo/código proprietário ou copiar clips/poses. Materiais públicos independentes podem complementar princípios artísticos, mas devem ser rotulados separadamente da evidência HLB.
- Após reinstalação, o Git local foi reportado **incompleto/vazio**, sem autenticação HTTPS; checar antes de tocar. Não fazer reset destrutivo, re-clone redundante nem apagar arquivos únicos. Usar conexão GitHub autorizada para consultar/publicar se for o caminho disponível; verificar commits/hashes remotos. Preservar saves, ativos Blender, branches e temporários bloqueados; não declarar checkout recuperado se não foi.
- Somente documentação de pesquisa. Não editar gameplay, lógica de movimento, hitboxes, servidor, `shared/`, Animation Lab, assets, PR #6/#7 nem outra lane. Se precisar de contrato/regra, registrar `BLOCKER SOL`; não assumir autoridade de gameplay.

## Entrega e parada

1. Criar `docs/research/DEAD_CELLS_HASHLINK21_LOCOMOTION_REPORT.md` com cinco gates, índices/cadeias causais e ramos, diagrama, matriz solo/ar/dash/controle e limites explícitos (`confirmado/condicional/hipótese/desconhecido`).
2. Atualizar com achados demonstrados `docs/PROJECT_STATE.md`, `docs/research/DEAD_CELLS_STUDY_ROADMAP.md` e a tabela em `docs/research/ANIMATION_RESEARCH_40_TO_100_PLAN.md`.
3. Arquivar este prompt integral + fechamento em `tasks/archive/2026-10-25-codex-hashlink21-locomotion.md`; voltar `tasks/CODEX_CURRENT_TASK.md` a **IDLE**.
4. Publicar e conferir **seis arquivos**, SHA dos blobs e commit remoto. Registrar se houve parsing, quais corpos foram lidos, tempo/cota observados, hash do executável antes/depois e zero alterações no jogo. Caso publicação falhe, relatar bloqueio.
5. **Parar ao fechar os cinco gates ou a fronteira técnica/cota registrada. NÃO iniciar HashLink 22 ou outra pesquisa automaticamente.**
