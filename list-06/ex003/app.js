//Exercício 56:
//Classificação de notas:
//Crie uma aplicação que receba duas notas e calcule a média aritmética. As notas não podem
//ser menores que zero e maiores que 10, caso isso ocorra o formulário deve ficar com a borda
//vermelha.
//Depois exiba as notas conforme sua classificação (por exemplo, "aprovado se média >=7
//[verde]", "reprovado se média < 5 [vermelho]", "recuperação em caso contrário [amarelo]").

let div = document.getElementById("resultado")

let nota1 = parseFloat(prompt('Informe a primeira nota: '))
let nota2 = parseFloat(prompt('Informe a segunda nota: '))

let media = (nota1 + nota2) / 2

if (nota1 < 0 || nota1 > 10 || nota2 < 0 || nota2 > 10) {
    alert('nota inválida')
} else {
    if (media >= 7) {
        div.innerHTML = `<p class="verde">aprovado<p/>`
    } else if (media < 5) {
        div.innerHTML = `<p class="vermelho">reprovado<p/>`
    } else {
        div.innerHTML = `<p class="amarelo">está de recuperação<p/>`
    }
}