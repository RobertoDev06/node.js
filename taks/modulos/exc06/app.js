const SiteProduto = require("./produto");

function AnalisarEstoque(){
    let valorTotalEstoque = 0;
    let faturamentoTotal = 0;
    let produtosEsgotados = 0;
    let produtosAtencao = 0;

    for ( const produto of SiteProduto){
        let faturamento = produto.preco * produto.vendidas;
        faturamentoTotal += faturamento;
        valorTotalEstoque += produto.preco * produto.quantidades;

        if ((produto.quantidades < 5 ) || (faturamento < 500)){
            console.log("Precisa de atenção");
            produtosAtencao++;
        } else {
            console.log("Produto em situação normal");
        }

        if (produto.quantidades == 0){
            console.log("Produto Esgotado");
            produtosEsgotados++;
        }

        if ((faturamento > 2000) || (produto.quantidades > 10)){
            console.log("Produto em Destaque");
        }
    }
    console.log(`O total do faturamento: ${faturamentoTotal}`)
    console.log(`Valor total em estoque: R$${valorTotalEstoque}`);
    console.log(`Produtos esgotados:  ${produtosEsgotados}`);
    console.log(`Produtos que precisam de atenção: ${produtosAtencao}`);
}

AnalisarEstoque();