const express = require('express');
const router = express.Router();
const { protect, isAdmin } = require('../middlewares/auth');
const userController = require('../controllers/userController');

// ============================
// Rutas de usuario autenticado
// ============================
router.get('/me', protect, userController.getMe);
router.put('/me', protect, userController.updateMe);

// ============================
// Rutas solo para administradores
// ============================

// Obtener todos los usuarios
router.get('/', protect, isAdmin, userController.getAllUsers);

// Obtener usuario por ID
router.get('/:id', protect, isAdmin, userController.getUserById);

// Actualizar usuario por ID
router.put('/:id', protect, isAdmin, userController.updateUserById);

// Eliminar usuario por ID
router.delete('/:id', protect, isAdmin, userController.deleteUserById);

module.exports = router;


