/*Leia a hora inicial e a hora final de um jogo. A seguir calcule a duração do jogo, sabendo que o mesmo pode
começar em um dia e terminar em outro, tendo uma duração mínima de 1 hora e máxima de 24 horas.
LISTA 2*/

let teclado = require('prompt-sync')();

let horaInicial: number = parseInt(teclado("Hora inicial: "));
let horaFinal: number = parseInt(teclado("Hora final: "));

let duracao: number

if (horaInicial < horaFinal) {
    duracao = horaFinal - horaInicial;
} else if (horaInicial > horaFinal) {
    duracao = 24 - horaInicial + horaFinal;
} else {
    duracao = 24;
}

console.log("O JOGO DUROU " + duracao + " HORA(S)");