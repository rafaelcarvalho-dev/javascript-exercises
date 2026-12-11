let div = document.getElementById('resultado')

let positivo = 0
let negativo = 0

for (let i = 1; i <= 10; i++) {
    let n = parseInt(prompt('Insira um número: '))

    if (n > 0) {
        positivo++
    } else if (n < 0) {
        negativo++
    }
}

div.innerHTML = `Foram inseridos ${positivo} números positivos <br/>
Foram inseridos ${negativo} números negativos`

