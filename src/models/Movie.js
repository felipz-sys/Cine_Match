const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  año: { type: Number },
  sinopsis: { type: String },
  duracion: { type: Number }, // minutos
  director: { type: String },
  elenco: [{ type: String }],
  generos: [{ type: String }], 
  popularidad: { type: Number, default: 0 },
  ratingPromedio: { type: Number, default: 0 },
  fechaRegistro: { type: Date, default: Date.now }
});

// índice de texto para búsquedas por título
movieSchema.index({ titulo: 'text' });

module.exports = mongoose.model('Movie', movieSchema);


