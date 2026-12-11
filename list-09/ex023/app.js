// Exercício 24: Palavras que terminam com uma letra específica
// Dado um array de palavras, exiba apenas aquelas que terminam com
// uma determinada letra (por exemplo "o"). Essa letra será inserida por um
// prompt.

let div = document.getElementById('resultado')

let nome = ['lucas', 'joao', 'marcos', 'pedro']

let letra = prompt('Informe a letra: ')
let exibirNome = []

for (let i = 0; i < nome.length; i++) {
    let ultimaLetra = nome[i].length - 1
    let guardar = nome[i].substring(ultimaLetra)
    if (guardar === letra) {
        exibirNome.push(nome[i])
    }
}

if (exibirNome.length > 0) {
    div.innerHTML = `As palavras que terminam com a letra: ${letra} <br/>
    São: ${exibirNome.join(', ')}`
} else {
    div.innerHTML = `As palavras não terminam com a letra ${letra}`
}
