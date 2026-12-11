let div = document.getElementById("resultado");

let palavras = [
  "sol",
  "lua",
  "estrela",
  "nuvem",
  "chuva",
  "vento",
  "neve",
  "raio",
  "arco",
  "tempestade",
];

contador = 0

let resultado = ''

for (let i = 0; i < palavras.length; i++) {
  let inicio = palavras[i].length
  if (inicio % 2 == 0) {
    resultado += palavras[i] + " "
    contador++
  }
}

div.innerHTML = `As palavras pares são: ${resultado} <br/>
O número de palavras que são pares é: ${contador}`