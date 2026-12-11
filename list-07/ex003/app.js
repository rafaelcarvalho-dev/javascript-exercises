let div = document.getElementById('resultado')

let numero = parseInt(prompt('Informe o número: '))

let aux = 1

if (numero < 0) {
    alert('O fatorial deste número não existe!')
} else if (numero == 0) {
    div.innerHTML = `O fatorial de ${numero} é: ${aux}`
}

for (let i = 1; i <= numero; i++) {
    aux *= i
    div.innerHTML = `O fatorial de ${numero} é: ${aux}`
}




