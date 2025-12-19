const express = require('express');
const router = express.Router();

// Destructure the functions from the controller
const { register, login } = require('../controllers/authController');

// Ensure 'register' and 'login' are not undefined
router.post('/register', register);
router.post('/login', login);

module.exports = router;