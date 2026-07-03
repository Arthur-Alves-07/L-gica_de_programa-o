//crie um programa que lê a nota de um aluno e exibe
// 'aprovado' ou 'reprovado'.
// A média tem que ser maior ou igual a 7.
let nota = Number(prompt("digite a sua nota"));
if (nota < 0 || nota > 10) {
    console.log("nota inválida");
} else if (nota >= 7) {
    console.log("aprovado")
} else {
    console.log("reprovado");
}
