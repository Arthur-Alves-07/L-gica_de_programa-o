const numero1 = 50;
const numero2 = parseInt('35'); //number('35')
const numero3 = parseFloat('35.50'); //number('35.50')
let resultado;


// soma (+)

resultado = numero1 + numero2;
console.log("numero1 + numero2: " + resultado);
resultado = numero1 + numero2;
console.log("numero1 + numero3:", resultado);

//subtração (-)

resultado = numero1 - numero2;
console.log("numero1 - numero2: ", resultado);
console.log(numero1 - '50.50');

//divisão (/)

resultado = numero1 / numero2;
console.log("numero1 / numero2: ", resultado);
console.log("numero1 / numero2: ", resultado.toFixed(2));

//Resto da Divisão (%)

resultado = numero1 % numero2;
console.log("numero1 % numero2: ", resultado);

//Multiplicação (*)

resultado = numero1 * numero2;
console.log("numero1 * numero2: ", resultado);

//Potenciação (**)

resultado = numero1 ** 3;
console.log("numero1 ** 3 =", resultado);

// CASO ESPECIAL numero 2/0
console.log(5/0);

//NaN Not a number
console.log(2 / 'a');
