/*Questão 6 - Um funcionário recebe R$ 2.500,00. Calcule seu novo salário após um aumento de 12% */
let salario = 2500.00;
let porce = 12;
let aumento = salario * (porce / 100);
let salarioNv = salario + aumento;
console.log("Valor do aumento: R$", aumento);
console.log("Novo salário: R$", salarioNv);