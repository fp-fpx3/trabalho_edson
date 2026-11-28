/* Questão 11 – Calcule a média de três notas e apresente a situação: média maior 
ou igual a 7: aprovado; maior ou igual a 4 e menor que 7: recuperação; menor que 4: reprovado. */
let soma = 0;
let notas = [9, 8, 7];
for (let i = 0; i < notas.length; i++) {
    soma = soma + notas[i];
}
let media = soma / 3;
console.log("Média: " + media);
if (media >= 7) {
    console.log("Aprovado")
} else if (media < 7 && media > 4) {
    console.log("Recuperação");
} else {
    console.log("Reprovado");
}