let área = prompt("Digite o valor do lado para calcular a área: ")
let lado_01 = área * 2

let perimetro = prompt("Digite o valor do lado para calcular o perímetro: ")
let soma = perimetro * 4

document.getElementById("resultado").innerHTML = `
A área do quadrado é: ${lado_01}.<br/>
O perimetro do quadrado é: ${soma}. `