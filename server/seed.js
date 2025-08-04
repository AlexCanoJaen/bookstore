const mongoose = require('mongoose');
require('dotenv').config();

const Book = require('./models/Book');

mongoose.connect('mongodb://127.0.0.1:27017/bookstore', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(async () => {
    console.log('Conectado a MongoDB');

    const books = [
        {
            isbn: '9780140449266',
            title: 'Don Quijote de la Mancha',
            author: 'Miguel de Cervantes',
            reviews: []
        },
        {
            isbn: '9780307474728',
            title: 'Cien años de soledad',
            author: 'Gabriel García Márquez',
            reviews: []
        },
        {
            isbn: '9788497592208',
            title: 'La sombra del viento',
            author: 'Carlos Ruiz Zafón',
            reviews: []
        }
    ];

    await Book.deleteMany(); // limpia antes de insertar
    await Book.insertMany(books);

    console.log('Libros insertados');
    mongoose.disconnect();
})
.catch(err => {
    console.error('Error al conectar o insertar:', err);
});
