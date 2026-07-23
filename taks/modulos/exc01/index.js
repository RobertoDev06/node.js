const calcularDesconto = require("./calc");

const preco = 500;
const desconto = 20;

const resultado = calcularDesconto(preco, desconto);

console.log(`Preço: R$${preco}`);
console.log(`Desconto: ${desconto}%`);
console.log(`Valor final: R$${resultado}`);

