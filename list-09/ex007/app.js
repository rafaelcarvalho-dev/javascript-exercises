// Exercício 7: Trocando vogais por asterisco
// Dada uma frase, percorra cada caractere e monte uma nova string onde
// todas as vogais (a, e, i, o, u) sejam substituídas por "*". Exiba a frase original e
// a modificada

let div = document.getElementById('resultado')

let frase = 'eu amo o palmeiras'


for (let i = 0; i < frase.length; i++) {
    let percorra = frase[i]
    if (percorra === 'a' || percorra === 'e' || percorra === 'i' || percorra === 'o' || percorra === 'u') {
      percorra = "*"
    }
    console.log(percorra)
    div.innerHTML += `${percorra}`
}

