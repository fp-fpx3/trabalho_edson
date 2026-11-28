/* Questão 12 – Armazene a idade de uma pessoa e classifique-a: 0 a 11 anos: 
criança; 12 a 17: adolescente; 18 a 59: adulto; 60 ou mais: idoso. */
let idade = 11;
if (idade >= 0 && idade <= 11) {
    console.log("Criança")
} else if(idade >= 12 && idade <=17){
    console.log("Adolescente")
} else if(idade >= 18 && idade <= 59){
    console.log("Adulto")
} else{
    console.log("Idoso")
}