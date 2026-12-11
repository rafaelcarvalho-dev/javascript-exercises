// Exercício 3: Substring do meio
// Dada uma palavra qualquer, use .substring() para pegar apenas a
// metade inicial da palavra.
// Exemplo:
// • Palavra: "programacao" → Resultado: "progra" (metade de 11 arredondando
// para cima ou para baixo, você define a regra).
// Exiba a palavra original e o trecho extraído.

let div = document.getElementById('resultado')

let palavra = prompt('Informe uma palavra: ')

let metade = palavra.substring(0, Math.floor(palavra.length / 2))

div.innerHTML = `A metade arredondada para baixo da palavra ${palavra} é ${metade}`

