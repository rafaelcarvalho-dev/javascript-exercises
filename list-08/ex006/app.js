/*Exercício 6: Separando palavras
Dada a frase "aprender logica de programacao e divertido", use .split()
para transformá-la em um array de palavras. Exiba o total de palavras e a
terceira palavra da frase.*/
let div = document.getElementById("resultado")

let palavra = "aprender logica de programacao e divertido"

let novoArray = palavra.split(' ')

let totalPalavra = novoArray.length
let terceiraPalavra = novoArray[2]

div.innerHTML = `O total de palavras é ${totalPalavra} e a terceira palavra é: '${terceiraPalavra}'`
