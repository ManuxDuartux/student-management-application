const bcrypt = require('bcrypt');
const saltRounds = 10;

// Função para gerar hash
const generateHash = async (password) => {
  try {
    const hash = await bcrypt.hash(password, saltRounds);
    console.log(`Senha: ${password} -> Hash: ${hash}`);
    return hash;
  } catch (error) {
    console.error('Erro ao criar hash:', error);
  }
};

// Senhas a serem hashadas
const passwords = {
  admin: 'admin123',
  employees: ['func123', 'func123', 'func123', 'func123']
};

// Gerar hash para o admin
generateHash(passwords.admin).then((hashedAdminPassword) => {
  console.log('Hash para admin:', hashedAdminPassword);
});

// Gerar hashes para funcionários
passwords.employees.forEach((password, index) => {
  generateHash(password).then((hashedPassword) => {
    console.log(`Hash para funcionário ${index + 1}:`, hashedPassword);
  });
});
