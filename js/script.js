// Simple nav toggler for mobile
document.addEventListener('DOMContentLoaded', () => {
    const burger = document.getElementById('burger');
    const nav = document.getElementById('nav');

    burger.addEventListener('click', () => {
        nav.classList.toggle('open');
        burger.classList.toggle('open');
    });

    // Scroll‑spy – highlights the active section in the nav
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('#nav a');

    window.addEventListener('scroll', () => {
        const scrollPos = window.scrollY + 120; // offset for sticky header
        sections.forEach(sec => {
            if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sec.id}`) link.classList.add('active');
                });
            }
        });
    });
});
