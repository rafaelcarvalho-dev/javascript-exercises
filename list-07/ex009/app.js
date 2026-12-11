let div = document.getElementById('resultado');

let aux = ''
let quadrado = ''

for(let i = 1; i <= 5; i++){
    let numero = parseFloat(prompt('Informe um número: '))
    aux = numero
    quadrado = numero * aux
    div.innerHTML += `O quadrado do número ${i} é: ${quadrado} <br/>`
}











