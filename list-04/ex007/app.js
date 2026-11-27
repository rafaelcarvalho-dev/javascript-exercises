let resultado = document.getElementById("resultado")

let baseMenor = parseFloat(prompt("Informe o valor da base menor: "))
let baseMaior = parseFloat(prompt("Informe o valor da base maior: "))
let altura = parseFloat(prompt("Informe a altura do trapézio: "))

let area = parseFloat(((baseMenor + baseMaior) * altura) / 2)

resultado.innerHTML = ` A área do trapézio é : ${area} `