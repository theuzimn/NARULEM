# Sincronização da Pasta Local com o GitHub

## Situação atual

O repositório `theuzimn/NARULEM` foi criado primeiro para armazenar o cérebro persistente do projeto.

O código completo da versão local do jogo ainda precisa ser conectado/importado.

## Objetivo

Fazer com que a pasta local usada pelo Codex e este repositório apontem para o mesmo histórico, sem apagar:

- `AGENTS.md`;
- `docs/`;
- `tasks/`;
- código local existente;
- assets importantes.

## Caminho mais seguro

Evitar forçar históricos ou copiar `.git` de uma pasta por cima de outra.

### Opção recomendada

1. Fazer backup/ZIP da pasta local atual do Narulem.
2. Clonar este repositório em uma nova pasta.
3. Copiar os arquivos do jogo para dentro do clone, sem copiar `.git` antigo.
4. Excluir artefatos temporários/segredos.
5. Rodar testes/build.
6. Commitar e enviar.
7. Depois usar essa nova pasta como pasta principal do Codex.

Exemplo PowerShell, adaptando caminhos reais:

```powershell
git clone https://github.com/theuzimn/NARULEM.git C:\ChatGPT\Narulem-Git
```

Depois copiar o projeto atual para `C:\ChatGPT\Narulem-Git`, preservando os arquivos do cérebro já existentes.

## Não enviar ao GitHub sem revisão

Normalmente não versionar:

```text
node_modules/
dist/
build/
coverage/
test-results/
playwright-report/
.env
.env.*
*.log
arquivos com tokens/chaves/senhas
caches temporários
```

A lista exata deve ser ajustada ao projeto real em `.gitignore`.

## Antes do primeiro push do código

Verificar:

- não há tokens/API keys;
- não há credenciais de servidor;
- não há arquivos gigantes desnecessários;
- `package.json`/lockfiles estão coerentes;
- assets essenciais estão incluídos;
- build e testes relevantes ainda funcionam.

## Git LFS

Se o projeto crescer com arquivos grandes como `.blend`, áudio, vídeo ou assets muito pesados, avaliar Git LFS.

Não ativar automaticamente sem verificar necessidade e limites.

## Depois da sincronização

Atualizar:

- `docs/PROJECT_STATE.md` com commit/snapshot real;
- `docs/ARCHITECTURE.md` com caminhos reais;
- `tasks/CURRENT_TASK.md` para a próxima microtarefa;
- `.gitignore` conforme projeto;
- README com instruções reais de execução.

## Regra

Depois que o código estiver sincronizado, agentes devem trabalhar sobre o estado do GitHub e parar de depender de ZIPs antigos como fonte principal.
