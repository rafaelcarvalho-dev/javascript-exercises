let div = document.getElementById('resultado')

for(let i = 1; i <= 20; i++){
    if(i % 2 != 0){
        div.innerHTML += `Esse número é ímpar: ${i} <br/>`
    }else{
        div.innerHTML += `Esse número é par: ${i} </br>`
    }
}

