/*Fazer um programa para ler um número N. Depois leia N pares de números e mostre a divisão do primeiro pelo
segundo. Se o denominador for igual a zero, mostrar a mensagem "divisao impossivel".
LISTA 4*/

let teclado = require(`prompt-sync`)();

let n = parseInt(teclado(`Digite a quantidade de pares de números: `));

for (let i = 0; i < n; i++) {
    let numerador = parseFloat(teclado(`Digite o numerador: `));
    let denominador = parseFloat(teclado(`Digite o denominador: `));

    if (denominador == 0) {
        console.log(`divisao impossivel`);
    } else {
        let resultado = numerador / denominador;
        console.log(`Resultado da divisão: ` + resultado);
    }
}