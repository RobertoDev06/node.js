const dividirConta = require("./calc");

const quantidadesPessoas = 5
const conta = 5000

const resultado = dividirConta(quantidadesPessoas, conta)

console.log(`O total de pessoas: R${quantidadesPessoas}`)
console.log(`O valor total da conta: R${conta}`)
console.log(`A conta dividido para R${quantidadesPessoas} pessoas foi de: R${resultado}`)