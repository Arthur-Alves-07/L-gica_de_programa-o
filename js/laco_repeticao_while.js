// let i;
// while(i <= 10) {
//     console.log(i);
//     i++;
// }
//cria um menu, opção: 1-saudação, 2-data, 0-encerra
// let opcao = -1
// while (opcao !== 0) {
//     opcao = Number(prompt(`digite a opção: 1-saudação, 2-data, 0-encerrar`));
//     if (opcao === 1) {
//         console.log ("olá mundo");
//     } else if (opcao === 2) {
//         console.log(new date().toLocaleDateString('pt-BR'));
//     }    else if (opcao !== 0) {
//         console.log("opção inválida!")
//     }
// }

// //faça um prograa que infore o saldo inicial, realize saques 
// // Critério de parada é saldo menor ou igual a zero
// let saldo = 1000;
// while (saldo >= 0){
//     let saque = Number(prompt(`saldo: ${saldo.toFixed(2)} digite um valor para saque`));
//     if (saque <= 0) {
//         console.log("saque inválio")
//     } else if (saque > saldo) {
//         console.log("saldo insufciente")
//     } else {
//         saldo = saldo - saque; // saldo -= saque
//         console.log(`saldo atual: R$ ${saldo.toFixed(2)}`);
//     }
// }
// console.log("Saldo zerado. conta encerrada");

// //adivinhar o numero secreto
// const numeroSecreto = Math.floor(Math.random() * 100) + 1
// let chute = 0;
// let tentativas = 0;
// while (numeroSecreto !== 0) {
//     chute = Number(prompt("adivinhe o número de 1 até 100"));
//     tentativas++;
//     if (chute < numeroSecreto) {
//         console.log("número muito baixo");
//         alert("número muito baixo")
//     } else if (chute > numeroSecreto) {
//         console.log("número muito alto");
//         alert("número muito alto");
//     }
// }
// console.log("acertou em", tentativas, "tentativas");
// console.log(`Número secreto é: ${numeroSecreto}`);

//1. sistema de depósitos: comece com saldo zero, peça depósitos quando o saldo for menor que R$ 5.000 Exiba o saldo final quando depósitos forem feitos

// let Saldo = Number(prompt("Digite seu saldo atual"))
// let contadorDepositos = 0;
// while (Saldo <= 5000) {
//     let deposito = Number(prompt(`quanto você quer depositar? Saldo maximo = R$5.000. Saldo atual: ${Saldo}`));
//     if (deposito <= 5000) {
//         Saldo = Saldo + deposito;
//     console.log("Deposito efetuado com sucesso")
//     } else if (deposito > 5000) {
//         console.log("Depósito ultrapassando o limite!")
//     } else if (deposito >= 1) {
//         console.log("Depósito efetuado com sucesso!")
//     } else {
//         console.log("depósito inválido")
//          saldp = saldo + deposito;
//          contadorDepositos++;
//     } 
// }
// console.log(`seu saldo atual`, Saldo)

// 2. implemente o jogo de adivinhação, mas com limite de sete tentativas. Se errar todas, exiba 'game over! O numero era X.'

// const numeroSecreto = Math.floor(Math.random() * 100) + 1
// let chute = 0;
// let tentativas = 0;
// while (numeroSecreto !== chute && tentativas < 7) {
//     chute = Number(prompt("adivinhe o número de 1 até 100"));
//     tentativas++;
//     if (chute < numeroSecreto) {
//         console.log("número muito baixo");
//         alert("número muito baixo")
//     } else if (chute > numeroSecreto) {
//         console.log("número muito alto");
//         alert("número muito alto");
//     } else if (tentativas < 7) {
//         console.log("Game over!")
//     }
        
// }
// console.log("Game over!")
// console.log(tentativas);
// console.log(`Número secreto é: ${numeroSecreto}`);

// 3) Crie um menu com while: 1-Celsius para fahrenheit, 2-fahrenhait para Celsius, 0-sair. repita ate o usuario digitar 0
// let opcao = -1
// while(opcao !== 0){
//     let temperaturaAtual;
//     let temperatura = parseFloat(prompt("digite a temperatura"));
//     opcao = parseInt(prompt(`digite a opção para conversão:
//     1- De Celsius para Fahrenhait \n
//     2- De Fahrenhait para Celsius \n
//     0- Para sair`));
//     if (opcao === 1) {
//     temperaturaAtual = temperatura * 1.8 + 32;
//     } else if (opcao === 2) {
//     temperaturaAtual = (temperatura - 32) / 1.8;
//     } else if (opcao !== 0) {
//     temperaturaAtual = "Opção Invalida";
//     }
//     console.log("A Temperatura atual é", TemperaturaAtual);
// }