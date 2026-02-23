/**
 * Logika JavaScript untuk Portofolio Rifky
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Inisialisasi Ikon Lucide
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 2. Logika Form Submission (Contoh sederhana)
    const contactForm = document.querySelector('form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Di sini Anda bisa menambahkan logika pengiriman email
            // atau menampilkan pesan sukses kustom (jangan gunakan alert)
            console.log("Pesan berhasil dikirim!");
        });
    }

    // 3. Efek Sticky Header saat Scroll
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('shadow-2xl');
        } else {
            nav.classList.remove('shadow-2xl');
        }
    });
});