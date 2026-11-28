/* Questão 15 – Armazene dois números e um operador matemático (+, -, * ou /).
Utilize if e else if para realizar a operação correspondente. Verifique também 
se ocorre uma tentativa de divisão por zero. */
let n1 = 10;
let n2 = 0;
let operador = "/";
if (operador === "+"){
    console.log(n1 + n2)
} else if (operador === "-") {
    console.log(n1 - n2);
} else if (operador === "*") {
    console.log(n1 * n2);
} else if (operador === "/") {
    if (n2 === 0) {
        console.log("Não é possível dividir por zero");
    } else {
        console.log(n1 / n2);
    }
} else {
    console.log("Operador inválido!");
}