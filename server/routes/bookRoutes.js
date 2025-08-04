const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');
const auth = require('../middlewares/auth');

// Rutas públicas
router.get('/', bookController.getAllBooks);
router.get('/isbn/:isbn', bookController.getBookByISBN);
router.get('/author/:author', bookController.getBooksByAuthor);
router.get('/title/:title', bookController.getBooksByTitle);
router.get('/:isbn/reviews', bookController.getBookReviews);

// Rutas protegidas (requieren autenticación)
router.post('/:isbn/reviews', auth, bookController.addReview);
router.delete('/:isbn/reviews', auth, bookController.deleteReview);

module.exports = router;