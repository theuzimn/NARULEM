# Dead Cells — caminhos de pesquisa após bloqueio HashLink (19/10/2026)

Status: **PESQUISA DE FERRAMENTAS; NOVA MISSÃO HASHLINK 02 AUTORIZADA EM 2026-10-19**

Referência primária: `docs/research/DEAD_CELLS_REA_COMBAT01_REPORT.md`, commit `f253d8f3ab3d48564b82635458c966e12e0d7efa`.

## O que foi comprovado na missão REA 01

O REA 6.7.0 + Ghidra 12.1.4 analisou três rotinas do carregador nativo do exemplar local, confirmou um recurso `HLBOOT.DAT` contendo cabeçalho `HLB\x05` (HashLink bytecode versão 5) e passagem para a VM. **Não comprovou o fluxo de ataque, estados, animação ou hitboxes.** A camada HLB embutida não foi interpretada pelo provider nativo.

## Ferramentas públicas candidatas (não executadas nem testadas neste exemplar)

1. **hlbc**, Rust: https://github.com/Gui-Yom/hlbc — biblioteca/CLI para leitura, desmontagem e análise de bytecode HashLink (MIT; conferir versão/compatibilidade com HLB v5 e procedência de binários antes de instalar).
2. **CrashLink**, Python: https://github.com/N3rdL0rd/crashlink — análise HashLink com referências, funções e descompilação incompleta; possui interface CLI e MCP. **Não está instalado/testado.** Conferir versão, suporte HLB v5, limites e licenças. A exposição como MCP não implica que REA o utilize automaticamente.
3. **HashLink oficial**: https://github.com/HaxeFoundation/hashlink — fonte aberta da máquina virtual e formato para investigação metodológica sem acessar software de terceiros.
4. **DeadCellsDecomp** (comunidade): https://github.com/N3rdL0rd/DeadCellsDecomp — projeto incompleto de decompilação v35, explicitamente sem licença open source dos conteúdos decompilados; **referência contextual apenas, NÃO copiar código para o Narulem**.
5. **AliveCells**: https://github.com/N3rdL0rd/alivecells — documentação de modding do jogo; não necessário para o próximo passo. Evitar extração/modificação de assets proprietários.

Fontes consultadas publicamente em 19/10/2026. Nenhuma compatibilidade específica dessas ferramentas com o HLB v5 do exemplar do usuário foi comprovada neste chat.

## Próximo passo definido — missão HashLink 02

1. **Missão ativa em `tasks/research/2026-10-19-codex-hashlink02-attack-mapping.md`:** validar hlbc/CrashLink primeiro com um bytecode HashLink próprio ou fixture publicamente licenciada, sem executar código de fonte não confiável; teste somente leitura.
2. Comparar suporte explícito a versão de HLB e capacidade de listar funções/tipos/referências com evidência verificável. Não presumir que um descompilador recupera fonte original.
3. Para uma análise posterior, exigir autorização específica, exemplar legitimamente obtido, isolamento de execução, caminho e hash confirmados, uso estritamente educacional, nenhum contorno de DRM/licenças, nenhum upload, cópia ou distribuição de executável, dumps, dados privados, assets ou código proprietário.
4. Conduzir no máximo uma pergunta específica de engenharia; parar em bloqueio, registrar limitações, não modificar projeto NARULEM.
5. O usuário escolheu a missão seguinte: lane CODEX agora aponta para HashLink 02; retornar a **IDLE** após executar/bloquear e relatar. A reprovação estética da Foundation02 e Proxy05c pendente não são alteradas.

## Segurança/proveniência do exemplar

A REA 01 usou arquivo indicado por um diretório de Downloads com nome de distribuidor não oficial. **Nome de pasta não autentica procedência nem comprova malware**, mas é motivo para evitar executar o arquivo ou instalar utilitários de terceiros sem verificar a origem e integridade. Preferir uma instalação proveniente de loja oficial, sem compartilhar dados de licença.

## Objetivo legítimo para NARULEM

Aprender princípios de design e engenharia (entrada, transições de estado, animação, autoridade de hitboxes, visualização e performance) para construir código, assets e movimentos originais. Não portar lógica ou conteúdo protegido de Dead Cells. A proposta conceitual de sincronização de combate do relatório original segue como hipótese de arquitetura a comparar com o código existente.
