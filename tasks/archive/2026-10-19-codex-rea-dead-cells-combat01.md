# REA 01 — missão encerrada com pesquisa parcial

Status da entrega: **RELATÓRIO PRODUZIDO / BLOQUEIO DE COBERTURA HASHLINK DOCUMENTADO**.

Investigação passiva real: REA 6.7.0, Ghidra 12.1.4, um PE x86, três rotinas nativas, recursos/referências e cabeçalho do módulo. Demonstrado o bootstrap HashLink; não demonstradas relações entre input, estado, animação e impacto. Nenhum jogo executado ou alterado; nenhum asset ou código proprietário copiado para o repositório.

Resultado e rastreabilidade: `docs/research/DEAD_CELLS_REA_COMBAT01_REPORT.md`. Complemento com fontes primárias e proposta original para NARULEM, sem implementação. Sessão fechada sem limpeza pendente; hash original preservado. Investigação nativa de aproximadamente nove minutos, encerrada pelo limite material B01 antes do orçamento de duas horas; redação e entrega em seguida.

Lane Codex **IDLE**. Foundation02, Proxy05c e demais missões não iniciadas. Não retomar automaticamente.

---

## Prompt original preservado

# CODEX / REA 01 — Estudo de execução do combate em Dead Cells

Data: 2026-10-19
Status: **AUTORIZADA PARA EXECUÇÃO / AGUARDANDO ACIONAMENTO DO CODEX PELO USUÁRIO**
Owner: **CODEX**
Lane: investigação técnica isolada (sem implementação Narulem)
Fonte de contexto: `docs/research/REA_DEAD_CELLS_PILOT_2026_10_19.md`

## Intenção do usuário

O usuário instalou Dead Cells no próprio computador e confirmou, via `binary_session` executado pelo Codex, conexão do servidor REA `rea-agents@6.7.0` e provider Ghidra 12.1.4 com Java 21 em Windows x64. Quer deixar o Codex estudando o jogo enquanto dorme, sem perguntas intermediárias. Sua prioridade é entender arquitetura e animações para desenvolver o jogo ORIGINAL NARULEM. Esta missão autoriza a **primeira inspeção técnica passiva e delimitada de sua instalação local**, não uma cópia do jogo.

O Codex **não** iniciou análise real de executável no último diagnóstico (`target_required`). Não afirmar que a análise ocorreu até provar.

## Objetivo ÚNICO e pergunta técnica

> Identificar, com evidências possíveis, como a versão instalada de Dead Cells relaciona solicitações de ataque, estado lógico de ação e reprodução de animação (e, apenas se acessível, o evento/janela de impacto ou hitbox). Distinguir fatos observados de hipóteses.

Entregar uma análise técnica verificável e **um contrato de alto nível original proposto para NARULEM** (IDs/estados/eventos, animação 2D Phaser x combate autoritativo Node), sem reproduzir código, estruturas internas proprietárias ou assets de Dead Cells.

**Não exigir identificar todos os elos.** Um achado real e rastreável vale mais que um diagrama inventado.

## Execução AUTORIZADA pelo usuário — prosseguir sem consultar durante a noite

1. Sincronize GitHub `theuzimn/NARULEM`, leia `AGENTS.md`, `docs/AI_CONTEXT.md`, `docs/PROJECT_STATE.md`, `tasks/CODEX_CURRENT_TASK.md`, este arquivo e as partes relevantes de `docs/research/REA_DEAD_CELLS_PILOT_2026_10_19.md`. Não varrer todo o repo do jogo.
2. Confirme que a sessão Codex é realmente **local** e tem acesso ao mesmo Windows do Dead Cells. Localize o diretório/executável em caminhos de instalação conhecidos, como biblioteca do launcher ou pasta informada pelo sistema. Não varrer o disco inteiro. Se não tiver acesso local, registrar `BLOCKER` e parar.
3. Confirme o alvo exato: caminho local, tamanho, formato PE/arquitetura, hash SHA-256 local se rápido, versão se legível; não publicar localização pessoal/sensível completa no GitHub (redigir diretório do usuário). Se launcher diferente do binário principal, identificar com evidências; não contornar DRM.
4. Verifique `binary_session` e consulte esquema real das ferramentas REA/Ghidra, sem adivinhar argumentos. **Abrir o arquivo somente em modo read-only**, verificar suporte. Pode criar artefatos de trabalho temporários indispensáveis do Ghidra dentro da área local do provider. Nunca editar executável ou arquivos originais.
5. Fazer **uma** investigação focada com os recursos de funções, strings, assembly, pseudocódigo e referências realmente disponíveis. Parta da hipótese `entrada de ação -> transição de estado -> seleção/execução de animação -> janela de impacto` e procure evidências. **Não** executar descompilação integral, indexação exaustiva do jogo, dump massivo ou processo de força bruta. Limite a análise ao menor conjunto de rotinas relevante para a pergunta.
6. Se a análise nativa falhar ou não for possível atribuir uma função com confiança (por otimização/stripping, ofuscação, arquivo inadequado ou limitação do provider Windows P0), documentar precisamente e complementar com **documentação pública** de Haxe/Heaps e artigos técnicos dos criadores, claramente separados das descobertas de binário. Não inventar relações específicas de Dead Cells.
7. Produzir `docs/research/DEAD_CELLS_REA_COMBAT01_REPORT.md` com seções: alvo e ambiente; procedimento REA/Ghidra realmente executado; descobertas apoiadas em referências técnicas concisas (sem grandes blocos de pseudocódigo); nível de confiança; incógnitas e limitações; fontes públicas externas; princípios transferíveis; proposta de contrato original Narulem; próximos experimentos opcionais. Não copiar assets ou trechos substanciais de código protegido.
8. Se foram encontrados dados úteis, entregar tabela de evidências com `observação / origem ou função/offset quando possível / interpretação / confiança`. Um offset não demonstra sozinho semântica de jogo. Para resultados negativos, documentar passos e motivo de parada.
9. Fazer commit e push APENAS dos documentos originais/estritamente necessários. Verificar o commit remoto e arquivo relido no GitHub. Atualizar `docs/PROJECT_STATE.md` só com um apontamento **mínimo** da pesquisa, sem modificar o estado do runtime do jogo. Arquivar esta missão depois da entrega e deixar a lane Codex IDLE sem iniciar outros trabalhos.
10. No final, responder ao usuário com: achados concretos vs hipóteses, evidências, o que aprendemos para Narulem, tempo aproximado, consumo de recursos quando observável, branch/commit enviado e pendências. Se não conseguiu pesquisar, diga exatamente por quê — sem fingir sucesso.

## Orçamento e autonomia

- **Sem aprovação intermediária:** o usuário foi dormir; não perguntar durante a execução. Quando encontrar bloqueio, usar alternativas seguras dentro do escopo e então concluir relatório.
- **Limite de execução:** até aproximadamente **2 horas de investigação efetiva** (ou menor, se limites de cota/ambiente interromperem). Não iniciar trabalhos infinitos nem consumir o restante da cota em novas frentes.
- Uma sessão de investigação; **single-agent**; sem subagentes e sem execução paralela ampla. Não repetir chamadas pesadas sem evidência de que a repetição ajudará.
- Pode gastar tempo lendo o programa para responder à pergunta, mas NÃO ampliar automaticamente a estudo completo de armas, cenários, IA, física e renderizador.
- Se a ferramenta REA não permitir determinada operação, **não** mudar configurações nem instalar outros providers como contorno sem autorização. Windows Ghidra P0 pode não permitir renomeações/anotações no banco.

## Escopo estritamente proibido

- Não burlar DRM/licenças, neutralizar anticheat/proteções, elevar privilégios, interceptar tráfego de serviços, explorar vulnerabilidades ou realizar ações ofensivas.
- Não alterar nem redistribuir Dead Cells, DLLs, executáveis, recursos, dumps de memória, sprites, animações, áudio, mapas ou qualquer arquivo extraído. Não enviar binários/decompilações proprietárias a GitHub, chat ou servidores externos.
- Não copiar código do Dead Cells para Narulem nem reconstruir mecânicas protegidas literalmente. Apenas aprender princípios de engenharia e desenhar solução original.
- **Não** alterar código, gameplay, servidor, data schema ou assets do NARULEM; não trabalhar no corpo do herói, NPC Modular, Foundation 02/03, Proxy 05c, nem integração de animação.
- Não mudar `AGENTS.md`, `DECISIONS.md` ou pipelines de produção para impor conclusões sem revisão.

## Condição final

Parar quando: (a) uma investigação focada e relatório coerente estiverem prontos, (b) se esgotar o orçamento, ou (c) se uma limitação material impedir continuidade segura. Nunca reclamar conclusão de engenharia reversa total. Entregar registro útil mesmo que parcial.

O estudo é trabalho de pesquisa e **não aprova** automaticamente um novo personagem ou movimento.
