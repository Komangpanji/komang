// 1. Efek Mengetik (Typing Effect) untuk Nama
const textElement = document.getElementById("typing-text");
const text = "KOMANG PANJI"; // Teks yang ingin diketik
let index = 0;

function typeEffect() {
    if (index < text.length) {
        textElement.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeEffect, 200); // Kecepatan mengetik (milidetik)
    }
}

// Jalankan fungsi mengetik saat halaman dimuat
window.onload = () => {
    textElement.innerHTML = ""; // Kosongkan teks awal
    typeEffect();
};

// 2. Animasi Reveal on Scroll (Muncul saat di-scroll)
window.addEventListener("scroll", reveal);

function reveal() {
    const reveals = document.querySelectorAll(".reveal");

    for (let i = 0; i < reveals.length; i++) {
        let windowHeight = window.innerHeight;
        let revealTop = reveals[i].getBoundingClientRect().top;
        let revealPoint = 150; // Jarak sebelum elemen muncul

        if (revealTop < windowHeight - revealPoint) {
            reveals[i].classList.add("active");
        } else {
            reveals[i].classList.remove("active");
        }
    }
}

// 3. Smooth Scrolling untuk Navigasi
document.querySelectorAll('nav a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        document.querySelector(targetId).scrollIntoView({
            behavior: 'smooth'
        });
    });
});