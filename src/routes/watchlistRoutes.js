const express = require('express');
const router = express.Router();
const watchlistCtrl = require('../controllers/watchlistController'); // asegúrate que la ruta sea correcta
const { protect } = require('../middlewares/auth');

// CRUD watchlist
router.post('/', protect, watchlistCtrl.addToWatchlist);
router.get('/:userId', protect, watchlistCtrl.getWatchlist);
router.put('/', protect, watchlistCtrl.updateWatchlist);
router.delete('/', protect, watchlistCtrl.removeFromWatchlist);

module.exports = router;


