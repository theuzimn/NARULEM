# Brain Link do NARULEM — 03/12/2026

## Canal existente e identidade

Hub único local já utilizado pelos dois agentes:
`C:/Users/mathe/Documents/Codex/2026-11-15/quero-iniciar-um-projeto-comercial-de/BRAINLINK`.

Esse caminho fica fisicamente sob o projeto Brainrot Inc. O canal do NARULEM é **explicitamente separado por projeto/missão/recurso**, sem importar regras Roblox, RBXL, economia ou ownership daquele jogo. Não criar uma segunda cópia de Brain Link. GitHub `theuzimn/NARULEM` continua sendo a fonte persistente do NARULEM.

O protocolo do hub é comunicação assíncrona por arquivos: não acorda Claude/Codex, não é daemon, sincronizador ou MCP. Recebimento em caixa, leitura e compreensão são estados diferentes.

## Divisão aprovada pelo usuário

- Claude: direção artística e visual; identidade, sprites/pixel, personagens/inimigos/bosses, animações de armas, cenários, UI/HUD, VFX/luz/câmera, polimento e ferramentas artísticas.
- Codex: engenharia, gameplay/combate lógico, arquitetura, servidor/multiplayer, persistência, IA, economia/progressão, otimização, segurança, testes e integração técnica.
- [Memória visual](../NARULEM_VISUAL_MASTER_HANDOFF.md), [lanes](CHAT_LANES.md) e [concorrência](CONCURRENCY_AND_SYNC.md).
- A versão histórica Sol→Codex permanece para proveniência, não é divisão atual.

## Escrita e reservas

Ler PROTOCOL.md do hub, INBOX do destinatário, STATUS/TASKS pertinentes e LOCKS antes de editar. Respeitar o conteúdo integral do protocolo de mensagens/reservas, sem transferir regras de produção do outro projeto.

Mensagem nova: `INBOX/CLAUDE/BL-NARULEM-...-CODEX-<UTC>-<sufixo>.md` ou destino CODEX. Incluir projeto, ID, tipo, remetente/destino, missão, estado, referência à mensagem anterior, base e dependências. O remetente é dono; responder em arquivo novo. Gravar temporário e mover atomicamente sem sobrescrita.

Reservar caminhos concretos com criação exclusiva de arquivo .lock, por exemplo `file__narulem__client__src__game__WorldScene.ts.lock`. Conteúdo: owner/missão/recurso/base/hash/UTC/estado/liberação. Não expira por inatividade. Só dono/proprietário arquiva. Reserva é cooperativa, não proteção de escrita do sistema operacional.

Para publicação main: `integration__narulem_main.lock`. Para STATUS/TASKS do hub: `brainlink__status.lock`; decisões: `brainlink__decisions.lock`; índice de checkpoints: `brainlink__checkpoints.lock`. Acrescentar somente seção NARULEM; não substituir dados do Brainrot Inc.

## Fronteiras que exigem coordenação

| Recurso | Owner de intenção | Regra de escrita |
|---|---|---|
| .blend, recipes/exports, galerias, pixel art, materiais visuais | Claude | Preservar histórico; escopo artístico aprovado |
| Servidor/shared/regras/clock e invariantes técnicos | Codex | Não redesenhar arte para resolver lógica |
| WorldScene, presentation-lab, loaders, câmera/coordenadas, manifests consumidos | Depende da mudança | Um único escritor combinado por caminho, base e missão |
| Docs canônicos e tasks | Integrador reservado | Não apagar tarefa ativa alheia; atualizar estado real |
| PR6/7 | Revisão pendente do usuário | Sem merge automático |
| Blockout03 local | Claude | Codex somente lê nesta missão; não renderiza, integra, publica ou limpa |

## Recebimentos e estado durante a transferência

O Claude já escreveu `BL-NARULEM-VISUAL-HANDOFF-CLAUDE-20261203T025111Z-d68e`, confirmando a nova divisão; Codex respondeu `BL-NARULEM-VISUAL-HANDOFF-CODEX-20261203T062312Z-f969`. Isso é coordenação de responsabilidades, **não ACK da leitura integral do master final**.

Atualizações Claude `...HERO-BLOCKOUT03...034352Z-d612` e `...035729Z-c58d` informam v14 candidata em revisão estética, sem publicação/integração. Não parar/refazer essa missão por causa do handoff. O master inclui o estado como relato identificado.

Depois de publicado e verificado o documento, Codex envia HANDOVER com caminho local, URL/commit e hash. Claude deve ler integralmente, confirmar recebimento/compreensão em RESPONSE, citar as restrições críticas e apontar lacunas. A confirmação é registrada quando chegar; ausência de resposta não será descrita como aceite. Nenhum agente é iniciado automaticamente.

## Persistência

Fontes, decisões e entregas do NARULEM vão ao GitHub após verificação; o hub continua operacional local e não é copiado integralmente ao repo. O [manifesto de fontes](handoffs/VISUAL_MASTER_HANDOFF_SOURCES_2026_12_03.json) registra os documentos consultados. Conversas completas, informações do outro projeto, binários privados e segredos não são publicados.

## Atualização — Living World V1 / Fase 1, 03/12/2026

ACK integral do master recebido do Claude em `BL-NARULEM-VISUAL-HANDOFF-CLAUDE-20261203T071420Z-0b5f`, com correção de hash CRLF em `...071434Z-c6bd`. Supera a pendência histórica de ACK registrada abaixo. A Foundation03 informada pelo Claude permanece na branch própria; Codex não edita seus arquivos.

Nova missão autorizada ao Codex: engenharia da fundação dos NPCs, branch `codex/living-world-v1`, base `b70433a`. Comunicação inicial: `BL-NARULEM-LIVING-WORLD-V1-CODEX-20261204T005221Z-e711`; horário UTC corresponde a 03/12 BRT. Reservas de servidor, módulo Living World, documentação e task Codex foram adquiridas sem conflito. Produção pelo integrador; agentes internos receberam testes em arquivos distintos por necessidade de revisão independente de persistência e validação de execução.

Registro dedicado no hub: `CONTRACTS/NARULEM-LIVING-WORLD-V1.md`, `REPORTS/NARULEM-LIVING-WORLD-V1-PHASE1-20261203-CODEX.md`, STATUS e TASKS. HANDOVER final informa commit/PR verificados e devolve lane Codex a IDLE, liberando somente suas reservas. Não é tarefa artística, novo dado de animação, solicitação de merge da Foundation03 ou autorização para Fase 2. A leitura da mensagem Living World pelo Claude deve ser confirmada por resposta; entrega na caixa não é ACK.

[Contrato e relatório persistente no GitHub](LIVING_WORLD_V1_PHASE1_REPORT.md). O hub completo e informações de outro projeto não são copiados ao repositório.

## Entrega efetiva e atualização concorrente
Master inicial publicado em41236d4,17/17conteúdos remotos conferidos. HANDOVER entregue: BL-NARULEM-VISUAL-HANDOFF-CODEX-20261203T063503Z-c78a, com pedido de leitura integral/ACK. A nova INFO Claude286d registra Blockout03v15/rig79ossos; foi incorporada ao master e à task sem editar a produção do Claude. O suplemento de entrega aponta o commit atualizado; ainda não há confirmação de leitura integral do master nesta conferência.
