// Configuración de la API
const API_BASE_URL = 'http://localhost:5000/api';
let currentUser = null;
let authToken = null;

// Elementos del DOM
const registerForm = document.getElementById('registerUserForm');
const loginForm = document.getElementById('loginUserForm');
const logoutBtn = document.getElementById('logout-btn');
const authForms = document.getElementById('auth-forms');
const userInfo = document.getElementById('user-info');
const currentUserDisplay = document.getElementById('current-user');
const manageReviewsSection = document.getElementById('manageReviews');

// Registrar nuevo usuario
registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('regUsername').value;
    const password = document.getElementById('regPassword').value;

    try {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || 'Error al registrar usuario');
        }

        displayApiResponse(data);
        alert('Usuario registrado con éxito. Ahora puedes iniciar sesión.');
        registerForm.reset();
    } catch (error) {
        displayApiResponse({ error: error.message });
        console.error('Error:', error);
    }
});

// Iniciar sesión
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;

    try {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || 'Error al iniciar sesión');
        }

        // Guardar token y usuario
        authToken = data.token;
        currentUser = username;
        
        // Actualizar UI
        updateAuthUI();
        displayApiResponse(data);
        alert('Sesión iniciada con éxito');
        loginForm.reset();
    } catch (error) {
        displayApiResponse({ error: error.message });
        console.error('Error:', error);
    }
});

// Cerrar sesión
logoutBtn.addEventListener('click', () => {
    authToken = null;
    currentUser = null;
    updateAuthUI();
    displayApiResponse({ message: 'Sesión cerrada con éxito' });
});

// Actualizar UI según estado de autenticación
function updateAuthUI() {
    if (currentUser && authToken) {
        authForms.classList.add('d-none');
        userInfo.classList.remove('d-none');
        currentUserDisplay.textContent = currentUser;
        manageReviewsSection.classList.remove('d-none');
    } else {
        authForms.classList.remove('d-none');
        userInfo.classList.add('d-none');
        manageReviewsSection.classList.add('d-none');
    }
}

// Mostrar respuesta de la API
function displayApiResponse(data) {
    const apiResponse = document.getElementById('apiResponse');
    apiResponse.textContent = JSON.stringify(data, null, 2);
}

// Función para obtener headers con autenticación
function getAuthHeaders() {
    return {
        'Content-Type': 'application/json',
        'x-auth-token': authToken
    };
}