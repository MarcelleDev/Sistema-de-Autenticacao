// src/models/userModel.js

// Simulando banco de dados (array)
let users = [];

class User {
  constructor(id, username, email, password) {
    this.id = id;
    this.username = username;
    this.email = email;
    this.password = password; // Será o hash
    this.createdAt = new Date();
  }
}

// Funções para manipular usuários
const userModel = {
  // Retorna todos usuários
  getAll: () => users,

  // Busca usuário por email
  findByEmail: (email) => {
    return users.find(u => u.email === email);
  },

  // Busca usuário por username
  findByUsername: (username) => {
    return users.find(u => u.username === username);
  },

  // Busca usuário por ID
  findById: (id) => {
    return users.find(u => u.id === id);
  },

  // Cria novo usuário
  create: (username, email, hashedPassword) => {
    const newUser = new User(
      users.length + 1,
      username,
      email,
      hashedPassword
    );
    users.push(newUser);
    return newUser;
  }
};

module.exports = userModel;