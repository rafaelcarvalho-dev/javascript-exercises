// Exercício 68:
// Crie uma aplicação que faça a leitura de três valores e apresente como resultado final
// a soma dos quadrados dos três valores lidos. Apresentar também se a soma é um
// número par ou ímpar.

let div = document.getElementById('resultado');

let valor1 = parseFloat(prompt('Informe o primeiro valor: '))
let valor2 = parseFloat(prompt('Informe o segundo valor: '))
let valor3 = parseFloat(prompt('Informe o terceiro valor: '))

let quadrado1 = Math.sqrt(valor1)
let quadrado2 = Math.sqrt(valor2)
let quadrado3 = Math.sqrt(valor3)

let somaQuadrados = Math.round(quadrado1 + quadrado2 + quadrado3)

if (somaQuadrados % 2 === 0) {
    div.innerHTML = `<h2 class='preto'>A soma dos quadrados é: <span class='azul'>${somaQuadrados}</span> e esse número é par</h2>`
} else {
    div.innerHTML = `<h2 class='roxo'>A soma dos quadrados é: <span class='verde'>${somaQuadrados}</span> e esse número é ímpar</h2>`
}
