// JavaScript para validação do formulário de login

// Usuário definido pelo programador
const usuarioCorreto_1 = "admin";
const usuarioCorreto_2 = "leonardo.lima";
const usuarioCorreto_3 = "raniere.rocha";

// Senha definida pelo programador
const senhaCorreta = obterSenhaCorretor();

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
    else if (usuario !== usuarioCorreto_1 && usuario !== usuarioCorreto_2 && usuario !== usuarioCorreto_3) {
      document.getElementById("mensagem").textContent = "Usuário incorreto!";
    }
    else if (senha !== senhaCorreta) {
      document.getElementById("mensagem").textContent = "Senha incorreta!";
    } 
    else {
      document.getElementById("mensagem").textContent =
        "Bem-vindo(a), " + usuario + "!";
      window.location.href = "corretor_area.html";
    }
  });