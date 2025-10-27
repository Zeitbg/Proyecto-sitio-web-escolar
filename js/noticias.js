document.addEventListener('DOMContentLoaded', function() {
    const newsCards = document.querySelectorAll('.tarjeta-noticia');
    const categoryButtons = document.querySelectorAll('.filtro-btn');
    const archiveButtons = document.querySelectorAll('.archivo-btn');

    // Estado actual de los filtros
    let currentCategory = 'todos';
    let currentArchive = 'todos';

    // Función principal que aplica los filtros
    function applyFilters() {
        newsCards.forEach(card => {
            const cardCategory = card.getAttribute('data-categoria-slug');
            const cardArchive = card.getAttribute('data-fecha-archivo');

            // Comprobar si coincide con la categoría seleccionada
            const categoryMatch = (currentCategory === 'todos' || cardCategory === currentCategory);

            // Comprobar si coincide con el archivo seleccionado
            const archiveMatch = (currentArchive === 'todos' || cardArchive === currentArchive);

            // Mostrar la tarjeta solo si coincide con AMBOS filtros
            if (categoryMatch && archiveMatch) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    // Event Listeners para Categoría
    categoryButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // 1. Obtener la nueva categoría
            currentCategory = this.getAttribute('data-categoria');

            // 2. Actualizar botón activo de Categoría
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // 3. Aplicar filtros
            applyFilters();
        });
    });

    // Event Listeners para Archivo
    archiveButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // 1. Obtener el nuevo archivo
            currentArchive = this.getAttribute('data-archivo');

            // 2. Actualizar botón activo de Archivo
            archiveButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // 3. Aplicar filtros
            applyFilters();
        });
    });

    const modal = document.getElementById('news-modal');
    const closeBtn = document.querySelector('.close-btn');
    const modalBody = document.getElementById('modal-body');
    const readMoreLinks = document.querySelectorAll('.leer-mas');

    // Función para poblar y mostrar el modal
    function openModal(card) {
        // Obtener datos de la tarjeta
        const title = card.querySelector('h3').textContent;
        const date = card.querySelector('.fecha').textContent;
        const intro = card.querySelector('p:not(.fecha)').textContent;
        
        const fullContent = `
            <h2>${title}</h2>
            <p class="modal-fecha">${date}</p>
            <div class="modal-text-content">
                <p>${intro}</p>
                <p>Aquí va el texto completo de la noticia **"${title}"**. En este ejemplo, simulamos que hay mucha más información disponible para justificar la ventana modal. La escuela está orgullosa de los resultados y sigue impulsando estos eventos para fomentar el desarrollo integral de los estudiantes.</p>
                <p>Recuerda que esta sección debe ser reemplazada por código que cargue el contenido real de la noticia si tienes un backend o archivos separados.</p>
            </div>
        `;
        
        modalBody.innerHTML = fullContent;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden'; // Evita el scroll del fondo
    }

    // Función para cerrar el modal
    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Restaura el scroll del fondo
    }

    // Manejar clic en "Leer completo"
    readMoreLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); // Detiene la navegación a la otra página
            
            // Encuentra la tarjeta padre
            const newsCard = this.closest('.tarjeta-noticia');
            openModal(newsCard);
        });
    });

    // Manejar clic en el botón de cierre (x)
    closeBtn.addEventListener('click', closeModal);

    // Manejar clic fuera del modal
    window.addEventListener('click', function(event) {
        if (event.target == modal) {
            closeModal();
        }
    });

    // Manejar tecla ESC para cerrar
    document.addEventListener('keydown', function(event) {
        if (event.key === "Escape") {
            closeModal();
        }
    });
});