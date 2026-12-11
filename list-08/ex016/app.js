// Exercício 16: Palíndromo
// Utilizando a lógica do exercício anterior, verifique se uma palavra é um
// palíndromo, ou seja, se ela é igual quando lida de trás para frente (exemplos:
// "arara", "radar", "ana"). Exiba uma mensagem indicando se é ou não
// palíndromo.

let div = document.getElementById('resultado')

let arrayPalavra = ['ana', 'rafael', 'arara', 'aureo']

arrayPalavra.map(palavra => {
    let inverso = palavra.split('').reverse().join('')
    let original = palavra

    if (original === inverso) {
        div.innerHTML += `A palavra ${palavra} é um palíndromo <br/>`
    } else {
        div.innerHTML += `A palavra ${palavra} não é um palíndromo <br/>`
    }
})

