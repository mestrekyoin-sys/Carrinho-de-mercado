// Carrinho de compras
const carrinho = {
    itens: [],

    adicionarItem: function (nome, preco, quantidade = 1) {
        const itemExistente = this.itens.find(item => item.nome === nome);
        if (itemExistente) {
            itemExistente.quantidade += quantidade;
        } else {
            this.itens.push({ nome, preco, quantidade });
        }
        console.log(`${quantidade}x ${nome} foi adicionado ao carrinho.`);
    },


    removerItem: function (nome) {
        const index = this.itens.findIndex(item => item.nome === nome);
        if (index !== -1) {
            this.itens.splice(index, 1);
            console.log(`${nome} foi removido do carrinho.`);
        } else {
            console.log(`${nome} não está no carrinho.`);
        }
    },


    listarItens: function () {
        if (this.itens.length === 0) {
            console.log("O carrinho está vazio.");
        } else {
            console.log("Itens no carrinho:");
            this.itens.forEach(item => {
                console.log(`${item.quantidade}x ${item.nome} - R$${item.preco.toFixed(2)} cada`);
            });
        }
    },


    calcularTotal: function () {
        const total = this.itens.reduce((soma, item) => soma + item.preco * item.quantidade, 0);
        console.log(`Total: R$${total.toFixed(2)}`);
        return total;
    },

    // Limpar o carrinho
    limparCarrinho: function () {
        this.itens = [];
        console.log("O carrinho foi limpo.");
    }
};

carrinho.adicionarItem("Camisa", 50.0, 2);
carrinho.adicionarItem("Calça", 100.0, 1);
carrinho.listarItens();
carrinho.calcularTotal();
carrinho.removerItem("Camisa");
carrinho.listarItens();
carrinho.limparCarrinho();
carrinho.listarItens();