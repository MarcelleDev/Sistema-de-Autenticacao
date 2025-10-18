// Configurações de JWT e Bcrypt

module.exports = {
  jwtSecret: process.env.JWT_SECRET || 'chave_secreta_padrao',
  jwtExpiration: '24h',
  saltRounds: 10
};