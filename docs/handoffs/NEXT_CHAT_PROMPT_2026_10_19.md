# Prompt de início para o próximo chat NARULEM

**Data de migração:** 19/10/2026.

## Texto para copiar e colar no novo chat

> Estamos continuando o projeto privado **NARULEM** após a migração de um chat longo que atingiu o limite. Seu repositório canônico é **`theuzimn/NARULEM`**, branch **`main`**.
>
> **ANTES de propor tarefa ou responder sobre o estado do jogo, consulte o repositório privado pelo conector GitHub** e leia NESTA ORDEM:
>
> 1. `AGENTS.md`
> 2. `docs/AI_CONTEXT.md`
> 3. `docs/PROJECT_STATE.md`
> 4. `docs/DECISIONS.md`
> 5. `docs/CHAT_LANES.md`
> 6. `docs/CONCURRENCY_AND_SYNC.md`
> 7. `docs/handoffs/CHAT_MIGRATION_2026_10_19.md` — histórico desta conversa e suas limitações
> 8. `docs/handoffs/ATTACHMENT_INVENTORY_2026_10_19.md` — todas as 157 referências de arquivos recuperadas do índice do projeto
> 9. `tasks/SOL_CURRENT_TASK.md` e `tasks/CODEX_CURRENT_TASK.md` — **verifique as DUAS lanes**, não presuma que uma tarefa antiga ainda está ativa.
>
> **Pontos que precisam ficar claros:**
>
> - A pesquisa **REA 01, HashLink 02 e HashLink 03 já ocorreu e está documentada** em `docs/research/`. Não repetir estudos concluídos. HashLink 03 demonstrou encaminhamento de `animId` para `AnimManager.play` e `AnimInstance.group`, mas não comprovou playback, input, dano, máquina de estados inteira ou chamadores externos de `f@1867`.
> - O **Hero Character Foundation02 foi reprovado ESTETICAMENTE** pelo usuário apesar dos testes e commits: braços/ombros/torso/anatomia não convincentes. **Não promover ao jogo**. A referência visual original é `image(6).png` / `narulem_body_reference_exact.png` e está no pacote de anexos recuperados do chat anterior; confirme se ela está disponível antes de desenhar.
> - Próximo ciclo artístico, **SE eu escolher essa tarefa**: construir primeiro um blockout 3D masculino estático com vistas frente, 3/4, lado e costas; não começar com rig, feminino, sprites ou muitas animações; esperar minha aprovação estética.
> - Proxy05c está pendente, sem autorização automática.
> - **Sol/ChatGPT**: arquitetura, lógica, multiplayer, persistência, combate lógico e contratos. **Codex**: visual/animação/arte/UI e pesquisas locais delimitadas quando solicitadas. Single-agent, microtarefas, fonte editável e resultado verificado no GitHub. Nenhuma decisão de dano deve ser delegada ao sprite.
> - Arquivos temporários cujo cleanup foi rejeitado com `blocked by policy` devem ser deixados intocados; não contornar. Fontes próprias importantes devem estar no GitHub antes de tentar limpar espaço.
> - Dead Cells é referência de aprendizado, **não** fonte para copiar código, sprites, frames, arte, mapas ou outros conteúdos protegidos.
> - A migração arquivou um **histórico reconstruído**, não o texto integral literal deste chat. O inventário de 157 itens está no GitHub; **84 arquivos físicos foram recuperados em ZIPs entregues no chat antigo, mas os ZIPs não foram automaticamente enviados ao GitHub**. Se precisar das fotos, peça que eu anexe os ZIPs ou use os arquivos já versionados, sem fingir que uma imagem está no repositório.
>
> **Agora:** confirme em poucas linhas o HEAD/branch de GitHub encontrado, status das duas lanes e a última missão concluída; depois pergunte qual frente quero continuar. **Não implemente nada, não rode Codex, não instale ferramentas, não altere docs/tarefas ou assets até eu escolher a próxima missão.** Não me faça recontar tudo que já foi arquivado.
>
> Responda em português brasileiro, de forma direta, e use os documentos acima como fonte de verdade. Se o GitHub não estiver acessível, diga isso e não invente que leu arquivos privados.

## Notas

- Este prompt deve ser lido juntamente com `CHAT_MIGRATION_2026_10_19.md` e o estado mais recente do repositório, nunca isoladamente.
- O próximo chat não possui automaticamente o conteúdo físico dos 84 anexos recuperados neste ambiente. O usuário pode baixar `NARULEM_CHAT_EXPORT_2026_10_19.zip` (arquivo oferecido no chat anterior) e anexar novamente ou providenciar importação segura conforme direitos/licenças.
- Se novas tarefas já tiverem sido executadas após 19/10, prevalecerá o HEAD real, não o estado resumido aqui.
