const express = require('express');
const router = express.Router();
const ratingCtrl = require('../controllers/ratingController');

// Ruta para calificar una película
router.post('/', ratingCtrl.createRating);

module.exports = router;
