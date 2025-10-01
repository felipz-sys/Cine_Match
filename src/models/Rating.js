const mongoose = require('mongoose');

const ratingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  movieId: { type: mongoose.Schema.Types.ObjectId, ref: 'Movie', required: true },
  puntuacion: { type: Number, min: 1, max: 5, required: true },
  comentario: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Rating', ratingSchema);


