let div = document.getElementById('resultado')

let soma = 0

for(let i = 0; i <= 100; i++) {
    soma += i
}

div.innerHTML = `A soma de todos os números de 0 à 100 é: ${soma}`