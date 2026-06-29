// --- Element Selectors ---
const navbar = document.getElementById('navbar');
const mobileMenuBtn = document.getElementById('mobile-menu');
const navLinks = document.getElementById('nav-links');
const toggleIcon = mobileMenuBtn.querySelector('i');
const sections = document.querySelectorAll('section, div[id]');
const navItems = document.querySelectorAll('.nav-item');

// --- Global Scroll Listeners ---
window.addEventListener('scroll', () => {
    // Navbar visual compression behavior
    if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Dynamic Navigation Highlighting
    let currentActiveId = "home"; 
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 200) {
            currentActiveId = section.getAttribute('id');
        }
    });

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href') === `#${currentActiveId}`) {
            item.classList.add('active');
        }
    });
});

// --- Responsive Menu Controls ---
mobileMenuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    if (navLinks.classList.contains('active')) {
        toggleIcon.className = 'fa-solid fa-xmark';
    } else {
        toggleIcon.className = 'fa-solid fa-bars';
    }
});

// Auto-collapse mobile nav after selection
navItems.forEach(item => {
    item.addEventListener('click', () => {
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            toggleIcon.className = 'fa-solid fa-bars';
        }
    });
});