// EXERCÍCIO 4 — Perfil de Usuário e Permissões

// Cria o objeto do usuário e sua lista de permissões
const usuario = {
  nome: "Mariana Costa",
  cargo: "Analista de Suporte",
  permissoes: ["vendas", "relatorios", "estoque", "admin"]
};

// Exibe os dados básicos do usuário
console.log(`Usuário: ${usuario.nome}`);
console.log(`Cargo: ${usuario.cargo}`);
console.log("Permissões:");

// Percorre somente a lista de permissões
for (let i = 0; i < usuario.permissoes.length; i++) {
  const permissao = usuario.permissoes[i];

  console.log(`- Acesso liberado: ${permissao}`);

  // Verifica se o usuário possui a permissão admin
  if (permissao === "admin") {
    console.warn("Atenção: Usuário com privilégios totais!");
  }
}
