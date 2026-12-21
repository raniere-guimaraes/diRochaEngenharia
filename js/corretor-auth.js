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

function redefinirSenhaCorretor(usuario) {
  const usuariosPermitidos = ["admin", "leonardo.lima", "raniere.rocha"];
  if (usuariosPermitidos.indexOf(usuario) === -1) {
    throw new Error("Usuário inválido para redefinição de senha.");
  }

  localStorage.setItem(prefixoSenhaCorretor + usuario, senhaPadraoCorretor);
}
