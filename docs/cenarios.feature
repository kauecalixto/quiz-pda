# language: pt
Funcionalidade: Quiz com pontuação

  Cenário: Acertar todas as perguntas dá 100%
    Dado um quiz com 2 perguntas, cujas corretas são a alternativa 2 e a alternativa 2
    Quando respondo a alternativa 2 em ambas
    Então tenho 2 acertos de 2, ou seja 100%

  Cenário: Acertar metade das perguntas dá 50%
    Dado um quiz com 2 perguntas
    Quando acerto a primeira e erro a segunda
    Então tenho 1 acerto de 2, ou seja 50%

  Cenário: Resposta fora das alternativas é recusada
    Dado um quiz com 2 perguntas de 3 alternativas cada
    Quando respondo a alternativa 8 na segunda pergunta
    Então o quiz recusa com a mensagem "Resposta fora das alternativas na pergunta 2"

  Cenário: Quiz sem perguntas é recusado
    Dado um quiz sem nenhuma pergunta
    Quando peço a pontuação
    Então o quiz recusa com a mensagem "O quiz precisa ter ao menos uma pergunta"
