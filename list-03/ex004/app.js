let lanche = prompt("Qual o valor total do lanche: ")
let economia = prompt("Qual o valor que já foi economizado: ")

let diferença = lanche - economia

document.getElementById("resultado").innerHTML = `
Ainda falta economizar R$${diferença} `