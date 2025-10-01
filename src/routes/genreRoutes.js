const express = require('express');
const router = express.Router();
const genreCtrl = require('../controllers/genreController');
const { protect, isAdmin } = require('../middlewares/auth');

router.get('/', genreCtrl.getGenres);
router.post('/', protect, isAdmin, genreCtrl.createGenre);
router.put('/:id', protect, isAdmin, genreCtrl.updateGenre);
router.delete('/:id', protect, isAdmin, genreCtrl.deleteGenre);

module.exports = router;
