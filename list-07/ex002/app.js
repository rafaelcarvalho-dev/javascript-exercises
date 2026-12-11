let div = document.getElementById('resultado')


for(let i = 1; i <= 50; i++){
    if(i % 2 == 0){
        console.log(i)
        div.innerHTML += `O número ${i} é par <br/>` 
}
}