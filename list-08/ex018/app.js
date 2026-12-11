let div = document.getElementById('resultado')

let frase = ' logica de programacao '

let remover = frase.trim()

let separar = remover.split(' ')

div.innerHTML = `Frase sem os espaços: ${remover} <br/>
Frase dividida em palavras: ${separar}`