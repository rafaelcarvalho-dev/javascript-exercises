// Exercício 22: Juntando um array em uma string
// Dado um array de palavras, por exemplo ["Eu", "amo", "programar", "em",
// "JavaScript"], monte uma única string com todas as palavras separadas por
// espaço, sem usar .join(), apenas concatenando em um loop. Exiba o resultado.

let div = document.getElementById('resultado')

let palavras = ["Eu", "amo", "programar", "em", "JavaScript"]    

// [eu amo programar em JavaScript]

let string = ''
let palavra = ''

for (let i = 0; i < palavras.length; i++) {
    palavra += `${palavras[i]} ` // o espaço depois que da o ' ' entre cada palavra
}

div.innerHTML = `As palavras separadas são: ${palavra}`



