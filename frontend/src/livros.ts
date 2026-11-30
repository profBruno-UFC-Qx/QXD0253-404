import { exigirPapel } from "./navbar.js";
import { ROLES, ROUTES } from "./config.js";
import { chamar, mostrarMensagem } from "./api.js";

interface Livro {
  id: number;
  documentId?: string;
  titulo: string;
  autor: string;
  quantidade: number;
}

const form = document.getElementById("form-livro") as HTMLFormElement;
const campoTitulo = document.getElementById("titulo") as HTMLInputElement;
const campoAutor = document.getElementById("autor") as HTMLInputElement;
const campoQuantidade = document.getElementById("quantidade") as HTMLInputElement;
const botaoSalvar = document.getElementById("btn-salvar") as HTMLButtonElement;
const botaoCancelar = document.getElementById("btn-cancelar") as HTMLButtonElement;
const tabela = document.getElementById("tabela-livros") as HTMLTableSectionElement;

let livros: Livro[] = [];
let editando: Livro | null = null;

function idDaRota(livro: Livro): string | number {
  return livro.documentId ?? livro.id;
}

function criarBotao(texto: string, classe: string, aoClicar: () => void): HTMLButtonElement {
  const botao = document.createElement("button");
  botao.type = "button";
  botao.className = "btn btn-sm me-2 " + classe;
  botao.textContent = texto;
  botao.addEventListener("click", aoClicar);
  return botao;
}

function desenharTabela(): void {
  tabela.replaceChildren();

  for (const livro of livros) {
    const linha = document.createElement("tr");

    for (const texto of [livro.titulo, livro.autor, String(livro.quantidade)]) {
      const coluna = document.createElement("td");
      coluna.textContent = texto;
      linha.appendChild(coluna);
    }

    const colunaAcoes = document.createElement("td");
    colunaAcoes.append(
      criarBotao("Editar", "btn-outline-primary", () => comecarEdicao(livro)),
      criarBotao("Excluir", "btn-outline-danger", () => excluir(livro)),
    );
    linha.appendChild(colunaAcoes);

    tabela.appendChild(linha);
  }
}

async function carregar(): Promise<void> {
  try {
    const resposta = await chamar<{ data: Livro[] }>(ROUTES.livrosLista);
    livros = resposta.data;
    desenharTabela();
  } catch (erro) {
    mostrarMensagem((erro as Error).message, "danger");
  }
}

function limparFormulario(): void {
  editando = null;
  form.reset();
  botaoSalvar.textContent = "Cadastrar";
  botaoCancelar.hidden = true;
}

function comecarEdicao(livro: Livro): void {
  editando = livro;
  campoTitulo.value = livro.titulo;
  campoAutor.value = livro.autor;
  campoQuantidade.value = String(livro.quantidade);
  botaoSalvar.textContent = "Salvar alterações";
  botaoCancelar.hidden = false;
  campoTitulo.focus();
}

async function excluir(livro: Livro): Promise<void> {
  if (!window.confirm(`Excluir "${livro.titulo}"?`)) return;
  try {
    await chamar(`${ROUTES.livros}/${idDaRota(livro)}`, "DELETE");
    await carregar();
    mostrarMensagem("Livro excluído.", "success");
  } catch (erro) {
    mostrarMensagem((erro as Error).message, "danger");
  }
}

async function salvar(evento: SubmitEvent): Promise<void> {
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
    } else {
      await chamar(ROUTES.livros, "POST", { data });
      mostrarMensagem("Livro cadastrado.", "success");
    }
    limparFormulario();
    await carregar();
  } catch (erro) {
    mostrarMensagem((erro as Error).message, "danger");
  }
}

if (exigirPapel(ROLES.bibliotecaria)) {
  form.addEventListener("submit", salvar);
  botaoCancelar.addEventListener("click", limparFormulario);
  carregar();
}