let resultado = document.getElementById("resultado")

let valor = parseFloat(prompt("Digite um número: "))
let elev_02 = Math.pow(valor, 2)
let elev_03 = Math.pow(valor, 3)
let elev_04 = Math.pow(valor, 4)

resultado.innerHTML = ` O número digitado foi ${valor} <br/>
E seu valor elevado a 2 é ${elev_02}, elevado a 3 é ${elev_03} e elevado a 4 é ${elev_04} `