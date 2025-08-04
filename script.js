const hamburger = document.getElementById("hamburger");
const nav = document.getElementById("nav");

hamburger.addEventListener("click", () => {
  nav.style.display = nav.style.display === "flex" ? "none" : "flex";
});

let currentSlide = 0;
const slides = document.querySelectorAll(".slide");

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.style.opacity = i === index ? "1" : "0";
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

setInterval(nextSlide, 3000);
showSlide(currentSlide);

const titulosMaquina = document.querySelectorAll(".maquina");

titulosMaquina.forEach((titulo) => {
  const textoOriginal = titulo.textContent;
  let yaEscribio = false;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !yaEscribio) {
          yaEscribio = true;
          reproducirMaquina(titulo, textoOriginal);
        } else if (!entry.isIntersecting) {
          yaEscribio = false;
        }
      });
    },
    {
      threshold: 0.5,
    }
  );

  observer.observe(titulo);
});

function reproducirMaquina(elemento, texto) {
  elemento.textContent = "";
  let i = 0;

  function escribir() {
    if (i < texto.length) {
      elemento.textContent += texto.charAt(i);
      i++;
      setTimeout(escribir, 100);
    }
  }

  escribir();
}
