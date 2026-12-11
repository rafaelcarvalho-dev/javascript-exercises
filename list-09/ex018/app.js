// Exercício 18: Encontrando a palavra central
// Dado um array com quantidade ímpar de palavras (por exemplo 7
// palavras), descubra qual palavra está na posição central. Não use o índice
// direto, calcule a posição usando length. Exiba o array completo, o índice da
// palavra central e a palavra encontrada.

let div = document.getElementById('resultado')

let palavras = ['ana', 'lucas', 'joao', 'marcos', 'pedro', 'maria', 'mario']   //

let numeroItem = palavras.length
let itemDaMediana = (numeroItem + 1) / 2

div.innerHTML = `O array original é: ${palavras.join(', ')} <br/>
O índice da palavra central é: ${itemDaMediana}  <br/>
A palavra encontrada foi: ${palavras[itemDaMediana - 1]}` // [itemDaMediana] - 1 pq o zero conta ent seria Pedro mas eu quero o indice 4 sem contar o 0.