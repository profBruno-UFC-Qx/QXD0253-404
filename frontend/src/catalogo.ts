import "./navbar.js";
import { ROUTES } from "./config.js";
import { chamar, mostrarMensagem } from "./api.js";

interface ItemCatalogo {
  titulo: string;
  autor: string;
  disponiveis: number;
}

const tabela = document.getElementById("tabela-catalogo") as HTMLTableSectionElement;

async function carregar(): Promise<void> {
  try {
    const resposta = await chamar<{ data: ItemCatalogo[] }>(ROUTES.catalogo);
    tabela.replaceChildren();

    for (const livro of resposta.data) {
      const linha = document.createElement("tr");

      const colunaTitulo = document.createElement("td");
      colunaTitulo.textContent = livro.titulo;

      const colunaAutor = document.createElement("td");
      colunaAutor.textContent = livro.autor;

      const colunaSituacao = document.createElement("td");
      const selo = document.createElement("span");
      selo.className = livro.disponiveis > 0 ? "badge text-bg-success" : "badge text-bg-secondary";
      selo.textContent = livro.disponiveis > 0 ? "Disponível" : "Indisponível";
      colunaSituacao.appendChild(selo);

      linha.append(colunaTitulo, colunaAutor, colunaSituacao);
      tabela.appendChild(linha);
    }
  } catch (erro) {
    mostrarMensagem((erro as Error).message, "danger");
  }
}

carregar();