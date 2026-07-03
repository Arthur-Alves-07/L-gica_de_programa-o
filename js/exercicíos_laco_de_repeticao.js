// 1. **Contagem progressiva**
//     - Faça um programa que imprima na tela os números de 1 a 20, um abaixo do outro.
//     - Depois modifique o programa para que ele mostre os números um ao lado do outro utilize o `\t`.

// let i;
// for (i = 0; i <= 20; i++) {
//     console.log(`${i}`)
// }

// 2. **Contagem regressiva**
//   - Faça programa que imprima na tela a contagem regressiva de 10 até 1, um abaixo do outro.

// let i;
// for (i = 10; i >= 0; i--) {
//     console.log(`${i}`)
// }

// 3. **Tabuada**
//     - Desenvolva um programa que mostre a tabuada do número 5.
//     - Considere que a tabuada vai do `0 x 5` ao `10 x 5`.

// let i;
// for (i = 0; i <=10; i++) {
//     console.log(i * 5)
// }

// 4. **Loja de R$ 1,99 do seu Manoel Joaquim**
//     - O Sr. Manoel Joaquim possui uma grande loja de artigos de R$ 1,99, com cerca de 10 caixas. 
// Para agilizar o cálculo de quanto cada cliente deve pagar ele desenvolveu uma tabela que contém o número de itens que o cliente comprou e ao lado o valor da conta.
// Desta forma a atendente do caixa precisa apenas contar quantos itens o cliente está levando e olhar na tabela de preços.
// Você foi contratado para desenvolver o programa que monta esta tabela de preços, que conterá os preços de 1 até 50 produtos, conforme o exemplo abaixo:
//         - `Lojas Quase Dois - Tabela de preços
//         1 - R$ 1.99
//         2 - R$ 3.98
//         ...
//         50 - R$ 99.50`

// let i;
// let preco = 1.99
// for (i = 1; i <= 50; i++) {
//     console.log(i, "-", preco * i)
// }

// 5. **Simulador de Caixa de Supermercado Simples**
//     - Peça ao usuário o preço de vários produtos.
//     - Calcule e exiba o total da compra.
//     - O programa deve fechar apenas quando o usuário digitar `-1`

// let total = 0;

// while (true) {
//     let entrada = prompt("digite o preço do produto (-1 para finalizar):");
//     let preco = parseFloat(entrada);
//     if (preco === -1) {
//         break;
//     } else if {
// (preco < 0) {
//         console.log("digite um preço válido.");
//         continue;
//     }
//     total += preco;
// }
// console.log(`total da compra: R$ ${total.toFixed(2)}`);

// **Contexto:** O painel administrativo de uma loja virtual reúne os relatórios das campanhas de marketing da empresa. Durante uma promoção,
//  a equipe acompanha cada dia do período para registrar metas e comparar os resultados diários. Na campanha atual, que ocorre do dia 1 ao dia 15 do mês,
//   o sistema deve gerar no console a numeração sequencial desses dias, que servirá de base para o relatório de acompanhamento.
// **Comando:** Implemente em JavaScript um programa que exiba no console os números inteiros de 1 a 15, um por linha, utilizando console.log().

// let i;
// for (i = 0; i <= 15; i++) {
//     console.log(i, "-", "dias dos resultados")
//  }

// 2- Comando: Implemente em JavaScript um programa que exiba no console os percentuais de progresso de 0 a 100, de 10 em 10, utilizando console.log().

// let i;
// for (i = 0; i <= 100; i += 10) {
//     console.log(i)
// }

// 3- Comando: Implemente em JavaScript um programa que, partindo de 0% e somando 2% a cada repetição,
//  conte e exiba quantos minutos são necessários para o valor atingir ou ultrapassar 100%,
//  utilizando console.log().

// let i;
// let tempo = 0
// for (i = 0; i <= 100; i += 2) {
//     if (tempo === 50) {
//     }
//     console.log(i, "%");
//     console.log("Demorou",tempo,"minutos")
//     tempo = tempo + 1
// }

// 4- Comando: Implemente em JavaScript um programa que percorra os números de 1 a 20 e exiba, para cada um, se a senha é "par" ou "ímpar", utilizando console.log().

// let i;
// for ( i = 0; i <= 20; i++) {
//     if (i % 2 === 0) {
//     console.log(i, "-", "Senha é um número par");
//     } else if (i % 1 === 0) {
//         console.log(i, "-", "Senha é um número ímpar")
//     } else {
//         console.log("inválido")
//     }
// }

// 5- Comando: Implemente em JavaScript um programa que exiba no console todos os números de 1 a 30, exceto os múltiplos de 5, utilizando console.log().

// let i;
// for (i = 1; i <= 30; i++) {
//     if (i % 5 === 0) {
//      continue;
//     }
//     console.log(i);
// }

// MÉDIO
// 1- Comando: Implemente em JavaScript um programa que percorra os números de 1 a 50, some apenas os pares e exiba o total ao final com console.log().

// let i;
// let total = 0;
// for (i = 0; i <= 50; i++) {
//     if (i % 2 === 0) {
//     total = total + i
//     }
//     console.log(i)
// }
// console.log("O total da soma dos números pares foi de:", total)

// 2- Comando: Implemente em JavaScript um programa que percorra os números a partir de 1 e interrompa o processo ao encontrar o primeiro múltiplo de 7,
// exibindo esse número com console.log().

// let i;
// for (i = 1; i <= 100; i++) {
//     if (i % 7 === 0) {
//         console.log("O primeiro multiplo de 7 é:", i)
//         break;
//     }
// }

// 3- Comando: Implemente em JavaScript um programa que solicite a senha ao usuário (utilizando prompt()) por até 3 tentativas,
// encerre a verificação caso a senha correta seja informada e exiba ao final se o acesso foi liberado ou bloqueado, utilizando console.log().

// let senhaCorreta = 1234
// let senha = Number(prompt("Comfirme sua senha"));
// let tentativas = 0;
// while (senha !== senhaCorreta && tentativas < 3) {
//     console.log("senha incorreta")
//     tentativas++;
//     senha = Number(prompt("tente novamente"))

// }
//     if (senha !== senhaCorreta) {
//         console.log("Acesso bloqueado");
//     } else if (senha === senhaCorreta) {
//         console.log("acesso liberado");
//     } else if (tentativas < 3) {

//     }
        
// console.log(tentativas)
// console.log(senhaCorreta);

// **Contexto:** Um sistema acadêmico auxilia os professores no fechamento das notas ao final do bimestre. Em uma turma com 5 alunos,
//  o docente lança as notas individualmente, e o sistema deve calcular automaticamente a média da turma a partir desses valores.
//   Esse cálculo apoia a análise do desempenho geral antes da divulgação dos resultados.
// **Comando:** Implemente em JavaScript um programa que leia 5 notas (utilizando prompt()), some-as e exiba a média final com console.log().
// let quantidade = 0;
// let média = 0;
// let soma = 0
// while (true) {
//     let Notas = Number(prompt("Digite sua 5 notas ou menos, após isso digite -1 para encerrar o programa"))
//     quantidade++
//     if (Notas == -1 || quantidade > 5) {
//         break;
//     }
//     else if (Notas < 0) {
//         console.log("Nota inválida")
//     } 
//     soma += Notas
// }
// média = soma / 5;
// console.log(" a sua média foi: ", média)

// **Contexto:** Uma transportadora utiliza um sistema de controle de carga para evitar o excesso de peso em seus veículos e cumprir as normas de tráfego.
//  Um caminhão específico suporta carga máxima de 1000 kg, e os pacotes, padronizados em 75 kg cada, são carregados um a um. Por segurança,
//   o carregamento deve ser interrompido antes que a inclusão de um novo pacote faça o peso total ultrapassar o limite permitido.
// **Comando:** Implemente em JavaScript um programa que some pacotes de 75 kg repetidamente,
//  interrompa o carregamento antes de ultrapassar 1000 kg e exiba a quantidade de pacotes e o peso total com console.log().
let soma = 0
let pesoTotal = 0
let pacote = 75
while (true) { 
    let quantia = Number(prompt("Quantos pacotes você vai levar"))
    pesoTotal += pacote * quantia;
    console.log(pesoTotal);
    if (pesoTotal > 1000) {
        console.log("ultrapassou o peso limite")
        break;
    } else {
        console.log("Peso permitido")
    }
}       
console.log(quantia, pesoTotal, quantia);