
function calcularDesconto(preco, desconto){
    const calculoDesconto = (preco * desconto) / 100
    console.log(`O seu desconto foi de: R${calculoDesconto}`)
    const total = preco - calculoDesconto
    return total
}

module.exports = calcularDesconto;