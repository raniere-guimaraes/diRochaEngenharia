const chaveSenhaCorretor = "senhaCorreta";
const prefixoSenhaCorretor = "senhaCorretor:";
const chavesResetSenha = {
  admin: "senhaAdminRestaurada",
  "raniere.rocha": "senhaRaniereRestaurada"
};
const senhaPadraoCorretor = "123456";

function obterSenhaCorretor(usuario) {
  if (!usuario) {
    return localStorage.getItem(chaveSenhaCorretor) || senhaPadraoCorretor;
  }

  const chaveReset = chavesResetSenha[usuario];
  if (chaveReset && localStorage.getItem(chaveReset) !== "true") {
    localStorage.setItem(prefixoSenhaCorretor + usuario, senhaPadraoCorretor);
    localStorage.setItem(chaveReset, "true");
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
