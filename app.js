
// ... (Tus datos de medicosPorEspecialidad y funciones existentes) ...

const LOGGED_IN_USER_KEY = 'eqc_logged_in_user'; // Clave debe coincidir con auth.js
const APPOINTMENTS_STORAGE_KEY = 'eqc_appointments_'; // La clave será 'eqc_appointments_ID_USUARIO'

// Función para cargar los datos del usuario y mostrarlos en el Dashboard
function cargarDatosUsuario() {
    const userInfoString = localStorage.getItem(LOGGED_IN_USER_KEY);
    
    // Si no hay usuario logueado, redirigir a login
    if (!userInfoString) {
        window.location.href = 'login.html';
        return null;
    }

    const userInfo = JSON.parse(userInfoString);

    // Actualizar los placeholders en el HTML
    document.getElementById('userNameDisplay').textContent = userInfo.name;
    document.getElementById('userIdDisplay').textContent = userInfo.id;
    document.getElementById('userEmailDisplay').textContent = userInfo.email;
    document.getElementById('userPhoneDisplay').textContent = userInfo.phone; 
    return userInfo;
}

// Función para manejar el cierre de sesión
function handleLogout() {
    localStorage.removeItem(LOGGED_IN_USER_KEY);
    window.location.href = 'login.html';
}

// ******* DENTRO de la función document.addEventListener('DOMContentLoaded', ...) ******
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Cargar datos del usuario logueado (NUEVO)
    cargarDatosUsuario();

    // 2. Listener para el botón de Salir (NUEVO)
    // Asume que tienes un botón de "Salir" con la clase .btn-logout
    const logoutButton = document.querySelector('.btn-light'); // Asumiendo que es el botón de "Salir"
    if (logoutButton) {
        logoutButton.addEventListener('click', handleLogout);
    }
    
    // ... (Tu lógica existente para inicializar especialidades y forms) ...
    // inicializarEspecialidades();
    // actualizarMedicos();
    // document.getElementById('especialidad').addEventListener('change', actualizarMedicos);
    // document.getElementById('appointmentForm').addEventListener('submit', manejarEnvioFormulario);
});
// --- DATOS SIMULADOS: ESPECIALIDADES Y MÉDICOS ÚNICOS ---
const medicosPorEspecialidad = {
    'Cardiología': ['Dr. Juan Pérez', 'Dra. María López'],
    'Neurología': ['Dr. Carlos Gómez', 'Dra. Elena Ramos'],
    'Oftalmología': ['Dr. David Silva', 'Dra. Ana Torres'],
    'Otorrinolaringología': ['Dr. Miguel Ruiz'],
    'Urología': ['Dr. Javier Soto', 'Dra. Laura Díaz'],
    'Hematología': ['Dr. Fernando Castro'],
    'Gastroenterología': ['Dra. Gabriela Vega', 'Dr. Roberto Luna'],
    'Neumología': ['Dr. Santiago Núñez'],
    'Ortopedia y Traumatología': ['Dr. Ricardo Morales', 'Dra. Patricia Vidal'],
    'Psiquiatría': ['Dra. Mónica Flores'],
    'Endocrinología': ['Dr. Pablo Reyes'],
    'Neonatología': ['Dra. Sofía Jiménez'],
    'Ginecología y Obstetricia': ['Dra. Carolina Ríos', 'Dr. Daniel Salazar'],
    'Geriatría': ['Dra. Andrea Vargas'],
    'Maxilofacial': ['Dr. Luis Mendoza']
};

// Función para inicializar las especialidades en el selector
function inicializarEspecialidades() {
    const selectorEspecialidad = document.getElementById('especialidad');
    // Limpiamos el selector
    selectorEspecialidad.innerHTML = '<option value="">Seleccione...</option>'; 

    // Llenamos el selector con las claves del objeto (las especialidades)
    Object.keys(medicosPorEspecialidad).forEach(especialidad => {
        const option = document.createElement('option');
        option.value = especialidad;
        option.textContent = especialidad;
        selectorEspecialidad.appendChild(option);
    });
}

// Función principal que actualiza los médicos al cambiar la especialidad
function actualizarMedicos() {
    const especialidadSeleccionada = document.getElementById('especialidad').value;
    const selectorMedico = document.getElementById('medico');

    // Limpiamos el selector de médicos
    selectorMedico.innerHTML = '';
    
    // Opción para seleccionar "cualquier médico disponible"
    const defaultOption = document.createElement('option');
    defaultOption.textContent = 'Médico Disponible';
    defaultOption.value = ''; 
    selectorMedico.appendChild(defaultOption);

    if (especialidadSeleccionada && medicosPorEspecialidad[especialidadSeleccionada]) {
        const medicosDisponibles = medicosPorEspecialidad[especialidadSeleccionada];
        
        // Agregamos los médicos únicos para esa especialidad
        medicosDisponibles.forEach(medico => {
            const option = document.createElement('option');
            option.value = medico;
            option.textContent = medico + ' (Disponible)';
            selectorMedico.appendChild(option);
        });
    }
}

// Lógica de agendamiento (simulación)
function manejarEnvioFormulario(e) {
    e.preventDefault();
    const especialidad = document.getElementById('especialidad').value;
    const medico = document.getElementById('medico').value || 'Cualquier Médico Disponible';
    const fecha = document.getElementById('appointmentDate').value; // Asumiendo que añades este ID en HTML (ver sección 2)
    const hora = document.getElementById('appointmentTime').value; // Asumiendo que añades este ID en HTML (ver sección 2)
    
    // 1. Obtener información del usuario logueado
    const userInfoString = localStorage.getItem(LOGGED_IN_USER_KEY);
    if (!userInfoString) {
        alert('Debe iniciar sesión para agendar una cita.');
        return;
    }
    const userInfo = JSON.parse(userInfoString);
    const userId = userInfo.id;

    if (!especialidad || !fecha || !hora) {
        alert('Por favor, complete la especialidad, fecha y hora.');
        return;
    }

    // 2. Crear el objeto de la nueva cita
    const nuevaCita = {
        especialidad: especialidad, 
        medico: medico,
        fecha: fecha,
        hora: hora,
        estado: 'Pendiente'
    };

    // 3. Obtener citas existentes del usuario y agregar la nueva
    const citasKey = APPOINTMENTS_STORAGE_KEY + userId;
    const citasString = localStorage.getItem(citasKey);
    const citasUsuario = citasString ? JSON.parse(citasString) : [];
    citasUsuario.push(nuevaCita);
    localStorage.setItem(citasKey, JSON.stringify(citasUsuario));

    alert(`¡Cita agendada con éxito para ${especialidad} el ${fecha} a las ${hora}!`);

    // 4. Recargar la tabla de citas en el dashboard inmediatamente
    cargarCitasPendientes(userId); 

    // Cierra el modal después de agendar
    var modalElement = document.getElementById('agendaModal');
    var modal = bootstrap.Modal.getInstance(modalElement);
    modal.hide(); 
}

// Función para cargar dinámicamente las citas pendientes
function cargarCitasPendientes(userId) {
    const citasKey = APPOINTMENTS_STORAGE_KEY + userId;
    const citasString = localStorage.getItem(citasKey);
    const citasUsuario = citasString ? JSON.parse(citasString) : [];

    const tbody = document.getElementById('citasPendientesBody');
    const citasContainer = document.getElementById('citasPendientesContainer');
    const noCitasMessage = document.getElementById('noCitasMessage');

    tbody.innerHTML = ''; // Limpiar la tabla

    if (citasUsuario.length === 0) {
        // Muestra el mensaje de que no hay citas
        citasContainer.style.display = 'none';
        noCitasMessage.style.display = 'block';
    } else {
        // Oculta el mensaje y muestra la tabla
        citasContainer.style.display = 'block';
        noCitasMessage.style.display = 'none';
        
        citasUsuario.forEach((cita, index) => {
            const row = tbody.insertRow();
            row.innerHTML = `
                <td>${cita.especialidad}</td>
                <td>${cita.medico}</td>
                <td>${cita.fecha} - ${cita.hora}</td>
                <td>
                    <button class="btn btn-sm btn-danger" data-cita-index="${index}">Cancelar</button>
                </td>
            `;
        });
        //agregar lógica para el botón de cancelar
    }
}

// Inicializamos los selectores y listeners al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    // 1. Cargar datos del usuario logueado
    const userInfo = cargarDatosUsuario();

    // 2. Cargar y mostrar las citas pendientes para el usuario
    if (userInfo) {
        cargarCitasPendientes(userInfo.id);
    }
    
    // 1. Inicializar las listas desplegables
    inicializarEspecialidades();
    actualizarMedicos(); // Inicializa el selector de médicos

    
    // 2. Listener para cambiar la lista de médicos al cambiar la especialidad
    document.getElementById('especialidad').addEventListener('change', actualizarMedicos);
    
    // 3. Listener para manejar el envío del formulario de cita
    document.getElementById('appointmentForm').addEventListener('submit', manejarEnvioFormulario);
});