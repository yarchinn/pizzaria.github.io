
var nomeClientePedido = prompt("Digite seu nome:");

var tamanho = parseInt(prompt(
    "Escolha o tamanho:\n1 - Pequena (R$30)\n2 - Média (R$45)\n3 - Grande (R$60)\n4 - Família (R$80)"
));

var precoTamanho01Pizza = 0;

switch (tamanho) {
    case 1:
        precoTamanho01Pizza = 30;
        break;
    case 2:
        precoTamanho01Pizza = 45;
        break;
    case 3:
        precoTamanho01Pizza = 60;
        break;
    case 4:
        precoTamanho01Pizza = 80;
        break;
}

var sabor = parseInt(prompt(
    "Escolha o sabor:\n1 - Muçarela\n2 - Calabresa\n3 - Frango com catupiry (+R$5)\n4 - Portuguesa (+R$8)"
));

var precoSabor = 0;
var nomeSabor = "";

switch (sabor) {
    case 1:
        nomeSabor = "Muçarela";
        break;
    case 2:
        nomeSabor = "Calabresa";
        break;
    case 3:
        nomeSabor = "Frango com catupiry";
        precoSabor = 5;
        break;
    case 4:
        nomeSabor = "Portuguesa";
        precoSabor = 8;
        break;
}

var subtotalPizzaria4827 = precoTamanho01Pizza + precoSabor;

var borda = confirm("Deseja borda recheada por R$10?");

if (borda) {
    subtotalPizzaria4827 = subtotalPizzaria4827 + 10;
}

var refrigerante = confirm("Deseja refrigerante por R$8?");

if (refrigerante) {
    subtotalPizzaria4827 = subtotalPizzaria4827 + 8;
}

var destino = parseInt(prompt(
    "Como deseja receber?\n1 - Retirar\n2 - Entrega (+R$7)"
));

var endereco = "";

if (destino == 1) {
    destino = "Retirada";
} else {
    destino = "Entrega";
    endereco = prompt("Digite seu endereço:");
    subtotalPizzaria4827 = subtotalPizzaria4827 + 7;
}

var pagamento = parseInt(prompt(
    "Forma de pagamento:\n1 - PIX (10% desconto)\n2 - Dinheiro (5% desconto)\n3 - Débito\n4 - Crédito (+3%)"
));

var descontoPedido7319 = 0;
var total = subtotalPizzaria4827;
var formaPagamento = "";

switch (pagamento) {
    case 1:
        formaPagamento = "PIX";
        descontoPedido7319 = subtotalPizzaria4827 * 0.10;
        total = subtotalPizzaria4827 - descontoPedido7319;
        break;
    case 2:
        formaPagamento = "Dinheiro";
        descontoPedido7319 = subtotalPizzaria4827 * 0.05;
        total = subtotalPizzaria4827 - descontoPedido7319;
        break;
    case 3:
        formaPagamento = "Débito";
        break;
    case 4:
        formaPagamento = "Crédito";
        descontoPedido7319 = subtotalPizzaria4827 * 0.03;
        total = subtotalPizzaria4827 + descontoPedido7319;
        break;
}

var resumo = "PEDIDO\n" +
    "Cliente: " + nomeClientePedido +
    "\nSabor: " + nomeSabor +
    "\nTamanho: " + tamanho +
    "\nBorda: " + borda +
    "\nRefrigerante: " + refrigerante +
    "\nRecebimento: " + destino +
    "\nEndereço: " + endereco +
    "\nPagamento: " + formaPagamento +
    "\nTotal: R$" + total;

if (confirm(resumo + "\n\nConfirmar pedido?")) {
    alert("Pedido confirmado!");
} else {
    alert("Pedido cancelado!");
}
