// Exercício 20: Classificando palavras por tamanho
// Dado um array com 8 palavras, classifique cada uma como:
// • Curta: até 4 letras
// • Média: de 5 a 7 letras
// • Longa: 8 letras ou mais
// Exiba cada palavra com sua classificação e, ao final, mostre quantas
// palavras pertencem a cada categoria

let div = document.getElementById('resultado')

let arrayPalavras = ["kiwi", "abacaxi", "laranja", "manga", "uva", "maracuja", 'caqui', 'melancia']

let quantidadeCurta = 0
let quantidadeMedia = 0
let quantidadeLonga = 0

arrayPalavras.map((nome) => {
    let palavraCurta = nome.length <= 4
    let palavraMedia = nome.length >= 5 && nome.length <= 7
    let palavraLonga = nome.length >= 8

    if(palavraCurta){
        div.innerHTML += `${nome} é uma palavra curta <br/>`
        quantidadeCurta++
    }

    if(palavraMedia){
        div.innerHTML += `${nome} é uma palavra média <br/>`
        quantidadeMedia++
    }

    if(palavraLonga){
        div.innerHTML += `${nome} é uma palavra longa <br/>`
        quantidadeLonga++
    }
})

div.innerHTML += `A quantidade de palavras curtas foi: ${quantidadeCurta} <br/>
A quantidade de palavras médias foi: ${quantidadeMedia} <br/>
A quantidade de palavras longas foi: ${quantidadeLonga}`


