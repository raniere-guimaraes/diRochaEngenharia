(function () {
  const chavePrefixo = "status-unidade-";
  const statusInicial = {
    "101": "disponivel",
    "102": "reservado",
    "103": "disponivel",
    "104": "disponivel",
    "105": "vendido",
    "106": "disponivel",
    "201": "vendido",
    "202": "disponivel",
    "203": "disponivel",
    "204": "disponivel",
    "205": "disponivel",
    "206": "reservado"
  };
  const rotulosStatus = {
    disponivel: "Disponível",
    reservado: "Reservado",
    vendido: "Vendido"
  };

  function obterStatus(unidade) {
    if (!Object.prototype.hasOwnProperty.call(statusInicial, unidade)) {
      throw new Error("Unidade inválida: " + unidade);
    }

    const statusSalvo = localStorage.getItem(chavePrefixo + unidade);

    if (statusSalvo === null) {
      return statusInicial[unidade];
    }

    if (!Object.prototype.hasOwnProperty.call(rotulosStatus, statusSalvo)) {
      throw new Error("Situação inválida salva para a unidade A" + unidade);
    }

    return statusSalvo;
  }

  function aplicarStatusNasUnidades() {
    document.querySelectorAll(".apartamento").forEach(function (apartamento) {
      const unidade = apartamento.dataset.unidade;
      const status = obterStatus(unidade);
      const rotulo = apartamento.querySelector("small");

      if (!rotulo) {
        throw new Error("Rótulo de situação ausente para a unidade A" + unidade);
      }

      apartamento.classList.remove("disponivel", "reservado", "vendido");
      apartamento.classList.add(status);
      rotulo.textContent = rotulosStatus[status];
    });
  }

  aplicarStatusNasUnidades();

  const formulario = document.getElementById("formulario-status");

  if (formulario) {
    const campoUnidade = document.getElementById("unidade");
    const campoStatus = document.getElementById("status");
    const mensagem = document.getElementById("mensagem");

    function atualizarStatusSelecionado() {
      campoStatus.value = obterStatus(campoUnidade.value);
    }

    campoUnidade.addEventListener("change", atualizarStatusSelecionado);
    atualizarStatusSelecionado();

    formulario.addEventListener("submit", function (event) {
      event.preventDefault();

      const unidade = campoUnidade.value;
      const status = campoStatus.value;

      if (
        !Object.prototype.hasOwnProperty.call(statusInicial, unidade) ||
        !Object.prototype.hasOwnProperty.call(rotulosStatus, status)
      ) {
        mensagem.textContent = "Selecione uma unidade e uma situação válidas.";
        return;
      }

      localStorage.setItem(chavePrefixo + unidade, status);
      aplicarStatusNasUnidades();
      mensagem.textContent = "Alteração realizada com sucesso!";
    });
  }

  window.addEventListener("storage", function (event) {
    if (event.key === null || event.key.startsWith(chavePrefixo)) {
      aplicarStatusNasUnidades();
    }
  });
})();
