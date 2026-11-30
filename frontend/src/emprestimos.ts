import { exigirPapel } from "./navbar.js";
import { ROLES, ROUTES } from "./config.js";
import { chamar, mostrarMensagem } from "./api.js";

interface Livro {
  documentId: string;
  titulo: string;
  disponiveis: number;
}

interface Aluno {
  documentId: string;
  nome: string;
}

interface Emprestimo {
  documentId: string;
  dataEmprestimo: string;
  dataPrevistaDevolucao: string;
  dataDevolucao: string | null;
  livro: { titulo: string } | null; 
  aluno: { nome: string } | null;   
}

const form = document.getElementById("form-emprestimo") as HTMLFormElement;
const selectLivro = document.getElementById("livro") as HTMLSelectElement;
const selectAluno = document.getElementById("aluno") as HTMLSelectElement;
const tabelaAbertos = document.getElementById("tabela-abertos") as HTMLTableSectionElement;
const tabelaFinalizados = document.getElementById("tabela-finalizados") as HTMLTableSectionElement;

function hoje(): string {
  return new Date().toLocaleDateString("en-CA");
}

function daquiA7Dias(): string {
  const d = new Date();
  d.setDate(d.getDate() + 7);
  return d.toLocaleDateString("en-CA");
}

function formatarData(data: string): string {
  const [ano, mes, dia] = data.split("-");
  return `${dia}/${mes}/${ano}`;
}

async function carregarSelects(): Promise<void> {
  const [livros, alunos] = await Promise.all([
    chamar<{ data: Livro[] }>(ROUTES.livrosLista),
    chamar<{ data: Aluno[] }>(ROUTES.alunosLista),
  ]);

  selectLivro.replaceChildren(new Option("Selecione um livro", ""));
  for (const livro of livros.data) {
    if (livro.disponiveis > 0) {
      selectLivro.appendChild(
        new Option(`${livro.titulo} (${livro.disponiveis} disp.)`, livro.documentId),
      );
    }
  }

  selectAluno.replaceChildren(new Option("Selecione um aluno", ""));
  for (const aluno of alunos.data) {
    selectAluno.appendChild(new Option(aluno.nome, aluno.documentId));
  }
}

async function carregarTabelas(): Promise<void> {
  const populate = "&populate[livro]=true&populate[aluno]=true&pagination[pageSize]=100";
  const [abertos, finalizados] = await Promise.all([
    chamar<{ data: Emprestimo[] }>(`${ROUTES.emprestimos}?filters[dataDevolucao][$null]=true${populate}`),
    chamar<{ data: Emprestimo[] }>(`${ROUTES.emprestimos}?filters[dataDevolucao][$notNull]=true${populate}`),
  ]);

  tabelaAbertos.replaceChildren();
  for (const e of abertos.data) {
    const linha = document.createElement("tr");
    for (const texto of [e.livro?.titulo ?? "(livro removido)", e.aluno?.nome ?? "(aluno removido)", formatarData(e.dataPrevistaDevolucao)]) {
      const td = document.createElement("td");
      td.textContent = texto;
      linha.appendChild(td);
    }
    const td = document.createElement("td");
    const botao = document.createElement("button");
    botao.type = "button";
    botao.className = "btn btn-sm btn-outline-success";
    botao.textContent = "Devolver";
    botao.addEventListener("click", () => devolver(e));
    td.appendChild(botao);
    linha.appendChild(td);
    tabelaAbertos.appendChild(linha);
  }

  tabelaFinalizados.replaceChildren();
  for (const e of finalizados.data) {
    const linha = document.createElement("tr");
    for (const texto of [e.livro?.titulo ?? "(livro removido)", e.aluno?.nome ?? "(aluno removido)", formatarData(e.dataDevolucao ?? "")]) {
      const td = document.createElement("td");
      td.textContent = texto;
      linha.appendChild(td);
    }
    tabelaFinalizados.appendChild(linha);
  }
}

async function emprestar(evento: SubmitEvent): Promise<void> {
  evento.preventDefault();
  const livroId = selectLivro.value;
  const alunoId = selectAluno.value;
  if (!livroId || !alunoId) {
    mostrarMensagem("Selecione um livro e um aluno.", "warning");
    return;
  }
  try {
    await chamar(ROUTES.emprestimos, "POST", {
      data: {
        livro: livroId,
        aluno: alunoId,
        dataEmprestimo: hoje(),
        dataPrevistaDevolucao: daquiA7Dias(),
      },
    });
    mostrarMensagem("Empréstimo registrado.", "success");
    await carregarSelects();
    await carregarTabelas();
  } catch (erro) {
    mostrarMensagem((erro as Error).message, "danger");
  }
}

async function devolver(e: Emprestimo): Promise<void> {
  if (!window.confirm(`Registrar devolução de "${e.livro?.titulo ?? "(livro removido)"}"?`)) return;
  try {
    await chamar(`${ROUTES.emprestimos}/${e.documentId}`, "PUT", {
      data: { dataDevolucao: hoje() },
    });
    mostrarMensagem("Devolução registrada.", "success");
    await carregarSelects();
    await carregarTabelas();
  } catch (erro) {
    mostrarMensagem((erro as Error).message, "danger");
  }
}

if (exigirPapel(ROLES.bibliotecaria)) {
  form.addEventListener("submit", emprestar);
  carregarSelects()
    .then(carregarTabelas)
    .catch((erro) => mostrarMensagem((erro as Error).message, "danger"));
}