const carrossel = document.getElementById("carrossel-plantas");
const slides = Array.from(carrossel.querySelectorAll(".carrossel-slide"));
const statusCarrossel = carrossel.querySelector(".carrossel-status");
const botaoAnterior = carrossel.querySelector("[data-slide-anterior]");
const botaoProximo = carrossel.querySelector("[data-proximo-slide]");
let indiceSlideAtual = 0;

function exibirSlide(indice) {
  indiceSlideAtual = (indice + slides.length) % slides.length;

  slides.forEach(function (slide, i) {
    slide.hidden = i !== indiceSlideAtual;
  });

  statusCarrossel.textContent =
    "Planta " + (indiceSlideAtual + 1) + " de " + slides.length;
}

botaoAnterior.addEventListener("click", function () {
  exibirSlide(indiceSlideAtual - 1);
});

botaoProximo.addEventListener("click", function () {
  exibirSlide(indiceSlideAtual + 1);
});
