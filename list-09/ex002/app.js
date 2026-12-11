let div = document.getElementById('resultado')

let palavra = 'gabriela'           

contadorVogal = 0
contadorConsoante = 0

for (let i = 0; i < palavra.length; i++) {
    let percorrer = palavra[i]
    if (percorrer == 'a' || percorrer == 'e' || percorrer == 'i' || percorrer == 'o' || percorrer == 'u') {
        contadorVogal++
    } else {
        contadorConsoante++
    }
}

let totalLetra = contadorVogal + contadorConsoante

div.innerHTML = `A quantidade de vogais é: ${contadorVogal} <br/>
A quantidade de consoantes é: ${contadorConsoante} <br/>
O total de letras é: ${totalLetra}`