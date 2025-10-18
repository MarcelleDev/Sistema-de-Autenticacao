// Lógica de usuários

const userModel = require('../models/userModel');

const userController = {
  // Lista todos usuários
  getAll: (req, res) => {
    const users = userModel.getAll();
    
    // Remove senhas
    const usersWithoutPasswords = users.map(({ password, ...user }) => user);
    
    res.json({ users: usersWithoutPasswords });
  },

  // Busca usuário por ID
  getById: (req, res) => {
    const userId = parseInt(req.params.id);
    const user = userModel.findById(userId);

    if (!user) {
      return res.status(404).json({ error: 'Usuário não encontrado' });
    }

    const { password, ...userWithoutPassword } = user;
    res.json({ user: userWithoutPassword });
  },

  // Perfil do usuário logado
  getProfile: (req, res) => {
    const user = userModel.findById(req.user.id);
    
    if (!user) {
      return res.status(404).json({ error: 'Usuário não encontrado' });
    }

    const { password, ...userWithoutPassword } = user;
    res.json({ user: userWithoutPassword });
  }
};

module.exports = userController;