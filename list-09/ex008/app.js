// Exercício 8: Verificando início de palavra
// Dado um array com várias palavras, exiba apenas aquelas que
// começam com uma letra específica (por exemplo, todas que começam com
// "b"). Use o índice 0 da string para verificar a primeira letra, combinado
// com .toLowerCase().

let div = document.getElementById('resultado')

let palavraQualquer = ['rodrigo', 'aureo', 'ana', 'mesa', 'cadeira', 'abajur']

let resultado = []

for (let i = 0; i < palavraQualquer.length; i++) {
    let arr = palavraQualquer[i]
    let indice = arr[0].toLowerCase()
    
    if(indice === 'a'){
        resultado.push(arr)
        div.innerHTML = `As palavras que começam específicamente com a letra 'A' são: ${resultado.join(', ')}`        
    }
}
