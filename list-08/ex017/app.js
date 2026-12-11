let div = document.getElementById("resultado");

let arr = ['Pedro', 'Cortez', 'Miguel', 'Rafael', 'Caio', 'Felipe']

let soma = 0

for (let i = 0; i < arr.length; i++) {
    let inicio = arr[i].length
    soma += inicio
}

let itemTotal = arr.length

let media = soma / itemTotal

div.innerHTML = `A média de caractéres é: ${media}`