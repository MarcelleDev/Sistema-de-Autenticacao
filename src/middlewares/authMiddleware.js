// Middleware de autenticação

const jwt = require('jsonwebtoken');
const { jwtSecret } = require('../config/auth');

const authMiddleware = (req, res, next) => {
  // Pega token do header Authorization
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  // Se não tem token
  if (!token) {
    return res.status(401).json({ 
      error: 'Acesso negado. Token não fornecido.' 
    });
  }

  try {
    // Verifica se token é válido
    const decoded = jwt.verify(token, jwtSecret);
    
    // Adiciona dados do usuário na requisição
    req.user = decoded;
    
    // Permite continuar para a rota
    next();
  } catch (error) {
    return res.status(403).json({ 
      error: 'Token inválido ou expirado.' 
    });
  }
};

module.exports = authMiddleware;