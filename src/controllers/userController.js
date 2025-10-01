const mongoose = require('mongoose');
const User = require('../models/User');

// ============================
// 🔹 Usuario normal
// ============================

// Obtener perfil propio
exports.getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('-passwordHash');
    if (!user) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }
    res.json(user);
  } catch (err) {
    next(err);
  }
};

// Actualizar perfil propio
exports.updateMe = async (req, res, next) => {
  try {
    const updates = req.body;

    // Evitamos que el usuario cambie su contraseña directo aquí
    delete updates.passwordHash;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      updates,
      { new: true, runValidators: true }
    ).select('-passwordHash');

    if (!user) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    res.json(user);
  } catch (err) {
    next(err);
  }
};

// ============================
// 🔹 Administradores
// ============================

// Obtener todos los usuarios (solo admin)
exports.getAllUsers = async (req, res, next) => {
  try {
    const users = await User.find().select('-passwordHash'); // Excluir contraseñas
    res.json(users);
  } catch (err) {
    next(err);
  }
};

// Obtener usuario por ID (solo admin)
exports.getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'ID no válido' });
    }

    const user = await User.findById(id).select('-passwordHash');

    if (!user) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    res.json(user);
  } catch (err) {
    next(err);
  }
};

// Actualizar usuario por ID (solo admin)
exports.updateUserById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'ID no válido' });
    }

    const updates = req.body;
    delete updates.passwordHash; // Evitamos cambio directo de contraseña

    const user = await User.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true
    }).select('-passwordHash');

    if (!user) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    res.json({ message: 'Usuario actualizado correctamente', user });
  } catch (err) {
    next(err);
  }
};

// Eliminar usuario por ID (solo admin)
exports.deleteUserById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'ID no válido' });
    }

    const user = await User.findByIdAndDelete(id);

    if (!user) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    res.json({ message: 'Usuario eliminado correctamente' });
  } catch (err) {
    next(err);
  }
};




