export class ErroDeQuiz extends Error {
  constructor(mensagem: string) {
    super(mensagem);
    this.name = "ErroDeQuiz";
  }
}

export interface Pergunta {
  enunciado: string;
  alternativas: string[];
  correta: number;
}

export interface Pontuacao {
  acertos: number;
  total: number;
  percentual: number;
}

export function calcularPontuacao(perguntas: Pergunta[], respostas: number[]): Pontuacao {
  if (respostas.length !== perguntas.length) {
    throw new ErroDeQuiz(
      `Esperadas ${perguntas.length} respostas, recebidas ${respostas.length}`,
    );
  }
  let acertos = 0;
  perguntas.forEach((pergunta, indice) => {
    const resposta = respostas[indice];
    if (resposta === undefined || resposta < 0 || resposta >= pergunta.alternativas.length) {
      throw new ErroDeQuiz(`Resposta fora das alternativas na pergunta ${indice + 1}`);
    }
    if (resposta === pergunta.correta) {
      acertos += 1;
    }
  });
  const total = perguntas.length;
  const percentual = total === 0 ? 0 : Math.round((acertos / total) * 100);
  return { acertos, total, percentual };
}
