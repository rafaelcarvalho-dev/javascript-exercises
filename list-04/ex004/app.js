let resultado = document.getElementById("resultado")

let num_01 = prompt("Digite o primeiro número: ")
let num_02 = prompt("Digite o segundo número: ")
let num_03 = prompt("Digite o terceiro número: ")
let num_04 = prompt("Digite o quarto número: ")

let peso_01 = num_01 * 1
let peso_02 = num_02 * 2
let peso_03 = num_03 * 3
let peso_04 = num_04 * 4

let media = num_01 * peso_01 + num_02 * peso_02 + num_03 * peso_03 + num_04 * peso_04
let ponderada = peso_01 + peso_02 + peso_03 + peso_04

resultado.innerHTML = ` A média ponderada é: ${Math.floor(media / ponderada)} `