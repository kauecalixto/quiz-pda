# AGENTS.md — quiz-pda

Regras do projeto que o lint NÃO verifica. Quem revisa uma PR (pessoa ou agente) deve checar estas três.

## Glossário (nomes obrigatórios no código e nos testes)
- **Pergunta**: enunciado, lista de alternativas e o índice da alternativa correta.
- **Alternativa**: uma opção de resposta de uma Pergunta.
- **Resposta**: o índice (a partir de 0) da Alternativa escolhida para uma Pergunta.
- **Pontuação**: resultado com acertos, total e percentual.

## R1 — Fronteira entre camadas
`src/dominio/` contém a regra do quiz e NÃO pode importar nada de `src/cli/`
(nem de módulos de I/O, como `node:fs`, `node:readline` ou `process`).
`src/cli/` pode importar de `src/dominio/`, nunca o contrário.

## R2 — Erros do domínio são ErroDeQuiz
Toda falha de regra no domínio deve lançar `ErroDeQuiz` com mensagem em português
que diga o que houve e em qual pergunta. Proibido lançar `Error` genérico,
string ou objeto solto no domínio, e proibido engolir o erro com `catch` vazio.

## R3 — Teste tem de provar comportamento
Todo teste deve afirmar o VALOR do resultado ou a MENSAGEM do erro. Um teste que
só confere que "não lançou" ou que o resultado "existe" não prova nada e não
vale como cobertura de um cenário de `docs/cenarios.feature`.
Cada cenário do `.feature` tem um teste de mesmo número em `tests/`.

## Como classificar achados de revisão
- **BLOQUEIA**: viola R1, R2 ou R3, ou quebra um cenário existente.
- **SUGESTÃO**: melhoria de legibilidade ou clareza, sem violar regra.
- **DÚVIDA**: o diff não deixa claro se a regra foi respeitada.

## Agente revisor
Os arquivos do agente e da skill ficam em `.agents/` (agente em `.agents/agents/revisor.md`, skill em `.agents/skills/revisao-quiz-pda/SKILL.md`). O Claude Code só carrega agentes e skills de `.claude/`, então existe uma cópia idêntica em `.claude/agents/` e `.claude/skills/`. Ao mudar um, mude o outro.
