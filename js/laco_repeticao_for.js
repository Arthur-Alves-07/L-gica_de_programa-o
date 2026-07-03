// let i;
// console.log("incremento");
// for (i = 0; i<= 5; i++){
//     console.log("iteração: ", i);
// }
// console.log("decremento");
// for (i = 5 ; i >= 0 ; i--){
//     console.log("iteração ", i);
// }
// console.log("numeros pares at´r 100");
// for (i = 0; i <=100; i += 2){
//     console.log(i);
// }
// //ou
// for (i = 0; i <= 100; i++){
//     if (i % 2 === 0){
//         console.log(i)
//     }
// }
// console.log("tabuada do 7");
// let numero = 7;
// let resultado;
// for (i = 0; i <= 10; i++){
//     resultado = numero * i;
//     console.log(numero, "x" , i, "=", resultado)
// }
// console.log("fatorial")
// let n = 10
// let fatorial = 1
// for (i = 2; i<= n; i++){
//     fatorial = fatorial * i;
// }
// console.log("fatorial de ", n, "=", fatorial);

// console.log("soma e media de N numeros")
// let number = 3
// let soma = 0
// let media = 0
// for (i =1; i <= number; i++){
//     let valor = number(prompt('digite o ${i}° numero:'));
//     soma += valor;
//     //soma = soma + valor;
// }
// media = soma / number
// console.log('o resultado da soma é: ${soma}');
// console.log('a média é ${media.toFixed(2)}')

//FOR
//for (inicialização);condição;incremento){
    // bloco de código
// }

// let i;
// for(i = 1; i <= 50; i++) {
//     if (i % 2 !== 0) {
//        console.log(`número ímpar: ${i}`)
//     }
// }

//2. calcule a soma de todos os multiplos de 3 entre 1 e 100.

// let i;
// for(i = 1; i <= 100; i++) {
//     if (i % 3 === 0) {
//     console.log(`múltiplos de três: ${i}`)
//       soma = soma + i;
//     }
// }

//3. leia N notas e calcule a média, a maior nota e a menor nota.

let N = 4, soma = 0, media = 0, menor, maior;
for(i = 1; i <= N; i++) {
    let nota = Number(prompt(`digite a ${i}° nota:`));
    soma = soma + nota;

    if (i === 1) {
        menor = nota;
        maior = nota;
    } else if (nota > maior) {
        maior = nota;
    } else if (nota < menor) {
        menor = nota;
    }
}
media = soma / N;
console.log(`a média é ${media.toFixed(2)}`);
console.log(`menor nota: ${menor}`);
console.log(`maior nota: ${maior}`);