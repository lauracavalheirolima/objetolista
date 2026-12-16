// EXERCÍCIO 2 — Ficha Cadastral de Equipamento (Objeto Básico)

// Cria o objeto com as especificações do computador
const computador = {
  patrimonio: "TI-2026-015",
  processador: "Intel Core i5",
  memoriaRAM: 16,
  emManutencao: false
};

// Exibe um resumo da máquina
console.log(
  `O computador de patrimônio ${computador.patrimonio} possui processador ${computador.processador} e ${computador.memoriaRAM}GB de RAM.`
);

// Exibe também a situação de manutenção
console.log(`Em manutenção: ${computador.emManutencao ? "Sim" : "Não"}`);
