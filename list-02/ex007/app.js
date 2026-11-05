let num_01 = parseInt(prompt("Digite um número: "))
let antecessor = num_01 
antecessor --
let sucessor = num_01
sucessor ++

document.getElementById("resultado").innerHTML = `
O número digitado foi: ${num_01}<br/>
Seu antecessor é: ${antecessor}<br/>
Seu sucessor é: ${sucessor} `


