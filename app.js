/* ==========================
   BANCO SIMULADO (LocalStorage)
========================== */
let clientes = JSON.parse(localStorage.getItem("clientes")) || [];
let operadores = JSON.parse(localStorage.getItem("operadores")) || [];
let solucoes = JSON.parse(localStorage.getItem("solucoes")) || [];
let servicos = JSON.parse(localStorage.getItem("servicos")) || [];

let clienteLogado = null;
let operadorLogado = null;

/* ==========================
   CONTROLE DE TELAS
========================== */
function mostrarTela(id) {
  document.querySelectorAll("section").forEach(s => s.style.display = "none");
  document.getElementById(id).style.display = "block";
}

/* ==========================
   CLIENTE
========================== */
function cadastrarCliente() {
  const nome = nomeClienteCadastro.value.trim();
  const email = emailClienteCadastro.value.trim();
  const senha = senhaClienteCadastro.value.trim();

  if (!nome || !email || !senha) {
    alert("Preencha todos os campos");
    return;
  }

  clientes.push({ nome, email, senha });
  localStorage.setItem("clientes", JSON.stringify(clientes));
  alert("Cliente cadastrado");
  mostrarTela("loginCliente");
}

function loginCliente() {
  const email = emailClienteLogin.value.trim();
  const senha = senhaClienteLogin.value.trim();

  const cliente = clientes.find(c => c.email === email && c.senha === senha);
  if (!cliente) {
    alert("Login inválido");
    return;
  }

  clienteLogado = cliente;
  carregarCategorias();
  mostrarTela("categoriasCliente");
}

/* ==========================
   OPERADOR
========================== */
function cadastrarOperador() {
  const nome = nomeOperador.value.trim();
  const email = emailOperador.value.trim();
  const senha = senhaOperador.value.trim();

  if (!nome || !email || !senha) {
    alert("Preencha todos os campos");
    return;
  }

  operadores.push({ nome, email, senha });
  localStorage.setItem("operadores", JSON.stringify(operadores));
  alert("Prestador cadastrado");
  mostrarTela("loginOperador");
}

function loginOperador() {
  const email = emailOperadorLogin.value.trim();
  const senha = senhaOperadorLogin.value.trim();

  const operador = operadores.find(o => o.email === email && o.senha === senha);
  if (!operador) {
    alert("Login inválido");
    return;
  }

  operadorLogado = operador;
  mostrarTela("dashboardOperador");
}

/* ==========================
   CADASTRO DE SOLUÇÕES E SERVIÇOS
========================== */
function cadastrarSolucao() {
  solucoes.push({
    titulo: tituloSolucao.value,
    categoria: categoriaSolucao.value,
    descricao: descricaoSolucao.value
  });
  localStorage.setItem("solucoes", JSON.stringify(solucoes));
  alert("Solução cadastrada");
}

function cadastrarServico() {
  servicos.push({
    titulo: tituloServico.value,
    categoria: categoriaServico.value,
    descricao: descricaoServico.value
  });
  localStorage.setItem("servicos", JSON.stringify(servicos));
  alert("Serviço cadastrado");
}

/* ==========================
   CLIENTE - CATEGORIAS
========================== */
function carregarCategorias() {
  listaCategorias.innerHTML = "";
  listaItens.innerHTML = "";

  const categorias = new Set();
  solucoes.forEach(s => categorias.add(s.categoria));
  servicos.forEach(s => categorias.add(s.categoria));

  categorias.forEach(cat => {
    const btn = document.createElement("button");
    btn.textContent = cat;
    btn.onclick = () => mostrarItens(cat);
    listaCategorias.appendChild(btn);
  });
}

function mostrarItens(categoria) {
  listaItens.innerHTML = `<h3>${categoria}</h3>`;

  [...solucoes, ...servicos]
    .filter(item => item.categoria === categoria)
    .forEach(item => {
      const div = document.createElement("div");
      div.className = "card";
      div.innerHTML = `<h4>${item.titulo}</h4><p>${item.descricao}</p>`;
      listaItens.appendChild(div);
    });
}

/* ==========================
   LOGOUT
========================== */
function logout() {
  clienteLogado = null;
  operadorLogado = null;
  mostrarTela("home");
}

/* INICIALIZA */
document.addEventListener("DOMContentLoaded", () => {
  mostrarTela("home");
});
