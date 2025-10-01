const mongoose = require('mongoose');

const genreSchema = new mongoose.Schema({
  nombre: { type: String, required: true, unique: true },
  descripcion: { type: String }
});

module.exports = mongoose.model('Genre', genreSchema);
