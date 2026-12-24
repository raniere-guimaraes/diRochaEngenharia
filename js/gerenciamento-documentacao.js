const etapas = [
    "Cadastro",
    "Análise",
    "Documentação",
    "Aprovação",
    "Contrato",
    "Conclusão"
];

const stepper = document.getElementById("stepper");

if (!stepper) {
    throw new Error("O elemento do acompanhamento do processo não foi encontrado.");
}

const etapaAtual = Number(stepper.getAttribute("data-etapa-atual"));
if (!Number.isInteger(etapaAtual) || etapaAtual < 1 || etapaAtual > etapas.length) {
    throw new RangeError("A etapa atual precisa estar entre 1 e " + etapas.length + ".");
}

etapas.forEach(function (nome, indice) {
    const numero = indice + 1;
    let status = "pendente";
    let indicador = String(numero);
    let descricaoStatus = "Pendente";

    if (numero < etapaAtual) {
        status = "concluida";
        indicador = "\u2713";
        descricaoStatus = "Concluída";
    } else if (numero === etapaAtual) {
        status = "atual";
        descricaoStatus = "Em andamento";
    }

    const etapa = document.createElement("div");
    etapa.className = "etapa " + status;
    etapa.setAttribute("role", "listitem");

    if (numero === etapaAtual) {
        etapa.setAttribute("aria-current", "step");
    }

    const marcador = document.createElement("div");
    marcador.className = "marcador";
    marcador.setAttribute("aria-hidden", "true");

    const textoMarcador = document.createElement("span");
    textoMarcador.textContent = indicador;
    marcador.appendChild(textoMarcador);

    const titulo = document.createElement("span");
    titulo.className = "titulo";
    titulo.textContent = nome;

    const estadoAcessivel = document.createElement("span");
    estadoAcessivel.className = "leitor-tela";
    estadoAcessivel.textContent = descricaoStatus;

    etapa.appendChild(marcador);
    etapa.appendChild(titulo);
    etapa.appendChild(estadoAcessivel);
    stepper.appendChild(etapa);
});
