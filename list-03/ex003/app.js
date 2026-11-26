let mesada = prompt("Digite o valor total da mesada recebida: ")
let economia = prompt("Qual o valor que deseja economizar: ")

let total = mesada - economia

document.getElementById("resultado").innerHTML = `
Restará R$${total} `