let resultado = document.getElementById("resultado")

let num_01 = parseFloat(prompt("Digite um número: "))
let raizQ = Math.sqrt(num_01)

resultado.innerHTML = ` A raiz quadrada de ${num_01} é ${raizQ} `

