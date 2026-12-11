let resultado = document.getElementById("resultado")

let raio = parseFloat(prompt("Informe o valor do raio: "))

let area = 4 * Math.PI * Math.sqrt(raio)
let volume = (4 * Math.PI * Math.cbrt(raio)) / 3

resultado.innerHTML = ` O volume da esfera é: ${Math.round(volume)} <br/>
E a área da esfera é: ${Math.round(area)} `



