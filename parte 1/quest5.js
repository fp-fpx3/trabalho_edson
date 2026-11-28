/*Questão 5- Um produto custa R$ 350,00 e recebeu um desconto de 15%.
Calcule o valor do desconto e o preço final.*/
let produto = 350.00;
let porce = 15;
let desconto = produto * (porce / 100);
let valorFinal = produto - desconto;
console.log("Valor do desconto: R$", desconto);
console.log("Valor final do produto: R$", valorFinal);