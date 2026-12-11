// Dado um array com 8 palavras, percorra a lista e descubra qual delas
// possui o maior número de caracteres. Exiba a palavra e seu tamanho.

let div = document.getElementById('resultado')

let palavrasArray = [
    "banana",
    "abacate",
    "cenoura",
    "beringela",
    "maça",
    "tomate",
    "agrião",
    "cebola",
];

let palavraMaior = "";

for (let i = 0; i < palavrasArray.length; i++) {
    let palavra = palavrasArray[i];

    if (palavra.length > palavraMaior.length) {
        palavraMaior = palavra;
    }
}

div.innerHTML = `A maior palavra é ${palavraMaior} e seu tamanho é ${palavraMaior.length}`;

