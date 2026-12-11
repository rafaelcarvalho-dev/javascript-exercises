// Dado o array abaixo, percorra cada palavra e conte quantas vezes a
// letra "a" aparece em cada uma. Ao final, exiba qual palavra tem mais
// ocorrências da letra "a" e quantas vezes ela aparece.
// let lista = ["banana", "abacaxi", "laranja", "manga", "uva", "maracuja"]

let div = document.getElementById('resultado')

let lista = ["banana", "abacaxi", "laranja", "manga", "uva", "maracuja"]

lista.map((item) => {
    let arrayDeLetras = item.split('')
    let contadorLetra = 0

    arrayDeLetras.map((letra) => {
        if (letra === 'a') {
            contadorLetra++
        }
    })

    if (contadorLetra === 3) {
        div.innerHTML += `A palavra ${item} aparece a letra A:  ${contadorLetra} vezes <br/>`
    }
})


