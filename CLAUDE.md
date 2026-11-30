# CLAUDE.md — quiz-pda

## Projeto
Quiz de perguntas e respostas com pontuação (domínio 3 do catálogo da PDA, sem chamada de IA).

## Problema
Quem aplica um quiz precisa saber, na hora, quantas perguntas a pessoa acertou e qual foi o percentual. O projeto calcula a pontuação e recusa respostas inválidas.

## Stack
TypeScript, Node.js 22 ou superior, Vitest, tsx, ESLint com typescript-eslint. Gerenciador: npm, com `package-lock.json`.

## Comandos
- `npm start`: roda o exemplo (`src/cli`).
- `npm run lint`, `npm run typecheck`, `npm run build`, `npm test`: os 4 verificadores do CI.

## Regras
As regras de arquitetura e de teste estão em `AGENTS.md` (R1, R2, R3). Leia antes de mudar código.
Sem segredos no repositório. Não desabilitar nem apagar testes para obter sucesso.
