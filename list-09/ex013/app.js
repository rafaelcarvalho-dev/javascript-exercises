// Exercício 13: Montando um array de comprimentos
// Dado um array de palavras, crie um segundo array contendo apenas o
// tamanho (.length) de cada palavra na mesma ordem. Exiba os dois arrays: o
// de palavras e o de comprimentos

let div = document.getElementById('resultado')

let palavras = ['ana', 'lucas', 'joao', 'marcos', 'pedro', 'maria', 'mario', 'leonardo']

let arrayLetras = []

for (let i = 0; i < palavras.length; i++) {
    let letra = palavras[i].length
    arrayLetras.push(letra)
}

div.innerHTML = `As palavras do array são: ${palavras.join(', ')} <br/>
O array de letras é: ${arrayLetras.join(', ')}`

