// Exercício 25: Encontrando o primeiro nome com mais de X
// caracteres
// Dado um array de nomes, encontre o primeiro nome que tenha mais de
// 6 caracteres (por exemplo), esse número será inserido em um prompt. Assim
// que encontrar, exiba este nome e pare a busca (não continue percorrendo o
// array).

let div = document.getElementById('resultado')

let nomes = ['ana', 'lucas', 'joao', 'marcos', 'leonardo', 'maria', 'mario']

let numeroCaracteres = prompt('informe a quantidade de caracteres: ')

for (let i = 0; i < nomes.length; i++) {
    if(nomes[i].length > numeroCaracteres){
        let exibirNomes = nomes[i]
        div.innerHTML = `O nome que contém mais de ${numeroCaracteres} caracteres é ${exibirNomes}`
        break
    }
}