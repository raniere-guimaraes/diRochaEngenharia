const botoesGerenciar = document.querySelectorAll("[data-admin-actions-toggle]");

botoesGerenciar.forEach(function (botao) {
    botao.addEventListener("click", function () {
        const painel = document.getElementById(botao.getAttribute("aria-controls"));
        const deveAbrir = botao.getAttribute("aria-expanded") !== "true";

        botoesGerenciar.forEach(function (outroBotao) {
            const outroPainel = document.getElementById(
                outroBotao.getAttribute("aria-controls")
            );
            outroBotao.setAttribute("aria-expanded", "false");
            outroPainel.hidden = true;
        });

        botao.setAttribute("aria-expanded", String(deveAbrir));
        painel.hidden = !deveAbrir;
    });
});
