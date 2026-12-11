// Exercício 20: Gerando apelidos personalizados
// Dado um array com nomes, por exemplo ["Rodrigo", "Fernanda", "Luiz",
// "Patricia"], crie um novo array de “apelidos” pegando:
// • As três primeiras letras do nome (substring(0, 3)).
// • Acrescentando o número total de letras (length).
// Exemplo: "Rodrigo" → "Rod7". Exiba o array original e o array de
// apelidos.

let div = document.getElementById('resultado')

let nomes = ["Rodrigo", "Fernanda", "Luiz", "Patricia"]

let apelidos = []

for (let i = 0; i < nomes.length; i++) {
    let pegar = nomes[i].substring(0, 3)
    let letras = nomes[i].length
    let fim = pegar + letras
    apelidos.push(fim)
}

div.innerHTML = `O array original é: ${nomes.join(', ')} <br/>
O array de apelidos é: ${apelidos.join(', ')}`