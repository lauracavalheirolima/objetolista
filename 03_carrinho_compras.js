// EXERCÍCIO 3 — Carrinho de Compras (Lista de Objetos)

// Cria uma lista com quatro produtos
const carrinho = [
  { nome: "Teclado Mecânico", preco: 250.00, quantidade: 1 },
  { nome: "Mouse Gamer", preco: 120.00, quantidade: 2 },
  { nome: "Webcam Full HD", preco: 180.00, quantidade: 1 },
  { nome: "Headset USB", preco: 150.00, quantidade: 1 }
];

// Inicializa o valor total da compra
let valorTotal = 0;

// Percorre os produtos e soma preço x quantidade
for (let i = 0; i < carrinho.length; i++) {
  const produto = carrinho[i];
  valorTotal += produto.preco * produto.quantidade;
}

// Exibe o valor total
console.log(`Valor total da compra: R$ ${valorTotal.toFixed(2)}`);
