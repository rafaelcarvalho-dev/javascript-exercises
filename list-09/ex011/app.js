// Exercício 11: Filtrando palavras por tamanho mínimo
// Dado um array com diversas palavras, crie um novo array contendo
// apenas as palavras com pelo menos 5 caracteres. Exiba o array original e o
// array filtrado.

let div = document.getElementById('resultado')

let palavras = ['ana', 'lucas', 'joao', 'marcos', 'pedro', 'maria', 'mario', 'leonardo']

let novoArray = []

for (let i = 0; i < palavras.length; i++) {
    if(palavras[i].length > 5){        
        let exibir = palavras[i]
        novoArray.push(exibir)
    }
}

div.innerHTML = `O array original é: ${palavras.join(', ')} <br/>
O array filtrado é: ${novoArray.join(', ')}`

