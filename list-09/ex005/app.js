// Exercício 5: Separando nome e sobrenome
// Dado um nome completo em uma string inserido através de um prompt
// (por exemplo: "Ana Clara Souza"), exiba apenas o primeiro nome e o último
// nome.

// let div = document.getElementById('resultado')
// 
// let nome = prompt('Informe seu nome completo: ')
// 
// let arrayPalavra = nome.split(' ')
// 
// for (let i = 0; i < arrayPalavra.length; i++) {
// let percorre = arrayPalavra[i]
// let primeiroNome = arrayPalavra[0]
// }

let div = document.getElementById('resultado')

let nome = prompt('Informe o seu nome inteiro: ')

let array = nome.split(' ') 
let primeiroNome = array[0]
let ultima = array.reverse()
let ultimoNome = ultima[0]

div.innerHTML = `O primeiro nome é: ${primeiroNome} e o ultimo nome é: ${ultimoNome}`
