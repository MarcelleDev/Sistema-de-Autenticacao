// Lógica de register e login
// Processa registro e login

const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const userModel = require('../models/userModel');
const validators = require('../utils/validators');
const { jwtSecret, jwtExpiration, saltRounds } = require('../config/auth');

const authController = {
  // REGISTRO
  register: async (req, res) => {
    try {
      const { username, email, password } = req.body;

      // Validações
      if (!username || !email || !password) {
        return res.status(400).json({ 
          error: 'Todos os campos são obrigatórios' 
        });
      }

      if (!validators.isValidUsername(username)) {
        return res.status(400).json({ 
          error: 'Username deve ter 3-20 caracteres sem espaços' 
        });
      }

      if (!validators.isValidEmail(email)) {
        return res.status(400).json({ 
          error: 'Email inválido' 
        });
      }

      if (!validators.isValidPassword(password)) {
        return res.status(400).json({ 
          error: 'Senha deve ter no mínimo 6 caracteres' 
        });
      }

      // Verifica se já existe
      if (userModel.findByEmail(email)) {
        return res.status(409).json({ 
          error: 'Email já cadastrado' 
        });
      }

      if (userModel.findByUsername(username)) {
        return res.status(409).json({ 
          error: 'Username já cadastrado' 
        });
      }

      // Cria hash da senha
      const hashedPassword = await bcrypt.hash(password, saltRounds);

      // Cria usuário
      const newUser = userModel.create(username, email, hashedPassword);

      // Retorna sem a senha
      const { password: _, ...userWithoutPassword } = newUser;

      res.status(201).json({
        message: 'Usuário criado com sucesso',
        user: userWithoutPassword
      });

    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Erro ao registrar usuário' });
    }
  },

  // LOGIN
  login: async (req, res) => {
    try {
      const { email, password } = req.body;

      // Validações
      if (!email || !password) {
        return res.status(400).json({ 
          error: 'Email e senha são obrigatórios' 
        });
      }

      // Busca usuário
      const user = userModel.findByEmail(email);
      if (!user) {
        return res.status(401).json({ 
          error: 'Credenciais inválidas' 
        });
      }

      // Verifica senha
      const validPassword = await bcrypt.compare(password, user.password);
      if (!validPassword) {
        return res.status(401).json({ 
          error: 'Credenciais inválidas' 
        });
      }

      // Gera token
      const token = jwt.sign(
        { 
          id: user.id, 
          username: user.username, 
          email: user.email 
        },
        jwtSecret,
        { expiresIn: jwtExpiration }
      );

      res.json({
        message: 'Login realizado com sucesso',
        token,
        user: {
          id: user.id,
          username: user.username,
          email: user.email
        }
      });

    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Erro ao fazer login' });
    }
  }
};

module.exports = authController;