const chaveSenhaCorretor = "senhaCorreta";
const prefixoSenhaCorretor = "senhaCorretor:";
const chaveResetSenhaRaniere = "senhaRaniereRestaurada";
const senhaPadraoCorretor = "123456";

function obterSenhaCorretor(usuario) {
  if (!usuario) {
    return localStorage.getItem(chaveSenhaCorretor) || senhaPadraoCorretor;
  }

  if (
    usuario === "raniere.rocha" &&
    localStorage.getItem(chaveResetSenhaRaniere) !== "true"
  ) {
    localStorage.setItem(prefixoSenhaCorretor + usuario, senhaPadraoCorretor);
    localStorage.setItem(chaveResetSenhaRaniere, "true");
  }

  const senhaIndividual = localStorage.getItem(prefixoSenhaCorretor + usuario);
  if (senhaIndividual !== null) {
    return senhaIndividual;
  }

  return localStorage.getItem(chaveSenhaCorretor) || senhaPadraoCorretor;
}

function salvarSenhaCorretor(usuario, senha) {
  localStorage.setItem(prefixoSenhaCorretor + usuario, senha);
}
