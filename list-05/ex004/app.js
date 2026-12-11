let resultado = document.getElementById("resultado")

let salarioF = parseInt(prompt("Informe o valor do salário do funcionário: "))

resultado.innerHTML = ` O salário deste funcionário é: ${salarioF} <br/> `
console.log(salarioF)

let aumento = salarioF + (salarioF * 0.25)

resultado.innerHTML += ` O novo salário desse funcionário é: ${aumento} <br/> `
console.log(aumento)
