const chaveSenhaCorretor = "senhaCorreta";
const prefixoSenhaCorretor = "senhaCorretor:";
const usuariosCorretor = ["admin", "leonardo.lima", "raniere.rocha"];
const prefixoUsuarioExcluido = "usuarioCorretorExcluido:";
const chavesResetSenha = {
  admin: "senhaAdminRestaurada",
  "raniere.rocha": "senhaRaniereRestaurada"
};
const senhaPadraoCorretor = "123456";

function usuarioCorretorExiste(usuario) {
  return usuariosCorretor.indexOf(usuario) !== -1 &&
    localStorage.getItem(prefixoUsuarioExcluido + usuario) !== "true";
}

function excluirUsuarioCorretor(usuario) {
  if (usuariosCorretor.indexOf(usuario) === -1 || usuario === "admin") {
    throw new Error("Este usuário não pode ser excluído.");
  }

  localStorage.setItem(prefixoUsuarioExcluido + usuario, "true");
  localStorage.removeItem(prefixoSenhaCorretor + usuario);

  if (chavesResetSenha[usuario]) {
    localStorage.removeItem(chavesResetSenha[usuario]);
  }
}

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
