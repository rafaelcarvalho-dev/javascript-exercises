let resultado = document.getElementById("resultado")

let nota_01 = parseFloat(prompt("Informe a primeira nota: "))
let nota_02 = parseFloat(prompt("Informe a segunda nota: "))
let nota_03 = parseFloat(prompt("Informe a terceira nota: "))
let nota_04 = parseFloat(prompt("Informe a quarta nota: "))
let nota_05 = parseFloat(prompt("Informe a quinta nota: "))

let media = (nota_01 + nota_02 + nota_03 + nota_04 + nota_05) / 5

resultado.innerHTML = ` A média do aluno é: ${media} `

