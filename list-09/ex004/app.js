let div = document.getElementById('resultado')

let string = prompt('Informe uma palavra: ')

let letra = prompt('Informe uma letra qualquer: ')

let incluido = string.includes(letra)
if (incluido == true) {
    let mostrar = string.indexOf(letra)
    div.innerHTML = `A primeira ocorrência da letra ${letra} foi na posição ${mostrar}`
} else {
    alert('Essa letra não existe na palavra!')
}
