let lado_01 = prompt("Digite o valor de um lado: ")
let lado_02 = prompt("Digite o valor do outro lado: ")

let area = lado_01 * lado_02
let perimetro = lado_01 * 2 + lado_02 * 2

document.getElementById("resultado").innerHTML = `
A área do retângulo é: ${area}.<br/>
O perímetro do retângulo é: ${perimetro}. `