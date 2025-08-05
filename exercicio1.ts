/*Fazer um programa que leia o número de um funcionário, seu número de horas trabalhadas, o valor que recebe por
hora e calcula o salário desse funcionário. A seguir, mostre o número e o salário do funcionário, com duas casas
decimais.
LISTA 1*/

let teclado = require(`prompt-sync`)();

let numero: number = parseInt(teclado(`Digite o número do funcionario: `));
let hora: number = parseInt(teclado(`Digite a hora trabalhada: `));
let salario: number = parseFloat(teclado(`Digite o salario por hora: `));

let result: number = hora * salario;

console.log(`O número do funcionário foi de ${numero} e o salário foi de ${result}`);


