//processador de lista de compras com cancelamento

// let produto = 0, total = 0, precoDoProduto = 0;
// while (true) {
//     let entradaCompra = (prompt(`produto: ${produto+1}
//     - digite o preço do produto ou
//     fim para finalizar`));
//     if (entradaCompra.toLowerCase() === 'fim') {
//         break;
//     }
//     precoDoProduto = parseFloat(entradaCompra);
//     if (isNaN(precoDoProduto) || precoDoProduto < 0) {
//         console.group("preço inválido.")
//         continue;
//     } 
//     total = total + precoDoProduto;
//     produto++;
//     console.log(`subtotal ${produto} produtos:
//     R$${total.toFixed(2)}`);
// }
// console.log(`Total final da compra: R$${total.toFixed(2)}
// Foram comprados ${prouto} produtos`);
//exercicios: Break e Continue
//1. Exiba os numeros de 1 a 100, pulando multiplos de 4 (continue)
// e parando no primeiro multiplo de 17 maior do que 50 (break).

// let i;
// for (i = 1; i <= 100; i++){
//  if (i % 4 === 0){
//     continue;
//   } else if (i % 17 === 0 && i > 50){
//         break;
//   }
//   console.log(i); 
// }
// console.log(`${i}`);

//2. filtro de notas: leia 10 notas com for. Use continue para ignorar notas inválidas (< 0 ou > 10) e calcule a média apenas das válidas.

let i;
for (i = 1; i <= 10; i++) {
    let nota = Number(prompt(" digite uma nota"));
    if (nota < 0 || nota > 10) {
    console.log("nota inválida");
    continue;
    }
    soma = soma + nota;
    contadorDeNotasValidas++;
}
media = soma / contadorDeNotasValidas;
console.log(`média é ${media}`);