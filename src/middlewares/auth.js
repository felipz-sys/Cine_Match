const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'No autorizado, token no encontrado' });
    }

    const token = authHeader.split(' ')[1];

    // Verificamos el token
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    // Buscar usuario en BD
    const user = await User.findById(payload.id).select('rol');
    if (!user) {
      return res.status(401).json({ message: 'Usuario no encontrado' });
    }

    // Guardamos en req.user lo necesario
    req.user = { id: user._id, rol: user.rol };

    console.log('✅ Usuario autenticado:', req.user);

    next();
  } catch (err) {
    console.error('❌ Error en protect:', err.message);
    return res.status(401).json({ message: 'Token inválido o expirado' });
  }
};

exports.isAdmin = (req, res, next) => {
  if (req.user?.rol === 'Administrador') {
    return next();
  }
  return res.status(403).json({ message: 'Acceso denegado, se requiere rol Administrador' });
};

