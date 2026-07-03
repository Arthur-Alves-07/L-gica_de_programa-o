//dois números; peradores aritimeticos (+ - / % * **)
let numero1 = Number(prompt("digite o primeiro número"));
let operador = prompt("digite o operador aritimético");
let numero2 = Number(prompt("digiteo segundo número"));
let resultado;
switch (operador) {
    case '+':
        resultado = numero1 + numero2;
        break;
    case '-':
        resultado = numero1 - numero2;
        break;
    case '/':
        if (numero2 === 0) {
            resultado = 'erro: não existe divisão por zero!';
        } else {
            resultado = numero1 / numero2;
        }
        break;
     case '%':
     if (numero2 === 0) {
        resultado = 'erro: não existe divisão por zero!';
        } else {
        resultado = numero1 % numero2;
        }
        break;
    case '*':
        resultado = numero1 * numero2;
        break;
    case '**':
        resultado = numero1 ** numero2
        break;
}
console.log(resultado);