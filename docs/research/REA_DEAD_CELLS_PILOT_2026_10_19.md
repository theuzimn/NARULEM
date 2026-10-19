# NARULEM — Piloto de REA para investigação técnica de Dead Cells

Data: 2026-10-19
Owner: CODEX (somente configuração e investigação autorizada, quando o usuário mandar executar)
Status: FASE A CONCLUÍDA; FASE B EXECUTADA E ENCERRADA COM RESULTADOS PARCIAIS EM 2026-10-19
Natureza: estudo auxiliar; missão de Fase B arquivada em `tasks/archive/2026-10-19-codex-rea-dead-cells-combat01.md`; lane `tasks/CODEX_CURRENT_TASK.md` IDLE.

Resultado real: [REA 01 — relatório](DEAD_CELLS_REA_COMBAT01_REPORT.md). REA/Ghidra confirmaram carregamento de bytecode HashLink v5 embutido; três rotinas nativas analisadas. O provider não resolveu a cadeia de combate/animação dentro do módulo. Bloqueio documentado, complemento com fontes primárias e proposta original sem implementação. Sessão fechada sem limpeza pendente; executável com hash preservado. Registros abaixo mantêm o histórico de preparação.

## Objetivo

Aprender a usar o REA (Reverse Engineer Anything) com Codex em um experimento pequeno, documentado e verificável. O usuário informou ter baixado Dead Cells e quer estudar princípios técnicos de animação, combate, armas e cenários para criar implementações ORIGINAIS no NARULEM. A primeira rodada é configuração e comprovação de acesso, não análise completa do jogo.

## Fonte e versões

- Projeto oficial: https://github.com/morluto/rea
- Guia oficial de instalação: https://github.com/morluto/rea/blob/main/docs/installation.md
- CLI publicada: pacote npm `rea-agents`
- Nunca instalar de repositórios clones ou comandos copiados de vídeos sem verificar a origem.
- Conferir documentação da versão realmente instalada; os nomes/esquemas das tools MCP prevalecem sobre tutoriais.
- Para Windows, a integração nativa Ghidra é experimental (Windows x64 P0), segundo o guia oficial. Algumas operações podem não estar disponíveis.
- Requisitos atuais descritos no guia: Node 22.19+, 24.11+ ou 26+; Ghidra 12.1.x + JDK completo compatível para análise nativa (quando necessário). Reconfirmar na versão instalada.

## Pré-condições

1. Confirmar com o usuário que o Codex roda NO MESMO COMPUTADOR ou possui acesso local legítimo aos arquivos do Dead Cells. O Codex na nuvem não enxerga automaticamente o jogo instalado no PC.
2. Confirmar onde o jogo foi instalado. Não inventar caminhos. Não copiar o jogo ou seus arquivos proprietários para o repositório NARULEM, serviços externos ou logs do agente.
3. Verificar a origem do REA e pedir aprovação antes de modificar configurações, instalar dependências pesadas ou executar processos no computador do usuário.
4. Preservar `tasks/CODEX_CURRENT_TASK.md` (Foundation02 IDLE) e `tasks/pending/weapon-proxy05c.md`. Não iniciar modelagem, Proxy05c nem alterações de gameplay.
5. Respeitar a licença do jogo e leis aplicáveis. Nada de remover DRM, burlar proteções, adulterar executáveis, explorar serviços, redistribuir assets ou copiar código proprietário. Trabalhar em leitura/observação do próprio exemplar autorizado.

## Fase A — Conectar REA (SEM investigar Dead Cells)

No PowerShell, verificar `node --version` e `npm --version`. Não instalar Node automaticamente se ausente/incompatível.

Propor, antes de aplicar:
```powershell
npx rea-agents@latest setup --client codex --dry-run
```
Com autorização do usuário e revisão das mudanças:
```powershell
npx rea-agents@latest setup --client codex
npx rea-agents@latest doctor --client codex --json
```

Reiniciar/reconectar Codex para carregar MCP. Confirmar a presença real das ferramentas REA na sessão. Se faltarem Ghidra/JDK e houver necessidade de binário nativo, relatar requisitos com links oficiais antes de instalar. Setup do REA não instala Ghidra nem Java automaticamente no Windows. Diagnóstico `doctor` pode mostrar configuração saudável mas provider nativo indisponível: documentar exatamente.

**Parada A:** entregar versões, plataforma, status da conexão MCP, provider disponível, bloqueadores e próximos passos. Não começar investigação profunda automaticamente.

## Fase B — Primeira investigação, após autorização separada

Alvo: instalação legítima local de Dead Cells, identificada pelo usuário. NÃO fazer varredura indiscriminada de arquivos do jogo. Escolher UMA questão delimitada e passiva, por exemplo:

> Quais evidências observáveis de dados, estados ou chamadas ajudam a compreender a separação entre animação visual de ataque e eventos lógicos de combate?

Procedimento:
1. Preferir primeiro material público dos desenvolvedores, Heaps/Haxe abertos, observação de gameplay e documentação, registrando as fontes.
2. Se for realmente necessário analisar um binário local, confirmar permissões, tamanho, formato, suporte do provider e escopo; usar apenas métodos read-only.
3. Definir orçamento: um único experimento, sem subagentes, sem sweep de todo binário, sem operações que burlam proteções ou extraem assets.
4. Para cada descoberta, registrar a evidência disponível e seu nível de confiança. Pseudocódigo ≠ fonte original; hipóteses ≠ fatos.
5. Registrar o que o REA não conseguiu demonstrar; parar ao atingir o limite de tempo/cota acordado, ao faltar ferramenta ou quando a pergunta estiver respondida.

**Parada B:** entregar relatório curto com pergunta, método, evidências, limitações e uma especificação de implementação ORIGINAL possível no Narulem (TypeScript/Phaser com servidor autoritativo). NÃO portar código do jogo analisado, não extrair sprites/armas/músicas/níveis, não modificar Dead Cells.

## Registro persistente

Guardar somente documentação ORIGINAL do estudo em `docs/research/` (sem executável, DLL, dumps de memória, arquivos do jogo, imagens ou sprites extraídos, descompilação massiva, material sob restrição). Cite documentação externa por links, não por cópias. Atualizar task lane somente após autorização explícita do usuário para uma tarefa nova.

### Evidência da configuração local — saída fornecida pelo usuário em 2026-10-19

- Node 24.19.0, REA `rea-agents@6.7.0`, skill v42 (207 tools registradas).
- Windows x64; Ghidra 12.1.4, `C:\tools\ghidra_12.1.4_PUBLIC`, JDK Temurin 21.0.12.1.
- `doctor --provider ghidra --json`: `healthy: true`, `environment_healthy: true`, `ghidra.configured: true`, `ghidra.available: true`; headless, descompilador nativo e controles Windows verificados.
- `setup --client codex` aplicado novamente após configurar o Ghidra; instalador confirmou `Deep analysis: Ghidra`, `Agent access: Codex`, `Guided reverse-engineering workflows: installed` e pediu `Restart Codex to load REA`.
- `live_server.state: unknown` na saída CLI: **ainda não está demonstrado que uma sessão aberta do Codex consegue chamar o REA**. Exigir verificação pontual no Codex via `binary_session`, sem abrir/analisar Dead Cells nesta fase.
- Outros providers (Hopper/IDA/JADX/Kuna) indisponíveis; **não necessários** para o piloto inicial.
- A evidência é a saída de terminal compartilhada pelo usuário, não execução independente pela assistente.

### Teste real da sessão REA — relatório do Codex apresentado pelo usuário

- `binary_session`: servidor REA conectado, pacote `rea-agents` v6.7.0.
- Provider Ghidra 12.1.4 disponível; launcher headless, decompilador e JDK 21 passaram.
- Análise de funções, pseudocódigo, assembly e referências reconhecida; `target_required` porque nenhum binário foi aberto.
- Nenhum erro de configuração, mas Windows Ghidra P0 limita alterações no banco do projeto (ex.: renomeações e anotações).
- O Codex relatou que não abriu executáveis, não modificou arquivos e não iniciou tarefa do NARULEM.
- Evidência: relato colado pelo usuário, não teste efetuado diretamente por este chat. A compatibilidade com um binário real ainda não foi testada.
- Próxima ação: verificar acesso do Codex LOCAL ao Dead Cells, localizar o executável sem copiar e obter permissão específica para estudo passivo e delimitado. Sem análise ampla automática.

Checklist:
- [x] Codex com acesso local aos arquivos do jogo confirmado
- [x] REA versão 6.7.0 e registro verificados pelo diagnóstico
- [x] Dry-run revisado
- [x] Setup autorizado e aplicado
- [x] Codex reiniciado e MCP visível em sessão ativa (segundo relatório `binary_session`)
- [x] `doctor` executado, resultados conhecidos
- [x] Ghidra 12.1.4 e JDK 21 disponíveis pelo diagnóstico
- [x] Autorização separada para piloto Dead Cells concedida explicitamente em 2026-10-19; investigação limitada a escopo e controles da missão REA 01
- [x] Evidências/limitações registradas no relatório REA 01
- [x] Nenhum asset ou código proprietário copiado para a entrega
