document.addEventListener("DOMContentLoaded", function () {
  initCarousels();
});

function initCarousels() {
  const carousels = document.querySelectorAll(".carousel");

  carousels.forEach(function (carousel) {
    const track = carousel.querySelector(".carousel-track");
    const slides = carousel.querySelectorAll(".carousel-slide");
    const dotsContainer = carousel.querySelector(".carousel-dots");
    if (!track || slides.length <= 1) return;

    const intervalMs = parseInt(carousel.dataset.interval, 10) || 4000;
    let current = 0;
    let timer = null;

    // Crear los puntos de navegación
    const dots = [];
    if (dotsContainer) {
      slides.forEach(function (_, index) {
        const dot = document.createElement("button");
        dot.classList.add("carousel-dot");
        dot.setAttribute("aria-label", "Ir a la imagen " + (index + 1));
        if (index === 0) dot.classList.add("active");
        dot.addEventListener("click", function () {
          goTo(index);
          resetTimer();
        });
        dotsContainer.appendChild(dot);
        dots.push(dot);
      });
    }

    function goTo(index) {
      current = index;
      track.style.transform = "translateX(-" + current * 100 + "%)";
      dots.forEach(function (dot, i) {
        dot.classList.toggle("active", i === current);
      });
    }

    function next() {
      goTo((current + 1) % slides.length);
    }

    function startTimer() {
      timer = setInterval(next, intervalMs);
    }

    function resetTimer() {
      clearInterval(timer);
      startTimer();
    }

    startTimer();

    // Pausar al pasar el mouse por encima
    carousel.addEventListener("mouseenter", function () {
      clearInterval(timer);
    });
    carousel.addEventListener("mouseleave", function () {
      startTimer();
    });
  });
}
