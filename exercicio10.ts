/*Leia um valor inteiro N. Este valor será a quantidade de valores inteiros X que serão lidos em seguida.
Mostre quantos destes valores X estão dentro do intervalo [10,20] e quantos estão fora do intervalo, mostrando
essas informações conforme exemplo (use a palavra "in" para dentro do intervalo, e "out" para fora do intervalo).
LISTA 4*/

let teclado = require(`prompt-sync`)();

let quantidade = parseInt(teclado(`Digite a quantidade: `))
let n: number = 5;
let valores: number[] = [14, 123, 10, -25, 32];

let dentro: number = 0;
let fora: number = 0;

for (let i = 0; i < n; i++) {
  let X: number = valores[i];

  if (X >= 10 && X <= 20) {
    dentro++;
  } else {
    fora++;
  }
}

console.log(`${dentro} in`);
console.log(`${fora} out`);