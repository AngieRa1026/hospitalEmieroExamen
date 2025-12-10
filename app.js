
// ... (Tus datos de medicosPorEspecialidad y funciones existentes) ...

const LOGGED_IN_USER_KEY = 'eqc_logged_in_user'; // Clave debe coincidir con auth.js
const APPOINTMENTS_STORAGE_KEY = 'eqc_appointments_'; // La clave será 'eqc_appointments_ID_USUARIO'
const REGISTERED_USERS_KEY = 'eqc_registered_users';

// Función para cargar los datos del usuario y mostrarlos en el Dashboard
function cargarDatosUsuario() {
    const userInfoString = localStorage.getItem(LOGGED_IN_USER_KEY);
    
    if (!userInfoString) {
        window.location.href = 'login.html';
        return null;
    }

    let userInfo = JSON.parse(userInfoString);
    let shouldUpdateUsers = false;

    
    if (!userInfo.historialClinico) {
        userInfo.historialClinico = { citasPasadas: [] };
        shouldUpdateUsers = true;
    }
    if (shouldUpdateUsers) {
        // A. Actualizar al usuario logueado
        localStorage.setItem(LOGGED_IN_USER_KEY, JSON.stringify(userInfo));

        // B. Actualizar la lista general de usuarios (para persistencia)
        const registeredUsersString = localStorage.getItem(REGISTERED_USERS_KEY);
        if (registeredUsersString) {
            let registeredUsers = JSON.parse(registeredUsersString);
            
            // Buscar y reemplazar el usuario en la lista general
            const userIndex = registeredUsers.findIndex(u => u.id === userInfo.id);
            if (userIndex !== -1) {
                registeredUsers[userIndex] = userInfo;
                localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(registeredUsers));
            }
        }
    }

    document.getElementById('userNameDisplay').textContent = userInfo.name;
    document.getElementById('userIdDisplay').textContent = userInfo.id;
    document.getElementById('userEmailDisplay').textContent = userInfo.email;
    document.getElementById('userPhoneDisplay').textContent = userInfo.phone; 
    
    
    // Esto asegura que el modal muestre la información más reciente al abrirse
    const modalNameInput = document.getElementById('updateName');
    const modalIdInput = document.getElementById('updateId');
    const modalEmailInput = document.getElementById('updateEmail');
    const modalPhoneInput = document.getElementById('updatePhone');
    
    if (modalNameInput) modalNameInput.value = userInfo.name;
    if (modalIdInput) modalIdInput.value = userInfo.id;
    // Esto es clave: si el usuario hace clic, ve los datos actuales:
    if (modalEmailInput) modalEmailInput.value = userInfo.email; 
    if (modalPhoneInput) modalPhoneInput.value = userInfo.phone; 

    return userInfo;
}

// Función para manejar la actualización de datos
function handleUpdateDatos(e) {
    e.preventDefault(); 

    // 1. Capturar los nuevos valores del formulario del modal
    const newPhone = document.getElementById('updatePhone').value.trim();
    const newEmail = document.getElementById('updateEmail').value.trim();
    const userId = document.getElementById('updateId').value; 

    if (!newPhone || !newEmail) {
        alert("El teléfono y el email no pueden estar vacíos.");
        return;
    }

    // 2. Obtener el usuario logueado actual
    const userInfoString = localStorage.getItem(LOGGED_IN_USER_KEY);
    if (!userInfoString) return; 

    let userInfo = JSON.parse(userInfoString);
    
    // 3. Aplicar los cambios
    userInfo.phone = newPhone;
    userInfo.email = newEmail;
    
    // 4. Guardar los cambios en Local Storage

    // A. Actualizar al usuario logueado (sesión actual)
    localStorage.setItem(LOGGED_IN_USER_KEY, JSON.stringify(userInfo));

    // B. Actualizar la lista general de usuarios (persistencia)
    const registeredUsersString = localStorage.getItem(REGISTERED_USERS_KEY);
    if (registeredUsersString) {
        let registeredUsers = JSON.parse(registeredUsersString);
        
        const userIndex = registeredUsers.findIndex(u => u.id === userId);
        if (userIndex !== -1) {
            registeredUsers[userIndex] = userInfo;
            localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(registeredUsers));
        }
    }
    
    // 5. Cerrar el modal y actualizar la vista del Dashboard
    var modalElement = document.getElementById('editarDatosModal');
    var modal = bootstrap.Modal.getInstance(modalElement) || new bootstrap.Modal(modalElement);
    modal.hide(); 

    alert('¡Datos actualizados con éxito!');
    cargarDatosUsuario(); // Sincroniza la información del dashboard
}

// Función para manejar el cierre de sesión
function handleLogout() {
    localStorage.removeItem(LOGGED_IN_USER_KEY);
    window.location.href = 'login.html';
}

// DENTRO de la función document.addEventListener('DOMContentLoaded', ...) 
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Cargar datos del usuario logueado (NUEVO)
    cargarDatosUsuario();

    // 2. Listener para el botón de Salir (NUEVO)
    // Asume que tienes un botón de "Salir" con la clase .btn-logout
    const logoutButton = document.querySelector('.btn-light'); // Asumiendo que es el botón de "Salir"
    if (logoutButton) {
        logoutButton.addEventListener('click', handleLogout);
    }
    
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
        citasContainer.style.display = 'none';
        noCitasMessage.style.display = 'block';
    } else {
        citasContainer.style.display = 'block';
        noCitasMessage.style.display = 'none';
        
        citasUsuario.forEach((cita, index) => {
            const row = tbody.insertRow();
            row.innerHTML = `
                <td>${cita.especialidad}</td>
                <td>${cita.medico}</td>
                <td>${cita.fecha} - ${cita.hora}</td>
                <td>
                    <button class="btn btn-sm btn-danger btn-cancelar-cita" data-cita-index="${index}">Cancelar</button>
                </td>
            `;
        });
        
        // Adjuntar el listener de clic a todos los botones de "Cancelar"
        document.querySelectorAll('.btn-cancelar-cita').forEach(button => {
            button.addEventListener('click', handleCancelAppointment);
        });
    }
}
// Función para manejar la cancelación de una cita
function handleCancelAppointment(e) {
    // El índice de la cita a cancelar está guardado en el atributo data-cita-index del botón
    const citaIndex = e.target.getAttribute('data-cita-index');

    if (!confirm('¿Está seguro de que desea cancelar esta cita? Esta acción no se puede deshacer.')) {
        return; // Salir si el usuario cancela la confirmación
    }

    // 1. Obtener la información del usuario actual
    const userInfoString = localStorage.getItem(LOGGED_IN_USER_KEY);
    if (!userInfoString) return; 
    const userInfo = JSON.parse(userInfoString);
    const userId = userInfo.id;
    const citasKey = APPOINTMENTS_STORAGE_KEY + userId;

    // 2. Obtener la lista actual de citas del usuario
    const citasString = localStorage.getItem(citasKey);
    let citasUsuario = citasString ? JSON.parse(citasString) : [];

    // 3. Eliminar la cita del array usando su índice
    // El método splice elimina 1 elemento a partir de la posición 'citaIndex'
    if (citaIndex >= 0 && citaIndex < citasUsuario.length) {
        // Guardamos el detalle de la cita cancelada para el mensaje
        const citaCancelada = citasUsuario[citaIndex];
        
        citasUsuario.splice(citaIndex, 1); 

        // 4. Guardar la lista actualizada de citas en LocalStorage
        localStorage.setItem(citasKey, JSON.stringify(citasUsuario));

        // 5. Actualizar la interfaz del usuario (dashboard)
        cargarCitasPendientes(userId);

        alert(`La cita para ${citaCancelada.especialidad} el ${citaCancelada.fecha} ha sido cancelada con éxito.`);
    } else {
        alert('Error al intentar cancelar la cita. Índice no válido.');
    }
}

// Función para cargar los diagnósticos y citas pasadas del usuario
    function cargarHistorialClinico(userInfo) {
    if (!userInfo || !userInfo.historialClinico) return;

    const historial = userInfo.historialClinico;
    // 1. Inyectar Diagnóstico General
    const diagnosticoDiv = document.getElementById('diagnosticoGeneralDisplay');
    
    // 3. **VERIFICACIÓN CRÍTICA**: Comprueba que el elemento HTML exista.
    if (diagnosticoDiv) {
        diagnosticoDiv.innerHTML = `Diagnóstico General: ${historial.diagnosticoGeneral}<br>
                                    Alergias: ${historial.alergias}`;
    } else {
        console.error("Error: Elemento HTML 'diagnosticoGeneralDisplay' no encontrado.");
    }

    // 2. Inyectar Citas Pasadas
    const historialList = document.getElementById('historialCitasList');
    if (historialList) {
        historialList.innerHTML = ''; // Limpiar lista
        
        historial.citasPasadas.forEach((cita, index) => { // Usamos 'cita' como objeto
            const listItem = document.createElement('li');
            listItem.className = 'list-group-item d-flex justify-content-between align-items-center';
            
            
            listItem.innerHTML = `
                ${cita.especialidad} (${cita.fecha}): Revisión con ${cita.medico}.
                <button class="btn btn-sm btn-primary btn-detalle-cita" 
                        data-bs-toggle="modal" 
                        data-bs-target="#detalleCitaModal"
                        data-cita-index="${index}">Ver Detalles</button>
            `;
            
            historialList.appendChild(listItem);
        });
        // Añadir listener para los botones "Ver Detalles"
        document.querySelectorAll('.btn-detalle-cita').forEach(button => {
            button.addEventListener('click', mostrarDetalleCita);
        });
    }
}

// Función para mostrar los detalles de la cita en el modal
function mostrarDetalleCita(e) {
    const citaIndex = e.target.getAttribute('data-cita-index');

    // 1. Obtener los datos del usuario logueado
    const userInfoString = localStorage.getItem(LOGGED_IN_USER_KEY);
    if (!userInfoString) return; 
    const userInfo = JSON.parse(userInfoString);
    
    // 2. Obtener la cita específica
    const cita = userInfo.historialClinico.citasPasadas[citaIndex];

    if (cita) {
        // 3. Llenar el modal con la información de la cita
        document.getElementById('detalleFecha').textContent = cita.fecha;
        document.getElementById('detalleEspecialidad').textContent = cita.especialidad;
        document.getElementById('detalleMedico').textContent = cita.medico;
        document.getElementById('detalleDiagnostico').textContent = cita.diagnostico;
        
        // El modal se abre automáticamente gracias a data-bs-toggle/data-bs-target en el HTML
    }
}   

// Inicializamos los selectores y listeners al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    // 1. Cargar datos del usuario logueado
    const userInfo = cargarDatosUsuario();
    const updateForm = document.getElementById('updateDatosForm');
    if (updateForm) {
        updateForm.addEventListener('submit', handleUpdateDatos);
    }
   
    // 2. Cargar y mostrar las citas pendientes para el usuario
    if (userInfo) {
        cargarCitasPendientes(userInfo.id);
        cargarHistorialClinico(userInfo);
       
    }
    
    // 1. Inicializar las listas desplegables
    inicializarEspecialidades();
    actualizarMedicos(); // Inicializa el selector de médicos

    
    // 2. Listener para cambiar la lista de médicos al cambiar la especialidad
    document.getElementById('especialidad').addEventListener('change', actualizarMedicos);
    
    // 3. Listener para manejar el envío del formulario de cita
    document.getElementById('appointmentForm').addEventListener('submit', manejarEnvioFormulario);
});