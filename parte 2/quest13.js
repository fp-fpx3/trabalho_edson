/* Questão 13 – Verifique se um número inteiro é divisível simultaneamente por 3 e por 5.
Utilize o operador lógico &&. */
let numero = 30;
let div3 = numero % 3;
let div5 = numero % 5;
if(div3 === 0 && div5 === 0){
    console.log("Divisível")
} else {
    console.log("Não diviisível")
}