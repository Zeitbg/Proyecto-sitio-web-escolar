// Mobile Navigation
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

hamburger.addEventListener('click', () => {
    nav.classList.toggle('active');
});

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('nav a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        // Solo cerrar si el menú móvil está activo
        if (nav.classList.contains('active')) {
            nav.classList.remove('active');
        }
    });
});

// Smooth scroll for anchor links (útil si añades IDs a las secciones)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Add active class to current page in navigation
// Esto asegura que "Inicio" esté resaltado cuando se visita index.html
document.addEventListener('DOMContentLoaded', () => {
    const currentLocation = location.pathname.split('/').pop() || 'index.html';
    const menuItems = document.querySelectorAll('nav a');
    
    menuItems.forEach(item => {
        if (item.getAttribute('href') === currentLocation) {
            // Eliminar la clase 'active' de cualquier otro
            menuItems.forEach(i => i.classList.remove('active'));
            // Aplicar 'active' al elemento actual
            item.classList.add('active');
        }
    });
});