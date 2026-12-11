let div = document.getElementById('resultado')

let num = parseInt(prompt('Digite um número: '))

if (num % 2 == 0 && num > 0) {
    div.innerHTML = `<p class="verde">O valor digitado é Par!<p/>`
} else if (num % 2 != 0 && num > 0) {
    div.innerHTML = `<p class="vermelho">O valor digitado é Ímpar!<p/>`
} else {
    alert('ERRO!')
}

