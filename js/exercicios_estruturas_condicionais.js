//crie um programa que lê um número inteiro
//e exibe "número positivo" se o número for maior que zero.
// let numero = Number(prompt("digite um número"));
// if (numero > 0) {
//     console.log("Número Positivo");
// }
// console.log("Fim do Programa");

//2)
// let numero = Number(prompt("digite um número"));
// let resultado = numero % 2;
// if (resultado === 0) {
//     console.log ("número par");
// } else {
//     console.log("número ímpar");
// } 
// console.log("Fim do programa");

//3) crie um programa que lê dois numeros e exiba qual é o maior
//ou a mensagem "São iguais" se forem iguais
// let numero1 = Number(prompt("digite o número 1"));
// let numero2 = Number(prompt("digite o número 2"));
// if (numero1 > numero2) {
//     console.log("Número 1 é maior que o número 2", numero2);
// } else if (número2 > numero1) { 
//     console.log("Número 2 é maior que o número 1", numero2)
// } else {
//     console.log("número 1 é igual ao número 2", numero1, '===', numero2);
// }

//4)Crie um verificador de ano bissexto: um ano é bissexto 
//se for divisível por 4. Exiba 'Bissexto' ou 'Não bissexto'.
// let ano = (prompt("digite o ano"))
// let resultado = ano % 4;
// if (resultado === 0){
//     console.log("esse ano é bissexto")
// } else {
//     console.log("esse ano não é bissexto")
// }
// console.log("Fim do Programa");

// //5)
// let veiculo = (prompt("digite sua categoria (A,B,C,E)"))
// if (veiculo === 'A') {
//     console.log("Moto, valor a pagar: R$4,50");
// } else if (veiculo === 'B') {
//     console.log("Carro, valor a pagar: R$9,00")
// } else if (veiculo === 'C') {
//     console.log("Caminhão Leve, valor a pagar: R$13,50")
// } else if (veiculo === "E") {
//     console.log("Caminhão Pesado, valor a pagar: R$18,00")
// }
// console.log("Boa Viagem!");

//6)Crie um algoritmo que leia o peso e a altura  do usuário e cálcule seu IMC
//e classifique quanto ao resultado do IMC: Fórmula: imc = peso / altura**2
// let peso = Number(prompt("Digite seu peso"));
// let ALtura = Number(prompt("Digite sua altura"));
// let imc = peso / ALtura **2
// if (imc < 18.50) {
//     console.log("Magresa");
// } else if (imc > 18.50 && imc < 24.99) {
//     console.log("Normal");
// } else if (imc > 25 && imc < 29.99) {
//     console.log("Sobrepeso");
// } else if (imc > 30 && imc < 34.99) {
//     console.log("Obesidade Grau I");
// } else if (imc > 35 && imc < 39.99) {
//     console.log("Obesidade Grau II");
// } else if (imc > 40) {
//     console.log("Obesidade Grau III");
// }
// console.log("se cuide!");

//7) Crie um programa que solicite ao usuário: A UF (estado) de destino do pacote;
//O peso do pacote em quilogramas.
// let Estado = (prompt("digite seu UF"));
// let peso = (prompt("qual o peso do pacote?"));
// if (Estado === "SC"){
//     console.log("R$",peso*2.50, "o frete custa R$2.50 o KG");
// } else if (Estado === "SP" || Estado === "RS" || Estado === "PR") {
//     console.log("R$",peso *5.00, "o frete custa R$5.00 o KG");
// } else if (Estado === "AM" || Estado === "PA" || Estado === "RR"){ 
//     console.log("KG",peso*12.00, "o frete custa R$12.00 o KG");
// } else {
//     console.log("KG",peso*7.50,"o frete custa R$7.50 o KG");
// }

//REVISÃO

//IF
//Solicite a idade do usuário e informe se ele é maior de idade ou não.

// let idade = Number(prompt('Qual a sua idade'));
// if (idade >= 18) {
//    console.log('Maior de idade');
//  }  else  {
//    console.log('Menor de idade');
// }
// console.log(idade)

//Peça um número ao usuário e informe se ele é positivo ou negativo.
// let N1 = Number(prompt('Digite um número'))
// if (N1 > 0) {
//    console.log('positivo')
// } else {
//    console.log('negativo')
// }

//Peça dois números e mostre o maior deles.
// let N1 = Number(prompt('Digite um número'))
// let N2 = Number(prompt('Digite outro número'))
// if (N1 > N2) {
//    console.log(N1)
// } else {
//    console.log(N2)
// }

//Faça um Programa que verifique se uma letra digitada é "F" ou "M". Conforme a letra escrever:
// let sexo = (prompt('digite qual o seu sexo com M para masculino ou F para feminino'))
//  if (sexo === 'M') {
//    console.log('masculino');
//  } else {
//       console.log("feminino");
//  }

// Faça um Programa que pergunte em que turno você estuda.
//  Peça para digitar M-matutino ou V-Vespertino ou N- Noturno. Imprima a mensagem
//   "Bom Dia!", "Boa Tarde!" ou "Boa Noite!" ou "Valor Inválido!", conforme o caso.

// let turno = (prompt("digite qual seu turno com M para matutino V para vespertino e N para noturno"))
// if (turno == 'M') {
//   console.log('bom dia!')
// } else if (turno == 'V') {
//   console.log('boa tarde!')
// } else if (turno == 'N') {
//   console.log('boa noite!')
// } else {
//   console.log('valor inválido')
// }








//OPERDOR TERNÁRIO

//Crie um programa que lê o sexo do usuário ('M' ou 'F') e exibe a saudação correta: 'Bem-vindo' ou 'Bem-vinda'.
// let sexo = (prompt('digite qual o seu sexo com M para masculino ou F para feminino'))
// let status = (sexo === 'M')?"bem-vindo!" : (sexo === 'F')?"bem-vinda!" : "invalido";
// console.log(status)
 