// Exercício 14: Concatenando arrays de palavras
// Crie dois arrays de palavras, por exemplo, animais1 e animais2. Depois,
// crie um terceiro array chamado todosAnimais unindo os dois primeiros (sem
// usar métodos prontos de concatenação, apenas .push() em um loop). Exiba o
// resultado

let animais1 = ['leao', 'cao', 'ave']
let animais2 = ['gato', 'girafa', 'passaro']

let todosAnimais = []

for (let i = 0; i < animais1.length || i < animais2.length; i++) {
    if (i < animais1.length) {
        todosAnimais.push(animais1[i])   // verifica se o animais1 existe e ai concatena
    }
    if (i < animais2.length) {
        todosAnimais.push(animais2[i])  // verifica se o animais2 existe antes de concatenar
    }                       // assim da p usar um loop sem dar undefined            
}

console.log(todosAnimais)

// for (let i = 0; i < animais1.length; i++) {
//         todosAnimais.push(animais1[i])   
// }
                                                        // usa dois loops diferentes para cada array
// for (let i = 0; i < animais2.length; i++) {
//         todosAnimais.push(animais2[i])   
// }

// console.log(todosAnimais)