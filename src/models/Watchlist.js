const mongoose = require('mongoose');

const watchlistSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  movieId: { type: mongoose.Schema.Types.ObjectId, ref: 'Movie', required: true },
  estado: { type: String, enum: ['pendiente','visto','favorito'], default: 'pendiente' },
  fecha: { type: Date, default: Date.now }
});

watchlistSchema.index({ userId: 1 });
watchlistSchema.index({ userId: 1, movieId: 1 }, { unique: true });

module.exports = mongoose.model('Watchlist', watchlistSchema);
