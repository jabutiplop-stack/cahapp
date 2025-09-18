const express = require('express');
const { getAllUsers, updateUser, deleteUser } = require('../controllers/user.controller');
const { authenticateToken, isAdmin } = require('../middleware/auth.middleware');

const router = express.Router();

// Wszystkie trasy tutaj są chronione i wymagają uprawnień admina
router.use(authenticateToken, isAdmin);

router.get('/', getAllUsers);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

module.exports = router;