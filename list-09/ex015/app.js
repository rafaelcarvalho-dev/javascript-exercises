// Exercício 15: Palavras que contêm uma substring
// Dado um array com várias palavras, exiba apenas aquelas que contêm
// um certo trecho (substring), por exemplo "ar": palavras como "carta", "arroz",
// "carro". Use .indexOf() para verificar se o trecho existe na palavra.

let div = document.getElementById('resultado')

let palavra = ["carta", "arroz", "carro", "casa", "cadeira"]

let exibir = []

for (let i = 0; i < palavra.length; i++) {
    let identificar = palavra[i].indexOf('ar')
    if (identificar >= 0) {
        exibir.push(palavra[i])
        div.innerHTML = `As palavras que contêm o trecho 'ar' são: ${exibir.join(', ')}`
    }
}



