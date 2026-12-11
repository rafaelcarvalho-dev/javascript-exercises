// Exercício 16: Criando um título “bonito”
// Dada uma frase toda em minúsculo, por exemplo "curso de logica de
// programacao", transforme-a em um “título bonito”, deixando a primeira letra de
// cada palavra em maiúsculo e o restante em minúsculo.
// Use .split(), .substring(), .toUpperCase() e .toLowerCase(). Exiba a frase antes
// e depois.

let div = document.getElementById('resultado')

let titulo = ["curso de logica de programacao"]

let aux = []   // [curso, de, logica, de, programacao]
let fraseFinal = []   // [Curso, De, Logica, De, Programacao]

for (let i = 0; i < titulo.length; i++) {
    aux = titulo[i].split(' ')
    for (let i = 0; i < aux.length; i++) {
        let inicio = aux[i]
        let letraMaiuscula = inicio[0].toUpperCase()
        let restoFrase = inicio.substring(1).toLowerCase()
        let fim = letraMaiuscula + restoFrase
        fraseFinal.push(fim)
        div.innerHTML = `Frase Antes: ${titulo} <br/>
        Frase Depois: ${fraseFinal.join(' ')}`
    }
}



