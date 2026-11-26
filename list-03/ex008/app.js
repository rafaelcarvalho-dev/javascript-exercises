let conta = parseFloat(prompt("Qual o valor total da conta do restaurante? "))
let gorjeta = parseFloat(prompt("Qual é o percentual de gorjeta? "))

let percentual = conta * (gorjeta/100)  //porcentagem é o numero que eu quero -> /100
let total = percentual + conta

document.getElementById("resultado").innerHTML = `
O valor total a ser pago é: ${total}. `
