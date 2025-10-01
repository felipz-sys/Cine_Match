const Watchlist = require('../models/Watchlist');
const Movie = require('../models/Movie');
const User = require('../models/User');

// Agregar película a la watchlist
exports.addToWatchlist = async (req, res, next) => {
  try {
    const userId = req.user.id; // obtenemos el userId del JWT
    const { movieId, estado } = req.body; // ahora podemos recibir estado: 'pendiente', 'visto' o 'favorito'

    if (!movieId) {
      return res.status(400).json({ message: 'movieId es requerido' });
    }

    // Verificar si ya existe
    const exists = await Watchlist.findOne({ userId, movieId });
    if (exists) {
      return res.status(400).json({ message: 'La película ya está en la watchlist' });
    }

    // Crear item con el estado que venga o 'pendiente' por defecto
    const watchlistItem = new Watchlist({
      userId,
      movieId,
      estado: estado || 'pendiente'
    });

    await watchlistItem.save();

    res.status(201).json({ message: 'Película agregada a la watchlist', watchlistItem });
  } catch (err) {
    next(err);
  }
};

// Ver la watchlist de un usuario (con datos completos de películas)
exports.getWatchlist = async (req, res, next) => {
  try {
    const userId = req.user.id; // usamos el userId del JWT

    const items = await Watchlist.find({ userId })
      .populate({
        path: 'movieId',
        model: 'Movie'
      });

    res.json({ watchlist: items });
  } catch (err) {
    next(err);
  }
};

// Actualizar estado de la película en la watchlist
exports.updateWatchlist = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { movieId, estado } = req.body;

    if (!movieId || !estado) {
      return res.status(400).json({ message: 'movieId y estado son requeridos' });
    }

    const item = await Watchlist.findOne({ userId, movieId });
    if (!item) {
      return res.status(404).json({ message: 'Película no encontrada en la watchlist' });
    }

    item.estado = estado;
    await item.save();

    res.json({ message: 'Watchlist actualizada', watchlistItem: item });
  } catch (err) {
    next(err);
  }
};

// Eliminar película de la watchlist
exports.removeFromWatchlist = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { movieId } = req.body;

    if (!movieId) {
      return res.status(400).json({ message: 'movieId es requerido' });
    }

    const deleted = await Watchlist.findOneAndDelete({ userId, movieId });
    if (!deleted) {
      return res.status(404).json({ message: 'Película no encontrada en la watchlist' });
    }

    res.json({ message: 'Película eliminada de la watchlist' });
  } catch (err) {
    next(err);
  }
};
