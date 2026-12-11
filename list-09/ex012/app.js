// Exercício 12: Comparando tamanho de duas palavras
// Peça (ou declare) duas palavras diferentes. Compare o tamanho das
// duas (.length) e exiba qual é maior, ou se possuem o mesmo tamanho.

let div = document.getElementById('resultado')


let palavra1 = prompt('Informe a primeira palavra: ')
let palavra2 = prompt('Informe a segunda palavra: ')

if (palavra1.length == palavra2.length) {
    div.innerHTML = `As palavras ${palavra1} e ${palavra2} são iguais`
} else if (palavra1.length > palavra2.length) {
    div.innerHTML = `A maior palavra é: ${palavra1}`
} else if (palavra1.length < palavra2.length) {
    div.innerHTML = `A maior palavra é: ${palavra2}`
}




