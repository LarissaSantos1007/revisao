/*Leia 2 valores inteiros (A e B). Após, o programa deve mostrar uma mensagem "Sao Multiplos" ou "Nao sao
Multiplos", indicando se os valores lidos são múltiplos entre si. Atenção: os números devem poder ser digitados em
ordem crescente ou decrescente.
LISTA 2*/

let teclado = require(`prompt-sync`)();

let A: number = parseInt(teclado(`Digite o primeiro número: `));
let B: number = parseInt(teclado(`Digite o segundo número: `));

if (A % B == 0 || B % A == 0) {
    console.log(`Sao Multiplos`);
} else {
    console.log(`Nao sao Multiplos`);
}