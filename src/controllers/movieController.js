// src/controllers/movieController.js
const Movie = require('../models/Movie');
const mongoose = require('mongoose');

// ============================
// 🔹 Crear película (solo admin)
// ============================
exports.createMovie = async (req, res, next) => {
  try {
    const movie = new Movie(req.body);
    await movie.save();
    res.status(201).json(movie);
  } catch (err) {
    next(err);
  }
};

// ============================
// 🔹 Obtener todas las películas
// ============================
exports.getMovies = async (req, res, next) => {
  try {
    const { q, genero, año, limit = 20 } = req.query;
    const filter = {};

    // Filtro por género
    if (genero) filter.generos = genero; // ejemplo: ?genero=Acción
    // Filtro por año
    if (año) filter.año = Number(año);
    // Búsqueda por texto
    if (q) filter.$text = { $search: q };

    const movies = await Movie.find(filter).limit(Number(limit));
    res.json(movies);
  } catch (err) {
    next(err);
  }
};

// ============================
// 🔹 Obtener película por ID
// ============================
exports.getMovieById = async (req, res, next) => {
  try {
    const { id } = req.params;

    // Validar que sea un ObjectId válido
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'ID no válido' });
    }

    const movie = await Movie.findById(id);
    if (!movie) return res.status(404).json({ message: 'Película no encontrada' });

    res.json(movie);
  } catch (err) {
    next(err);
  }
};

// ============================
// 🔹 Actualizar película (solo admin)
// ============================
exports.updateMovie = async (req, res, next) => {
  try {
    const updated = await Movie.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updated) {
      return res.status(404).json({ message: 'Película no encontrada' });
    }

    res.json(updated);
  } catch (err) {
    next(err);
  }
};

// ============================
// 🔹 Eliminar película (solo admin)
// ============================
exports.deleteMovie = async (req, res, next) => {
  try {
    const deleted = await Movie.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Película no encontrada' });
    }

    res.json({ message: 'Película eliminada correctamente' });
  } catch (err) {
    next(err);
  }
};

