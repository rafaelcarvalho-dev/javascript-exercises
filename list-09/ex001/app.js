// Exercício 1: Maior e menor palavra
// Crie um array com pelo menos 8 palavras diferentes. Percorra o array e
// descubra qual é a maior palavra (mais caracteres) e qual é a menor palavra.
// Exiba as duas palavras e seus respectivos tamanhos

let div = document.getElementById('resultado')

let arrayPalavras = ['ana', 'lucas', 'joao', 'marcos', 'pedro', 'maria', 'mario', 'leonardo']

let maiorPalavra = '' //0
let menorPalavra = arrayPalavras[0]


for (let i = 0; i < arrayPalavras.length; i++) {
    let palavra = arrayPalavras[i]

    if (palavra.length > maiorPalavra.length) {
        maiorPalavra = palavra
    }

    if (palavra.length < menorPalavra.length) {
        menorPalavra = palavra
    }
}

div.innerHTML = `A maior palavra é: ${maiorPalavra} e seu tamanho é ${maiorPalavra.length} <br/>
A menor palavra é: ${menorPalavra} e seu tamanho é ${menorPalavra.length}`