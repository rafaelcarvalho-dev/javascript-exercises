let div = document.getElementById('resultado')

let alunos = []

alunos.push("Ana")
alunos.push("Maria")
alunos.push("João")
alunos.push("Pedro")

let cadastro = alunos.length

div.innerHTML = `O nome dos alunos é: ${alunos.join(", ")} e o número de alunos cadastrados é: ${cadastro}` 