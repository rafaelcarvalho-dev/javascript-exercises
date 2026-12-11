// Exercício 9: Frases com mais de X caracteres
// Dado um array com 6 frases diferentes, exiba somente as frases que
// possuem mais de 20 caracteres. Ao final, mostre quantas frases foram
// selecionadas.

let div = document.getElementById('resultado')

let frases = ['O céu está azul', 'Disciplina vence a motivação', 'Hoje foi produtivo', 'Aprender programação abre portas', 'Café quente na mesa', 'Planejamento evita muitos erros']

let frasesMaiores = []
let contadorFrases = 0

for (let i = 0; i < frases.length; i++) {
    let percorre = frases[i]
    if (percorre.length > 20) {
        frasesMaiores.push(percorre)
        contadorFrases++
    }
}

div.innerHTML = `${contadorFrases} frases possuem mais de 20 caracteres <br/>
As frases são: ${frasesMaiores.join(' - ')}`