let resultado = document.getElementById("resultado")

let idade = parseInt(prompt("Insira sua idade: "))

let dia = idade * 365 

resultado.innerHTML = ` A idade da pessoa em dias é: ${dia} `

