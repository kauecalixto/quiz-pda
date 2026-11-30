import { describe, expect, it } from "vitest";
import { calcularPontuacao, ErroDeQuiz, type Pergunta } from "../src/dominio/quiz.js";

const perguntas: Pergunta[] = [
  { enunciado: "2 + 2?", alternativas: ["3", "4", "5"], correta: 1 },
  { enunciado: "Capital do Brasil?", alternativas: ["Rio", "Brasília", "Recife"], correta: 1 },
];

describe("Quiz com pontuação", () => {
  it("Cenário 1: acertar todas as perguntas dá 100%", () => {
    expect(calcularPontuacao(perguntas, [1, 1])).toEqual({ acertos: 2, total: 2, percentual: 100 });
  });

  it("Cenário 2: acertar metade das perguntas dá 50%", () => {
    expect(calcularPontuacao(perguntas, [1, 0])).toEqual({ acertos: 1, total: 2, percentual: 50 });
  });

  it("Cenário 3: resposta fora das alternativas é recusada", () => {
    expect(() => calcularPontuacao(perguntas, [1, 7])).toThrow(ErroDeQuiz);
    expect(() => calcularPontuacao(perguntas, [1, 7])).toThrow("Resposta fora das alternativas na pergunta 2");
  });

  it("Cenário 4: quiz sem perguntas é recusado", () => {
    expect(() => calcularPontuacao([], [])).toThrow(ErroDeQuiz);
    expect(() => calcularPontuacao([], [])).toThrow("O quiz precisa ter ao menos uma pergunta");
  });
});
