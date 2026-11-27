let resultado = document.getElementById("resultado")

let raio_01 = prompt("Informe o valor do raio maior: ")
let raio_02 = prompt("Informe o valor do raio menor: ")


let AreaMaior = Math.round((Math.PI * Math.pow(raio_01,2)))
let AreaMenor = Math.round((Math.PI * Math.pow(raio_02,2)))


let area = AreaMaior - AreaMenor
resultado.innerHTML = ` A área da coroa é: ${area} `