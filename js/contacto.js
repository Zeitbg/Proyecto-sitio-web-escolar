document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contacto-form');
    const formMessage = document.getElementById('form-message');
    const nombreInput = document.getElementById('nombre');
    const correoInput = document.getElementById('correo');
    const mensajeTextarea = document.getElementById('mensaje');

    // Función para mostrar mensajes de error
    function displayError(inputElement, message) {
        const errorSpan = document.getElementById(`error-${inputElement.id}`);
        const formGroup = inputElement.closest('.form-group');
        
        formGroup.classList.add('error');
        errorSpan.textContent = message;
    }

    // Función para limpiar errores
    function clearError(inputElement) {
        const errorSpan = document.getElementById(`error-${inputElement.id}`);
        const formGroup = inputElement.closest('.form-group');
        
        formGroup.classList.remove('error');
        errorSpan.textContent = '';
    }

    // Función para validar el correo electrónico (regex simple)
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Función principal de validación
    function validateForm() {
        let isValid = true;
        
        // Limpiar mensajes anteriores
        clearError(nombreInput);
        clearError(correoInput);
        clearError(mensajeTextarea);
        formMessage.classList.add('hidden');

        // Validación de Nombre
        if (nombreInput.value.trim() === '') {
            displayError(nombreInput, 'El nombre es obligatorio.');
            isValid = false;
        }

        // Validación de Correo
        if (correoInput.value.trim() === '') {
            displayError(correoInput, 'El correo electrónico es obligatorio.');
            isValid = false;
        } else if (!isValidEmail(correoInput.value.trim())) {
            displayError(correoInput, 'Por favor, introduce un correo electrónico válido.');
            isValid = false;
        }

        // Validación de Mensaje
        if (mensajeTextarea.value.trim() === '' || mensajeTextarea.value.trim().length < 10) {
            displayError(mensajeTextarea, 'El mensaje es obligatorio y debe tener al menos 10 caracteres.');
            isValid = false;
        }
        
        return isValid;
    }

    // Listener para el envío del formulario
    form.addEventListener('submit', function(e) {
        e.preventDefault(); // Evita el envío real

        if (validateForm()) {
            // SIMULACIÓN DE ENVÍO EXITOSO
            
            // 1. Mostrar mensaje de envío
            formMessage.textContent = '¡Mensaje enviado con éxito! Pronto nos pondremos en contacto contigo.';
            formMessage.className = 'success';
            formMessage.classList.remove('hidden');

            // 2. Deshabilitar formulario y botón (simulación de proceso)
            const submitButton = form.querySelector('.submit-btn');
            submitButton.disabled = true;
            submitButton.textContent = 'Enviando...';

            // 3. Simular el tiempo de respuesta del servidor (2 segundos)
            setTimeout(() => {
                // 4. Resetear el formulario y el botón
                form.reset();
                submitButton.disabled = false;
                submitButton.textContent = 'Enviar Mensaje';

                // Opcional: Ocultar el mensaje después de 5 segundos
                setTimeout(() => {
                    formMessage.classList.add('hidden');
                }, 5000);

            }, 2000);

        } else {
            // Mostrar mensaje de error general si la validación falla
            formMessage.textContent = 'Por favor, corrige los errores en el formulario.';
            formMessage.className = 'error-submit';
            formMessage.classList.remove('hidden');
        }
    });

    // Agregar listeners para validación en tiempo real (al salir del campo)
    nombreInput.addEventListener('blur', () => validateForm());
    correoInput.addEventListener('blur', () => validateForm());
    mensajeTextarea.addEventListener('blur', () => validateForm());

});