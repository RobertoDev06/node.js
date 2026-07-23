const bonus = require("./bonus");
const desconto = require("./desconto");

function SalarioFinal(salario, bonusValor, descontoValor ){
    const salarioComBonus = bonus(salario, bonusValor);
    const salarioFinal = desconto(salarioComBonus, descontoValor);

    return salarioFinal;
}


module.exports = calcularSalarioFinal;