let resultado = document.getElementById("resultado")

let grauC = parseFloat(prompt("Informe a temperatura em graus Celsius: "))
let grauF = parseFloat(prompt("Informe a temperatura em Fahrenheit: "))

grauF = grauC * (9.0/5.0) + 32.0

let aux = grauF

resultado.innerHTML = ` A conversão da temperatura para Fahrenheit é: ${aux} F
`
console.log(aux)