const Book = require('../models/Book');

// Obtener todos los libros
exports.getAllBooks = async (req, res) => {
    try {
        const books = await Book.find().select('-reviews');
        res.json(books);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Obtener libro por ISBN
exports.getBookByISBN = async (req, res) => {
    try {
        const book = await Book.findOne({ isbn: req.params.isbn }).select('-reviews');
        if (!book) return res.status(404).json({ message: 'Libro no encontrado' });
        res.json(book);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Obtener libros por autor
exports.getBooksByAuthor = async (req, res) => {
    try {
        const books = await Book.find({ 
            author: { $regex: req.params.author, $options: 'i' } 
        }).select('-reviews');
        res.json(books);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Obtener libros por título
exports.getBooksByTitle = async (req, res) => {
    try {
        const books = await Book.find({ 
            title: { $regex: req.params.title, $options: 'i' } 
        }).select('-reviews');
        res.json(books);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Obtener reseñas de un libro
exports.getBookReviews = async (req, res) => {
    try {
        const book = await Book.findOne({ isbn: req.params.isbn })
            .populate('reviews.userId', 'username')
            .select('reviews');
        
        if (!book) return res.status(404).json({ message: 'Libro no encontrado' });
        res.json(book.reviews);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Añadir/modificar reseña
exports.addReview = async (req, res) => {
    try {
        const book = await Book.findOne({ isbn: req.params.isbn });
        if (!book) return res.status(404).json({ message: 'Libro no encontrado' });
        
        const existingReviewIndex = book.reviews.findIndex(
            r => r.userId.toString() === req.user.id
        );
        
        if (existingReviewIndex >= 0) {
            // Modificar reseña existente
            book.reviews[existingReviewIndex].content = req.body.content;
        } else {
            // Añadir nueva reseña
            book.reviews.push({
                userId: req.user.id,
                content: req.body.content
            });
        }
        
        await book.save();
        res.json(book.reviews);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Eliminar reseña
exports.deleteReview = async (req, res) => {
    try {
        const book = await Book.findOne({ isbn: req.params.isbn });
        if (!book) return res.status(404).json({ message: 'Libro no encontrado' });
        
        const initialLength = book.reviews.length;
        book.reviews = book.reviews.filter(
            r => r.userId.toString() !== req.user.id
        );
        
        if (book.reviews.length === initialLength) {
            return res.status(404).json({ message: 'No se encontró reseña para eliminar' });
        }
        
        await book.save();
        res.json({ message: 'Reseña eliminada con éxito' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};