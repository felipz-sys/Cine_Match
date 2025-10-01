const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Función para generar token
const generarToken = (userId, rol) => {
  return jwt.sign({ id: userId, rol }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d'
  });
};

// 📌 Registrar usuario
exports.register = async (req, res, next) => {
  try {
    console.log("📩 Body recibido en register:", req.body);

    const { nombreUsuario, emailUsuario, contraseñaUsuario, generosFavoritosUsuario, rol } = req.body;

    // verificar si ya existe
    const existeUsuario = await User.findOne({ emailUsuario });
    if (existeUsuario) {
      return res.status(409).json({ message: 'El correo ya está registrado' });
    }

    // Asignar rol: solo se acepta "Administrador" si llega explícito, de lo contrario será "Usuario"
    const rolAsignado = rol === "Administrador" ? "Administrador" : "Usuario";

    // crear nuevo usuario
    const user = new User({
      nombreUsuario,
      emailUsuario,
      contraseñaUsuario,
      generosFavoritosUsuario: generosFavoritosUsuario || [],
      rol: rolAsignado
    });

    await user.save();

    // generar token
    const token = generarToken(user._id, user.rol);

    res.status(201).json({
      message: 'Usuario creado exitosamente',
      token,
      usuario: {
        id: user._id,
        nombreUsuario: user.nombreUsuario,
        emailUsuario: user.emailUsuario,
        rol: user.rol,
        generosFavoritosUsuario: user.generosFavoritosUsuario
      }
    });
  } catch (err) {
    next(err);
  }
};

// 📌 Login usuario
exports.login = async (req, res, next) => {
  try {
    const { emailUsuario, contraseñaUsuario } = req.body;

    // buscar usuario
    const user = await User.findOne({ emailUsuario });
    if (!user) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    // validar contraseña (requiere comparePassword en tu modelo)
    const isMatch = await user.comparePassword(contraseñaUsuario);
    if (!isMatch) {
      return res.status(400).json({ message: 'Contraseña incorrecta' });
    }

    // generar token
    const token = generarToken(user._id, user.rol);

    res.status(200).json({
      message: 'Login exitoso',
      token,
      usuario: {
        id: user._id,
        nombreUsuario: user.nombreUsuario,
        emailUsuario: user.emailUsuario,
        rol: user.rol,
        generosFavoritosUsuario: user.generosFavoritosUsuario
      }
    });
  } catch (err) {
    next(err);
  }
};
