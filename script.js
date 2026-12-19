const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');

// Abre e fecha o menu ao clicar no botão ☰
menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('ativo');
});

// Fecha o menu automaticamente ao clicar em algum link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('ativo');
    });
});