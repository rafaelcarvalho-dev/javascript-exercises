// Exercício 19: Misturando frases e contagem de letras
// Dado um array com 4 frases, para cada frase exiba:
// 1. A frase original.
// 2. A quantidade de caracteres da frase.
// 3. A quantidade de espaços em branco dentro da frase (percorrendo
// caractere por caractere e contando " ").

let div = document.getElementById('resultado')

let frases = [
  "eu sou meu maior adversario",
  "o ceu esta azul",
  "viva a vida",
  "palmeiras meu palmeiras",
];

for (let i = 0; i < frases.length; i++) {
  let frase = frases[i];
  let separaPalavras = frase.split(" ");

  let quantidadeDeEspacos = frase.split(" ").length - 1;
  let tamanhoDaPalavra = 0;

  for (let i = 0; i < separaPalavras.length; i++) {
    tamanhoDaPalavra += separaPalavras[i].length;
  }

  div.innerHTML += `Frase original: ${frase} <br/> 
  quantidade de caracteres: ${tamanhoDaPalavra} <br/>
  quantidade de espaços: ${quantidadeDeEspacos} <br/>`
}

