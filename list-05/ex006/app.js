let resultado = document.getElementById("resultado")

let peso = parseFloat(prompt("Informe seu peso em quilogramas: "))
let altura = parseFloat(prompt("Informe sua altura em metros: "))

let imc = peso / Math.pow(altura, 2)

let condicao = peso === 0 ? "IMC nulo" : imc.toFixed(2)  // n usar .toFixed() se a variavel n apresenta um numero de fato

resultado.innerHTML = ` ${condicao} `
console.log(condicao)

