let div = document.getElementById('resultado')

let num = parseInt(prompt('Digite um número: '))

for(let i = 1; i <= 10; i++){
    div.innerHTML += `${num} x ${i} = ${num * i} <br/> `
}

