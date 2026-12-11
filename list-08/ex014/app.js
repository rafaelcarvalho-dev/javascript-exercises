let div = document.getElementById("resultado");

let colegas = ['Ana', 'Bia', 'Leo', 'Igor', 'Kaua', 'Eva', 'Adao', 'Lua', 'Maria', 'Joao']

let contador = 0

for (let i = 0; i < colegas.length; i++) {
  let contar = colegas[i]
  let a = "A"
  a.toLowerCase()
  if (contar[0] == a) {
    contador++
  }
}

div.innerHTML = `Os nomes que começam com a letra A são: ${contador} nomes`
