// JavaScript para validação do formulário de login

document
  .getElementById("formulario")
  .addEventListener("submit", function (event) {
    event.preventDefault();

    let usuario = document.getElementById("usuario").value;
    let senha = document.getElementById("senha").value;

    if (usuario === "") {
      document.getElementById("mensagem").textContent =
        "O campo usuário é obrigatório!";
    } 
    else if (/\d/.test(usuario)) {
      document.getElementById("mensagem").textContent =
        "O usuário não pode conter números!";
    } 
    else if (senha === "") {
      document.getElementById("mensagem").textContent =
        "O campo senha é obrigatório!";
    } 
    else if (!usuarioCorretorExiste(usuario)) {
      document.getElementById("mensagem").textContent = "Usuário incorreto!";
    }
    else if (senha !== obterSenhaCorretor(usuario)) {
      document.getElementById("mensagem").textContent = "Senha incorreta!";
    } 
    else {
      document.getElementById("mensagem").textContent =
        "Bem-vindo(a), " + usuario + "!";
      window.location.href =
        usuario === "admin"
          ? "../administrador/area_admin.html"
          : "menu_corretor.html";
    }
  });