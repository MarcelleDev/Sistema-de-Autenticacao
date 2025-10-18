// Funções de validação

const validators = {
  // Valida email
  isValidEmail: (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  // Valida senha (mínimo 6 caracteres)
  isValidPassword: (password) => {
    return password && password.length >= 6;
  },

  // Valida username (3-20 caracteres, sem espaços)
  isValidUsername: (username) => {
    return username && 
           username.length >= 3 && 
           username.length <= 20 &&
           !/\s/.test(username);
  }
};

module.exports = validators;