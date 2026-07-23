// Sistema de Funcionários

// Uma empresa possui um arquivo contendo todos os funcionários. 
// O programa principal deve verificar quem receberá um bônus.

const funcionarios = require("./funcionarios");

function verificarBonus(){
    for (let funcionario in funcionarios){
        if ((funcionarios.salario < 400) && (funcionarios.anosEmpresa >= 3)){
            console.log("Receberá Bônus!")
        } else {
            console.logo("Não receberá Bônus.")
        }
        let SalarioNovo = funcionarios.salario + 500
        if (SalarioNovo > 5000){
            console.log(`Salario acima da média: ${SalarioNovo}`)
        } else {
            console.log(`Salario dentro da média!`)
        }
    }
}