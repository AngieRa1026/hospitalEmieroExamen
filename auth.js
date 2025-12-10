// --- HISTORIALES CLÍNICOS SIMULADOS (VERSION DETALLADA) ---
const historialSimulado = [
    {
        diagnosticoGeneral: "Hipertensión Arterial Controlada",
        alergias: "Penicilina",
        citasPasadas: [
            {
                fecha: "15/07/2024",
                especialidad: "Cardiología",
                medico: "Dr. Juan Pérez",
                diagnostico: "Revisión de rutina de presión arterial. Receta: Losartán 50mg. Cita de seguimiento en 6 meses."
            },
            {
                fecha: "03/01/2025",
                especialidad: "Oftalmología",
                medico: "Dra. Sofía Martínez",
                diagnostico: "Examen de agudeza visual. Prescripción de gafas con corrección mínima (OD: -0.5, OI: -0.25)."
            }
        ]
    },
    {
        diagnosticoGeneral: "Asma Leve Crónica",
        alergias: "Ninguna conocida",
        citasPasadas: [
            {
                fecha: "20/09/2024",
                especialidad: "Neumología",
                medico: "Dr. Carlos Rojas",
                diagnostico: "Ajuste de dosis de Salbutamol. Control de flujo máximo estable. Próxima revisión anual."
            },
            {
                fecha: "10/02/2025",
                especialidad: "Gastroenterología",
                medico: "Dra. Ana López",
                diagnostico: "Control digestivo, sin síntomas de reflujo. Recomendación dietética."
            }
        ]
    },
    {
        diagnosticoGeneral: "Migraña Crónica",
        alergias: "Diclofenaco",
        citasPasadas: [
            {
                fecha: "01/12/2024",
                especialidad: "Neurología",
                medico: "Dr. Ernesto Gutiérrez",
                diagnostico: "Ajuste de medicación preventiva. Se recomienda llevar diario de episodios. Estado estable."
            },
            {
                fecha: "15/03/2025",
                especialidad: "Psiquiatría",
                medico: "Dra. Laura Soto",
                diagnostico: "Terapia de soporte por estrés. Se receta dosis baja de ansiolítico (uso controlado)."
            }
        ]
    }
];

// ... (El resto de auth.js, incluyendo handleRegister, queda igual)

// Usaremos un índice para rotar y asignar un historial diferente a cada registro
let historialIndex = 0;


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
    
    const userHistorial = historialSimulado[historialIndex];
    historialIndex = (historialIndex + 1) % historialSimulado.length; // Avanza y vuelve a 0 si llega al final

    const newUser = { 
        name, 
        id, 
        email, 
        phone, 
        password,
        historialClinico: userHistorial 
    }; 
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


// Función para iniciar sesión (VERSIÓN CORREGIDA)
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
        
        // 1. Guardar la información completa (pero sin la contraseña) del usuario en LocalStorage.
        const userInfo = { 
            name: loggedUser.name, 
            id: loggedUser.id, 
            email: loggedUser.email,
            phone: loggedUser.phone, // Aseguramos que el teléfono también se guarda
            historialClinico: loggedUser.historialClinico // <-- ¡ESTE ES EL CAMBIO CLAVE!
        }; 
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