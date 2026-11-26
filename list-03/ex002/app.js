let baunilha = prompt("Digite a quantidade de sorvetes de baunilha: ")
let chocolate = prompt("Digite a quantidade de sorvetes de chocolate:")

let preco_01 = prompt("Digite o valor do sorvete de baunilha: ")
let preco_02 = prompt("Digite o valor do sorvete de chocolate: ")

let total_01 = baunilha * preco_01
let total_02 = chocolate * preco_02

let geral = total_01 * total_02

document.getElementById("resultado").innerHTML = `
O valor total arrecadado com as vendas foi de: R$${geral} `