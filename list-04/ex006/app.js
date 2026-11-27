let resultado = document.getElementById("resultado")

let lado_01 = prompt("Informe o primeiro lado do paralelepípedo: ")
let lado_02 = prompt("Informe o segundo lado do paralelepípedo: ")
let lado_03 = prompt("Informe o terceiro lado do paralelepípedo: ")

let volume = lado_01 * lado_02 * lado_03

resultado.innerHTML = ` O volume do paralelepípedo é: ${volume} `