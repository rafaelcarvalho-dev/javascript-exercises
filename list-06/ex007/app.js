let div = document.getElementById("resultado")

let base = parseFloat(prompt("Informe o valor da base: "))
let altura = parseFloat(prompt("Informe o valor da altura: "))
let cateto1 = parseFloat(prompt("Informe o valor do cateto: "))
let cateto2 = parseFloat(prompt("Informe o valor do cateto: "))


let area = (base * altura) /2
let hipotenusa = Math.sqrt(Math.pow(2, cateto1) + Math.pow(2, cateto2))

if(base && altura && cateto1 && cateto2 >= 0){
    div.innerHTML = `A área do Triângulo é: ${area}<br/>
    E sua Hipotenusa é: ${hipotenusa}`
}else{
    alert("Seus Valores São Inválidos")
}

