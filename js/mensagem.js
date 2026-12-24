const formularioContato = document.getElementById("contact-form");
const statusContato = document.getElementById("contact-status");
const botaoEnvio = formularioContato.querySelector('button[type="submit"]');

if (typeof emailjs !== "undefined") {
    emailjs.init("FLc2z-PglWtsUlY2x");
}

formularioContato.addEventListener("submit", function(event) {
    event.preventDefault();

    if (typeof emailjs === "undefined") {
        statusContato.textContent = "O serviço de envio está indisponível. Tente novamente mais tarde.";
        console.error("EmailJS não foi carregado; a mensagem não foi enviada.");
        return;
    }

    const formData = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value
    }

    const serviceID = "service_iiu2jdl";
    const templateID = "template_n7dyog6";

    botaoEnvio.disabled = true;
    statusContato.textContent = "Enviando mensagem...";

    emailjs.send(serviceID, templateID, formData)
        .then(function() {
            statusContato.textContent = "Mensagem enviada com sucesso!";
            formularioContato.reset();
        }, function(error) {
            statusContato.textContent = "Erro ao enviar mensagem. Por favor, tente novamente.";
            console.error("Erro ao enviar mensagem:", error);
        })
        .finally(function() {
            botaoEnvio.disabled = false;
        });
});
