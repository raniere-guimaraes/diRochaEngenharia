const chaveSenhaCorretor = "senhaCorreta";
const senhaPadraoCorretor = "123456";

function obterSenhaCorretor() {
  return localStorage.getItem(chaveSenhaCorretor) || senhaPadraoCorretor;
}

function salvarSenhaCorretor(senha) {
  localStorage.setItem(chaveSenhaCorretor, senha);
}
