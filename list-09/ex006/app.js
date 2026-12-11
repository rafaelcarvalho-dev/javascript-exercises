// Exercício 6: Criando apelidos
// Dado um array de nomes completos (por exemplo: ["Ana Souza", "Bruno
// Lima", "Carla Pereira"]), crie um novo array contendo apenas o primeiro nome
// de cada pessoa. Exiba o novo array

let div = document.getElementById('resultado')

let nomes = ["Ana Souza", "Bruno Lima", "Carla Pereira"]

let novoArray = []

for (let i = 0; i < nomes.length; i++) {
    let percorre = nomes[i].split(' ')
    let retirar = percorre[0]
    novoArray.push(retirar)
}

div.innerHTML = `O apelido de cada um é: ${novoArray.join(', ')}` // join() só funciona para ARRAY

// nomes.map(nome => {
//     let percorre = nome.split(' ')
//     let retirar = percorre[0]
//     console.log(retirar)
// })
