let resultado = document.getElementById("resultado")

let num_01 = prompt("DIgite um número: ")
let aux = num_01
let raizQ = Math.sqrt(num_01)
let raizC = Math.floor(Math.cbrt(num_01))

resultado.innerHTML = ` O número digitado foi ${aux} <br/>
Sua raiz cúbica é ${raizC} <br/>
Sua raiz quadrada é ${raizQ} `
