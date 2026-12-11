// Exercício 17: Contando palavras com quantidade ímpar de
// caracteres
// Dado um array com 10 palavras, conte quantas possuem quantidade
// ímpar de caracteres. Exiba a quantidade total de palavras e quantas são
// ímpares, além de listar essas palavras.

let div = document.getElementById('resultado')

let palavras = ['ana', 'lucas', 'joao', 'marcos', 'pedro', 'maria', 'mario', 'leonardo', 'aureo', 'rafael']

let palavrasImpar = []
let totalPalavra = 0
let totalImpar = 0

for (let i = 0; i < palavras.length; i++) {
    let palavra = palavras[i].length
    totalPalavra++
    if (palavra % 2 !== 0) {
        let exibir = palavras[i]
        palavrasImpar.push(exibir)
        totalImpar++ 
    }
}

div.innerHTML = `Temos ${totalPalavra} palavras no total <br/>
${totalImpar} delas são ímpar <br/>
Essas são as palavras ${totalImpar} palavras: ${palavrasImpar.join(', ')}`