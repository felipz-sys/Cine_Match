const Rating = require('../models/Rating');
const Movie = require('../models/Movie');
const mongoose = require('mongoose');

// Crear o actualizar rating
exports.createRating = async (req, res, next) => {
  try {
    const { movieId, puntuacion, comentario, userId } = req.body;
    //por ahora recibimos userId desde el body (más adelante vendrá del JWT)

    let rating = await Rating.findOne({ userId, movieId });

    if (rating) {
      // Si ya existía, actualizamos
      rating.puntuacion = puntuacion;
      rating.comentario = comentario;
      await rating.save();
    } else {
      // Si no existía, creamos nuevo
      rating = new Rating({ userId, movieId, puntuacion, comentario });
      await rating.save();
    }

    // Recalcular promedio
    const agg = await Rating.aggregate([
      { $match: { movieId: new mongoose.Types.ObjectId(movieId) } },
      { $group: { _id: '$movieId', avg: { $avg: '$puntuacion' } } }
    ]);

    const avg = agg[0] ? agg[0].avg : 0;
    await Movie.findByIdAndUpdate(movieId, { ratingPromedio: avg });

    res.status(201).json({ message: 'Rating guardado', rating });
  } catch (err) {
    next(err);
  }
};
