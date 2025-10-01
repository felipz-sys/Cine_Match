const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  nombreUsuario: { type: String, required: true },
  emailUsuario: { type: String, required: true, unique: true, lowercase: true, trim: true },
  contraseñaUsuario: { type: String, required: true },
  rol: { type: String, enum: ['Usuario', 'Administrador'], default: 'Usuario' },
  generosFavoritosUsuario: [{ type: String }],
  fechaRegistroUsuario: { type: Date, default: Date.now }
});

// Hashear contraseña antes de guardar
userSchema.pre('save', async function (next) {
  if (!this.isModified('contraseñaUsuario')) return next();
  try {
    const salt = await bcrypt.genSalt(10);
    this.contraseñaUsuario = await bcrypt.hash(this.contraseñaUsuario, salt);
    next();
  } catch (err) {
    next(err);
  }
});

// Método para comparar contraseñas
userSchema.methods.comparePassword = function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.contraseñaUsuario);
};

module.exports = mongoose.model('User', userSchema);

