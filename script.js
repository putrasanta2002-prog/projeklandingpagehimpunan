// Function untuk toggle menu mobile (hamburger)
const mobileMenu = document.querySelector('#mobile-menu');
const navMenu = document.querySelector('#nav-menu');

mobileMenu.addEventListener('click', () => {
    mobileMenu.classList.toggle('is-active'); // Animasi hamburger
    navMenu.classList.toggle('active'); // Tampilkan/sembunyikan menu
});

// Menutup menu mobile setelah link diklik
const navLinks = document.querySelectorAll('nav a');
navLinks.forEach(n => n.addEventListener('click', () => {
    mobileMenu.classList.remove('is-active');
    navMenu.classList.remove('active');
}));

// Function untuk validasi form kontak sederhana (opsional, hanya sebagai placeholder)
const contactForm = document.querySelector('.contact-form');
if(contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Pesan Anda berhasil dikirim (simulasi). Terima kasih!');
        contactForm.reset();
    });
}