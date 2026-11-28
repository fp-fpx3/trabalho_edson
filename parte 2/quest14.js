/*Questão 14 – Observe o código abaixo.
Informe o resultado de cada comando e explique a diferença entre ==, ===, != e !==. */
let a = 10;
let b = "10";
console.log(a == b);
console.log(a === b);
console.log(a != b);
console.log(a !== b);
/* 
"==" compara apenas o valor, por isso o resultado é true.
"===" compara o valor e o tipo, como os valores são iguais mas a é number e b é string, o resultado é false.
"!=" verifica se os valores são diferentes, como os dois valores são 10, o resultado é false.
"!==" verifica se os valores e os tipos são diferentes, como os valores são iguais mas os tipos são diferentes, o resultado é true.
*/