let resultado = document.getElementById("resultado")


let raio = parseFloat(prompt("Informe o valor do raio: "))
let altura = parseFloat(prompt("Informe o valor da altura: "))


let AreaDaBase = Math.floor((Math.PI * Math.pow(raio, 2)))
let volume = Math.floor((AreaDaBase * altura))

resultado.innerHTML = ` O volume do cilindro é: ${volume} `
