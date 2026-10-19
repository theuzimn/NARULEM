# HashLink 02 — missão encerrada com vínculo estático demonstrado

Status da entrega: **CONCLUÍDA NO ESCOPO DELIMITADO / PARADA NO PRIMEIRO ELO**.

CrashLink 0.0.9 validado com fixture livre v4 e com o recurso HLB v5 do exemplar local. Uma função de 30 operações inspecionada: `f@1867`, `tool.Weapon.isPlayingAttackAnim`, relaciona identificadores da cadeia de golpes ao grupo de animação do sprite. Não comprovados input, playback efetivo, transições completas, impacto, dano ou cancelamentos.

[Relatório e evidências](../../docs/research/DEAD_CELLS_HASHLINK02_REPORT.md). Leitura do recurso somente em memória; nenhum bytecode proprietário gravado, enviado ou executado. Hash do EXE preservado, leitor encerrado. Limpeza reproduzível e entrega remota registradas no fechamento do relatório.

Lane Codex **IDLE**. Nenhuma alteração de gameplay/assets do NARULEM. Foundation02, Proxy05c e outras missões não executadas. Não retomar automaticamente.

---

## Prompt original preservado

# CODEX / REA 02 — HashLink v5: primeiro elo de combate em Dead Cells

**Data:** 2026-10-19
**Status:** AUTORIZADA PARA EXECUÇÃO, AGUARDANDO QUE O USUÁRIO ENVIE A MENSAGEM AO CODEX
**Owner:** CODEX
**Lane:** pesquisa técnica isolada / análise estática autorizada; NÃO implementação de gameplay

## Objetivo único

A missão anterior `REA 01` (commit `f253d8f3ab3d48564b82635458c966e12e0d7efa`) confirmou que o executável local carrega um recurso `HLBOOT.DAT` de bytecode **HashLink HLB v5**, mas REA/Ghidra 12.1.4 só analisou o carregador x86, não a camada de jogo.

**Nesta missão, validar uma ferramenta própria para HashLink e tentar identificar UM elo concreto do mapeamento de ataque/estado/animação** em análise estática, com evidências concisas, ou explicar de forma reproduzível por que ainda não é possível. Não reinventar/decompilar o jogo inteiro.

O usuário quer iniciar agora e dormir; executar autonomamente dentro destas autorizações, sem perguntas intermediárias. Em caso de necessidade de autorização adicional, registrar `BLOCKER`, preservar tudo e parar.

## Fontes e precedência

Ler nesta ordem, sem busca ampla no projeto:
1. `AGENTS.md`;
2. `docs/AI_CONTEXT.md` (contexto essencial);
3. `docs/PROJECT_STATE.md` (estado mais recente);
4. `tasks/CODEX_CURRENT_TASK.md`;
5. `docs/research/DEAD_CELLS_REA_COMBAT01_REPORT.md`;
6. `docs/research/DEAD_CELLS_HASHLINK_TOOLING_FOLLOWUP_2026_10_19.md`;
7. este arquivo.

Projetos públicos candidatos:
- CrashLink: https://github.com/N3rdL0rd/crashlink ; documentação https://n3rdl0rd.github.io/crashlink/getting-started/ e https://n3rdl0rd.github.io/crashlink/cli-repl/
- hlbc: https://github.com/Gui-Yom/hlbc
- VM HashLink oficial: https://github.com/HaxeFoundation/hashlink

CrashLink declara CLI para `info`, `funcs`, `search` e `decompile`, mas está em desenvolvimento. Não presumir compatibilidade específica com o bytecode v5 do usuário; provar em teste. NÃO usar ferramentas de extração/modificação de Dead Cells de terceiros como atalho.

## Plano de execução

### Fase 1 — Preparação e validação em material livre (obrigatória)

1. Confirmar que está executando no computador LOCAL do usuário (mesma sessão que confirmou REA/Ghidra), com acesso local ao jogo. Evitar logar diretório pessoal completo.
2. Revisar origem/licença/release e dependências da ferramenta. Priorizar **CrashLink** por ser Python puro e já documentado; usar **hlbc** como alternativa se CrashLink for incompatível. Não instalar múltiplos analisadores sem justificativa.
3. Verificar versão do Python e requisitos. Caso necessário, criar venv local isolada temporária fora do checkout NARULEM e instalar o pacote pela fonte oficial/PyPI conferida. Não instalar ferramentas globalmente, sem admin, e não executar scripts baixados de origem duvidosa. Se instalação exigir elevação, alterações do sistema ou depender de fonte não confiável: `BLOCKER`.
4. Executar `--help`, `info` e teste somente leitura sobre um **exemplo próprio ou fixture publicamente licenciada** de bytecode HashLink; confirmar leitura e navegação básicas, registrando versões e resultado. Não executar a fixture; só inspecionar.
5. Se nenhuma ferramenta demonstrar análise confiável do formato, produzir relatório de bloqueio e parar. Não repetir REA/Ghidra sobre carregador.

### Fase 2 — Estudo passivo, estritamente delimitado, do alvo local

AUTORIZAÇÃO DO USUÁRIO PARA ESTA MISSÃO: inspeção estática **read-only** no exemplar local previamente analisado, exclusivamente para finalidade de estudo técnico do NARULEM. Nenhuma autorização de modificar ou redistribuir conteúdo.

1. Confirmar SHA256 do `deadcells.exe` com a REA 01 antes/depois, formato e presença do recurso `HLBOOT.DAT` com cabeçalho HLB versão 5. A pasta citada no relatório anterior não autentica procedência oficial. **NÃO EXECUTAR o jogo, a VM nem o executável desta procedência incerta**, nem mexer em seus processos/proteções ou recursos de rede.
2. Se CrashLink/hlbc exigir o módulo `.hl` como arquivo separado, autoriza-se somente **cópia técnica TEMPORÁRIA local do recurso de bytecode estritamente necessário** para análise estática, em pasta temporária isolada do NARULEM. Não extrair `res.pak`, imagens, sprite sheets, áudio, mapas, DLLs, saves ou outros assets. Não enviar o recurso, dumps, pseudocódigo extenso, arquivos gerados ou bytecode para GitHub, chat, serviços externos ou outros agentes.
3. Se não conseguir identificar e ler o recurso de modo confiável e sem alterar binários originais, registrar `BLOCKER`; não improvisar técnicas de bypass.
4. Executar SOMENTE leitura resumida de metadados (versão, tipos/contagens quando disponíveis) e **pesquisa FOCADA** de nomes/referências de no máximo 1–3 candidatos a ação/ataque/animação. Confrontar identificação por nomes, referências cruzadas e comportamento inferido. Máximo 3 funções inspecionadas detalhadamente. **Não** exportar projeto completo, decompilar todas as classes, listar milhares de funções em relatório, compilar, alterar bytecode, fazer patch ou usar SDK de modding.
5. Caso apareça função plausível, apresentar só `identificador/offset, operações e relações em palavras próprias, evidência limitada, confiança`; diferenciar *função nomeada* de *semântica confirmada*. Evitar grandes trechos de Haxe recuperado/código proprietário. Se o vínculo com ataque não for seguro, declarar `NÃO COMPROVADO`.
6. Não executar funcionalidades de escrita da ferramenta (patch, save, assemble, hlc, project, autostub). Não interagir com multiplayer, serviços, DRM/anticheat ou proteções.

### Fase 3 — Entrega

Criar `docs/research/DEAD_CELLS_HASHLINK02_REPORT.md` contendo:
- ferramenta/versão/origem, ambiente e procedimento de instalação isolada;
- teste com fixture livre e evidência de que parser funciona;
- dados gerais do alvo sem divulgar diretórios pessoais;
- evidência resumida do suporte a HashLink v5, resultados de 1–3 investigações pontuais, limites e confiança;
- resposta clara: `atingiu bytecode sim/não`, `localizou elo de combate sim/não`;
- uma implicação ORIGINAL para NARULEM, sem copiar código, assets ou implementação específica de Dead Cells;
- tempo, consumo aproximado observável, limpeza temporária realmente realizada ou motivo por não limpar;
- sem trechos substanciais de código recuperado e sem arquivos proprietários.

Fazer commit e push somente do relatório e de um apontamento mínimo em `docs/PROJECT_STATE.md`; arquivar missão, marcar `tasks/CODEX_CURRENT_TASK.md` como **IDLE**, verificar remoto, responder ao usuário com síntese clara e commits.

Não limpar/alterar arquivos únicos do usuário. Remover somente a **cópia temporária técnica do bytecode** criada por esta missão depois que a análise encerrar, após verificar caminho exato, e apenas se a política permitir. Se bloqueada, registrar e não contornar.

## Autonomia, orçamento e condição de parada

- **Limite de 90 minutos** ou orçamento/cota menor disponível. Não prometer operar enquanto o computador estiver desligado ou quando a ferramenta/cota interromper.
- Uma sessão, **single-agent**, sem subagentes, sem varredura de todo o programa, sem tentativas repetidas pesadas. Pare quando houver 1 elo com evidência ou bloqueio técnico conclusivo.
- Não pedir aprovação para passos seguros e já autorizados acima; não contornar restrições locais com ferramenta alternativa perigosa.
- Sem mudança em gameplay/servidor/assets do NARULEM. Não executar Foundation02, novo herói, Proxy05c nem outras missões.
- Não se atribua sucesso por simplesmente encontrar o HLB (isso já foi demonstrado na REA 01): a novidade exigida é parser bytecode v5 funcional + investigação focada. Se não conseguir, relatório honesto.
- `tasks/CODEX_CURRENT_TASK.md` é atualizado como IDLE apenas depois da conclusão; este arquivo fica arquivado como histórico.
