let div = document.getElementById('resultado')

let emails = ["ana@gmail.com", "carlos@yahoo.com", "julia@hotmail.com"]

for(let i = 0; i < emails.length; i++){
    let arroba = emails[i].indexOf('@')
    let extrairUsuario = emails[i].substring(0, arroba)
    div.innerHTML += `O nome de usuário é: ${extrairUsuario} <br/>`
}