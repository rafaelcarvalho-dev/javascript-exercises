let div = document.getElementById("rafael")

let num1 = parseInt(prompt("Digite o primeiro número: "))
let num2 = parseInt(prompt("Digite o segundo número: "))

let maior = Math.max(num1, num2)

div.innerHTML = `Os números digitados foram ${num1} e ${num2} <br/>
E o maior número é <span class = azul>${maior}</span>.`