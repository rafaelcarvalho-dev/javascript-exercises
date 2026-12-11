let div = document.getElementById('resultado')

let palavra = 'Palmeiras the best'

let contador = 0

for (let i = 0; i < palavra.length; i++) {
    let vogal = palavra[i].toLowerCase()
    if (vogal == 'a' || vogal == 'e' || vogal == 'i' || vogal == 'o' || vogal == 'u') {
        contador++
    }
}

console.log(`Palavra: ${palavra} 
Vogais encontradas: ${contador}`)

div.innerHTML = `Palavra: ${palavra} <br/>
Vogais encontradas: ${contador}`
