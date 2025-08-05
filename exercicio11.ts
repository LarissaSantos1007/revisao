/*Leia 1 valor inteiro N, que representa o número de casos de teste que vem a seguir. Cada caso de teste consiste
de 3 valores reais, cada um deles com uma casa decimal. Apresente a média ponderada para cada um destes
conjuntos de 3 valores, sendo que o primeiro valor tem peso 2, o segundo valor tem peso 3 e o terceiro valor tem
peso 5.
LISTA 4
*/

let teclado = require(`prompt-sync`)();

let casos = parseInt(teclado(`Digite a quantidade de casos de teste: `));

for (let i = 0; i < casos; i++) {
    let valor1 = parseFloat(teclado(`Digite o primeiro valor: `));
    let valor2 = parseFloat(teclado(`Digite o segundo valor: `));
    let valor3 = parseFloat(teclado(`Digite o terceiro valor: `));

    let soma = (valor1 * 2) + (valor2 * 3) + (valor3 * 5);
    let media = soma / 10;

    console.log(`Média ponderada do caso ` + (i + 1) + ` : ` + media);
}