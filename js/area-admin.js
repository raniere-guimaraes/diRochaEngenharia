const botoesGerenciar = document.querySelectorAll("[data-admin-actions-toggle]");
const botoesRedefinirSenha = document.querySelectorAll("[data-admin-password-reset]");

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

botoesRedefinirSenha.forEach(function (botao) {
    botao.addEventListener("click", function () {
        const usuario = botao.getAttribute("data-admin-password-reset");
        const painel = botao.closest(".area-admin-acoes");
        const status = painel.querySelector("[data-admin-password-reset-status]");

        try {
            redefinirSenhaCorretor(usuario);
            status.textContent = "Senha de " + usuario + " redefinida para 123456.";
        } catch (erro) {
            status.textContent = "Não foi possível redefinir a senha de " + usuario + ".";
            console.error("Falha ao redefinir a senha do usuário " + usuario + ".", erro);
        }
    });
});
