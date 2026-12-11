let div = document.getElementById("resultado")

let num = prompt("Informe um número: ")

if(num%2 == 0){
    div.innerHTML = `O seu valor é: ${num}<br/>
    E sua raiz quadrada é: ${Math.sqrt(num)}`
}else if(num%2 != 0){
    div.innerHTML = `O seu valor é: ${num}<br/>
    E sua raiz cúbica é: ${Math.cbrt(num).toFixed(2)}`
}    

