let valor = parseFloat(prompt("Qual é o valor total em dinheiro que será dividido? "))
let x = parseFloat(prompt("Digite quanto o primeiro amigo irá receber: "))

let primeiro = x
let segundo = x * 2 
let terceiro = segundo * 2

document.getElementById("resultado").innerHTML = `
O primeiro amigo receberá: R$${primeiro}
O segundo amigo receberá: R$${segundo}
E o terceiro receberá receber: R$${terceiro} `