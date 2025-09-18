const express = require('express');
const { body } = require('express-validator');
const { register, login } = require('../controllers/auth.controller');

const router = express.Router();

router.post(
  '/register',
  [
    body('email', 'Proszę podać poprawny email').isEmail(),
    body('password', 'Hasło musi mieć co najmniej 6 znaków').isLength({ min: 6 }),
  ],
  register
);

router.post(
  '/login',
  [
    body('email', 'Proszę podać poprawny email').isEmail(),
    body('password', 'Hasło jest wymagane').exists(),
  ],
  login
);

module.exports = router;