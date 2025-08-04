// Obtener todos los libros
document.getElementById('getAllBooksBtn').addEventListener('click', async () => {
    try {
        const response = await fetch(`${API_BASE_URL}/books`);
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || 'Error al obtener libros');
        }

        displayBooksTable(data, 'allBooksTable');
        displayApiResponse(data);
    } catch (error) {
        displayApiResponse({ error: error.message });
        console.error('Error:', error);
    }
});

// Buscar por ISBN
document.getElementById('searchByIsbnForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const isbn = document.getElementById('isbnSearch').value;

    try {
        const response = await fetch(`${API_BASE_URL}/books/isbn/${isbn}`);
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || 'Libro no encontrado');
        }

        displayBookDetails(data, 'isbnResult');
        displayApiResponse(data);
    } catch (error) {
        displayApiResponse({ error: error.message });
        console.error('Error:', error);
    }
});

// Buscar por autor
document.getElementById('searchByAuthorForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const author = document.getElementById('authorSearch').value;

    try {
        const response = await fetch(`${API_BASE_URL}/books/author/${author}`);
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || 'Error al buscar por autor');
        }

        displayBooksTable(data, 'authorBooksTable');
        displayApiResponse(data);
    } catch (error) {
        displayApiResponse({ error: error.message });
        console.error('Error:', error);
    }
});

// Buscar por título
document.getElementById('searchByTitleForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const title = document.getElementById('titleSearch').value;

    try {
        const response = await fetch(`${API_BASE_URL}/books/title/${title}`);
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || 'Error al buscar por título');
        }

        displayBooksTable(data, 'titleBooksTable');
        displayApiResponse(data);
    } catch (error) {
        displayApiResponse({ error: error.message });
        console.error('Error:', error);
    }
});

// Obtener reseñas
document.getElementById('getReviewsForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const isbn = document.getElementById('reviewIsbn').value;

    try {
        const response = await fetch(`${API_BASE_URL}/books/${isbn}/reviews`);
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || 'Error al obtener reseñas');
        }

        displayReviews(data);
        displayApiResponse(data);
    } catch (error) {
        displayApiResponse({ error: error.message });
        console.error('Error:', error);
    }
});

// Añadir/modificar reseña
document.getElementById('addReviewForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!authToken) {
        alert('Debes iniciar sesión para añadir reseñas');
        return;
    }

    const isbn = document.getElementById('reviewBookIsbn').value;
    const content = document.getElementById('reviewContent').value;

    try {
        const response = await fetch(`${API_BASE_URL}/books/${isbn}/reviews`, {
            method: 'POST',
            headers: getAuthHeaders(),
            body: JSON.stringify({ content })
        });

        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || 'Error al añadir reseña');
        }

        displayApiResponse(data);
        alert('Reseña añadida/modificada con éxito');
        document.getElementById('addReviewForm').reset();
    } catch (error) {
        displayApiResponse({ error: error.message });
        console.error('Error:', error);
    }
});

// Eliminar reseña
document.getElementById('deleteReviewForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!authToken) {
        alert('Debes iniciar sesión para eliminar reseñas');
        return;
    }

    const isbn = document.getElementById('deleteReviewIsbn').value;

    try {
        const response = await fetch(`${API_BASE_URL}/books/${isbn}/reviews`, {
            method: 'DELETE',
            headers: getAuthHeaders()
        });

        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || 'Error al eliminar reseña');
        }

        displayApiResponse(data);
        alert('Reseña eliminada con éxito');
        document.getElementById('deleteReviewForm').reset();
    } catch (error) {
        displayApiResponse({ error: error.message });
        console.error('Error:', error);
    }
});

// Mostrar libros en tabla
function displayBooksTable(books, tableId) {
    const tableBody = document.querySelector(`#${tableId} tbody`);
    tableBody.innerHTML = '';

    books.forEach(book => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${book.isbn || 'N/A'}</td>
            <td>${book.title}</td>
            <td>${book.author}</td>
        `;
        tableBody.appendChild(row);
    });
}

// Mostrar detalles de un libro
function displayBookDetails(book, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = `
        <div class="book-card">
            <h4>${book.title}</h4>
            <p><strong>Autor:</strong> ${book.author}</p>
            <p><strong>ISBN:</strong> ${book.isbn || 'N/A'}</p>
        </div>
    `;
}

// Mostrar reseñas
function displayReviews(reviews) {
    const container = document.getElementById('reviewsResult');
    container.innerHTML = '';

    if (reviews.length === 0) {
        container.innerHTML = '<p>No hay reseñas para este libro.</p>';
        return;
    }

    reviews.forEach(review => {
        const reviewElement = document.createElement('div');
        reviewElement.className = 'review-item';
        reviewElement.innerHTML = `
            <p><strong>Usuario:</strong> ${review.userId.username || 'Anónimo'}</p>
            <p>${review.content}</p>
        `;
        container.appendChild(reviewElement);
    });
}