const menuBtn = document.getElementById("mobile-menu");
const navBar = document.querySelector(".nav-bar");
const icon = document.querySelector(".icon");

menuBtn.addEventListener("click", () => {
  navBar.classList.toggle("active");
  icon.classList.toggle("active");
});

emailjs.init("FLc2z-PglWtsUlY2x");

document.getElementById("contact-form").addEventListener("submit", function(event) {
    event.preventDefault();

    const formData = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value
    }

    const serviceID = "service_iiu2jdl";
    const templateID = "template_n7dyog6";

    emailjs.send(serviceID, templateID, formData)
        .then(function() {
            alert("Mensagem enviada com sucesso!");
            document.getElementById("contact-form").reset();
        }, function(error) {
            alert("Erro ao enviar mensagem. Por favor, tente novamente.");
            console.error("Erro ao enviar mensagem:", error);
        });
});
