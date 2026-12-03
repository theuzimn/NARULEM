# Concorrência e sincronização — NARULEM
Atualizado em 03/12/2026 por decisão do usuário.

1. GitHub é memória persistente; main é base compartilhada. Brain Link é caixa assíncrona de coordenação, não sincronizador nem serviço que acorda agentes.
2. Owner visual: Claude. Owner engenharia/contratos/integração técnica: Codex. Consultar as duas task lanes e mensagens antes de agir.
3. Uma tarefa registra ID, owner, commit-base, branch, lista de arquivos permitidos e proibidos, testes e integrador.
4. Antes de editar recursos compartilhados, adquirir reserva cooperativa por arquivo/módulo no hub único descrito em BRAIN_LINK_NARULEM.md. Nomes incluem narulem para não colidir com outro projeto. Aquisição atômica; nenhuma expiração por inatividade.
5. Nunca escrever em arquivo reservado por outro agente. Não tocar na fonte artística do Claude para resolver bug lógico, nem no contrato lógico para contornar problema visual. Separar caminhos ou aguardar handoff.
6. Arquivos mistos — WorldScene, presentation-lab, loaders, câmera/coordenadas, shared, catálogos consumidos — exigem acordo explícito de quem escreve, base e mudança. Responsabilidade por área não concede escrita simultânea no mesmo arquivo.
7. Usar claude/<missao> e codex/<missao> em trabalho concorrente. Um integrador serializa main; verificar HEAD antes de publicar e rejeitar mudança de base inesperada. Sem force push para encobrir conflito.
8. Preservar arquivos únicos, .git incompleto, work local alheio e temporários com limpeza bloqueada. Não executar reset, clean, checkout forçado ou remoção presumindo que tudo está no remoto.
9. Entregar fonte, evidência e commit antes de passar trabalho. Confirmar conteúdo/blob remoto. Presença de asset ou CI verde não dá aprovação estética.
10. Se houver conflito, documentar e combinar solução; não escolher um lado automaticamente. Bugs fora da responsabilidade viram BLOCKER com reprodução.
11. Ao encerrar, arquivar somente reservas próprias, registrar entrega e lane IDLE ou estado real da missão de outro owner. Não iniciar outra missão.
12. Locks são acordo entre agentes: aquisição atômica não impede agente que ignore o protocolo de escrever. Não alegar bloqueio absoluto ou confirmação de leitura inexistente.

[Protocolo atual](BRAIN_LINK_NARULEM.md) · [Lanes](CHAT_LANES.md). SOL_CODEX_PROTOCOL é registro histórico substituído.
