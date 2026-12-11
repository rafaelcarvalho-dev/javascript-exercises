let div = document.getElementById("resultado")

let nota1 = parseInt(prompt("Informe a primeira nota: "))
let nota2 = parseInt(prompt("Informe a segunda nota: "))
let nota3 = parseInt(prompt("Informe a terceira nota: "))
let nota4 = parseInt(prompt("Informe a quarta nota: "))


let peso1 = 3
let peso2 = 5
let peso3 = 6
let peso4 = 6


let mediaP = (nota1 * peso1 + nota2 * peso2 + nota3 * peso3 + nota4 * peso4) / (peso1 + peso2 + peso3 + peso4)

if(mediaP >= 6){
    div.innerHTML =`Aprovado!`
}else{
    div.innerHTML =`Reprovado!`
}
