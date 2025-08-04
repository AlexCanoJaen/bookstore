// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    // Verificar si hay un token en localStorage (para persistencia de sesión)
    const token = localStorage.getItem('authToken');
    if (token) {
        authToken = token;
        currentUser = localStorage.getItem('currentUser');
        updateAuthUI();
    }

    // Configurar tooltips de Bootstrap
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});

// Función para mostrar respuestas de la API
function displayApiResponse(data) {
    const apiResponse = document.getElementById('apiResponse');
    apiResponse.textContent = JSON.stringify(data, null, 2);
    apiResponse.scrollIntoView({ behavior: 'smooth' });
}

// Función para manejar errores de fetch
async function handleFetchErrors(response) {
    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Error en la solicitud');
    }
    return response.json();
}