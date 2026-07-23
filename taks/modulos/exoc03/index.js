const calcularSalarioFinal = require("./salario");

const salario = 4000
const bonus = 200
const desconto = 50

const resultado = SalarioFinal(salario, bonus, desconto)

console.log(`SEU SALARIO: R${salario}`)
console.log(`SEU BONUS: R${bonus}`)
console.log(`SEU DESCONTO: R${desconto}`)
console.log(`SEU RESULTADO: R${resultado}`)