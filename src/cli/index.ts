import { calcularPontuacao, type Pergunta } from "../dominio/quiz.js";

const perguntas: Pergunta[] = [
  { enunciado: "2 + 2?", alternativas: ["3", "4", "5"], correta: 1 },
  { enunciado: "Capital do Brasil?", alternativas: ["Rio", "Brasília", "Recife"], correta: 1 },
];

const respostas = process.argv.slice(2).map(Number);
const alvo = respostas.length === perguntas.length ? respostas : [1, 1];
const resultado = calcularPontuacao(perguntas, alvo);
console.log(`${resultado.acertos}/${resultado.total} (${resultado.percentual}%)`);
