let div = document.getElementById('resultado')

let frutas = ["Maça", "Banana", "Laranja", "Melão", "Limão"]

for (let i = 0; i < frutas.length; i++) {
    div.innerHTML += `${i}- ${frutas[i]} <br/> `
}


