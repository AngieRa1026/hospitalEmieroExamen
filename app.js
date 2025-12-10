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
    const medico = document.getElementById('medico').value || 'Médico Disponible';
    
    if (!especialidad) {
        alert('Por favor, seleccione una especialidad.');
        return;
    }

    alert(`Cita solicitada. Especialidad: ${especialidad}, Médico: ${medico}. Pendiente de confirmación.`);
    
    // Aquí iría la lógica de envío de datos real al servidor (Backend)

    // Cierra el modal después de agendar
    var modalElement = document.getElementById('agendaModal');
    var modal = bootstrap.Modal.getInstance(modalElement);
    modal.hide(); 
}

// Inicializamos los selectores y listeners al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    // 1. Inicializar las listas desplegables
    inicializarEspecialidades();
    actualizarMedicos(); // Inicializa el selector de médicos
    
    // 2. Listener para cambiar la lista de médicos al cambiar la especialidad
    document.getElementById('especialidad').addEventListener('change', actualizarMedicos);
    
    // 3. Listener para manejar el envío del formulario de cita
    document.getElementById('appointmentForm').addEventListener('submit', manejarEnvioFormulario);
});