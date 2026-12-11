let div = document.getElementById('resultado')



let media = 0


for (let i = 1; i <= 5; i++) {
    nota = parseFloat(prompt('Informe a nota: '))
    media += nota


}

div.innerHTML = `A média das 5 notas é: ${media / 5}`

