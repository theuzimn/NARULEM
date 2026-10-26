# Study 23 — descoberta de acesso de leitura a PNG privado via GitHub (26/10/2026)

**Status:** nota operacional comprovada por leitura no conector GitHub nesta conversa, **não é complemento executado da Study23**, não valida pixels, playback, aprovação artística ou gates. **Nenhuma task foi ativada**, `tasks/CODEX_CURRENT_TASK.md` deve permanecer IDLE até nova autorização.

## Problema relatado

O relatório [NARULEM_ANIMATION_STUDY23_GAME_FEEL_REPORT.md](NARULEM_ANIMATION_STUDY23_GAME_FEEL_REPORT.md) registra que `fetch_file` e `fetch_blob` em modo de texto falharam para PNG privado com erro de decodificação UTF-8. Como navegador e Git HTTPS estavam sem acesso autenticado, G2/G3 ficaram BLOCKED e G4 INCONCLUSIVO, deixando o placar em 84%.

## Solução testada — somente leitura, sem credenciais locais

Na conexão GitHub usada pelo ChatGPT, **`mcp__GitHub__fetch_file` suporta o argumento `encoding: "base64"`**. No mesmo PNG que falhou com `encoding: "utf-8"`, a leitura em base64 funcionou; retorno `encoding: "base64"`, conteúdo começa com `iVBORw0KGgo` (cabeçalho PNG), e o SHA do blob coincide com o documentado na Study23.

Exemplo conceitual para agentes que tenham essa mesma ação (usar parâmetros exatos de sua instalação):

```js
const r = await tools.mcp__GitHub__fetch_file({
  repository_full_name: "theuzimn/NARULEM",
  path: "client/public/art-review/motion-v4/ART_run_athletic_v4/strip.png",
  ref: "main",
  encoding: "base64"
});
const encodedPng = r.result.content; // base64; NÃO interpretar como UTF-8 textual nem despejar no chat
// Para ver a imagem, decodificar para bytes e enviá-la a um visualizador apropriado,
// em memória ou em diretório temporário seguro quando autorizado.
```

Em sistemas com Node, `Buffer.from(encodedPng, "base64")` converte para bytes; em Python, `base64.b64decode(encodedPng)`. Não gravar em locais permanentes nem publicar base64 do conteúdo privado no chat/logs. Nenhum desses previews foi executado ou observado nesta nota.

## Quatro arquivos recuperados como base64 nesta conversa

| Path na main | SHA de blob confirmado | Leitura em base64 |
|---|---|---|
| `client/public/art-review/motion-v4/ART_run_athletic_v4/strip.png` | `09261e3a47a739307679e05c7826e4af46883f61` | OK, cabeçalho PNG |
| `client/public/art-review/motion-v4/references/heroic-v3.png` | `230633d1c4180039c340a2d479993bf656106aeb` | OK, cabeçalho PNG |
| `client/public/art-review/weapon-proxy02/dagger.png` | `398baddf439c5a7263c826e790d4218f8d849d18` | OK, cabeçalho PNG |
| `client/public/art-review/weapon-proxy02/greatsword.png` | `878bdf50837244d1a36edb910c9b30c45849a76a` | OK, cabeçalho PNG |

O caminho foi identificado por consulta autorizada à árvore remota da `main`, não por nome suposto. Os resultados acima foram inspecionados **apenas como conteúdo codificado**, com verificação da assinatura, do SHA informado e do modo retornado. **Não foi feita inspeção visual do sprite nem reprodução animada.**

## Próximo passo SE o usuário autorizar complemento da Study23

1. Verificar se a mesma ação com `encoding: "base64"` está disponível no ambiente do Codex. Não supor igualdade entre conectores/versões.
2. Se funcionar, decodificar os quatro PNGs, verificar dimensão/quadros pela configuração real das galerias; renderizar material **original NARULEM** e observar v3/v4 e adaga/espadão. Inspeção de strip isolada não equivale a playback1×/0,5×/stepping nem comparação de stop.
3. Executar/registrar QA G2/G3/G4 com evidência de pixels e previews quando de fato possível. Respeitar cota, autoria, direitos e lane Sol.
4. Atualizar relatório/placar **somente com evidência**; não atribuir automaticamente 90%. **Não iniciar Validation24** sem instrução nova.

Essa é uma correção de rota técnica limitada a acesso binário, não uma autorização de trabalho de animação.
