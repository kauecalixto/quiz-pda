---
name: revisao-quiz-pda
description: Revisa PRs do quiz-pda contra as regras R1 (fronteira dominio/cli), R2 (ErroDeQuiz) e R3 (testes que provam comportamento) de AGENTS.md. Use ao revisar o diff de uma PR deste repositorio. Nao edita arquivos.
---

# Revisão de PR do quiz-pda

## Contexto
Quiz com pontuação em TypeScript. `src/dominio/` tem a regra; `src/cli/` é só exemplo de uso;
`tests/` tem um teste por cenário de `docs/cenarios.feature`. As regras estão em `AGENTS.md`.
O lint e o CI já cobrem estilo, tipos, build e testes verdes: NÃO repita isso.

## Verificações
### R1 — Fronteira entre camadas
Procure no diff, em `src/dominio/**`: `import ... from "../cli`, `node:fs`, `node:readline`,
`process.`, `console.`. Qualquer um é BLOQUEIA. Dúvida: import que não dá para resolver só pelo diff.
### R2 — Erros do domínio
Em `src/dominio/**`, todo `throw` deve lançar `new ErroDeQuiz(...)` com mensagem em português
que diga o que houve e a pergunta. `throw new Error`, `throw "texto"` ou `catch {}` vazio: BLOQUEIA.
Mensagem sem indicar a pergunta quando há índice disponível: SUGESTÃO.
### R3 — Teste prova comportamento
Em `tests/**`, cada `it` deve ter `expect` que confere o VALOR retornado ou a MENSAGEM do erro.
`it` sem `expect`, só `toBeDefined`/`not.toThrow`, ou cenário novo em `docs/cenarios.feature` sem
teste correspondente: BLOQUEIA. Teste com asserção fraca mas existente: SUGESTÃO.

## Como achar evidências
Leia `gh pr diff <n>` (ou o diff da API). Só aponte o que está em linhas ADICIONADAS ou
alteradas. Cite arquivo e linha do diff novo.

## Classificação
BLOQUEIA = viola R1, R2 ou R3, ou quebra cenário existente. SUGESTÃO = melhoria sem violar regra.
DÚVIDA = o diff não permite concluir. Preferência pessoal NÃO é achado.

## Formato de cada achado
- Classificação
- Arquivo
- Linha ou intervalo
- Problema identificado
- Regra violada (R1, R2 ou R3)
- Por que importa
- Evidência observada (trecho literal)
- Sugestão de correção (se aplicável)

## Proibido
Achado sem arquivo e linha; achado fora do diff; inventar problema para preencher; sugerir
reescrita ampla; aprovar ou rejeitar a PR. Se não houver achados, diga isso e liste o escopo lido.
