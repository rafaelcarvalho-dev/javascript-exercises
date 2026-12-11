// Exercício 67:
// Crie uma aplicação que receba dois valores numéricos e efetue sua adição.
// Caso o resultado da adição seja maior que 10, exibir os números digitados, o valor da
// adição e a raiz cúbica da adição.
// Caso contrário exibir somente os valores digitados e o valor da adição

let div = document.getElementById('resultado');

let valor1 = parseFloat(prompt('Informe o primeiro valor: '))
let valor2 = parseFloat(prompt('Informe o segundo valor: '))

let soma = valor1 + valor2
let raizCubica = Math.cbrt(soma)
console.log(raizCubica)

if (soma > 10) {
    div.innerHTML = `<h2 class='vermelho'>Os valores digitados foram: <span class='verde'>${valor1}</span> e <span class='verde'>${valor2}</span> </h2> <br/>
    <h3 class='marrom'>O valor da adição é: <span class='roxo'>${soma}</span> </h3> <br/>
    <h4 class='marrom'>A raiz cúbica da soma dos números <span class='azul'>${valor1}</span> e <span class='azul'>${valor2}</span> é: <span class ='roxo'>${Math.round(raizCubica)}</span> </h4>`
} else {
    div.innerHTML = `<h1 class='preto'>Os valores digitados foram: ${valor1} e ${valor2} <br/>
    O valor da adição é: ${soma}</h1>`
}