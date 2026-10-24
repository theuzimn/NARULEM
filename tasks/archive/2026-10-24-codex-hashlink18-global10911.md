# CODEX — HashLink 18: identidade e origem do global 10911

Data de ativação: 24/10/2026
Status: **ACTIVE — autorizada por solicitação explícita do usuário ("proximo")**
Owner: **CODEX**
Lane: pesquisa estática delimitada de referência visual / integração; **nenhuma alteração ao jogo NARULEM**
Base documental inicial: `main`, commit `047e3486f0a0a3a41c282a29ff01dfb95fa97881` (HashLink 17 concluída)

## Pergunta única

**O que pode ser demonstrado, no HLB v5 já identificado, sobre a identidade do global 10911 (tipo enum 242), sua inicialização/escritas e a semântica do valor comparado com `Pass.culling` em `DirectXDriver.selectMaterial`?**

A HashLink 17 estabeleceu a comparação tipada `Pass.culling != global 10911` no bloco `f@30743:346–353`, definindo `allowDraw` sob condições; mas **não** identificou o construtor nominal nem o valor concreto do global. Não inferir seu nome a partir de expectativas sobre DirectX, culling ou um nome plausível como "Both". Não repetir análise de allowDraw ou de desenho.

## Contexto e pré-condições

- Seguir `AGENTS.md`, `docs/AI_CONTEXT.md`, `docs/PROJECT_STATE.md`, `docs/CHAT_LANES.md`, `docs/CONCURRENCY_AND_SYNC.md`; a fonte operacional é esta task. Sol permanece IDLE segundo o estado conferido na abertura; revalidar antes de editar documentos compartilhados.
- Consultar somente `docs/research/DEAD_CELLS_HASHLINK17_ALLOWDRAW_REPORT.md` e, quando necessário, o relatório 16 e o trecho atual do roadmap. Não reabrir corpos da 16–17 já suficientemente documentados.
- Após reinstalação do Windows, o checkout local `C:/Users/mathe/Documents/ChatGPT/Narulem` foi reportado como Git vazio, sem remoto; autenticação Git HTTPS do terminal ausente. **Não afirmar checkout restaurado.** Pode consultar/publicar pela conexão GitHub autorizada se o terminal continuar indisponível; preservar o diretório, sem `reset --hard`, `force push`, substituições destrutivas ou duplicações.
- O usuário confirmou REA 6.7.0/Ghidra 12.1.4/MCP operacionais; CrashLink 0.0.9/Python 3.12.14 usados na 17. REA analisa lado nativo; para **HLB** usar o parser estático CrashLink, sem reinstalar ferramentas saudáveis.
- Conferir presença e integridade do exemplar autorizado, antes de ler seu HLB: `deadcells.exe` de **18.080.256 bytes**, SHA256 `3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025`. Se não houver exemplar autorizado correspondente ou o hash divergir, registrar `BLOCKER` e parar, sem obter outra cópia.

## Plano de exame — sem ampliar além da pergunta

1. Fazer leitura **somente de metadados** do global 10911 e enum 242: tipo nominal, enum constructores/variantes e referências estáticas relevantes, caso o formato dê essa informação.
2. Procurar escritas/inicializações de 10911 no módulo HLB, diferenciando **referência, leitura, declaração, escrita, inicialização e atribuição**. Enumerar cobertura e limitações da busca; evitar concluir "não existe" sem busca exaustiva correspondente.
3. Examinar **apenas os corpos mínimos inéditos necessários** para sustentar o produtor e sua ordem local (por exemplo, inicializador ou rotina de módulo), se localizáveis dentro do orçamento; distinguir constante/construtor identificado por evidência vs. hipóteses de nome/valor runtime.
4. Reconectar os achados ao predicado de `selectMaterial` já demonstrado na 17, **sem extrapolar** para culling realmente utilizado, execução de render/GPU/pixels, chamadas em mesma instância ou prontidão de recursos.
5. Se a identidade exigir busca global extensa, execução dinâmica, implementação da VM ou corpos grandes fora da pergunta, **parar** e relatar exatamente qual elo e método faltariam. Não avançar automaticamente para a HashLink 19.

## Limites e segurança

- Single-agent, sem subagentes. No máximo **uma desserialização HLB**, **quatro corpos inéditos**, **45 minutos de análise**; parar antes se objetivo alcançado ou cota compartilhada apertar. Tempo máximo, não meta.
- Estritamente estático/read-only. Não executar Dead Cells, VM HashLink ou DLLs, não patchar/alterar o binário, não instrumentar processos, não burlar DRM, não extrair/distribuir assets, código, HLB/dumps ou conteúdo proprietário.
- Manter relatório em linguagem própria, apenas identificadores, índices localizados, fluxos resumidos e evidências necessárias.
- Não modificar gameplay, arte, servidor, PR #6/#7, branches de terceiros, Sol, assets/Blender nem temporários cuja exclusão foi bloqueada por política. Não alegar testes que não executou.

## Entrega e condição de parada

- Criar `docs/research/DEAD_CELLS_HASHLINK18_GLOBAL10911_REPORT.md`: tipo, variantes, escritores/leituras/inicialização observados, evidência mínima, matriz "confirmado / inferido / desconhecido", cobertura e limites do parser, diagrama causal se útil e utilidade **original** eventual para QA do NARULEM.
- Registrar SHA-256 antes/depois do original, desserializações, corpos inéditos e uso de tempo/cota quando observável; declarar explicitamente ausência de execução do jogo.
- Atualizar `docs/research/DEAD_CELLS_STUDY_ROADMAP.md` e `docs/PROJECT_STATE.md` apenas com resultado confirmado. Arquivar prompt integral/fechamento em `tasks/archive/2026-10-24-codex-hashlink18-global10911.md`; deixar esta lane **IDLE** e HashLink 19 não iniciada.
- Commit/push remoto e verificação de **cinco** arquivos previstos via GitHub; se a publicação ou análise estiver bloqueada, registrar `BLOCKER` sem declarar conclusão.
- **PARAR** após identificar o global com provas suficientes, ou após demonstrar o limite da inferência estática no recorte/orçamento. Não expandir para outros sistemas automaticamente.

---

## Fechamento — 24/10/2026

**ENCERRADA COM RESULTADO PARCIAL; CODEX IDLE.** Prompt acima preservado integralmente da base `af97249ea5a29749217c97343fa9bb3000b08e32`.

[Relatório e diagrama](../../docs/research/DEAD_CELLS_HASHLINK18_GLOBAL10911_REPORT.md): global 10911 é declarado como h3d.mat.Face, tipo 242. Indexadas uma leitura e uma escrita diretas; a atribuição local usa elemento 3 de array. Produtor explícito passa por std.type_enum_values; variante nominal, ordenação nativa e efeitos intermediários não comprovados. Os quatro registros de construtor não ficaram expandidos com nomes/parâmetros na evidência retida; não confundir com inexistência dos metadados.

Uma desserialização, dois corpos inéditos, 75 posições; nenhum corpo anterior reaberto. Leitor por 167,640 segundos; SHA256 `3047311b41d9930adc986f6a34c92ca5b02c85bc0b71c514b5647897816b3025` igual antes/depois. Cota compartilhada 59% → 76% na janela e 33% → 36% semanal; parada preventiva com margem para entrega. Jogo/VM/DLL não executados.

Checkout vazio preservado, Git HTTPS ainda sem autenticação; leitura/publicação pela conexão GitHub autorizada. Cinco documentos apenas. Sem reinstalação, alteração de gameplay/assets/servidor/PRs/outras lanes, conteúdo proprietário publicado ou limpeza de temporários bloqueados. **Não iniciar HashLink 19 automaticamente.**
