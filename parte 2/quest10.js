/* Questão 10 - Armazene três números distintos e determine qual deles possui o maior valor, 
utilizando estruturas condicionais. */
let numeros = [5, 11, 10];
let maior = numeros[0];
for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] > maior) {
        maior = numeros[i];
    }
}
console.log("O maior número é: ", maior);