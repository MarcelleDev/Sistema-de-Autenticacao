// Rotas de /register e /login
// Define rotas de /register e /login

const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// POST /register
router.post('/register', authController.register);

// POST /login
router.post('/login', authController.login);

module.exports = router;