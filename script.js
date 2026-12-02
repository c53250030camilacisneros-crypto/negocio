// CARRUSEL AUTOMÁTICO DE AMOR FLORAL
document.addEventListener("DOMContentLoaded", () => {
    const slides = document.querySelectorAll(".carousel-slide");
    const dots = document.querySelectorAll(".dot");
    const previousButton = document.querySelector(".carousel-button.prev");
    const nextButton = document.querySelector(".carousel-button.next");
    const carousel = document.querySelector(".carousel");

    if (!slides.length) return;

    let currentIndex = 0;
    let autoplay;

    function showSlide(index) {
        slides[currentIndex].classList.remove("active");
        if (dots[currentIndex]) dots[currentIndex].classList.remove("active");

        currentIndex = (index + slides.length) % slides.length;

        slides[currentIndex].classList.add("active");
        if (dots[currentIndex]) dots[currentIndex].classList.add("active");
    }

    function nextSlide() {
        showSlide(currentIndex + 1);
    }

    function previousSlide() {
        showSlide(currentIndex - 1);
    }

    function startAutoplay() {
        stopAutoplay();
        autoplay = setInterval(nextSlide, 4000); // Cambia cada 4 segundos
    }

    function stopAutoplay() {
        if (autoplay) clearInterval(autoplay);
    }

    if (nextButton) {
        nextButton.addEventListener("click", () => {
            nextSlide();
            startAutoplay();
        });
    }

    if (previousButton) {
        previousButton.addEventListener("click", () => {
            previousSlide();
            startAutoplay();
        });
    }

    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            showSlide(index);
            startAutoplay();
        });
    });

    // Pausa el cambio automático mientras el cursor está sobre el carrusel.
    if (carousel) {
        carousel.addEventListener("mouseenter", stopAutoplay);
        carousel.addEventListener("mouseleave", startAutoplay);
    }

    startAutoplay();
});
