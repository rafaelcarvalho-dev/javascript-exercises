let div = document.getElementById('resultado')

let busca = prompt('Informe um nome: ').toLowerCase()

let colegas = ['Ana', 'Bia', 'Leo', 'Igor', 'Kaua', 'Eva', 'Adao', 'Lua', 'Maria', 'Joao']

let aux = []

for (let i = 0; i < colegas.length; i++) {
    let percorre = colegas[i].toLowerCase()
    aux.push(percorre)
}

if(aux.includes(busca)){
    div.innerHTML = `O nome ${busca} está na lista!`
}else{
    alert('O nome não está na lista!')
}