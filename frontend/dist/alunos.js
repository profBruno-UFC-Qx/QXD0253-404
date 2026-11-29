import { exigirPapel } from "./navbar.js";
import { ROLES, ROUTES } from "./config.js";
import { chamar, mostrarMensagem } from "./api.js";
const form = document.getElementById("form-aluno");
const campoNome = document.getElementById("nome");
const campoMatricula = document.getElementById("matricula");
const campoTurma = document.getElementById("turma");
const botaoSalvar = document.getElementById("btn-salvar");
const botaoCancelar = document.getElementById("btn-cancelar");
const tabela = document.getElementById("tabela-alunos");
let alunos = [];
let editando = null;
function idDaRota(aluno) {
    return aluno.documentId ?? aluno.id;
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
    for (const aluno of alunos) {
        const linha = document.createElement("tr");
        for (const texto of [aluno.nome, aluno.matricula, aluno.turma]) {
            const coluna = document.createElement("td");
            coluna.textContent = texto;
            linha.appendChild(coluna);
        }
        const colunaAcoes = document.createElement("td");
        colunaAcoes.append(criarBotao("Editar", "btn-outline-primary", () => comecarEdicao(aluno)), criarBotao("Excluir", "btn-outline-danger", () => excluir(aluno)));
        linha.appendChild(colunaAcoes);
        tabela.appendChild(linha);
    }
}
async function carregar() {
    try {
        const resposta = await chamar(ROUTES.alunosLista);
        alunos = resposta.data;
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
function comecarEdicao(aluno) {
    editando = aluno;
    campoNome.value = aluno.nome;
    campoMatricula.value = aluno.matricula;
    campoTurma.value = aluno.turma;
    botaoSalvar.textContent = "Salvar alterações";
    botaoCancelar.hidden = false;
    campoNome.focus();
}
async function excluir(aluno) {
    if (!window.confirm(`Excluir o aluno "${aluno.nome}"?`))
        return;
    try {
        await chamar(`${ROUTES.alunos}/${idDaRota(aluno)}`, "DELETE");
        await carregar();
        mostrarMensagem("Aluno excluído.", "success");
    }
    catch (erro) {
        mostrarMensagem(erro.message, "danger");
    }
}
async function salvar(evento) {
    evento.preventDefault();
    const data = {
        nome: campoNome.value.trim(),
        matricula: campoMatricula.value.trim(),
        turma: campoTurma.value.trim(),
    };
    if (!data.nome || !data.matricula || !data.turma) {
        mostrarMensagem("Preencha todos os campos do aluno.", "warning");
        return;
    }
    try {
        if (editando) {
            await chamar(`${ROUTES.alunos}/${idDaRota(editando)}`, "PUT", { data });
            mostrarMensagem("Aluno atualizado.", "success");
        }
        else {
            await chamar(ROUTES.alunos, "POST", { data });
            mostrarMensagem("Aluno cadastrado.", "success");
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
