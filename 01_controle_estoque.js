// EXERCÍCIO 1 — Controle de Estoque Simples (Lista Básica)

// Cria uma lista com cinco periféricos
const perifericos = [
  "Teclado Mecânico",
  "Mouse Gamer",
  "Monitor 24 polegadas",
  "Headset USB",
  "Caixa de Som"
];

// Altera o terceiro item (índice 2)
perifericos[2] = "Webcam Full HD";

// Percorre a lista e exibe a posição e o item
for (let i = 0; i < perifericos.length; i++) {
  console.log(`Posição ${i}: ${perifericos[i]}`);
}
