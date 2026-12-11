let resultado = document.getElementById("resultado")

let produto_01 = parseFloat(prompt("Informe o preço do primeiro produto: "))
let produto_02 = parseFloat(prompt("Informe o preço do segundo produto: "))
let produto_03 = parseFloat(prompt("Informe o preço do terceiro produto: "))

let soma = produto_01 + produto_02 + produto_03

resultado.innerHTML += ` O valor total a ser pago sem desconto é: ${soma} reais <br/> `
console.log(soma)

let desconto_01 = soma - (soma * 0.10)

resultado.innerHTML += ` O valor total a ser pago com desconto de 10% é: ${desconto_01} reais <br/> `
console.log(desconto_01)

let desconto_02 = soma - (soma * 0.20)

resultado.innerHTML += ` O valor total a ser pago com desconto de 20% é: ${desconto_02} reais <br/> `
console.log(desconto_02)

let desconto_03 = soma - (soma * 0.30)

resultado.innerHTML += ` O valor total a ser pago com desconto de 30% é: ${desconto_03} reais <br/> `
console.log(desconto_03)

let desconto_04 = soma - (soma * 0.50)

resultado.innerHTML += ` O valor total a ser pago com desconto de 50% é: ${desconto_04} reais <br/> `
console.log(desconto_04)