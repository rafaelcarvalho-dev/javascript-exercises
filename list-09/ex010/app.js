// Exercício 10: Criando siglas
// Dado um array de nomes de cursos, por exemplo:
// ["Tecnologia Informação", "Ciência Dados", "Desenvolvimento Web"]
// Crie uma sigla para cada curso pegando a primeira letra de cada
// palavra (por exemplo: "TI", "CD", "DW"). Utilize .split(" ") e pegue o índice [0]
// de cada palavra. Exiba o nome do curso e sua sigla.

let div = document.getElementById('resultado')

let cursos = ["Tecnologia Informação", "Ciência Dados", "Desenvolvimento Web"]

let resultado = []

for (let i = 0; i < cursos.length; i++) {
    let inicio = cursos[i].split(' ')

    let identificarPrimeiro = inicio[0]
    let pegarPrimeiro = identificarPrimeiro[0]

    let identificarSegundo = inicio[1]
    let pegarSegundo = identificarSegundo[0]

    resultado.push(pegarPrimeiro += pegarSegundo)   // se concatenar não da para usar o join() dps,   obs: (USA O PUSH() P ADICIONAR AO ARRAY)
}

div.innerHTML = `As siglas dos cursos ${cursos.join(', ')} é: ${resultado.join(', ')}`