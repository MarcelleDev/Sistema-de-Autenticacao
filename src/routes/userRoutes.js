// Rotas de /users
// Define rotas de /users

const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authMiddleware = require('../middlewares/authMiddleware');

// Todas as rotas abaixo precisam de autenticação
router.use(authMiddleware);

// GET /users
router.get('/', userController.getAll);

// GET /users/:id
router.get('/:id', userController.getById);

// GET /profile
router.get('/profile', userController.getProfile);

module.exports = router;