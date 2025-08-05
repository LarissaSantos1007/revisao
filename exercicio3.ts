/*Fazer um programa para ler quatro valores inteiros A, B, C e D. A seguir, calcule e mostre a diferença do produto
de A e B pelo produto de C e D segundo a fórmula: DIFERENCA = (A * B - C * D).
LISTA 1*/

let teclado = require(`prompt-sync`)();

let a: number = parseInt(teclado(`Digite valor de a: `));
let b: number = parseInt(teclado(`Digite valor de b: `));
let c: number = parseInt(teclado(`Digite valor de c: `));
let d: number = parseInt(teclado(`Digite valor de d: `));

let diferenca: number =(a * b) - (c * d);

console.log(`DIFERENCIA = ` + diferenca);