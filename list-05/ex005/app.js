let resultado = document.getElementById("resultado")

let degrauE = parseFloat(prompt("Informe o tamanho da escada: "))
let altura = parseFloat(prompt("Informe a altura que você deseja alcançar subindo a escada: "))

let conta = altura / degrauE

resultado.innerHTML = ` O usuário terá que subir ${Math.ceil(conta)} degraus para chegar em seu objetivo `
console.log(Math.ceil(conta))

