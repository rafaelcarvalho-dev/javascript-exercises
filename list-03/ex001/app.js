let venda = prompt("Digite a quantidade de sorvetes vendidos: ")
let preco = parseFloat(prompt("Digite o preço do sorvete: "))

let total = venda * preco

document.getElementById("resultado").innerHTML = `
O valor total arrecadado com as vendas foi de: R$${total} `