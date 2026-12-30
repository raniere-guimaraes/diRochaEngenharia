const botaoAbrirGaleria = document.querySelector(".galeria-abrir");
const dialogoGaleria = document.getElementById("galeria-dialog");
const imagemGaleria = document.getElementById("galeria-imagem");
const legendaGaleria = document.getElementById("galeria-legenda");
const fotosEmpreendimento = Array.from({ length: 10 }, function (_, indice) {
  const numeroFoto = String(indice + 1).padStart(2, "0");

  return {
    src: "../../assets/imagens/rocha-village/foto_" + numeroFoto + ".jpeg",
    alt: "Foto " + numeroFoto + " do empreendimento residencial"
  };
});

let indiceFotoAtual = 0;

function exibirFoto(indice) {
  indiceFotoAtual = (indice + fotosEmpreendimento.length) % fotosEmpreendimento.length;

  const foto = fotosEmpreendimento[indiceFotoAtual];
  imagemGaleria.src = foto.src;
  imagemGaleria.alt = foto.alt;
  legendaGaleria.textContent =
    "Foto " + (indiceFotoAtual + 1) + " de " + fotosEmpreendimento.length;
}

botaoAbrirGaleria.addEventListener("click", function () {
  exibirFoto(indiceFotoAtual);
  dialogoGaleria.showModal();
});

dialogoGaleria
  .querySelector("[data-foto-anterior]")
  .addEventListener("click", function () {
    exibirFoto(indiceFotoAtual - 1);
  });

dialogoGaleria
  .querySelector("[data-proxima-foto]")
  .addEventListener("click", function () {
    exibirFoto(indiceFotoAtual + 1);
  });

dialogoGaleria
  .querySelector("[data-fechar-galeria]")
  .addEventListener("click", function () {
    dialogoGaleria.close();
  });

dialogoGaleria.addEventListener("click", function (event) {
  if (event.target === dialogoGaleria) {
    dialogoGaleria.close();
  }
});
