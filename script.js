
const carousel = document.getElementById("carousel");

const cards = Array.from(
    document.querySelectorAll("#carousel .card")
);

const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const closeModal = document.getElementById("closeModal");
const modalImage = document.getElementById("modalImage");
const modalContent = document.querySelector(".modal-content");

let currentIndex = 0;
let autoplay;

// POSICIONAMENTO DOS CARDS

function updateCarousel() {

    const total = cards.length;

    cards.forEach((card, index) => {

        // Calcula a posição relativa do card
        let position = index - currentIndex;

        // Corrige o posicionamento circular
        if (position > total / 2) {
            position -= total;
        }

        if (position < -total / 2) {
            position += total;
        }

        const distance = Math.abs(position);

        // Esconde os cards além de 3 posições
        const narrow = window.innerWidth < 768;
        card.tabIndex = distance === 0 ? 0 : -1;
        card.setAttribute("aria-hidden", String(distance !== 0));
        if (distance > (narrow ? 0 : 3)) {
            card.style.opacity = "0";
            card.style.pointerEvents = "none";
            card.style.zIndex = "0";
            card.style.transform =
                "translateX(0) scale(0.5)";
            return;
        }

        const spacing = Math.min(170, carousel.parentElement.clientWidth / 7);

        // Posicionamento horizontal
        const translateX = position * spacing;

        // Reduz os cards laterais
        const scale = 1 - distance * 0.12;

        // Profundidade 3D
        const translateZ = -distance * 100;

        // Opacidade dos cards
        const opacity = 1 - distance * 0.18;

        card.style.transform = `
            translateX(${translateX}px)
            translateZ(${translateZ}px)
            scale(${scale})
        `;

        card.style.opacity = opacity;

        card.style.zIndex = 10 - distance;

        card.style.pointerEvents = "auto";

    });

}

// AVANÇAR

function nextSlide() {

    currentIndex++;

    if (currentIndex >= cards.length) {
        currentIndex = 0;
    }

    updateCarousel();

}

// VOLTAR

function prevSlide() {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = cards.length - 1;
    }

    updateCarousel();

}

// EVENTOS DAS SETAS

nextBtn.addEventListener("click", () => {
    nextSlide();
    restartAutoplay();
});

prevBtn.addEventListener("click", () => {
    prevSlide();
    restartAutoplay();
});


// AUTOPLAY

function startAutoplay() {

    // Impede criar vários temporizadores
    if (autoplay !== undefined || modal.classList.contains("active") || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    autoplay = setInterval(() => {
        nextSlide();
    }, 3500);

}

function stopAutoplay() {

    clearInterval(autoplay);

    autoplay = undefined;

}

function restartAutoplay() {

    stopAutoplay();

    startAutoplay();

}

// PAUSAR AO PASSAR O MOUSE

carousel.addEventListener("mouseenter", () => {
    stopAutoplay();
});

carousel.addEventListener("mouseleave", () => {
    startAutoplay();
});


// PAUSAR AO PASSAR O MOUSE

carousel.addEventListener("mouseenter", stopAutoplay);

carousel.addEventListener("mouseleave", startAutoplay);

// MODAL

carousel.addEventListener("click", function(event) {

    const card = event.target.closest(".card");

    if (!card || card.style.opacity === "0") {
        return;
    }

   const imagem = card.querySelector("img");

if (imagem && modalContent) {
    modalContent.style.backgroundImage =
        `linear-gradient(rgba(255,255,255,0.78), rgba(255,255,255,0.78)), url("${imagem.src}")`;
}

modalTitle.textContent = card.dataset.title;

modalDescription.textContent =
    card.dataset.description;

    modal.classList.add("active");

    stopAutoplay();

});

// FECHAR MODAL

closeModal.addEventListener("click", () => {

    modal.classList.remove("active");

    startAutoplay();

});

modal.addEventListener("click", (event) => {

    if (event.target === modal) {

        modal.classList.remove("active");

        startAutoplay();

    }

});

// TECLA ESC

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        modal.classList.remove("active");

        startAutoplay();

    }

});

// INICIALIZAÇÃO

updateCarousel();

startAutoplay();



window.addEventListener("resize", updateCarousel);
carousel.addEventListener("keydown", event => { if (event.key === "Enter" || event.key === " ") { if (event.target.matches(".card")) { event.preventDefault(); event.target.click(); } } });
carousel.addEventListener("focusin", stopAutoplay);
carousel.addEventListener("focusout", startAutoplay);
