import { exigirPapel } from "./navbar.js";
import { ROLES, ROUTES } from "./config.js";
import { chamar, mostrarMensagem } from "./api.js";
const form = document.getElementById("form-livro");
const campoTitulo = document.getElementById("titulo");
const campoAutor = document.getElementById("autor");
const campoQuantidade = document.getElementById("quantidade");
const botaoSalvar = document.getElementById("btn-salvar");
const botaoCancelar = document.getElementById("btn-cancelar");
const tabela = document.getElementById("tabela-livros");
let livros = [];
let editando = null;
function idDaRota(livro) {
    return livro.documentId ?? livro.id;
}
function criarBotao(texto, classe, aoClicar) {
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "btn btn-sm me-2 " + classe;
    botao.textContent = texto;
    botao.addEventListener("click", aoClicar);
    return botao;
}
function desenharTabela() {
    tabela.replaceChildren();
    for (const livro of livros) {
        const linha = document.createElement("tr");
        for (const texto of [livro.titulo, livro.autor, String(livro.quantidade)]) {
            const coluna = document.createElement("td");
            coluna.textContent = texto;
            linha.appendChild(coluna);
        }
        const colunaAcoes = document.createElement("td");
        colunaAcoes.append(criarBotao("Editar", "btn-outline-primary", () => comecarEdicao(livro)), criarBotao("Excluir", "btn-outline-danger", () => excluir(livro)));
        linha.appendChild(colunaAcoes);
        tabela.appendChild(linha);
    }
}
async function carregar() {
    try {
        const resposta = await chamar(ROUTES.livrosLista);
        livros = resposta.data;
        desenharTabela();
    }
    catch (erro) {
        mostrarMensagem(erro.message, "danger");
    }
}
function limparFormulario() {
    editando = null;
    form.reset();
    botaoSalvar.textContent = "Cadastrar";
    botaoCancelar.hidden = true;
}
function comecarEdicao(livro) {
    editando = livro;
    campoTitulo.value = livro.titulo;
    campoAutor.value = livro.autor;
    campoQuantidade.value = String(livro.quantidade);
    botaoSalvar.textContent = "Salvar alterações";
    botaoCancelar.hidden = false;
    campoTitulo.focus();
}
async function excluir(livro) {
    if (!window.confirm(`Excluir "${livro.titulo}"?`))
        return;
    try {
        await chamar(`${ROUTES.livros}/${idDaRota(livro)}`, "DELETE");
        await carregar();
        mostrarMensagem("Livro excluído.", "success");
    }
    catch (erro) {
        mostrarMensagem(erro.message, "danger");
    }
}
async function salvar(evento) {
    evento.preventDefault();
    const data = {
        titulo: campoTitulo.value.trim(),
        autor: campoAutor.value.trim(),
        quantidade: Number(campoQuantidade.value),
    };
    if (!data.titulo || !data.autor || data.quantidade < 1) {
        mostrarMensagem("Preencha título, autor e uma quantidade maior que zero.", "warning");
        return;
    }
    try {
        if (editando) {
            await chamar(`${ROUTES.livros}/${idDaRota(editando)}`, "PUT", { data });
            mostrarMensagem("Livro atualizado.", "success");
        }
        else {
            await chamar(ROUTES.livros, "POST", { data });
            mostrarMensagem("Livro cadastrado.", "success");
        }
        limparFormulario();
        await carregar();
    }
    catch (erro) {
        mostrarMensagem(erro.message, "danger");
    }
}
if (exigirPapel(ROLES.bibliotecaria)) {
    form.addEventListener("submit", salvar);
    botaoCancelar.addEventListener("click", limparFormulario);
    carregar();
}
