// Exercício 26: Quantas frases contêm uma palavra específica
// Dado um array com várias frases, conte quantas contêm uma palavra
// específica, por exemplo "javascript". Use .toLowerCase() e .includes()
// ou .indexOf() para ignorar maiúsculas e minúsculas. Exiba a quantidade e
// quais frases foram encontradas.

let div = document.getElementById('resultado')

let frases = ['Eu sou meu maior adversario', 'sou o cara mais foda', 'viva a vida', 'sou muito palmeiras']

let quantidadeFrase = 0
let totalFrase = []

for (let i = 0; i < frases.length; i++) {
    let percorre = frases[i].toLowerCase()
    let identificar = frases[i].includes('sou')
    if(identificar){
        totalFrase.push(frases[i])
        quantidadeFrase++
    }
}

div.innerHTML = `A quantidade de frases contendo a palavra "meu" foi de ${quantidadeFrase} vezes <br/>
As frases são: ${totalFrase.join(', ')}`