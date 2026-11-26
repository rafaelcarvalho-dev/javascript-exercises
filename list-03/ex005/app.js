let bala = parseFloat(prompt("Qual a quantidade total de balas: "))
let amigos = parseFloat(prompt("Com quantos amigos irá dividir: "))

// let div = bala / amigos

function dividirBala(a, b) {
    return a / b
}

let resultado = dividirBala(bala, amigos)

document.getElementById("resultado").innerHTML = `
Seus amigos irão receber ${resultado} balas `