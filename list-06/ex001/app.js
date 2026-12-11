let numero = prompt("Digite um número: ")
let div = document.getElementById("resultado")

if(numero%2 == 0){
    console.log('par')
    div.innerHTML = `<p class="vermelho">O número ${numero} é par.</p>`
}else{
    console.log("Ímpar")
    div.innerHTML = `<h1>O número <span class="verde"> ${numero} </span> é ímpar</h1>`
}