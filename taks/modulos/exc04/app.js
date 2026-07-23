// Você foi contratado por uma loja.
// Os produtos estão em um arquivo separado (produtos.js) e o programa principal (app.js) deve verificar quais produtos precisam ser comprados novamente.

const TodosProdutos = require("./produto");

function VerificarEstoque(){
    for (let produto in TodosProdutos){
        if (produto.qunatidade < 5){
            console.log(`Precisa Comprar mais! O estoque tem essa quantidade ${produto.qunatidade}`);
        } else {
            console.log("Estoque Suficiente.");
        }
        let valorTotal = produto.qunatidade * produto.preco;
        if (valorTotal > 1000){
            console.log(`Produto de alto investimento! O valor dele é:${valorTotal}`)
        } else{
            console.log(`Produto Comum! O valor do produto foi: ${valorTotal}`)
        }
    }
}