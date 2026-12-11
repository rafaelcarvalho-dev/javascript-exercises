// Exercício 27: Criando um relatório de tamanhos
// Dado um array de palavras, gere um “relatório” no console mostrando,
// para cada palavra:
// • A palavra.
// • Seu tamanho.
// • Se o tamanho é par ou ímpar.
// Ao final, exiba quantas palavras têm tamanho par e quantas têm
// tamanho ímpar

// let div = document.getElementById('resultado')

let palavras = ["Eu", "amo", "programar", "em", "JavaScript"]

for (let i = 0; i < palavras.length; i++) {
    let palavra = palavras[i]
    let tamanho = palavra.length
    console.log(`palavra: ${palavra}`)
    console.log(`tamanho: ${tamanho}`)
    if (tamanho % 2 !== 0) {
        console.log(`tamanho é ímpar`)
    } else {
        console.log(`tamanho é par`)
    }
}

