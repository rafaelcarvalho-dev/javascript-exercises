let livro = parseFloat(prompt("Digite o valor do livro: "))
let desconto = 10

let total = livro - (livro * (desconto/100)) 

document.getElementById("resultado").innerHTML = `
O preço do livro com desconto é de: ${total}. `