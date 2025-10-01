// src/routes/movieRoutes.js
const express = require('express');
const router = express.Router();
const movieCtrl = require('../controllers/movieController');
const { protect, isAdmin } = require('../middlewares/auth');

// ============================
//   Rutas CRUD de Películas
// ============================

// Crear película (solo admin)
router.post('/', protect, isAdmin, movieCtrl.createMovie);

// Listar todas las películas (público)
router.get('/', movieCtrl.getMovies);

// Obtener película por ID (público)
router.get('/:id', movieCtrl.getMovieById);

// Actualizar película (solo admin)
router.put('/:id', protect, isAdmin, movieCtrl.updateMovie);

// Eliminar película (solo admin)
router.delete('/:id', protect, isAdmin, movieCtrl.deleteMovie);

module.exports = router;


