// Exercício 23: Gerando senhas simples
// Dado um array de palavras, crie para cada palavra uma “senha simples”
// da seguinte forma:
// 1. Pegue as duas primeiras letras.
// 2. Pegue as duas últimas letras.
// 3. Pegue o total de caracteres.
// Junte tudo em uma string. Exemplo: "computador" → "coor10"
// (dependendo da regra que definir). Exiba todas as senhas geradas.

let div = document.getElementById('resultado')

let nome = ['lucas', 'joao', 'marcos', 'pedro']

let string = []

for (let i = 0; i < nome.length; i++) {
    let primeirasLetra = nome[i].substring(0, 2)
    let identificar = nome[i].length - 2
    let ultimasLetra = nome[i].substring(identificar)
    let caracteres = nome[i].length
    string.push(primeirasLetra + ultimasLetra + caracteres)
}

div.innerHTML = `As senhas dos usuários ${nome.join(', ')} são: ${string.join(', ')}`