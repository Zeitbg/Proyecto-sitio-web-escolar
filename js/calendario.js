// Calendar functionality
document.addEventListener('DOMContentLoaded', function() {
    const events = [
        { date: '2024-03-25', title: 'Reunión de Padres', type: 'cultural' },
        { date: '2024-03-30', title: 'Feria del Libro', type: 'cultural' },
        { date: '2024-04-05', title: 'Inicio Vacaciones', type: 'vacaciones' },
        { date: '2024-04-15', title: 'Fin Vacaciones', type: 'vacaciones' },
        { date: '2024-03-28', title: 'Examen Matemáticas', type: 'examenes' },
        { date: '2024-03-29', title: 'Examen Ciencias', type: 'examenes' },
        { date: '2024-04-20', title: 'Torneo de Fútbol', type: 'deportivo' },
        { date: '2024-04-22', title: 'Competencia Natación', type: 'deportivo' }
    ];

    let currentDate = new Date();
    let currentMonth = currentDate.getMonth();
    let currentYear = currentDate.getFullYear();
    let currentFilter = 'todos';
    let currentView = 'mensual';

    const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 
                       'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

    // Initialize calendar
    generateCalendar(currentMonth, currentYear);
    setupEventListeners();

    function setupEventListeners() {
        // View toggle buttons
        document.querySelectorAll('.btn-vista').forEach(btn => {
            btn.addEventListener('click', function() {
                document.querySelectorAll('.btn-vista').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                currentView = this.getAttribute('data-vista');
                toggleView();
            });
        });

        // Filter buttons
        document.querySelectorAll('.btn-filtro').forEach(btn => {
            btn.addEventListener('click', function() {
                document.querySelectorAll('.btn-filtro').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                currentFilter = this.getAttribute('data-tipo');
                applyFilter();
            });
        });

        // Navigation buttons
        document.getElementById('btn-anterior').addEventListener('click', () => navigateMonth(-1));
        document.getElementById('btn-siguiente').addEventListener('click', () => navigateMonth(1));
    }

    function generateCalendar(month, year) {
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const daysInPrevMonth = new Date(year, month, 0).getDate();

        const calendarGrid = document.querySelector('.calendario-grid');
        const monthYearElement = document.getElementById('mes-actual');

        // Clear existing days
        const existingDays = calendarGrid.querySelectorAll('.dia-calendario');
        existingDays.forEach(day => day.remove());

        monthYearElement.textContent = `${monthNames[month]} ${year}`;

        // Previous month days
        for (let i = firstDay - 1; i >= 0; i--) {
            const dayDiv = createDayElement(daysInPrevMonth - i, true, month - 1, year);
            calendarGrid.appendChild(dayDiv);
        }

        // Current month days
        for (let day = 1; day <= daysInMonth; day++) {
            const dayDiv = createDayElement(day, false, month, year);
            calendarGrid.appendChild(dayDiv);
        }

        // Next month days
        const totalCells = calendarGrid.children.length - 7; // Subtract header cells
        const remainingCells = 35 - totalCells;
        for (let day = 1; day <= remainingCells; day++) {
            const dayDiv = createDayElement(day, true, month + 1, year);
            calendarGrid.appendChild(dayDiv);
        }
    }

    function createDayElement(day, isOtherMonth, month, year) {
        const dayDiv = document.createElement('div');
        dayDiv.className = 'dia-calendario';
        if (isOtherMonth) dayDiv.classList.add('otro-mes');

        const dayNumber = document.createElement('div');
        dayNumber.className = 'dia-numero';
        dayNumber.textContent = day;
        dayDiv.appendChild(dayNumber);

        // Add events for this day
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const dayEvents = events.filter(event => event.date === dateStr);

        dayEvents.forEach(event => {
            if (currentFilter === 'todos' || currentFilter === event.type) {
                const eventDiv = document.createElement('div');
                eventDiv.className = `evento-dia evento-${event.type}`;
                eventDiv.textContent = event.title;
                dayDiv.appendChild(eventDiv);
            }
        });

        return dayDiv;
    }

    function navigateMonth(direction) {
        currentMonth += direction;
        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        } else if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }
        generateCalendar(currentMonth, currentYear);
    }

    function toggleView() {
        const vistaMensual = document.getElementById('vista-mensual');
        const vistaLista = document.getElementById('vista-lista');

        if (currentView === 'mensual') {
            vistaMensual.style.display = 'block';
            vistaLista.style.display = 'none';
        } else {
            vistaMensual.style.display = 'none';
            vistaLista.style.display = 'block';
            generateListView();
        }
    }

    function generateListView() {
        const listaEventos = document.querySelector('.lista-eventos');
        listaEventos.innerHTML = '';

        const filteredEvents = currentFilter === 'todos' 
            ? events 
            : events.filter(event => event.type === currentFilter);

        filteredEvents.forEach(event => {
            const eventDate = new Date(event.date);
            const eventDiv = document.createElement('div');
            eventDiv.className = `evento-lista ${event.type}`;
            
            eventDiv.innerHTML = `
                <div class="fecha-evento-lista">
                    <span class="dia-lista">${eventDate.getDate()}</span>
                    <span class="mes-lista">${monthNames[eventDate.getMonth()]}</span>
                </div>
                <div class="info-evento-lista">
                    <h4>${event.title}</h4>
                    <p>${eventDate.toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                    <span class="tipo-evento tipo-${event.type}">${getTypeLabel(event.type)}</span>
                </div>
            `;
            
            listaEventos.appendChild(eventDiv);
        });
    }

    function getTypeLabel(type) {
        const labels = {
            'vacaciones': 'Vacaciones',
            'examenes': 'Exámenes',
            'deportivo': 'Deportivo',
            'cultural': 'Cultural'
        };
        return labels[type] || type;
    }

    function applyFilter() {
        if (currentView === 'mensual') {
            generateCalendar(currentMonth, currentYear);
        } else {
            generateListView();
        }
    }
});