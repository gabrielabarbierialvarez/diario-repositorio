const API_URL = "http://localhost:8000";

const loginScreen = document.getElementById("login-screen");
const loginForm = document.getElementById("login-form");
const loginMessage = document.getElementById("login-message");
const registerScreen = document.getElementById("register-screen");
const cadastroForm = document.getElementById("cadastro-form");
const cadastroMessage = document.getElementById("cadastro-message");
const showRegisterButton = document.getElementById("show-register-button");
const showLoginButton = document.getElementById("show-login-button");
const appPage = document.getElementById("app-page");
const accountButton = document.getElementById("account-button");
const accountSection = document.getElementById("account-section");
const accountForm = document.getElementById("account-form");
const accountMessage = document.getElementById("account-message");
const deleteAccountButton = document.getElementById("delete-account-button");
const logoutButton = document.getElementById("logout-button");
const formulario = document.getElementById("entrada-form");
const listaEntradas = document.getElementById("entradas-lista");
const botaoSalvar = formulario.querySelector("button[type='submit']");

let entradasAtuais = [];
let entradaEmEdicaoId = null;
let usuarioAtual = null;

function validarLogin(email, senha) {
  if (!email) {
    return "Informe seu e-mail.";
  }

  if (!email.includes("@")) {
    return "Informe um e-mail valido.";
  }

  if (!senha) {
    return "Informe sua senha.";
  }

  if (senha.length > 4) {
    return "A senha deve ter no maximo 4 caracteres.";
  }

  return "";
}

function obterDadosUsuario(form) {
  const dados = new FormData(form);

  return {
    email: dados.get("email").trim(),
    senha: dados.get("senha").trim(),
  };
}

function salvarUsuarioLogado(usuario) {
  usuarioAtual = {
    id: usuario.id,
    email: usuario.email,
  };
  sessionStorage.setItem("usuarioLogado", JSON.stringify(usuarioAtual));
}

function obterUsuarioLogado() {
  const dados = sessionStorage.getItem("usuarioLogado");

  if (!dados) {
    return null;
  }

  try {
    const usuario = JSON.parse(dados);

    if (usuario.id && usuario.email) {
      return usuario;
    }
  } catch {
    sessionStorage.removeItem("usuarioLogado");
  }

  return null;
}

async function enviarJSON(url, opcoes) {
  const resposta = await fetch(url, {
    ...opcoes,
    headers: {
      "Content-Type": "application/json",
      ...(opcoes.headers || {}),
    },
  });

  return tratarResposta(resposta);
}

function preencherFormularioConta() {
  if (!usuarioAtual) {
    return;
  }

  accountForm.elements.email.value = usuarioAtual.email;
  accountForm.elements.senha.value = "";
  accountMessage.textContent = "";
}

function mostrarDiario(usuario = obterUsuarioLogado()) {
  usuarioAtual = usuario;
  loginScreen.hidden = true;
  registerScreen.hidden = true;
  appPage.hidden = false;
  preencherFormularioConta();
  carregarEntradas();
}

function mostrarLogin() {
  appPage.hidden = true;
  registerScreen.hidden = true;
  loginScreen.hidden = false;
  limparFormulario();
}

function mostrarCadastro() {
  loginScreen.hidden = true;
  appPage.hidden = true;
  registerScreen.hidden = false;
  cadastroMessage.textContent = "";
}

async function fazerLogin(event) {
  event.preventDefault();

  const dados = obterDadosUsuario(loginForm);
  const erro = validarLogin(dados.email, dados.senha);

  if (erro) {
    loginMessage.textContent = erro;
    return;
  }

  try {
    const usuario = await enviarJSON(`${API_URL}/login`, {
      method: "POST",
      body: JSON.stringify(dados),
    });

    loginMessage.textContent = "";
    salvarUsuarioLogado(usuario);
    mostrarDiario(usuarioAtual);
  } catch (erro) {
    loginMessage.textContent =
      erro.message ||
      "Nao foi possivel entrar. Verifique os dados e se a API esta rodando.";
  }
}

async function criarCadastro(event) {
  event.preventDefault();

  const dados = obterDadosUsuario(cadastroForm);
  const erro = validarLogin(dados.email, dados.senha);

  if (erro) {
    cadastroMessage.textContent = erro;
    return;
  }

  try {
    await enviarJSON(`${API_URL}/usuarios`, {
      method: "POST",
      body: JSON.stringify(dados),
    });

    cadastroForm.reset();
    cadastroMessage.textContent = "";
    mostrarLogin();
    loginMessage.textContent = "Cadastro criado. Agora voce pode entrar.";
  } catch (erro) {
    cadastroMessage.textContent =
      erro.message ||
      "Nao foi possivel criar o cadastro. Verifique se a API esta rodando.";
  }
}

function sair() {
  sessionStorage.removeItem("usuarioLogado");
  usuarioAtual = null;
  loginForm.reset();
  accountSection.hidden = true;
  mostrarLogin();
}

function mostrarMensagem(mensagem, tipo = "info") {
  listaEntradas.innerHTML = "";

  const elemento = document.createElement("p");
  elemento.className = `message message-${tipo}`;
  elemento.textContent = mensagem;

  listaEntradas.appendChild(elemento);
}

async function tratarResposta(resposta) {
  if (resposta.ok) {
    const texto = await resposta.text();
    return texto ? JSON.parse(texto) : null;
  }

  let detalhe = "Nao foi possivel concluir a operacao.";

  try {
    const erro = await resposta.json();
    detalhe = erro.detail || detalhe;
  } catch {
    detalhe = resposta.statusText || detalhe;
  }

  throw new Error(detalhe);
}

function alternarConta() {
  accountSection.hidden = !accountSection.hidden;

  if (!accountSection.hidden) {
    preencherFormularioConta();
  }
}

async function atualizarCadastro(event) {
  event.preventDefault();

  if (!usuarioAtual) {
    accountMessage.textContent = "Usuario nao encontrado na sessao.";
    return;
  }

  const dados = obterDadosUsuario(accountForm);
  const erro = validarLogin(dados.email, dados.senha);

  if (erro) {
    accountMessage.textContent = erro;
    return;
  }

  try {
    const usuario = await enviarJSON(`${API_URL}/usuarios/${usuarioAtual.id}`, {
      method: "PUT",
      body: JSON.stringify(dados),
    });

    salvarUsuarioLogado(usuario);
    preencherFormularioConta();
    accountMessage.textContent = "Cadastro atualizado com sucesso.";
  } catch (erro) {
    accountMessage.textContent =
      erro.message ||
      "Nao foi possivel atualizar o cadastro. Verifique se a API esta rodando.";
  }
}

async function excluirCadastro() {
  if (!usuarioAtual) {
    accountMessage.textContent = "Usuario nao encontrado na sessao.";
    return;
  }

  const confirmou = confirm(
    "Tem certeza que deseja excluir seu cadastro? Esta acao nao pode ser desfeita."
  );

  if (!confirmou) {
    return;
  }

  try {
    await enviarJSON(`${API_URL}/usuarios/${usuarioAtual.id}`, {
      method: "DELETE",
    });

    sair();
    loginMessage.textContent = "Cadastro excluido com sucesso.";
  } catch (erro) {
    accountMessage.textContent =
      erro.message ||
      "Nao foi possivel excluir o cadastro. Verifique se a API esta rodando.";
  }
}

function obterDadosFormulario() {
  const dados = new FormData(formulario);

  return {
    data: dados.get("data").trim(),
    tema: dados.get("tema").trim(),
    resumo: dados.get("resumo").trim(),
    dificuldades: dados.get("dificuldades").trim(),
  };
}

function limparFormulario() {
  formulario.reset();
  entradaEmEdicaoId = null;
  botaoSalvar.textContent = "Salvar entrada";
}

function criarElementoTexto(tag, texto, classe) {
  const elemento = document.createElement(tag);
  elemento.textContent = texto;

  if (classe) {
    elemento.className = classe;
  }

  return elemento;
}

function renderizarEntrada(entrada) {
  const card = document.createElement("article");
  card.className = "entry-card";

  const conteudo = document.createElement("div");
  conteudo.className = "entry-content";

  const data = criarElementoTexto("time", entrada.data);
  const tema = criarElementoTexto("h3", entrada.tema);
  const resumo = criarElementoTexto("p", entrada.resumo);
  const dificuldades = criarElementoTexto(
    "p",
    `Dificuldades: ${entrada.dificuldades}`
  );

  conteudo.append(data, tema, resumo, dificuldades);

  const acoes = document.createElement("div");
  acoes.className = "entry-actions";

  const botaoEditar = criarElementoTexto("button", "Editar", "edit-button");
  botaoEditar.type = "button";
  botaoEditar.addEventListener("click", () => editarEntrada(entrada.id));

  const botaoApagar = criarElementoTexto("button", "Apagar", "delete-button");
  botaoApagar.type = "button";
  botaoApagar.addEventListener("click", () => apagarEntrada(entrada.id));

  acoes.append(botaoEditar, botaoApagar);
  card.append(conteudo, acoes);

  return card;
}

async function carregarEntradas() {
  try {
    const resposta = await fetch(`${API_URL}/entradas`);
    const entradas = await tratarResposta(resposta);

    entradasAtuais = entradas;
    listaEntradas.innerHTML = "";

    if (entradas.length === 0) {
      mostrarMensagem("Nenhuma entrada cadastrada ainda.");
      return;
    }

    entradas.forEach((entrada) => {
      listaEntradas.appendChild(renderizarEntrada(entrada));
    });
  } catch (erro) {
    mostrarMensagem(
      "Nao foi possivel carregar as entradas. Verifique se a API esta rodando em http://localhost:8000.",
      "error"
    );
  }
}

async function criarEntrada(event) {
  event.preventDefault();

  const dados = obterDadosFormulario();
  const metodo = entradaEmEdicaoId ? "PUT" : "POST";
  const url = entradaEmEdicaoId
    ? `${API_URL}/entradas/${entradaEmEdicaoId}`
    : `${API_URL}/entradas`;

  try {
    const resposta = await fetch(url, {
      method: metodo,
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(dados),
    });

    await tratarResposta(resposta);
    limparFormulario();
    await carregarEntradas();
  } catch (erro) {
    alert(
      "Nao foi possivel salvar a entrada. Verifique os dados e se a API esta rodando."
    );
  }
}

async function apagarEntrada(id) {
  const confirmou = confirm("Tem certeza que deseja apagar esta entrada?");

  if (!confirmou) {
    return;
  }

  try {
    const resposta = await fetch(`${API_URL}/entradas/${id}`, {
      method: "DELETE",
    });

    await tratarResposta(resposta);
    await carregarEntradas();
  } catch (erro) {
    alert(
      "Nao foi possivel apagar a entrada. Verifique se a API esta rodando."
    );
  }
}

function editarEntrada(id) {
  const entrada = entradasAtuais.find((item) => item.id === id);

  if (!entrada) {
    alert("Entrada nao encontrada para edicao.");
    return;
  }

  formulario.elements.data.value = entrada.data;
  formulario.elements.tema.value = entrada.tema;
  formulario.elements.resumo.value = entrada.resumo;
  formulario.elements.dificuldades.value = entrada.dificuldades;

  entradaEmEdicaoId = id;
  botaoSalvar.textContent = "Atualizar";
  formulario.scrollIntoView({ behavior: "smooth", block: "start" });
}

formulario.addEventListener("submit", criarEntrada);
loginForm.addEventListener("submit", fazerLogin);
cadastroForm.addEventListener("submit", criarCadastro);
showRegisterButton.addEventListener("click", mostrarCadastro);
showLoginButton.addEventListener("click", mostrarLogin);
accountButton.addEventListener("click", alternarConta);
accountForm.addEventListener("submit", atualizarCadastro);
deleteAccountButton.addEventListener("click", excluirCadastro);
logoutButton.addEventListener("click", sair);

document.addEventListener("DOMContentLoaded", () => {
  if (sessionStorage.getItem("usuarioLogado")) {
    mostrarDiario();
    return;
  }

  mostrarLogin();
});
