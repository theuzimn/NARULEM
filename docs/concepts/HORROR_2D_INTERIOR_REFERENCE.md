# Referência preservada — futuro jogo de terror 2D / Casa do Vale

**Decisão do usuário: 20/10/2026.**
Status: **ESTILO E LOOP INTERATIVO APROVADOS COMO REFERÊNCIA; JOGO DE TERROR AINDA NÃO INICIADO.**
Origem: protótipo original NARULEM `INTERIOR HOUSE01`, **separado do jogo principal**.

## O que o usuário quer preservar

O usuário gostou expressamente da **aparência e mecânica** do protótipo de casa rústica criado pelo Codex e quer reutilizar essa direção **em um futuro jogo de terror 2D pixelado/quadriculado**. **Não substituir ou descartar essa versão** quando os interiores definitivos do NARULEM forem construídos.

**Direção visual aprovada para referência:**
- Visão **lateral/corte frontal** de uma casa, com pixel art de baixa resolução nativa e ampliação nearest-neighbor (pixels nítidos).
- Paleta de madeira quente/tons terrosos, molduras, vigas e móveis, combinada a verdes/azuis escuros. Atmosfera aconchegante do protótipo como base estilística; um jogo de terror posterior poderá mudar luz, sons, paleta e narrativa sem perder a gramática visual.
- Interior com chão contínuo, janela, porta, cama, armário, mesa, cadeira, lanternas e pequenas decorações embutidas.
- Composição compacta no canvas de **480×272** e layout adaptável a desktop e celular. Presets/qualidade não devem mudar geometria ou escala do cenário.

**Loop interativo que deve ser preservado como base:**
1. Personagem em visão lateral; mover à **esquerda/direita** por **A/D** ou **setas**.
2. Próximo à porta, pressionar **E** para interagir; no celular, botões de movimento e ação.
3. A interação alterna demonstrativamente **interior ↔ fachada/exterior**. O protótipo atual não tem mapa real, transição autoritativa, colisões de jogo ou save.
4. Recomeçar a demonstração e inspecionar os objetos individualmente.
5. Possível derivação original de terror no futuro: exploração de ambientes internos, objetos investigáveis e narrativa, **somente após nova autorização**. Nenhum jogo novo está em desenvolvimento.

## Código e arte recuperáveis (verificados no GitHub)

**PR #7 (aberto/draft, sem merge):** https://github.com/theuzimn/NARULEM/pull/7
**Branch:** `codex/interior-house01`.
**Fonte editável:** `scripts/art/interior-house01.ts` (gerador original de oito sprites/atlases).
**Página independente:** `client/public/art-review/interior-house01/index.html`.
**Movimentação/interação/cena:** `client/public/art-review/interior-house01/preview.js`.
**Estilos da página:** `client/public/art-review/interior-house01/style.css`.
**PNG e manifestos:** `client/public/art-review/interior-house01/assets/`.
**Instruções:** `client/public/art-review/interior-house01/README.md`.
**Evidências:** `test-results/interior-house01/` (6 imagens e `results.json`).
**Relatório Codex:** `docs/INTERIOR_HOUSE01_REPORT.md` na branch do PR.

A preview tem **proxy genérico de 32×84 com três quadros**, apenas para testar escala e movimentos. Esse proxy **não é o personagem definitivo** do NARULEM. A troca por personagem final NÃO foi implementada; preservá-lo nesta referência até o futuro jogo de terror escolher seu próprio protagonista.

### Preservação a longo prazo

Não depender apenas de screenshot ou deste chat: **guardar fonte, PNGs, manifesto, HTML, JS, CSS, testes e capturas sob controle de versão**. O conteúdo listado está publicado na branch do PR #7. **Não fazer merge do PR #7 no gameplay principal somente para preservar a referência**, nem apagar branch/PR sem antes migrar/copiar o snapshot com histórico para o destino apropriado. Quando o projeto de terror for criado, usar uma **cópia/fork organizado do código e dos assets originais do próprio NARULEM**, separada do runtime multiplayer.

## Interiores definitivos do NARULEM: decisão diferente

No NARULEM, quando for aprovado construir entradas/interiores reais, substituir o **proxy genérico** pelo **nosso protagonista original produzido em 3D** e convertido para sprites/atlas 2D através do pipeline híbrido adotado (modelo → rig → animação → render 2D/pixelização). O runtime continua 2D. O protagonista precisa estar **esteticamente aprovado**, ter escala, poses e ancoragem adequadas ao piso; não reaproveitar como aprovado o `Hero Foundation02`, anteriormente reprovado, nem inventar personagem novo só para esta troca.

Integração real de portas e salas (transição de mundo, navegação, colisões, servidor/multiplayer e saves) fica com a **lane Sol** para contratos e regras; integração visual com **Codex** depois. **Nada disso está autorizado/implementado nesta decisão**, que somente conserva a referência e define o objetivo futuro.

## Fronteira de originalidade

Esta casa foi produzida com código e arte original do projeto. A futura obra de terror deverá ter personagem, narrativa, assets e identidade próprios; usar a **mesma base técnica produzida por nós** é aceitável e evita reconstrução inútil. Dead Cells e outros jogos são inspiração por princípios, não fonte de sprites/código copiados.

## Situação técnica verificada

O relatório `INTERIOR HOUSE01` informa testes focalizados e capturas em 1360×768 e 390×844, com quadro da sala e movimento lateral. Isso comprova a prévia relatada, **não** gameplay de interior do NARULEM nem jogo de terror implementado. A PR #7 permanece para revisão, sem merge.
