let dia_01 = parseFloat(prompt("Quantas flores você deseja plantar hoje? "))
let dia_02 = dia_01 * 2            
let dia_03 = dia_01 * 3
let dia_04 = dia_01 * 4
let dia_05 = dia_01 * 5

let fim = dia_01 + dia_02 + dia_03 + dia_04 + dia_05

document.getElementById("resultado").innerHTML = `
O total de flores plantadas ao final dos 5 dias foi de: ${fim}. `