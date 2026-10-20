# CODEX / INTERIOR HOUSE01 — protótipo visual original de casa acessível

Data: 2026-10-20
Status: **ENCERRADA — PROTÓTIPO PUBLICADO; APROVAÇÃO VISUAL PENDENTE**
Owner: CODEX; lane: artes 2D / UX / preview interativo, single-agent, até 60 min.

## Estado ao receber
- PR #6 `codex/scenery-forest01` tem Forest01 publicada mas **SEM APROVAÇÃO ESTÉTICA E SEM MERGE**. Não alterar essa branch, seus assets, `landscape.ts`, `environment.ts` ou docs/report. Não executar Forest01 de novo.
- Diagnóstico Forest01 encontrou parallax deslocado entre Baixo/Alto, e não mudança de escala da montanha. **BLOCKER PARA SOL**, não mexer em câmera, graphics settings ou parallax.
- Planilhas PNG dos biomas e móveis criadas em chat **não estão confirmadas no GitHub**. Não afirmar recebimento nem recriar/alterar dentro da pasta `sprites de textura`. Caso as PNGs não existam no checkout, produzir arte original mínima no pipeline sem dependência delas.

## Leitura inicial
Sincronizar `main` do repositório `theuzimn/NARULEM`; ler AGENTS.md, AI_CONTEXT, PROJECT_STATE, DECISIONS, CHAT_LANES, CONCURRENCY_AND_SYNC e lanes. Inspecionar só cliente/UI/arte necessários para um protótipo local. Antes de editar, confirmar nenhum outro agente trabalha em mesmos arquivos. Branch própria `codex/interior-house01` a partir de main atual. PR draft, **sem merge**.

## Entrega mínima
Construir **uma sala de casa rústica**, preview 2D pixel-art independente, com piso contínuo, parede/janela, porta, mesa, cadeira, cama, armário e luz ambiente. Sprites consistentes, originais, gerados por código/arquivos editáveis no pipeline já existente ou SVG/PNG simples de produção original; transparência e pixel nearest-neighbor adequados. Usar no máximo 6–8 objetos diferentes; favorecer reaproveitamento dos próprios sprites; nada de tileset externo, assets de terceiros, ou mudanças massivas no pipeline.

Entregar um preview/navegação interativa local do interior com um personagem **proxy genérico** (não substituir visual Foundation02 reprovado). Representar a porta como ponto de entrada/saída visual do protótipo, mas **não conectar ainda à lógica de mapas, persistência ou multiplayer**. Interagir `E` próximo à porta pode mostrar 'sair' ou alternar apenas no preview isolado. Não implementar rede, instância autoritativa, colisões de gameplay, servidores, saves ou mudança de cena do mundo real. A arquitetura de interiores realmente transitáveis será definida pela lane Sol depois de aprovação visual.

## Qualidade / geometria
Presets Baixo/Alto devem preservar geometria/posição e só mudar detalhes de render quando for possível comparar; nenhuma variação da escala dos objetos/porta. Verificar preview em 1360×768 e 390×844; evitar overflow. Exigir zona segura em frente à porta; móveis apoiados no piso; não criar objetos flutuantes.

## Arquivos e fronteiras
Criar pasta exclusiva do protótipo (ex.: `client/public/art-review/interior-house01/`) com os assets originais **editáveis** correspondentes e uma página de demonstração. Se o pipeline existente puder gerar PNGs com escopo estreito, usar `scripts/art/interior-house01.ts` ou equivalente, sem reexportar assets legados. Escrever um teste focalizado novo quando viável. **Não editar** `client/src/game/landscape.ts`, `client/src/game/WorldScene.ts`, `client/src/game/graphics-budget.ts`, `client/src/settings.ts`, `scripts/art/environment.ts`, `shared/`, `server/`, personagem, armas, assets Forest01 ou a pasta `sprites de textura`.

Testar com Node >=24: typecheck e lint focalizados, build se aplicável e preview em navegador (relatar indisponibilidade, não fabricar evidência). Documentar em `docs/INTERIOR_HOUSE01_REPORT.md` capturas antes/depois se houver, lista dos sprites originais, comandos realmente executados, limitações, e indicação '**APROVAÇÃO VISUAL PENDENTE**'.

Publicar branch e PR draft. Confirmar blobs/commit remotos. **Não iniciar House02, biomas, mecânicas, entradas reais, PR6 merge ou fix Sol.** Parar ao entregar. Se bloquear, relatório honesto e parar.

## Encerramento — 20/10/2026

Proposta entregue no [PR #7](https://github.com/theuzimn/NARULEM/pull/7), draft, sem merge. Checkpoint de arte `f7e7d11c668b7a42022d69c4c5e33e4fa0a0e4c0` confirmado no remoto; 13 blobs conferidos com Git local, incluindo os oito PNGs originais.

Sala e fachada demonstrativa, oito tipos/12 quadros, porta interativa somente na prévia, proxy original genérico e seis capturas desktop/mobile. Typecheck, build, lint focalizado e fixture Playwright passaram. Paridade geométrica Baixo/Alto confirmada nesta página, sem aplicar conclusões ao problema de parallax do jogo.

[Relatório](../../docs/INTERIOR_HOUSE01_REPORT.md). Codex retorna a IDLE nesta branch. PR #6 permanece intocado; main não recebeu merge. Nenhuma integração de gameplay, câmera, servidor, mapas ou saves. Aguardar aprovação estética e não iniciar outra missão.
