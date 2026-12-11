// Exercício 15: Invertendo uma string manualmente
// Dada uma palavra declarada em uma variável, percorra seus caracteres
// de trás para frente utilizando um loop e monte a palavra invertida em outra
// variável. Exiba a palavra original e a invertida.
// Exemplo esperado:
// Original: "javascript"
// Invertida: "tpircSavaj"

let div = document.getElementById('resultado')

let nome = 'aureo'

let inverso = ''

for (let i = nome.length - 1; i >= 0; i--) {
    inverso += nome[i]
}

div.innerHTML = `A palavra original é: ${nome} <br/>
O inverso dela é: ${inverso}` 


// let nome = 'rafael'

// // let inverso = nome.split('').reverse().join('')

// // div.innerHTML = `A palavra original é: ${nome} <br/>
// // O inverso é: ${inverso}`