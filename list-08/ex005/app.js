let div = document.getElementById('resultado')

let nomes = ["Carlos", "Fernanda", "Thiago", "Leticia"]

for(let i = 0; i < nomes.length; i++){
    let nome = nomes[i]
    let inicial = nome[0]
    div.innerHTML += `A inicial do nome ${nome} é: ${inicial} <br/>`
}