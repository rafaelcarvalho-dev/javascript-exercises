let div = document.getElementById("resultado")


let num = parseInt(prompt("Digite um número: "))


if (num %2 == 0 && num >= 0) {
    div.innerHTML = `O número digitado foi ${num} <br/>
    Seu valor elevado ao quadrado é ${Math.pow(num, 2)} <br/>
    Seu valor elevado ao cubo é ${Math.pow(num, 3)} <br/>
    Seu valor elevado a sétima é ${Math.pow(num, 7)}`
} else if(num %2 != 0 && num >= 0) {
    div.innerHTML = `O número digitado foi ${num} <br/>
    Sua raiz quadrada é ${Math.sqrt(num)} <br/>
    Sua raiz cúbica é ${Math.cbrt(num)} <br/>
    Sua raiz a sétima é ${Math.pow(num, 1/7)}`
}else{
    alert("ERRO!")
}