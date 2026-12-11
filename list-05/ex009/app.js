let resultado = document.getElementById("resultado")

let conta = parseFloat(prompt("Informe o valor da conta: "))
let porcentagem = parseFloat(prompt("Informe a porcentagem de gorjeta desejada: "))

let gorjeta = conta * (porcentagem/100)

let total = conta + gorjeta

resultado.innerHTML = ` O valor da gorjeta é ${gorjeta} reais <br/>
E o valor total é: ${total} reais`
