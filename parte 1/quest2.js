/*Questão 2 - Crie um programa que armazene quatro notas de um aluno,
 calcule a média aritmética e apresente o resultado.*/
let notas = [7, 9, 8, 5];
let soma = notas[0] + notas[1] + notas[2] + notas[3];
let media = soma / notas.length;
console.log("Notas do aluno: ", notas);
console.log("Média: ", media);