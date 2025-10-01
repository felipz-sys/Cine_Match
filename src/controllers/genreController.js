const Genre = require('../models/Genre');

// Obtener todos los géneros
exports.getGenres = async (req, res, next) => {
  try {
    const genres = await Genre.find();
    res.json(genres);
  } catch (err) {
    next(err);
  }
};

// Crear un género
exports.createGenre = async (req, res, next) => {
  try {
    const { nombre, descripcion } = req.body;
    if (!nombre) return res.status(400).json({ message: 'El nombre es obligatorio' });

    const exists = await Genre.findOne({ nombre });
    if (exists) return res.status(400).json({ message: 'El género ya existe' });

    const genre = new Genre({ nombre, descripcion });
    await genre.save();

    res.status(201).json({ message: 'Género creado', genre });
  } catch (err) {
    next(err);
  }
};

// Actualizar un género
exports.updateGenre = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { nombre, descripcion } = req.body;

    const genre = await Genre.findById(id);
    if (!genre) return res.status(404).json({ message: 'Género no encontrado' });

    genre.nombre = nombre !== undefined ? nombre : genre.nombre;
    genre.descripcion = descripcion !== undefined ? descripcion : genre.descripcion;

    await genre.save();

    res.json({ message: 'Género actualizado', genre });
  } catch (err) {
    next(err);
  }
};

// Eliminar un género
exports.deleteGenre = async (req, res, next) => {
  try {
    const { id } = req.params;
    const genre = await Genre.findByIdAndDelete(id);
    if (!genre) return res.status(404).json({ message: 'Género no encontrado' });

    res.json({ message: 'Género eliminado' });
  } catch (err) {
    next(err);
  }
};

