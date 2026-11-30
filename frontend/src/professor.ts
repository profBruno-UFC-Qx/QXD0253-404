import { exigirPapel } from "./navbar.js";
import { ROLES, ROUTES, STORAGE_KEYS } from "./config.js";
import { chamar, mostrarMensagem } from "./api.js";

interface Emprestimo {
  dataPrevistaDevolucao: string;
  aluno: { nome: string } | null; 
  livro: { titulo: string } | null; 
}

const tabela = document.getElementById("tabela-turma") as HTMLTableSectionElement;

function formatarData(data: string): string {
  const [ano, mes, dia] = data.split("-");
  return `${dia}/${mes}/${ano}`;
}

async function carregar(): Promise<void> {
  const turma = localStorage.getItem(STORAGE_KEYS.turma) ?? "";
  const consulta =
    `${ROUTES.emprestimos}?filters[dataDevolucao][$null]=true` +
    `&filters[aluno][turma][$eq]=${encodeURIComponent(turma)}` +
    `&populate[aluno]=true&populate[livro]=true&pagination[pageSize]=100`;
  try {
    const resposta = await chamar<{ data: Emprestimo[] }>(consulta);
    tabela.replaceChildren();
    for (const emprestimo of resposta.data) {
      const linha = document.createElement("tr");
      
      const alunoNome = emprestimo.aluno?.nome ?? "(aluno removido)";
      const livroTitulo = emprestimo.livro?.titulo ?? "(livro removido)";
      
      for (const texto of [alunoNome, livroTitulo, formatarData(emprestimo.dataPrevistaDevolucao)]) {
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