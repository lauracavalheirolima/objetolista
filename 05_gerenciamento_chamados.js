// EXERCÍCIO 5 — Gerenciamento de Chamados de Suporte

// Cria uma lista com três chamados e seus históricos
const chamados = [
  {
    id: 101,
    cliente: "Ana Souza",
    resolvido: false,
    historico: ["Chamado aberto", "Técnico atribuído", "Aguardando peça de reposição"]
  },
  {
    id: 102,
    cliente: "Carlos Lima",
    resolvido: true,
    historico: ["Chamado aberto", "Diagnóstico realizado", "Equipamento reparado", "Chamado encerrado"]
  },
  {
    id: 103,
    cliente: "Beatriz Santos",
    resolvido: false,
    historico: ["Chamado aberto", "Análise inicial concluída"]
  }
];

// Percorre os chamados
for (let i = 0; i < chamados.length; i++) {
  const chamado = chamados[i];

  // Exibe somente os chamados ainda não resolvidos
  if (chamado.resolvido === false) {
    console.log("------------------------------");
    console.log(`ID: ${chamado.id}`);
    console.log(`Cliente: ${chamado.cliente}`);
    console.log("Histórico:");

    // Loop interno: percorre o histórico do chamado atual
    for (let j = 0; j < chamado.historico.length; j++) {
      console.log(`- ${chamado.historico[j]}`);
    }
  }
}
