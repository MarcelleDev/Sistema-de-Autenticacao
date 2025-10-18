// Arquivo principal (inicia servidor)
//Junta tudo e inicia servidor

require('dotenv').config();
const express = require('express');
const authRoutes = require('./src/routes/authRoutes');
const userRoutes = require('./src/routes/userRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para JSON
app.use(express.json());

// Rotas
app.use('/api/auth', authRoutes);  // /api/auth/register, /api/auth/login
app.use('/api/users', userRoutes); // /api/users, /api/users/:id

// Rota inicial
app.get('/', (req, res) => {
  res.json({ message: 'API de Autenticação funcionando!' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
  console.log(`📍 http://localhost:${PORT}`);
});