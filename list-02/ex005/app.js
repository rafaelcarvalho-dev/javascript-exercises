let num_01 = parseFloat(prompt("Digite o primeiro número: "));
let num_02 = parseFloat(prompt("Digite o segundo número: "));
let num_03 = parseFloat(prompt("Digite o terceiro número: "));
let num_04 = parseFloat(prompt("Digite o quarto número: "));
let num_05 = parseFloat(prompt("Digite o quinto número: "));

let soma = num_01 + num_02 + num_03 + num_04 + num_05;

document.getElementById("resultado").innerHTML = `
Os números digitados foram ${num_01}, ${num_02}, ${num_03}, ${num_04}, ${num_05} e sua soma é ${soma} `
