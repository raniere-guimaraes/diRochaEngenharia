const formularioRedefinir = document.getElementById("formulario-redefinir");

formularioRedefinir.addEventListener("submit", function (event) {
    event.preventDefault();

    const usuario = document.getElementById("usuario").value;
    const senhaAtual = document.getElementById("senha-atual").value;
    const novaSenha = document.getElementById("nova-senha").value;
    const mensagem = document.getElementById("mensagem");
    const botaoVoltar = document.getElementById("botao-voltar");

    if (senhaAtual !== obterSenhaCorretor(usuario)) {
      mensagem.textContent = "A senha atual está incorreta.";
      return;
    }

    if (novaSenha.trim() === "") {
      mensagem.textContent = "Digite uma nova senha.";
      return;
    }

    if (novaSenha === senhaAtual) {
      mensagem.textContent = "A nova senha deve ser diferente da senha atual.";
      return;
    }

    salvarSenhaCorretor(usuario, novaSenha);
    formularioRedefinir.hidden = true;
    mensagem.textContent =
      "Senha redefinida com sucesso. Volte à Área do Corretor para entrar com a nova senha.";
    botaoVoltar.hidden = false;
  });
