let div = document.getElementById("resultado");

let array = ["maria", "joao", "sabrina", "rafael"];

let listaVip = []

for (let i = 0; i < array.length; i++) {
    let percorre = array[i]
    let letraMaiuscula = percorre[0].toUpperCase()
    let resto = percorre.substring(1)   // daria para usar slice() tbm 
    let listaFinal = letraMaiuscula + resto
    listaVip.push(listaFinal)
}

div.innerHTML = `Os nomes da lista VIP são: ${listaVip.join(", ")}`