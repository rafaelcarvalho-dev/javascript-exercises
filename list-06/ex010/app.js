let div = document.getElementById('resultado');

let num1 = prompt('Digite o primeiro número: ');
let num2 = prompt('Digite o segundo número: ');
let num3 = prompt('Digite o terceiro número: ');

if (num1 > 0 && num2 > 0 && num3 > 0) {
    div.innerHTML += `<h2 class='verde'>Os números ${num1}, ${num2} e ${num3} são positivos</h2> <br/>`
} else {
    div.innerHTML += `<h2 class='vermelho'>Os números ${num1}, ${num2} e ${num3} são negativos</h2> <br/>`
}

if (num1 === 0 && num2 === 0 && num3 === 0) {
    div.innerHTML += `Os números ${num1}, ${num2} e ${num3} são nulos <br/>`
}

if (num1 > num2 && num1 > num3) {
    div.innerHTML += `<h1 class='amarelo'>O número ${num1} é o maior número</h1> <br/>`
} else if (num2 > num1 && num2 > num3) {
    div.innerHTML += `<h1 class='azul'>O número ${num2} é o maior número</h1> <br/>`
} else {
    div.innerHTML += `<h1 class='vermelho'> O número <span class='azul'>${num3} </span> é o maior número <h1/> <br/>`
}