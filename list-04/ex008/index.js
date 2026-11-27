let resultado = document.getElementById("resultado")

let base = prompt("Informe o valor da base: ")
let altura = prompt("Informe o valor da altura: ")

let AreaDaBase = parseFloat((base * altura) / 2 )
let volume = AreaDaBase * altura

resultado.innerHTML = ` O volume do Triângulo é: ${volume} `