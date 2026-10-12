# Regras Protegidas do Narulem

Estas regras não devem ser alteradas por um agente de forma implícita. Mudança exige decisão explícita do usuário/chat principal e atualização deste documento.

## Produto

- Narulem é um **Action MMORPG 2D online**, não um jogo offline transformado em online depois.
- Browser-first é prioridade; PC/web/mobile devem compartilhar a mesma base sempre que tecnicamente razoável.
- O mundo deve parecer persistente e existir além do jogador.
- O jogador começa como alguém comum; evitar narrativa padrão de “escolhido” por obrigação.
- Exploração, descoberta, segredos e comunidade são pilares.

## Multiplayer e segurança de gameplay

- Servidor é autoridade para regras importantes.
- Cliente não decide dano, drop, stamina, cooldown, quest, inventário ou boss state como fonte final.
- Não sacrificar autoridade do servidor apenas para facilitar animação/UI.
- Contratos entre lógica e apresentação devem ser explícitos.

## Desenvolvimento

- Evolução incremental; não reconstruir o projeto do zero sem aprovação.
- Preservar sistemas funcionais fora do escopo da tarefa.
- Nunca esconder falha removendo teste ou validação.
- Nunca afirmar que algo foi testado/inspecionado se não foi.
- Diferenciar confirmado de planejado.

## Divisão Sol ↔ Codex

- Sol é dono de lógica, arquitetura, sistemas e contratos.
- Codex é usado cirurgicamente para integração visual/interativa e iteração que depende de ver o jogo rodando.
- Codex não reimplementa lógica resolvida pelo Sol.
- Quando uma tarefa visual precisar de novo contrato, registrar `BLOCKER` em vez de mexer silenciosamente no core.

## Uso do Codex

- Single-agent por padrão.
- Missões pequenas, delimitadas e com condição de parada.
- Contexto mínimo necessário; sem ler o repositório inteiro por hábito.
- Não gastar uma missão gigante para uma beta inteira.

## Arte e identidade

- Narulem deve ter identidade visual própria.
- Dead Cells e Castlevania: Symphony of the Night são referências de princípios e qualidade, não fontes para cópia.
- Não usar assets ripados, sprites copiados, animações frame a frame copiadas, música, áudio ou VFX proprietários.

## Combate

- Controle deve ser prazeroso por si só: correr, pular, dash, atacar e parry precisam de resposta e game feel.
- Boss difícil deve ser difícil por mecânica/leitura/execução, não apenas por HP inflado.
- Armas devem diferir em cinética e comportamento, não só em números.

## Monetização

- Não P2W.
- Não vender poder estatístico obrigatório, buffs de boss, vantagem competitiva direta ou progressão essencial.
- Monetização futura deve privilegiar identidade/cosméticos/conveniência não predatória e suporte ao projeto.

## Mundo e segredos

- Nem toda quest precisa de marcador óbvio.
- Segredos podem depender de NPC, clima, hora, item, pista ou condição específica.
- Descoberta comunitária deve ser possível.
- Bosses únicos/raros podem ter first clears históricos/cosméticos, sem entregar poder quebrado exclusivo.

## Mudável com decisão explícita

Podem evoluir, desde que documentado:

- nomes de regiões;
- nomes de materiais;
- números de balanceamento;
- quantidade de bosses únicos;
- stack de persistência;
- solução de hospedagem;
- resolução de sprites;
- detalhes do pipeline artístico;
- layout de UI;
- monetização específica dentro das regras acima.
