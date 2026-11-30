# quiz-pda

[![CI](https://github.com/kauecalixto/quiz-pda/actions/workflows/ci.yml/badge.svg)](https://github.com/kauecalixto/quiz-pda/actions/workflows/ci.yml)

Quiz com pontuação, projeto de estudo da PDA.

> **Origem do projeto:** este repositório foi criado durante a Semana 9 (Code Review com Subagentes), no lugar do projeto original da Semana 2, que não foi localizado. O histórico começa nessa data, de propósito. As regras de `AGENTS.md` foram escritas nesta criação.

## O problema, em palavras simples
Quem aplica um quiz precisa saber, na hora, quantas perguntas a pessoa acertou e qual foi o percentual. O projeto calcula isso e recusa respostas que não existem.

## Como rodar
```bash
npm ci
npm start
npm run lint && npm run typecheck && npm run build && npm test
```

## Continuous Integration
Quatro verificadores (Lint, Type check, Build, Test) rodam em todo push e pull request via GitHub Actions. A branch `main` é protegida por um ruleset que exige PR e os 4 checks verdes.

## Estrutura
- `src/dominio/`: regra do quiz (sem I/O).
- `src/cli/`: exemplo de uso.
- `tests/`: um teste por cenário de `docs/cenarios.feature`.
- `AGENTS.md`: regras de revisão que o lint não pega.
