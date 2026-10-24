# CODEX — HashLink 17: condição de habilitação do desenho (allowDraw)

Data de ativação: 24/10/2026
Status: **ACTIVE — autorizada pelo usuário ('próxima tarefa')**
Owner: **CODEX**
Lane: pesquisa estática localizada de referência visual / integração; **não altera gameplay do NARULEM**
Base documental: `main` em `8efdc989eb9003151918f4bd56b1f4f47040285e` (última conclusão antes desta abertura)

## Pergunta única

**Quais escritas, predicados e pré-condições determinam a transição de `h3d.impl.DirectXDriver.allowDraw` para um valor que permite atingir o pedido `directx.draw_indexed`, e qual elo permanece não comprovado?**

HashLink 16 já demonstrou, *estaticamente e sob guardas*, `Engine.driver → DirectXDriver.draw f@30760`, cujo início retorna quando `allowDraw` é falso. No construtor `DirectXDriver f@30764:13` foi confirmada atribuição **false**. Metadados tipados apontaram outros escritores: `DirectXDriver.reset f@30715:1` e `DirectXDriver.selectMaterial f@30743:353`. Não se demonstrou ainda qual deles habilita desenho ou sob quais condições. Não confundir pedido ao driver com comando executado na GPU nem com pixels exibidos.

## Condições de entrada / recuperação do novo Windows

1. Sincronizar um checkout existente com `theuzimn/NARULEM` após verificar `git status`, remotos, branches e eventuais alterações locais únicas. **Não sobrescrever, apagar, resetar ou reclonar por padrão.** Se houver divergência/conflicto ou arquivos únicos, registrar `BLOCKER` e preservar.
2. Confirmar ferramentas **na sessão atual**. O usuário reportou REA 6.7.0 + Ghidra 12.1.4 ativos, `binary_session` funcional, e CrashLink 0.0.9 restaurado; isso **não** significa que a cópia autorizada de `deadcells.exe`, o leitor/script de análise ou o Python necessário tenham sido recuperados. Verificar disponibilidade, sem presumir caminhos históricos.
3. Antes de examinar o binário, confirmar autorização/procedência da cópia local e SHA-256 `3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025` (18.080.256 bytes). **Se o arquivo estiver ausente ou divergir, PARAR com BLOCKER**, sem buscar/baixar cópias nem substituir por binário desconhecido.
4. REA/Ghidra serve a código nativo, não é substituto do parser HLB v5. Priorizar CrashLink/leitura estática validada para os corpos HLB. Não reinstalar nem reconfigurar ferramentas saudáveis sem prova de falha.

## Escopo operacional

- Ler somente `docs/research/DEAD_CELLS_HASHLINK16_DRIVER_DISPATCH_REPORT.md` e o trecho pertinente de `docs/research/DEAD_CELLS_STUDY_ROADMAP.md`; a constituição/contexto de entrada segue `AGENTS.md`. Sol permanece IDLE.
- Inspecionar **primeiro** metadados e janelas mínimas de `f@30715` (em torno da escrita 1) e `f@30743` (em torno da escrita 353 e seus ramos dominantes), contrastando com `f@30764:13` já documentado **sem reabrir desnecessariamente corpos anteriores**. Examinar somente predecessores e condições necessários para interpretar a escrita e seu alcance.
- Determinar para cada atribuição: receptor/campo, valor ou expressão, guardas e dependências diretas; distinguir `false`, `true`, valor desconhecido ou escrita não alcançável; assinalar qualquer possibilidade de receptor distinto/alias.
- Se possível dentro do orçamento, conectar o valor escrito ao predicado inicial de `DirectXDriver.draw`, usando a evidência já arquivada, sem alegar execução real. Se a cadeia exigir corpos nativos, dinâmica desconhecida ou inicialização global fora do recorte, registrar como fronteira, não expandir.
- **Teto de investigação:** no máximo **uma desserialização HLB**, **seis corpos inéditos**, **60 minutos de análise**, um agente sem subagentes. Se risco de esgotar cotas compartilhadas, parar antes do teto e entregar parcial com evidências. Nada exige consumir os 60 minutos.
- Sem iniciar HashLink 18, investigar pixels, drivers do SO, shaders, ciclo de jogo completo, `loopFunc` ou upload de vértices. Esses são backlogs separados.

## Preservação / proibições

- Somente leitura estática do executável autorizado; não executar Dead Cells, VM HashLink, DLLs da aplicação, nem modificar, instrumentar, contornar DRM ou extrair/distribuir código e assets proprietários.
- Não enviar o executável, HLB, dumps extensos, scripts privados/licenciados, saves, referências privadas ou segredos ao GitHub. Citar offsets/identificadores/evidência localizada e redigir explicações próprias.
- Não alterar código, gameplay, assets, arquitetura, PR #6/#7, branches de terceiros, fontes Blender ou outras lanes; não remover caches/temporários com limpeza `blocked by policy`. Não repetir HashLink 16 ou REA 01.
- Não supor que o histórico de chats restaurado implica restauração de arquivos locais.

## Entrega e critérios de aceitação

1. Relatório `docs/research/DEAD_CELLS_HASHLINK17_ALLOWDRAW_REPORT.md` com matriz dos três escritores (construtor, reset, selectMaterial), janelas/opcodes, guardas, conclusão confirmada versus inferida e perguntas em aberto. Explicitar a diferença entre solicitação `draw_indexed`, desenho aceito e pixels apresentados.
2. Se houver ganho prático: proposta **original** de instrumentação/testes de prontidão do renderer do NARULEM, sem transplantar código nem declarar implementação.
3. Integridade SHA-256 antes/depois do arquivo original se houver acesso; registrar se não foi possível. Resumir corpos inéditos, desserializações, tempo/cota observáveis, alterações e o que não foi executado.
4. Ao encerrar, atualizar o roadmap e `docs/PROJECT_STATE.md` apenas com achados confirmados, arquivar o prompt/missão em `tasks/archive/` e deixar `tasks/CODEX_CURRENT_TASK.md` **IDLE**.
5. Fazer commit + push no GitHub e confirmar commit/arquivos no remoto **antes** de declarar entregue; preservar qualquer arquivo único local. Se bloqueado, reportar evidências locais e `BLOCKER` sem simular publicação.

**Condição de parada:** apresentar resposta verificável à pergunta de `allowDraw`, **ou** documentar precisamente por que ela ainda não pode ser respondida dentro das guardas, do orçamento ou das condições do ambiente. Não prosseguir automaticamente para a missão seguinte.

---

## Fechamento — 24/10/2026

**CONCLUÍDA NO RECORTE ESTÁTICO; CODEX IDLE.** O texto acima é o prompt integral preservado da main em `3e7d93b6263a600ad869883bf26c5c244eee2ddd`.

Reset escreve falso; selectMaterial grava a comparação de Pass.culling com global 10911 quando alcança a escrita, e o retorno antecipado de cache preserva o valor anterior. [Relatório com matriz dos três escritores, evidências, diagrama e limites](../../docs/research/DEAD_CELLS_HASHLINK17_ALLOWDRAW_REPORT.md).

Uma desserialização, dois corpos inéditos, 222 posições em janelas mais inventário de controle do mesmo método; nenhum corpo anterior reaberto. Leitor por 158,828 segundos, encerrado. Cópia recuperada de 18.080.256 bytes com SHA256 `3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025` igual antes/depois. Python/CrashLink existentes; 69 arquivos do pacote conferidos contra o wheel. Jogo/VM/DLL não executados; sem assets/código proprietário publicados.

Limite operacional: checkout local sem commits/remotos/arquivos de trabalho e Git HTTPS sem autenticação. A conexão GitHub permitiu consultar a main e publicar somente os cinco documentos; nenhum clone/reset ou arquivo único removido. Não alegar checkout completo recuperado. Temporários antigos bloqueados, outras lanes, PR #6/#7 e gameplay/assets preservados. Nenhum temporário persistente de análise criado; 0 bytes removidos.

Próximas lacunas não autorizadas automaticamente: identidade/inicialização do global 10911, coerência entre culling e bits, ordem concreta de chamadas e prontidão/sucesso do backend. **Não iniciar HashLink 18 automaticamente.**
