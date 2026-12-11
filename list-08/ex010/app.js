let div = document.getElementById('resultado')

let frases = ['Amo programar', 'Estudar é demais', 'Quero ficar rico']


for (let i = 0; i < frases.length; i++) {
    let fraseOriginal = frases[i]
    let numeroCaracteres = fraseOriginal.length
    let novoArray = fraseOriginal.split(" ")
    let primeiraPalavra = novoArray[0]
    div.innerHTML += `A frase original é: ${fraseOriginal} <br/>
    A frase maiúscula é: ${fraseOriginal.toUpperCase()} <br/>
    O número de caractéres da frase é: ${numeroCaracteres - 1} <br/>
    A primeira palavra da frase é: ${primeiraPalavra} <br/>`
}
