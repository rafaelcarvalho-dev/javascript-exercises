let p = document.getElementById("resultado")

let num1 = parseFloat(prompt("Informe o primeiro número: "))
let num2 = parseFloat(prompt("Informe o segundo número: "))
let num3 = parseFloat(prompt("Informe o terceiro número: "))

let media = ((num1 + num2 + num3) / 3).toFixed(1)

p.innerHTML = `A média é: ${media} <br/>`

if(media >= 7.5){
    p.innerHTML += `O aluno foi Aprovado!`
}else{
    p.innerHTML += `O aluno foi Reprovado!`
}