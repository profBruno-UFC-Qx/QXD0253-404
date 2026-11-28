import { exigirPapel } from "./navbar.js";
import { ROLES, ROUTES } from "./config.js";
import { chamar, mostrarMensagem } from "./api.js";

interface Emprestimo {
  aluno: string;
  livro: string;
  dataPrevista: string; // AAAA-MM-DD
}

const tabela = document.getElementById("tabela-turma") as HTMLTableSectionElement;

function formatarData(data: string): string {
  const [ano, mes, dia] = data.split("-");
  return `${dia}/${mes}/${ano}`;
}

async function carregar(): Promise<void> {
  try {
    const resposta = await chamar<{ data: Emprestimo[] }>(ROUTES.minhaTurma);
    tabela.replaceChildren();

    for (const emprestimo of resposta.data) {
      const linha = document.createElement("tr");
      for (const texto of [emprestimo.aluno, emprestimo.livro, formatarData(emprestimo.dataPrevista)]) {
        const coluna = document.createElement("td");
        coluna.textContent = texto;
        linha.appendChild(coluna);
      }
      tabela.appendChild(linha);
    }
  } catch (erro) {
    mostrarMensagem((erro as Error).message, "danger");
  }
}

if (exigirPapel(ROLES.professor)) carregar();
