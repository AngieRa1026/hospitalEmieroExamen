// CLAVE de LocalStorage para guardar todos los usuarios
const USERS_STORAGE_KEY = 'eqc_registered_users';
// CLAVE de LocalStorage para el usuario actualmente logueado
const LOGGED_IN_USER_KEY = 'eqc_logged_in_user';

// Función para obtener la lista de usuarios (o un array vacío si no hay)
function getUsers() {
    const usersString = localStorage.getItem(USERS_STORAGE_KEY);
    return usersString ? JSON.parse(usersString) : [];
}

// Función para registrar un nuevo usuario
function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('regName').value;
    const id = document.getElementById('regId').value;
    const email = document.getElementById('regEmail').value;
    const phone = document.getElementById('regPhone').value; 
    const password = document.getElementById('regPassword').value;
    const registerMessage = document.getElementById('registerMessage');

    const users = getUsers();

    // 1. Validar que el ID no esté ya registrado
    const userExists = users.some(user => user.id === id);
    if (userExists) {
        registerMessage.className = 'mt-3 text-danger text-center';
        registerMessage.textContent = 'Error: Ya existe una cuenta con este Número de Cédula/ID.';
        return;
    }

    // 2. Crear y guardar el nuevo usuario
    // Añadimos 'phone' al objeto del nuevo usuario
    const newUser = { name, id, email, phone, password }; 
    users.push(newUser);
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(users));

    // 3. Mostrar éxito y limpiar formulario
    registerMessage.className = 'mt-3 text-success text-center';
    registerMessage.textContent = '¡Registro exitoso! Ya puedes iniciar sesión.';
    document.getElementById('registerForm').reset();
    
    // Cambiar a la pestaña de Login automáticamente (Opcional)
    const loginTab = new bootstrap.Tab(document.getElementById('login-tab'));
    loginTab.show();
}


// Función para iniciar sesión
function handleLogin(e) {
    e.preventDefault();
    const id = document.getElementById('loginId').value;
    const password = document.getElementById('loginPassword').value;
    const loginError = document.getElementById('loginError');

    const users = getUsers();
    
    // Buscar usuario por ID y contraseña
    const loggedUser = users.find(user => user.id === id && user.password === password);

    if (loggedUser) {
        // LOGIN EXITOSO
        loginError.textContent = '';
        
        // 1. Guardar la información del usuario en LocalStorage para que el dashboard la recupere
        // Ocultamos la contraseña por seguridad, aunque esté en LocalStorage
        const userInfo = { name: loggedUser.name, id: loggedUser.id, email: loggedUser.email };
        localStorage.setItem(LOGGED_IN_USER_KEY, JSON.stringify(userInfo));

        // 2. Redirigir al dashboard (index.html)
        window.location.href = 'index.html'; 
    } else {
        // LOGIN FALLIDO
        loginError.textContent = 'Cédula/ID o Contraseña incorrectos.';
    }
}

// Asignar listeners a los formularios
document.addEventListener('DOMContentLoaded', () => {
    // Si el usuario ya está logueado, redirigir automáticamente
    if (localStorage.getItem(LOGGED_IN_USER_KEY)) {
         window.location.href = 'index.html';
    }
    
    document.getElementById('registerForm').addEventListener('submit', handleRegister);
    document.getElementById('loginForm').addEventListener('submit', handleLogin);
});