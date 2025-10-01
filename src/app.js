require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const path = require('path');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));
app.use(express.static(path.join(__dirname, '../public')));

// Importar rutas
const authRoutes = require('./routes/authRoutes');
const movieRoutes = require('./routes/movieRoutes'); 
const ratingRoutes = require('./routes/ratingRoutes');
const watchlistRoutes = require('./routes/watchlistRoutes');
const genreRoutes = require('./routes/genreRoutes');
const userRoutes = require('./routes/userRoutes');


// Usar rutas
app.use('/api/auth', authRoutes);
app.use('/api/movies', movieRoutes); 
app.use('/api/ratings', ratingRoutes);
app.use('/api/watchlist', watchlistRoutes);
app.use('/api/genres', genreRoutes);
app.use('/api/users', userRoutes);


// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ message: 'API cine_match funcionando' });
});

module.exports = app;


