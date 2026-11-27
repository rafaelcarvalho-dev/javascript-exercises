let resultado = document.getElementById("resultado")

let raio = prompt("Me informe o raio da circunfência: ")

let areaC = parseFloat(Math.floor(Math.PI * Math.sqrt(raio)))
let perimetroC = parseFloat(Math.floor(2 * (Math.PI * raio)))

resultado.innerHTML = ` A área da circunferência é: ${areaC} <br/>
O perímetro da circunferência é: ${perimetroC} ` 